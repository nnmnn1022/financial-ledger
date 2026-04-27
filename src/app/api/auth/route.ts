import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { password } = await request.json();
  const correctPassword = process.env.AUTH_PASS;

  if (password === correctPassword) {
    const response = NextResponse.json({ success: true });
    
    // 30일 동안 유지되는 쿠키 설정
    response.cookies.set('authorized', 'true', {
      maxAge: 60 * 60 * 24 * 30,
      path: '/',
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    });

    return response;
  }

  return NextResponse.json({ success: false, message: 'Invalid password' }, { status: 401 });
}
