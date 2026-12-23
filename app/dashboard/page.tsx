import { createServerSupabaseClient, getSessionUser } from '@/lib/supabase';
import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface Transaction {
  id: string;
  user_id: string;
  gmail_message_id: string;
  sender?: string;
  subject?: string;
  amount: number;
  currency: string;
  description: string;
  merchant: string | null;
  transaction_date: string;
  category: string | null;
  category_confidence: number | null;
  raw_email_content: string;
  processed_at: string | null;
  created_at: string;
}

async function getTransactions(userId: string): Promise<Transaction[]> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/transactions`, {
    headers: {
      'x-user-id': userId,
    },
    cache: 'no-store',
  });

  if (!response.ok) return [];
  const data = await response.json();
  return data.data || [];
}

export default async function Dashboard() {
  const user = await getSessionUser();

  if (!user) {
    redirect('/auth');
  }

  const userId = user.id;
  const transactions = await getTransactions(userId);

  const totalIncome = transactions
    .filter(t => t.amount > 0)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const totalExpense = transactions
    .filter(t => t.amount < 0)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <div className="flex items-center space-x-3">
            <div className="inline-flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full">
              <span className="text-xl font-bold text-white">₹</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900">KharchaTrack</h1>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm text-gray-600">Welcome back</p>
              <p className="font-medium text-gray-900">{user.email?.split('@')[0] || 'User'}</p>
            </div>
            <form action="/api/logout" method="POST">
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-full hover:bg-gray-50 transition-colors"
              >
                Logout
              </button>
            </form>
          </div>
        </header>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Balance Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Balance</h3>
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-2">
              ₹{Math.abs(totalIncome - totalExpense).toLocaleString()}
            </p>
            {totalIncome > totalExpense ? (
              <p className="text-sm text-emerald-600">Net Income</p>
            ) : (
              <p className="text-sm text-red-600">Net Expense</p>
            )}
          </div>

          {/* Income Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Income</h3>
              <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-emerald-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 4v16m8-8H4l16-8v16z"/>
                </svg>
              </div>
            </div>
            <p className="text-2xl font-bold text-emerald-600 mb-2">
              ₹{totalIncome.toLocaleString()}
            </p>
            <p className="text-sm text-gray-500">Total income tracked</p>
          </div>

          {/* Expense Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Expense</h3>
              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 4v16m8-8H4l16-8v16z"/>
                </svg>
              </div>
            </div>
            <p className="text-2xl font-bold text-red-600 mb-2">
              ₹{totalExpense.toLocaleString()}
            </p>
            <p className="text-sm text-gray-500">Total expenses tracked</p>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-semibold text-gray-900">Recent Transactions</h2>
          </div>

          <div className="overflow-x-auto">
            {transactions.length === 0 ? (
              <div className="p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5h6l-6 6v6h6"/>
                  </svg>
                </div>
                <p className="text-gray-500 mb-2">No transactions found</p>
                <p className="text-sm text-gray-400">Connect your Gmail account to start tracking expenses automatically.</p>
              </div>
            ) : (
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Merchant</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Description</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wide">Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Category</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {transactions.slice(0, 10).map((transaction) => (
                    <tr key={transaction.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {new Date(transaction.transaction_date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900 font-medium">{transaction.merchant || '-'}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">{transaction.description || transaction.subject || '-'}</td>
                      <td className="px-6 py-4 text-sm text-right font-medium">
                        <span className={transaction.amount >= 0 ? 'text-emerald-600' : 'text-red-600'}>
                          {transaction.currency} {Math.abs(transaction.amount).toFixed(2)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {transaction.category || '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}