import { NextResponse } from 'next/server';

export async function GET() {
  const data = {
    message: '欢迎来到我的全栈网站！',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    features: [
      'Next.js App Router',
      'Tailwind CSS',
      'TypeScript',
      '全栈开发'
    ]
  };

  return NextResponse.json(data);
}

