import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSession();
    if (!session || session.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;
    const { status } = await request.json();

    const withdrawal = await prisma.withdrawalRequest.findUnique({
      where: { id }
    });

    if (!withdrawal) return NextResponse.json({ error: 'Request not found' }, { status: 404 });
    
    if (withdrawal.status !== 'pending') {
      return NextResponse.json({ error: 'Request already processed' }, { status: 400 });
    }

    const user = await prisma.user.findUnique({ where: { id: withdrawal.userId } });
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

    if (status === 'approved') {
      await prisma.$transaction([
        prisma.user.update({
          where: { id: user.id },
          data: {
            lockedBalance: { decrement: withdrawal.amount }
          }
        }),
        prisma.withdrawalRequest.update({
          where: { id },
          data: { status }
        })
      ]);
    } else if (status === 'rejected') {
      await prisma.$transaction([
        prisma.user.update({
          where: { id: user.id },
          data: {
            lockedBalance: { decrement: withdrawal.amount },
            depositedBalance: { increment: withdrawal.amount }
          }
        }),
        prisma.withdrawalRequest.update({
          where: { id },
          data: { status }
        })
      ]);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
