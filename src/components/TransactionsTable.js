import React from 'react';
import { formatDate } from '../utils/helpers';

const TransactionsTable = ({ transactions }) => {
  // Format amount with color coding
  const formatAmount = (amount, type) => {
    const isPositive = amount > 0;
    const formattedAmount = Math.abs(amount).toLocaleString();
    
    return (
      <span className={`font-medium ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
        {isPositive ? '+' : '-'}${formattedAmount}
      </span>
    );
  };

  // Get transaction type styling
  const getTypeColor = (type) => {
    switch (type) {
      case 'Payment Received':
        return 'bg-green-100 text-green-800';
      case 'Expense':
        return 'bg-red-100 text-red-800';
      case 'Purchase':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (!transactions || transactions.length === 0) {
    return (
      <div className="text-center py-4 text-slate-500 text-sm">
        No transactions yet
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {transactions.map((transaction) => (
        <div 
          key={transaction.id} 
          className="border border-slate-200 rounded-lg p-3 hover:border-slate-300 transition-colors"
        >
          <div className="flex justify-between items-start mb-2">
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(transaction.type)}`}>
                  {transaction.type}
                </span>
                <span className="text-xs text-slate-500">
                  {formatDate(transaction.date)}
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-tight">
                {transaction.description}
              </p>
            </div>
            
            <div className="text-right ml-3">
              {formatAmount(transaction.amount, transaction.type)}
            </div>
          </div>
        </div>
      ))}
      
      {/* Summary */}
      <div className="border-t pt-3 mt-4">
        <div className="flex justify-between text-sm">
          <span className="text-slate-600">Total Transactions:</span>
          <span className="font-medium text-slate-800">{transactions.length}</span>
        </div>
        <div className="flex justify-between text-sm mt-1">
          <span className="text-slate-600">Net Amount:</span>
          <span className="font-medium">
            {formatAmount(
              transactions.reduce((sum, t) => sum + t.amount, 0),
              'summary'
            )}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TransactionsTable;
