import { UserProfile, WithdrawalRequest, UserStatus, WithdrawalStatus, SystemConfig } from '../types';

const handleResponse = async (res: Response) => {
  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: 'An error occurred' }));
    throw new Error(error.error || res.statusText);
  }
  return res.json();
};

export const api = {
  auth: {
    signUp: async (email: string): Promise<UserProfile> => {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      return handleResponse(res);
    },
    signIn: async (email: string): Promise<UserProfile> => {
      const res = await fetch('/api/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      return handleResponse(res);
    },
    getSession: async (): Promise<{ user: UserProfile | null }> => {
      const res = await fetch('/api/auth/session');
      return handleResponse(res);
    }
  },
  
  users: {
    getAll: async (): Promise<UserProfile[]> => {
      const res = await fetch('/api/users');
      return handleResponse(res);
    },
    updateBalance: async (userId: string, amount: number): Promise<UserProfile> => {
      const res = await fetch('/api/users', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, type: 'balance', amount }),
      });
      return handleResponse(res);
    },
    setStatus: async (userId: string, status: UserStatus): Promise<UserProfile> => {
      const res = await fetch('/api/users', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, type: 'status', status }),
      });
      return handleResponse(res);
    }
  },

  config: {
    get: async (): Promise<SystemConfig> => {
      const res = await fetch('/api/config');
      return handleResponse(res);
    },
    update: async (config: Partial<SystemConfig>): Promise<SystemConfig> => {
      const res = await fetch('/api/config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
      });
      return handleResponse(res);
    }
  },
  
  withdrawals: {
    create: async (userId: string, amount: number, address: string): Promise<WithdrawalRequest> => {
      const res = await fetch('/api/withdrawals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, amount, address }),
      });
      return handleResponse(res);
    },
    getAll: async (): Promise<WithdrawalRequest[]> => {
      const res = await fetch('/api/withdrawals');
      return handleResponse(res);
    },
    updateStatus: async (id: string, status: WithdrawalStatus): Promise<void> => {
      const res = await fetch(`/api/withdrawals/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      return handleResponse(res);
    }
  },

  system: {
    resetDatabase: async () => {
      // Not implemented for real backend
      console.warn('Reset database not supported in production mode');
    }
  }
};
