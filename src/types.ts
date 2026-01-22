
export type UserRole = 'trader' | 'admin';
export type UserStatus = 'active' | 'suspended';

export interface UserProfile {
  id: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  depositedBalance: number;
  lockedBalance: number;
  walletAddress?: string;
  createdAt: string;
}

export interface SystemConfig {
  supportContact: string;
  minWithdrawal: number;
  maxWithdrawal: number;
}

export type WithdrawalStatus = 'pending' | 'approved' | 'rejected';

export interface WithdrawalRequest {
  id: string;
  userId: string;
  userEmail: string;
  amount: number;
  walletAddress: string;
  status: WithdrawalStatus;
  createdAt: number;
}

export interface CryptoPrice {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
}

export interface CryptoAsset {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  marketCap: string;
  volume24h: string;
  supply?: string;
  color: string;
}

export interface Article {
  id: string;
  title: string;
  summary: string;
  category: string;
  readTime: string;
  createdAt: string;
}
