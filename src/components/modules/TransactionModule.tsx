'use client';

import { useState } from 'react';
import { useData } from '@/contexts/DataContext';
import { TransactionCategory } from '@/lib/types';

const CATEGORIES: { id: TransactionCategory; label: string; icon: string }[] = [
  { id: 'comida', label: 'Comida', icon: '🍔' },
  { id: 'transporte', label: 'Transporte', icon: '🚗' },
  { id: 'entretenimiento', label: 'Entretenimiento', icon: '🎮' },
  { id: 'salud', label: 'Salud', icon: '💊' },
  { id: 'gym', label: 'Gym', icon: '💪' },
  { id: 'hobbies', label: 'Hobbies', icon: '🎨' },
  { id: 'trabajo', label: 'Trabajo', icon: '💼' },
  { id: 'otros', label: 'Otros', icon: '📦' },
];

export default function TransactionModule() {
  const { transactions, addTransaction, deleteTransaction } = useData();
  const [showForm, setShowForm] = useState(false);
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<TransactionCategory>('otros');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount) return;

    addTransaction({
      type,
      amount: parseFloat(amount),
      category,
      description,
      date,
    });

    setAmount('');
    setDescription('');
    setShowForm(false);
  };

  const getCategoryInfo = (catId: TransactionCategory) => {
    return CATEGORIES.find(c => c.id === catId) || CATEGORIES[7];
  };

  const sortedTransactions = [...transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  // Group by date
  const groupedTransactions = sortedTransactions.reduce((acc, t) => {
    const date = t.date;
    if (!acc[date]) acc[date] = [];
    acc[date].push(t);
    return acc;
  }, {} as Record<string, typeof transactions>);

  return (
    <div className="space-y-4">
      {/* Add Button */}
      <button
        onClick={() => setShowForm(!showForm)}
        className="w-full bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white font-semibold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Agregar transacción
      </button>

      {/* Form */}
      {showForm && (
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Type Toggle */}
            <div className="flex rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => setType('expense')}
                className={`flex-1 py-3 font-medium transition-all ${
                  type === 'expense'
                    ? 'bg-red-500 text-white'
                    : 'bg-gray-700 text-gray-400'
                }`}
              >
                Gasto
              </button>
              <button
                type="button"
                onClick={() => setType('income')}
                className={`flex-1 py-3 font-medium transition-all ${
                  type === 'income'
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-700 text-gray-400'
                }`}
              >
                Ingreso
              </button>
            </div>

            {/* Amount */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Cantidad
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-gray-700/50 border border-gray-600 rounded-xl pl-8 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
                  placeholder="0.00"
                  step="0.01"
                  required
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Categoría
              </label>
              <div className="grid grid-cols-4 gap-2">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`p-3 rounded-xl flex flex-col items-center gap-1 transition-all ${
                      category === cat.id
                        ? 'bg-violet-500 text-white'
                        : 'bg-gray-700/50 text-gray-400 hover:bg-gray-600/50'
                    }`}
                  >
                    <span className="text-xl">{cat.icon}</span>
                    <span className="text-xs">{cat.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Descripción (opcional)
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
                placeholder="Ej: Almuerzo en restaurante"
              />
            </div>

            {/* Date */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Fecha
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            {/* Submit */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-xl transition-all"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white py-3 rounded-xl transition-all"
              >
                Guardar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Transactions List */}
      {Object.entries(groupedTransactions).map(([date, dayTransactions]) => (
        <div key={date} className="space-y-2">
          <h3 className="text-sm font-medium text-gray-400 px-2">
            {new Date(date).toLocaleDateString('es-MX', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
            })}
          </h3>
          <div className="space-y-2">
            {dayTransactions.map(transaction => {
              const catInfo = getCategoryInfo(transaction.category);
              return (
                <div
                  key={transaction.id}
                  className="bg-gray-800/50 backdrop-blur-xl rounded-xl p-4 border border-gray-700/50 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-700/50 rounded-xl flex items-center justify-center">
                      <span className="text-xl">{catInfo.icon}</span>
                    </div>
                    <div>
                      <p className="text-white font-medium">
                        {transaction.description || catInfo.label}
                      </p>
                      <p className="text-xs text-gray-400">{catInfo.label}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <p className={`font-bold ${
                      transaction.type === 'income' ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toLocaleString()}
                    </p>
                    <button
                      onClick={() => deleteTransaction(transaction.id)}
                      className="p-1 text-gray-500 hover:text-red-400 transition-all"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {transactions.length === 0 && (
        <div className="text-center py-12">
          <span className="text-4xl">💸</span>
          <p className="text-gray-400 mt-2">No hay transacciones aún</p>
          <p className="text-gray-500 text-sm">Agrega tu primer gasto o ingreso</p>
        </div>
      )}
    </div>
  );
}
