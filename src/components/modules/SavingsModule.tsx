'use client';

import { useState } from 'react';
import { useData } from '@/contexts/DataContext';

export default function SavingsModule() {
  const { savingsGoals, addSavingsGoal, updateSavingsGoal, deleteSavingsGoal } = useData();
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [deadline, setDeadline] = useState('');

  const [addingToGoal, setAddingToGoal] = useState<string | null>(null);
  const [addAmount, setAddAmount] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !targetAmount) return;

    addSavingsGoal({
      name,
      targetAmount: parseFloat(targetAmount),
      currentAmount: 0,
      deadline: deadline || undefined,
    });

    setName('');
    setTargetAmount('');
    setDeadline('');
    setShowForm(false);
  };

  const handleAddMoney = (goalId: string) => {
    if (!addAmount) return;
    updateSavingsGoal(goalId, parseFloat(addAmount));
    setAddAmount('');
    setAddingToGoal(null);
  };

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
        Nueva meta de ahorro
      </button>

      {/* Form */}
      {showForm && (
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                ¿Para qué estás ahorrando?
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
                placeholder="Ej: Viaje a la playa, PS5, Fondo de emergencia"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Meta
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                <input
                  type="number"
                  value={targetAmount}
                  onChange={(e) => setTargetAmount(e.target.value)}
                  className="w-full bg-gray-700/50 border border-gray-600 rounded-xl pl-8 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
                  placeholder="10,000"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Fecha límite (opcional)
              </label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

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
                Crear meta
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Goals List */}
      <div className="space-y-4">
        {savingsGoals.map(goal => {
          const progress = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
          const isComplete = progress >= 100;

          return (
            <div
              key={goal.id}
              className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-5 border border-gray-700/50"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                    {isComplete && <span>🎉</span>}
                    {goal.name}
                  </h3>
                  {goal.deadline && (
                    <p className="text-sm text-gray-400">
                      Meta: {new Date(goal.deadline).toLocaleDateString('es-MX', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => deleteSavingsGoal(goal.id)}
                  className="p-1 text-gray-500 hover:text-red-400 transition-all"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>

              {/* Progress Bar */}
              <div className="mb-3">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">
                    ${goal.currentAmount.toLocaleString()} de ${goal.targetAmount.toLocaleString()}
                  </span>
                  <span className={`font-medium ${isComplete ? 'text-green-400' : 'text-violet-400'}`}>
                    {progress.toFixed(0)}%
                  </span>
                </div>
                <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isComplete
                        ? 'bg-gradient-to-r from-green-400 to-emerald-500'
                        : 'bg-gradient-to-r from-violet-500 to-purple-600'
                    }`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Add Money */}
              {addingToGoal === goal.id ? (
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                    <input
                      type="number"
                      value={addAmount}
                      onChange={(e) => setAddAmount(e.target.value)}
                      className="w-full bg-gray-700/50 border border-gray-600 rounded-xl pl-7 pr-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
                      placeholder="0"
                      autoFocus
                    />
                  </div>
                  <button
                    onClick={() => handleAddMoney(goal.id)}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl transition-all"
                  >
                    Añadir
                  </button>
                  <button
                    onClick={() => setAddingToGoal(null)}
                    className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-xl transition-all"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setAddingToGoal(goal.id)}
                  className="w-full bg-gray-700/50 hover:bg-gray-600/50 text-gray-300 py-2 rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Agregar dinero
                </button>
              )}
            </div>
          );
        })}
      </div>

      {savingsGoals.length === 0 && (
        <div className="text-center py-12">
          <span className="text-4xl">🎯</span>
          <p className="text-gray-400 mt-2">No tienes metas de ahorro</p>
          <p className="text-gray-500 text-sm">Crea tu primera meta y empieza a ahorrar</p>
        </div>
      )}
    </div>
  );
}
