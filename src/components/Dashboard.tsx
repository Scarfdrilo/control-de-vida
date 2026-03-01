'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import TransactionModule from './modules/TransactionModule';
import SavingsModule from './modules/SavingsModule';
import RemindersModule from './modules/RemindersModule';
import CalendarModule from './modules/CalendarModule';
import MedicalModule from './modules/MedicalModule';
import SettingsModal from './SettingsModal';

type Tab = 'gastos' | 'metas' | 'recordatorios' | 'calendario' | 'citas';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { transactions, savingsGoals, reminders, medicalAppointments } = useData();
  const [activeTab, setActiveTab] = useState<Tab>('gastos');
  const [showSettings, setShowSettings] = useState(false);

  // Calculate stats
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  const balance = totalIncome - totalExpenses;
  const pendingReminders = reminders.filter(r => !r.completed).length;
  const upcomingAppointments = medicalAppointments.filter(a => !a.completed).length;

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: 'gastos', label: 'Gastos', icon: '💰' },
    { id: 'metas', label: 'Metas', icon: '🎯' },
    { id: 'recordatorios', label: 'Recordatorios', icon: '🔔' },
    { id: 'calendario', label: 'Calendario', icon: '📅' },
    { id: 'citas', label: 'Citas', icon: '🏥' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-gray-900/80 backdrop-blur-xl border-b border-gray-700/50">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center">
              <span className="text-xl">🎯</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">Control de Vida</h1>
              <p className="text-xs text-gray-400">Hola, {user?.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowSettings(true)}
              className="p-2 text-gray-400 hover:text-white hover:bg-gray-700/50 rounded-xl transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
            <button
              onClick={logout}
              className="p-2 text-gray-400 hover:text-red-400 hover:bg-gray-700/50 rounded-xl transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Quick Stats */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-4 border border-gray-700/50">
            <p className="text-xs text-gray-400 mb-1">Balance</p>
            <p className={`text-xl font-bold ${balance >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              ${balance.toLocaleString()}
            </p>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-4 border border-gray-700/50">
            <p className="text-xs text-gray-400 mb-1">Metas activas</p>
            <p className="text-xl font-bold text-violet-400">{savingsGoals.length}</p>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-4 border border-gray-700/50">
            <p className="text-xs text-gray-400 mb-1">Pendientes</p>
            <p className="text-xl font-bold text-yellow-400">{pendingReminders}</p>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-4 border border-gray-700/50">
            <p className="text-xs text-gray-400 mb-1">Citas próximas</p>
            <p className="text-xl font-bold text-blue-400">{upcomingAppointments}</p>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-violet-500 text-white'
                  : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        {activeTab === 'gastos' && <TransactionModule />}
        {activeTab === 'metas' && <SavingsModule />}
        {activeTab === 'recordatorios' && <RemindersModule />}
        {activeTab === 'calendario' && <CalendarModule />}
        {activeTab === 'citas' && <MedicalModule />}
      </main>

      {/* Settings Modal */}
      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
    </div>
  );
}
