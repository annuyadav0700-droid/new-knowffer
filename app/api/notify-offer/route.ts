import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// ─── Get OAuth2 access token using Service Account (FCM v1 API) ──────────────
async function getFCMAccessToken(): Promise<string> {
  const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!serviceAccountJson) throw new Error('FIREBASE_SERVICE_ACCOUNT_JSON not set');

  const sa = JSON.parse(serviceAccountJson);

  // Build JWT for Google OAuth2
  const now = Math.floor(Date.now() / 1000);
  const header = { alg: 'RS256', typ: 'JWT' };
  const payload = {
    iss: sa.client_email,
    scope: 'https://www.googleapis.com/auth/firebase.messaging',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  };

  const encode = (obj: object) =>
    Buffer.from(JSON.stringify(obj)).toString('base64url');

  const unsignedToken = `${encode(header)}.${encode(payload)}`;

  // Sign with RSA private key using Web Crypto API
  const keyData = sa.private_key
    .replace(/-----BEGIN PRIVATE KEY-----/, '')
    .replace(/-----END PRIVATE KEY-----/, '')
    .replace(/\n/g, '');

  const binaryKey = Buffer.from(keyData, 'base64');
  const cryptoKey = await crypto.subtle.importKey(
    'pkcs8',
    binaryKey,
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['sign']
  );

  const signature = await crypto.subtle.sign(
    'RSASSA-PKCS1-v1_5',
    cryptoKey,
    Buffer.from(unsignedToken)
  );

  const jwt = `${unsignedToken}.${Buffer.from(signature).toString('base64url')}`;

  // Exchange JWT for access token
  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt,
    }),
  });

  const tokenData = await tokenRes.json();
  if (!tokenData.access_token) {
    throw new Error(`Failed to get FCM access token: ${JSON.stringify(tokenData)}`);
  }
  return tokenData.access_token;
}

// ─── Send a single FCM v1 message ───────────────────────────────────────────
async function sendFCMMessage(
  token: string,
  title: string,
  body: string,
  data: Record<string, string>,
  accessToken: string
) {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const url = `https://fcm.googleapis.com/v1/projects/${projectId}/messages:send`;

  const message = {
    message: {
      token,
      notification: { title, body },
      data,
      android: { priority: 'high', notification: { sound: 'default', channel_id: 'knowffer-offers' } },
      apns: { payload: { aps: { sound: 'default', badge: 1 } } },
      webpush: {
        notification: { icon: '/icons/icon-192x192.png', badge: '/icons/icon-192x192.png', vibrate: [200, 100, 200] },
        fcm_options: { link: '/dashboard/customer' },
      },
    },
  };

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(message),
  });

  return res.ok;
}

// ─── Main Route Handler ──────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const { businessId, offerId, title, emoji, description, validTill } = await req.json();

    if (!businessId || !title) {
      return NextResponse.json({ error: 'Missing businessId or title' }, { status: 400 });
    }

    // 1. Save offer to Supabase
    const { data: savedOffer, error: offerError } = await supabaseAdmin
      .from('offers')
      .insert({
        id: offerId || crypto.randomUUID(),
        business_id: businessId,
        title,
        description: description || '',
        emoji: emoji || '🎁',
        valid_till: validTill || null,
        active: true,
      })
      .select()
      .single();

    if (offerError) {
      console.error('[notify-offer] Offer insert error:', offerError);
      return NextResponse.json({ error: offerError.message }, { status: 500 });
    }

    // 2. Get all FCM tokens for customers who visited this business
    const { data: subscriptions, error: subError } = await supabaseAdmin
      .from('push_subscriptions')
      .select('fcm_token')
      .eq('business_id', businessId);

    if (subError || !subscriptions || subscriptions.length === 0) {
      return NextResponse.json({ offer: savedOffer, sent: 0, message: 'No subscribed customers yet' });
    }

    // 3. Get business name
    const { data: business } = await supabaseAdmin
      .from('profiles')
      .select('full_name')
      .eq('id', businessId)
      .single();

    const businessName = business?.full_name || 'A shop you visited';
    const notifTitle = `${emoji || '🎉'} New Offer from ${businessName}!`;
    const notifBody = `${title}${description ? ' — ' + description : ''}`;
    const notifData = { offerId: savedOffer.id, businessId, type: 'new_offer' };

    // 4. Get FCM v1 access token once
    let accessToken: string;
    try {
      accessToken = await getFCMAccessToken();
    } catch (err: any) {
      console.error('[notify-offer] FCM auth error:', err.message);
      // Offer saved but notifications failed
      return NextResponse.json({ offer: savedOffer, sent: 0, error: 'FCM auth failed — check FIREBASE_SERVICE_ACCOUNT_JSON' });
    }

    // 5. Send notifications concurrently (FCM v1 sends one message at a time, max ~500 concurrent)
    const results = await Promise.allSettled(
      subscriptions.map((s) =>
        sendFCMMessage(s.fcm_token, notifTitle, notifBody, notifData, accessToken)
      )
    );

    const sent = results.filter((r) => r.status === 'fulfilled' && r.value === true).length;
    console.log(`[notify-offer] Sent ${sent}/${subscriptions.length} notifications`);

    return NextResponse.json({ offer: savedOffer, sent });
  } catch (err: any) {
    console.error('[notify-offer] Unexpected error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
