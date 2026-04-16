import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// Server-side Supabase client using service_role key (bypasses RLS)
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: NextRequest) {
  try {
    const { uid, fullName, phone, role } = await req.json();

    if (!uid || !phone || !role) {
      return NextResponse.json({ error: 'Missing required fields: uid, phone, role' }, { status: 400 });
    }

    const formatted = phone.startsWith('+') ? phone : `+91${phone}`;

    // 1. Upsert profile — safe to call on every login (ON CONFLICT DO NOTHING for existing users)
    const { error: profileError } = await supabaseAdmin
      .from('profiles')
      .upsert(
        { id: uid, full_name: fullName || '', phone_number: formatted, role },
        { onConflict: 'id', ignoreDuplicates: false }
      );

    if (profileError) {
      console.error('[create-profile] Profile upsert error:', profileError);
      return NextResponse.json({ error: profileError.message }, { status: 500 });
    }

    // 2. Ensure wallet exists with 0 balance (ignoreDuplicates = true so existing balance is preserved)
    const { error: walletError } = await supabaseAdmin
      .from('wallets')
      .upsert(
        { user_id: uid, balance: 0 },
        { onConflict: 'user_id', ignoreDuplicates: true }
      );

    if (walletError) {
      console.error('[create-profile] Wallet upsert error:', walletError);
      return NextResponse.json({ error: walletError.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, uid, role });
  } catch (err: any) {
    console.error('[create-profile] Unexpected error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
