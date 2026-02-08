'use client';
import { useState } from 'react';

export default function TradeForm() {
  const [formData, setFormData] = useState({ ticker: '', side: 'Buy', price: '', assetClass: 'Stock', description: '', isPublic: false });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/trade-journal/api/trades', {
      method: 'POST',
      body: JSON.stringify({ ...formData, price: parseFloat(formData.price) }),
      headers: { 'Content-Type': 'application/json' },
    });
    window.location.reload();
  };

  return (
    <form onSubmit={handleSubmit} className="bg-cardGray p-6 rounded-lg border border-gray-800 mb-8">
      <div className="grid grid-cols-2 gap-4">
        <input className="bg-black border border-gray-700 p-2 rounded" placeholder="Ticker (e.g. BTC)" onChange={e => setFormData({...formData, ticker: e.target.value})} required />
        <select className="bg-black border border-gray-700 p-2 rounded" onChange={e => setFormData({...formData, side: e.target.value})}>
          <option>Buy</option>
          <option>Sell</option>
        </select>
        <input className="bg-black border border-gray-700 p-2 rounded" type="number" step="any" placeholder="Price" onChange={e => setFormData({...formData, price: e.target.value})} required />
        <select className="bg-black border border-gray-700 p-2 rounded" onChange={e => setFormData({...formData, assetClass: e.target.value})}>
          <option>Stock</option>
          <option>Crypto</option>
          <option>FX</option>
          <option>Commodities</option>
        </select>
      </div>
      <textarea className="w-full bg-black border border-gray-700 p-2 rounded mt-4" placeholder="Description" onChange={e => setFormData({...formData, description: e.target.value})} />
      <label className="flex items-center mt-4 text-sm">
        <input type="checkbox" className="mr-2" onChange={e => setFormData({...formData, isPublic: e.target.checked})} /> Make Public
      </label>
      <button type="submit" className="w-full mt-4 bg-neonGreen text-black font-bold py-2 rounded hover:shadow-neon transition-all">LOG TRADE</button>
    </form>
  );
}
