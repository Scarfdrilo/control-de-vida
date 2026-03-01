'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { ModuleType } from '@/lib/types';
import { clearAllData } from '@/lib/storage';

interface SettingsModalProps {
  onClose: () => void;
}

const MODULES: { id: ModuleType; name: string; description: string; icon: string }[] = [
  { id: 'personal', name: 'Personal', description: 'Gastos, metas, recordatorios, calendario, citas', icon: '👤' },
  { id: 'work', name: 'Trabajo', description: 'Próximamente: proyectos, tareas, productividad', icon: '💼' },
  { id: 'health', name: 'Salud', description: 'Próximamente: ejercicio, nutrición, hábitos', icon: '💪' },
];

export default function SettingsModal({ onClose }: SettingsModalProps) {
  const { user, updateUser, toggleModule, logout } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleSaveProfile = () => {
    updateUser({ name, email });
  };

  const handleDeleteData = () => {
    clearAllData();
    logout();
  };

  const getProviderIcon = (provider: string) => {
    switch (provider) {
      case 'google':
        return '🔵';
      case 'github':
        return '⚫';
      default:
        return '📧';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md bg-gray-800 rounded-3xl shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gray-800 p-6 pb-4 border-b border-gray-700/50 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Configuración</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-700/50 rounded-xl transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Profile Section */}
          <div>
            <h3 className="text-sm font-medium text-gray-400 mb-4">Perfil</h3>
            <div className="space-y-4">
              {/* Avatar */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center">
                  {user?.avatar ? (
                    <img src={user.avatar} alt="Avatar" className="w-16 h-16 rounded-2xl" />
                  ) : (
                    <span className="text-3xl">{user?.name?.[0]?.toUpperCase() || '👤'}</span>
                  )}
                </div>
                <div>
                  <p className="text-white font-medium">{user?.name}</p>
                  <p className="text-sm text-gray-400 flex items-center gap-1">
                    {getProviderIcon(user?.provider || 'email')} {user?.provider === 'email' ? 'Correo' : user?.provider}
                  </p>
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="block text-sm text-gray-400 mb-2">Nombre</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm text-gray-400 mb-2">Correo</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>

              <button
                onClick={handleSaveProfile}
                className="w-full bg-violet-500 hover:bg-violet-600 text-white py-2 rounded-xl transition-all"
              >
                Guardar cambios
              </button>
            </div>
          </div>

          {/* Modules Section */}
          <div>
            <h3 className="text-sm font-medium text-gray-400 mb-4">Módulos</h3>
            <div className="space-y-2">
              {MODULES.map(module => {
                const isActive = user?.activeModules.includes(module.id);
                const isAvailable = module.id === 'personal';
                
                return (
                  <div
                    key={module.id}
                    className={`p-4 rounded-xl border transition-all ${
                      isActive
                        ? 'bg-violet-500/20 border-violet-500/50'
                        : 'bg-gray-700/30 border-gray-700/50'
                    } ${!isAvailable && 'opacity-50'}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{module.icon}</span>
                        <div>
                          <p className="text-white font-medium">{module.name}</p>
                          <p className="text-xs text-gray-400">{module.description}</p>
                        </div>
                      </div>
                      {isAvailable ? (
                        <button
                          onClick={() => toggleModule(module.id)}
                          className={`w-12 h-7 rounded-full transition-all ${
                            isActive ? 'bg-violet-500' : 'bg-gray-600'
                          }`}
                        >
                          <div
                            className={`w-5 h-5 bg-white rounded-full transition-all ${
                              isActive ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      ) : (
                        <span className="text-xs text-gray-500 bg-gray-700 px-2 py-1 rounded">Próximamente</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Danger Zone */}
          <div>
            <h3 className="text-sm font-medium text-red-400 mb-4">Zona de peligro</h3>
            {showDeleteConfirm ? (
              <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-4">
                <p className="text-red-200 text-sm mb-3">
                  ¿Estás seguro? Se eliminarán todos tus datos permanentemente.
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowDeleteConfirm(false)}
                    className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 rounded-xl transition-all"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleDeleteData}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl transition-all"
                  >
                    Sí, eliminar todo
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="w-full border border-red-500/50 text-red-400 hover:bg-red-500/20 py-2 rounded-xl transition-all"
              >
                Eliminar todos mis datos
              </button>
            )}
          </div>

          {/* Version */}
          <p className="text-center text-xs text-gray-600">
            Control de Vida v1.0.0
          </p>
        </div>
      </div>
    </div>
  );
}
