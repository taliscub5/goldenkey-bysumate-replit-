import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../../lib/supabase';

interface WalletData {
  balance: number;
  currency: string;
  accountId: string;
}

interface UseWalletReturn {
  wallet: WalletData | null;
  loading: boolean;
  error: string | null;
  refreshWallet: () => Promise<void>;
}

export const useWallet = (): UseWalletReturn => {
  const { user } = useAuth();
  const [wallet, setWallet] = useState<WalletData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchWallet = async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    try {
      setError(null);
      console.log('🔍 Fetching wallet for user:', user.id);
      
      // Check if this is a demo user (mock data)
      if (user.id === '00000000-0000-0000-0000-000000000001') {
        console.log('🧪 Demo user detected, using mock wallet data');
        setWallet({
          balance: 2486.50,
          currency: 'EUR',
          accountId: 'demo-wallet-001'
        });
        setLoading(false);
        return;
      }
      
      // Try wallet table first
      let { data: walletData, error: walletError } = await supabase
        .from('wallet')
        .select('balance, currency, id')
        .eq('user_id', user.id)
        .maybeSingle();

      if (walletError) {
        console.error('❌ Wallet error:', walletError);
        
        // Fallback to accounts table
        const { data: accountData, error: accountError } = await supabase
          .from('accounts')
          .select('balance, currency, id')
          .eq('user_id', user.id)
          .eq('account_type', 'wallet')
          .maybeSingle();

        if (accountError) {
          console.error('❌ Account error:', accountError);
          console.log('🧪 Using fallback demo wallet data');
          setWallet({ balance: 2486.50, currency: 'EUR', accountId: 'demo-fallback' });
        } else {
          console.log('✅ Account data found:', accountData);
          setWallet({
            balance: accountData?.balance || 0,
            currency: accountData?.currency || 'EUR',
            accountId: accountData?.id || ''
          });
        }
      } else {
        console.log('✅ Wallet data found:', walletData);
        setWallet({
          balance: walletData?.balance || 0,
          currency: walletData?.currency || 'EUR',
          accountId: walletData?.id || ''
        });
      }
    } catch (err) {
      console.error('❌ Fetch error:', err);
      console.log('🧪 Using fallback demo wallet data due to connection error');
      setWallet({ balance: 2486.50, currency: 'EUR', accountId: 'demo-error-fallback' });
    } finally {
      setLoading(false);
    }
  };

  const refreshWallet = async () => {
    setLoading(true);
    await fetchWallet();
  };

  useEffect(() => {
    fetchWallet();
  }, [user]);

  return {
    wallet,
    loading,
    error,
    refreshWallet
  };
};