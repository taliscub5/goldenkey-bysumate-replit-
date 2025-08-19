export interface User {
  id: string;
  email: string;
  full_name: string;
  user_type: 'private' | 'business' | 'vip';
  kyc_status: 'pending' | 'approved' | 'rejected' | 'verified';
  vip_tier?: 'standard' | 'premium' | 'platinum';
  phone?: string;
  avatar_url?: string;
  created_at: string;
  updated_at?: string;
}

export interface Account {
  id: string;
  user_id: string;
  account_type: 'wallet' | 'savings' | 'checking';
  balance: number;
  currency: string;
  created_at: string;
  updated_at?: string;
}

export interface Transaction {
  id: string;
  user_id: string;
  account_id: string;
  type: 'income' | 'expense' | 'transfer';
  amount: number;
  currency: string;
  description: string;
  category: string;
  status: 'pending' | 'completed' | 'failed';
  created_at: string;
}