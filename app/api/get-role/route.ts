import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET(req: NextRequest) {
  const uid = req.nextUrl.searchParams.get('uid');

  if (!uid) {
    return NextResponse.json({ error: 'Missing uid' }, { status: 400 });
  }

  const { data, error } = await supabaseAdmin
    .from('profiles')
    .select('role, full_name, phone_number')
    .eq('id', uid)
    .single();

  if (error || !data) {
    // UID not found — new user, redirect to onboarding
    return NextResponse.json({ role: null, newUser: true }, { status: 200 });
  }

  return NextResponse.json({ role: data.role, fullName: data.full_name, phone: data.phone_number });
}
