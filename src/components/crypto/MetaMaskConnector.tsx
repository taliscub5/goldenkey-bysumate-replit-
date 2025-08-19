import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Wallet, 
  Link, 
  Unlink, 
  AlertCircle, 
  CheckCircle, 
  ExternalLink,
  Copy,
  Send,
  Download
} from 'lucide-react';
import { toast } from 'react-hot-toast';

declare global {
  interface Window {
    ethereum?: any;
  }
}

interface MetaMaskAccount {
  address: string;
  balance: string;
  chainId: string;
  network: string;
}

export const MetaMaskConnector: React.FC = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [account, setAccount] = useState<MetaMaskAccount | null>(null);
  const [loading, setLoading] = useState(false);
  const [isMetaMaskInstalled, setIsMetaMaskInstalled] = useState(false);

  useEffect(() => {
    checkMetaMaskInstallation();
    checkConnection();
  }, []);

  const checkMetaMaskInstallation = () => {
    setIsMetaMaskInstalled(typeof window.ethereum !== 'undefined');
  };

  const checkConnection = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_accounts' });
        if (accounts.length > 0) {
          await connectWallet();
        }
      } catch (error) {
        console.error('Error checking connection:', error);
      }
    }
  };

  const connectWallet = async () => {
    if (!window.ethereum) {
      toast.error('MetaMask non è installato!');
      return;
    }

    setLoading(true);
    try {
      // Request account access
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });

      if (accounts.length > 0) {
        // Get balance
        const balance = await window.ethereum.request({
          method: 'eth_getBalance',
          params: [accounts[0], 'latest'],
        });

        // Get chain ID
        const chainId = await window.ethereum.request({
          method: 'eth_chainId',
        });

        // Convert balance from wei to ETH
        const balanceInEth = parseInt(balance, 16) / Math.pow(10, 18);

        const accountData: MetaMaskAccount = {
          address: accounts[0],
          balance: balanceInEth.toFixed(6),
          chainId: chainId,
          network: getNetworkName(chainId)
        };

        setAccount(accountData);
        setIsConnected(true);
        toast.success('MetaMask connesso con successo!');
      }
    } catch (error: any) {
      console.error('Error connecting to MetaMask:', error);
      toast.error('Errore durante la connessione a MetaMask');
    } finally {
      setLoading(false);
    }
  };

  const disconnectWallet = () => {
    setAccount(null);
    setIsConnected(false);
    toast.success('MetaMask disconnesso');
  };

  const getNetworkName = (chainId: string): string => {
    const networks: { [key: string]: string } = {
      '0x1': 'Ethereum Mainnet',
      '0x3': 'Ropsten Testnet',
      '0x4': 'Rinkeby Testnet',
      '0x5': 'Goerli Testnet',
      '0x89': 'Polygon Mainnet',
      '0x38': 'BSC Mainnet',
    };
    return networks[chainId] || 'Unknown Network';
  };

  const copyAddress = async () => {
    if (account?.address) {
      try {
        await navigator.clipboard.writeText(account.address);
        toast.success('Indirizzo copiato!');
      } catch (err) {
        toast.error('Errore durante la copia');
      }
    }
  };

  const switchToEthereum = async () => {
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: '0x1' }],
      });
      toast.success('Rete cambiata a Ethereum Mainnet');
      await connectWallet(); // Refresh connection
    } catch (error: any) {
      console.error('Error switching network:', error);
      toast.error('Errore durante il cambio di rete');
    }
  };

  const sendTransaction = async () => {
    if (!account) return;

    try {
      const transactionParameters = {
        to: '0x742d35Cc6634C0532925a3b8D', // Example address
        from: account.address,
        value: '0x29a2241af62c0000', // 0.01 ETH in wei
        gasPrice: '0x09184e72a000', // 10000000000000
        gas: '0x2710', // 10000
      };

      const txHash = await window.ethereum.request({
        method: 'eth_sendTransaction',
        params: [transactionParameters],
      });

      toast.success(`Transazione inviata: ${txHash}`);
    } catch (error: any) {
      console.error('Error sending transaction:', error);
      toast.error('Errore durante l\'invio della transazione');
    }
  };

  if (!isMetaMaskInstalled) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-6"
      >
        <div className="flex items-center space-x-3 mb-4">
          <AlertCircle className="w-8 h-8 text-red-500" />
          <div>
            <h3 className="text-xl font-bold text-red-700 dark:text-red-300">
              MetaMask Non Installato
            </h3>
            <p className="text-red-600 dark:text-red-400">
              Installa MetaMask per connettere il tuo wallet
            </p>
          </div>
        </div>

        <motion.a
          href="https://metamask.io/download/"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center space-x-2 bg-orange-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-orange-600 transition-colors"
        >
          <ExternalLink className="w-5 h-5" />
          <span>Installa MetaMask</span>
        </motion.a>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-purple-900/20 to-indigo-900/20 border border-purple-500/30 rounded-2xl p-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-xl">
            <Wallet className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              MetaMask Wallet
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              Connetti il tuo wallet MetaMask
            </p>
          </div>
        </div>

        <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${
          isConnected 
            ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300'
            : 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-300'
        }`}>
          <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
          <span className="text-sm font-medium">
            {isConnected ? 'Connesso' : 'Disconnesso'}
          </span>
        </div>
      </div>

      {!isConnected ? (
        /* Connection Button */
        <div className="text-center">
          <motion.button
            onClick={connectWallet}
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:from-purple-600 hover:to-indigo-700 transition-all duration-200 disabled:opacity-50 flex items-center space-x-3 mx-auto"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Link className="w-5 h-5" />
            )}
            <span>{loading ? 'Connessione...' : 'Connetti MetaMask'}</span>
          </motion.button>

          <p className="text-sm text-slate-600 dark:text-slate-400 mt-4">
            Connetti il tuo wallet MetaMask per accedere alle funzionalità DeFi
          </p>
        </div>
      ) : (
        /* Connected Wallet Info */
        <div className="space-y-6">
          {/* Account Info */}
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                Indirizzo Wallet
              </span>
              <motion.button
                onClick={copyAddress}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-1 text-purple-500 hover:text-purple-600 transition-colors"
              >
                <Copy className="w-4 h-4" />
              </motion.button>
            </div>
            <p className="font-mono text-sm text-slate-900 dark:text-white break-all">
              {account?.address}
            </p>
          </div>

          {/* Balance and Network */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Wallet className="w-5 h-5 text-green-500" />
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  Saldo ETH
                </span>
              </div>
              <p className="text-xl font-bold text-green-600">
                {account?.balance} ETH
              </p>
            </div>

            <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-xl p-4">
              <div className="flex items-center space-x-2 mb-2">
                <CheckCircle className="w-5 h-5 text-blue-500" />
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  Network
                </span>
              </div>
              <p className="text-lg font-bold text-blue-600">
                {account?.network}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <motion.button
              onClick={sendTransaction}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center space-x-2 bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
            >
              <Send className="w-4 h-4" />
              <span>Invia ETH</span>
            </motion.button>

            <motion.button
              onClick={switchToEthereum}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center space-x-2 bg-purple-500 text-white py-3 rounded-lg font-medium hover:bg-purple-600 transition-colors"
            >
              <Link className="w-4 h-4" />
              <span>Ethereum</span>
            </motion.button>

            <motion.button
              onClick={disconnectWallet}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center space-x-2 bg-red-500 text-white py-3 rounded-lg font-medium hover:bg-red-600 transition-colors"
            >
              <Unlink className="w-4 h-4" />
              <span>Disconnetti</span>
            </motion.button>
          </div>

          {/* MetaMask Features */}
          <div className="bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 rounded-xl p-4">
            <h4 className="font-bold text-slate-900 dark:text-white mb-3">
              Funzionalità MetaMask
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-slate-700 dark:text-slate-300">DeFi Trading</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-slate-700 dark:text-slate-300">NFT Support</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-slate-700 dark:text-slate-300">Multi-Chain</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-slate-700 dark:text-slate-300">Sicurezza Avanzata</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};