const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Config
  const config = await prisma.systemConfig.upsert({
    where: { id: 'config' },
    update: {},
    create: {
      id: 'config',
      supportContact: '+1 (888) DVARAH-X',
      minWithdrawal: 100,
      maxWithdrawal: 1000000,
    },
  });

  // Admin User
  const admin = await prisma.user.upsert({
    where: { email: 'admin@dvarahx.com' },
    update: {},
    create: {
      id: 'admin-001',
      email: 'admin@dvarahx.com',
      role: 'admin',
      status: 'active',
      depositedBalance: 0,
      lockedBalance: 0,
    },
  });

  // Demo User
  const demo = await prisma.user.upsert({
    where: { email: 'demo@dvarahx.com' },
    update: {},
    create: {
      id: 'demo-user',
      email: 'demo@dvarahx.com',
      role: 'trader',
      status: 'active',
      depositedBalance: 100000.00,
      lockedBalance: 0,
      walletAddress: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
    },
  });

  const vip = await prisma.user.upsert({
    where: { email: 'vip@dvarahx.com' },
    update: {},
    create: {
      id: 'vip-001',
      email: 'vip@dvarahx.com',
      role: 'trader',
      status: 'active',
      depositedBalance: 20000.00,
      lockedBalance: 0,
      walletAddress: '0xAbC7656EC7ab88b098defB751B7401B5f6d8123F',
      createdAt: new Date('2024-01-15T10:00:00Z'),
    },
  });

  const w1 = await prisma.withdrawalRequest.create({
    data: {
      userId: vip.id,
      userEmail: vip.email,
      amount: 1500,
      walletAddress: '0xAbC7656EC7ab88b098defB751B7401B5f6d8123F',
      status: 'approved',
      createdAt: new Date('2024-03-10T09:30:00Z'),
    },
  });

  const w2 = await prisma.withdrawalRequest.create({
    data: {
      userId: vip.id,
      userEmail: vip.email,
      amount: 2500,
      walletAddress: '0xAbC7656EC7ab88b098defB751B7401B5f6d8123F',
      status: 'rejected',
      createdAt: new Date('2024-06-22T14:15:00Z'),
    },
  });

  const w3 = await prisma.withdrawalRequest.create({
    data: {
      userId: vip.id,
      userEmail: vip.email,
      amount: 500,
      walletAddress: '0xAbC7656EC7ab88b098defB751B7401B5f6d8123F',
      status: 'pending',
      createdAt: new Date('2024-09-05T18:45:00Z'),
    },
  });

  console.log({ config, admin, demo, vip, w1, w2, w3 });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
