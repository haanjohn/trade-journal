import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET() {
  const trades = await prisma.trade.findMany({ orderBy: { createdAt: 'desc' } });
  return NextResponse.json(trades);
}

export async function POST(req: Request) {
  const data = await req.json();
  const trade = await prisma.trade.create({ data });
  return NextResponse.json(trade);
}
