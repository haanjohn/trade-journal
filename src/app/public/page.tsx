import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function PublicJournal() {
  const trades = await prisma.trade.findMany({
    where: { isPublic: true },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <main className="p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 neon-text-green">PUBLIC JOURNAL</h1>
      <div className="grid gap-4">
        {trades.length === 0 && <p className="text-gray-500">No public trades shared yet.</p>}
        {trades.map((trade) => (
          <div key={trade.id} className="p-4 bg-cardGray rounded-lg border border-gray-800">
            <div className="flex justify-between items-center">
              <span className="text-xl font-mono">{trade.ticker}</span>
              <span className={trade.side === 'Buy' ? 'text-neonGreen' : 'text-neonRed'}>
                {trade.side.toUpperCase()}
              </span>
            </div>
            <p className="text-gray-400 mt-2">{trade.description}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
