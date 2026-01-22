import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    let withdrawals;
    if (session.role === 'admin') {
      withdrawals = await prisma.withdrawalRequest.findMany();
    } else {
      withdrawals = await prisma.withdrawalRequest.findMany({
        where: { userId: session.id as string }
      });
    }

    return NextResponse.json(withdrawals);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { userId, amount, address } = await request.json();

    const user = await prisma.user.findUnique({ where: { id: userId } });
    
    if (!user) return NextResponse.json({ error: 'Account not found' }, { status: 404 });
    if (user.status === 'suspended') return NextResponse.json({ error: 'Account suspended' }, { status: 403 });
    if (user.depositedBalance < amount) return NextResponse.json({ error: 'Insufficient balance' }, { status: 400 });

    // Transaction to ensure balance update and withdrawal creation happen together
    const [updatedUser, withdrawal] = await prisma.$transaction([
      prisma.user.update({
        where: { id: userId },
        data: {
          depositedBalance: { decrement: amount },
          lockedBalance: { increment: amount }
        }
      }),
      prisma.withdrawalRequest.create({
        data: {
          userId,
          userEmail: user.email,
          amount,
          walletAddress: address,
          status: 'pending'
        }
      })
    ]);

    return NextResponse.json(withdrawal);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
