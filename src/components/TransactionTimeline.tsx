import React from 'react';
import { Filter, Download, ArrowUpRight, ArrowDownLeft, MoreHorizontal } from 'lucide-react';

interface Transaction {
  id: string;
  type: 'income' | 'expense';
  description: string;
  category: string;
  amount: string;
  date: string;
  status: 'completed' | 'pending';
}

const TransactionRow: React.FC<{ transaction: Transaction }> = ({ transaction }) => {
  const isIncome = transaction.type === 'income';
  
  return (
    <div className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors duration-150 rounded-lg">
      <div className="flex items-center space-x-4">
        <div className={`p-2 rounded-lg ${isIncome ? 'bg-green-100' : 'bg-red-100'}`}>
          {isIncome ? (
            <ArrowDownLeft className={`w-4 h-4 ${isIncome ? 'text-green-600' : 'text-red-600'}`} />
          ) : (
            <ArrowUpRight className={`w-4 h-4 ${isIncome ? 'text-green-600' : 'text-red-600'}`} />
          )}
        </div>
        <div>
          <p className="font-medium text-gray-900">{transaction.description}</p>
          <p className="text-sm text-gray-500">{transaction.category} • {transaction.date}</p>
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="text-right">
          <p className={`font-semibold ${isIncome ? 'text-green-600' : 'text-red-600'}`}>
            {isIncome ? '+' : '-'}{transaction.amount}
          </p>
          <p className={`text-xs ${transaction.status === 'completed' ? 'text-gray-500' : 'text-orange-500'}`}>
            {transaction.status === 'completed' ? 'Completato' : 'In sospeso'}
          </p>
        </div>
        <button className="p-1 text-gray-400 hover:text-gray-600 rounded">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export const TransactionHistory = () => {
  const transactions: Transaction[] = [
    {
      id: '1',
      type: 'income',
      description: 'Stipendio - Azienda XYZ',
      category: 'Stipendio',
      amount: '€2,850.00',
      date: '15 Gen',
      status: 'completed'
    },
    {
      id: '2',
      type: 'expense',
      description: 'Spesa - Carrefour',
      category: 'Alimentari',
      amount: '€87.45',
      date: '14 Gen',
      status: 'completed'
    },
    {
      id: '3',
      type: 'expense',
      description: 'Netflix Abbonamento',
      category: 'Intrattenimento',
      amount: '€12.99',
      date: '13 Gen',
      status: 'completed'
    },
    {
      id: '4',
      type: 'expense',
      description: 'Benzina - Shell',
      category: 'Trasporti',
      amount: '€65.00',
      date: '12 Gen',
      status: 'completed'
    },
    {
      id: '5',
      type: 'income',
      description: 'Rimborso Assicurazione',
      category: 'Rimborsi',
      amount: '€245.80',
      date: '11 Gen',
      status: 'pending'
    },
    {
      id: '6',
      type: 'expense',
      description: 'Ristorante - La Tavola',
      category: 'Ristorazione',
      amount: '€124.50',
      date: '10 Gen',
      status: 'completed'
    }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">Transazioni Recenti</h2>
          <div className="flex space-x-2">
            <button className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200">
              <Filter className="w-4 h-4" />
              <span>Filtra</span>
            </button>
            <button className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200">
              <Download className="w-4 h-4" />
              <span>Esporta</span>
            </button>
          </div>
        </div>
      </div>
      
      <div className="divide-y divide-gray-100">
        {transactions.map((transaction) => (
          <TransactionRow key={transaction.id} transaction={transaction} />
        ))}
      </div>
      
      <div className="p-4 text-center border-t border-gray-200">
        <button className="text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200">
          Visualizza tutte le transazioni
        </button>
      </div>
    </div>
  );
};