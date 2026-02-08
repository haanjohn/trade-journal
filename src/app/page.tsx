import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import TradeForm from '@/components/TradeForm';
import LogoutButton from '@/components/LogoutButton';

export const dynamic = 'force-dynamic';

export default async function Dashboard() {
  const session = await getSession();
  if (!session) {
    redirect('/login');
  }

  const trades = await prisma.trade.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-100">
      {/* Header */}
      <header className="border-b border-cyan-900/30 bg-[#0d0d15]/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Trade Journal
            </h1>
            <p className="text-sm text-gray-500">Late Night Trader &bull; {session.username}</p>
          </div>
          <LogoutButton />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Trade Entry Form */}
        <section>
          <h2 className="text-lg font-semibold text-cyan-400 mb-4">New Trade Entry</h2>
          <TradeForm />
        </section>

        {/* Trade History */}
        <section>
          <h2 className="text-lg font-semibold text-cyan-400 mb-4">Trade History</h2>
          {trades.length === 0 ? (
            <div className="text-center py-12 text-gray-500 bg-[#12121a] rounded-xl border border-gray-800">
              <p>No trades yet. Start journaling!</p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-gray-800">
              <table className="w-full text-sm">
                <thead className="bg-[#12121a] text-gray-400 uppercase text-xs">
                  <tr>
                    <th className="px-4 py-3 text-left">Date</th>
                    <th className="px-4 py-3 text-left">Ticker</th>
                    <th className="px-4 py-3 text-left">Side</th>
                    <th className="px-4 py-3 text-right">Price</th>
                    <th className="px-4 py-3 text-left">Asset Class</th>
                    <th className="px-4 py-3 text-left">Description</th>
                    <th className="px-4 py-3 text-center">Public</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {trades.map((trade) => (
                    <tr key={trade.id} className="bg-[#0d0d15] hover:bg-[#15152a] transition-colors">
                      <td className="px-4 py-3 text-gray-400">
                        {new Date(trade.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 font-mono font-bold text-cyan-300">
                        {trade.ticker}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                          trade.side === 'LONG'
                            ? 'bg-green-900/40 text-green-400'
                            : 'bg-red-900/40 text-red-400'
                        }`}>
                          {trade.side}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right font-mono">${trade.price.toFixed(2)}</td>
                      <td className="px-4 py-3 text-gray-400">{trade.assetClass}</td>
                      <td className="px-4 py-3 text-gray-400 max-w-xs truncate">{trade.description || '-'}</td>
                      <td className="px-4 py-3 text-center">
                        <span className={`px-2 py-0.5 rounded text-xs ${
                          trade.isPublic
                            ? 'bg-cyan-900/40 text-cyan-400'
                            : 'bg-gray-800 text-gray-500'
                        }`}>
                          {trade.isPublic ? 'Yes' : 'No'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
