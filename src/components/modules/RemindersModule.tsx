'use client';

import { useState, useEffect } from 'react';
import { useData } from '@/contexts/DataContext';

export default function RemindersModule() {
  const { reminders, addReminder, toggleReminder, deleteReminder } = useData();
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dateTime, setDateTime] = useState('');
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>('default');

  useEffect(() => {
    if ('Notification' in window) {
      setNotificationPermission(Notification.permission);
    }
  }, []);

  const requestNotificationPermission = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission();
      setNotificationPermission(permission);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !dateTime) return;

    addReminder({
      title,
      description: description || undefined,
      dateTime,
    });

    // Schedule notification if permitted
    if (notificationPermission === 'granted') {
      const reminderDate = new Date(dateTime);
      const now = new Date();
      const timeDiff = reminderDate.getTime() - now.getTime();

      if (timeDiff > 0) {
        setTimeout(() => {
          new Notification('🔔 Recordatorio', {
            body: title,
            icon: '/icon-192.png',
          });
        }, timeDiff);
      }
    }

    setTitle('');
    setDescription('');
    setDateTime('');
    setShowForm(false);
  };

  const pendingReminders = reminders.filter(r => !r.completed);
  const completedReminders = reminders.filter(r => r.completed);

  const formatDateTime = (dateTime: string) => {
    const date = new Date(dateTime);
    return date.toLocaleDateString('es-MX', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const isPast = (dateTime: string) => {
    return new Date(dateTime) < new Date();
  };

  return (
    <div className="space-y-4">
      {/* Notification Permission Banner */}
      {notificationPermission === 'default' && (
        <div className="bg-yellow-500/20 border border-yellow-500/50 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🔔</span>
            <div className="flex-1">
              <p className="text-yellow-200 font-medium">Activa las notificaciones</p>
              <p className="text-yellow-200/70 text-sm">Para no olvidar tus recordatorios</p>
            </div>
            <button
              onClick={requestNotificationPermission}
              className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded-lg font-medium text-sm transition-all"
            >
              Activar
            </button>
          </div>
        </div>
      )}

      {/* Add Button */}
      <button
        onClick={() => setShowForm(!showForm)}
        className="w-full bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white font-semibold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Nuevo recordatorio
      </button>

      {/* Form */}
      {showForm && (
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                ¿Qué necesitas recordar?
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
                placeholder="Ej: Pagar la luz, Llamar al doctor"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Notas (opcional)
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none"
                placeholder="Detalles adicionales..."
                rows={2}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Fecha y hora
              </label>
              <input
                type="datetime-local"
                value={dateTime}
                onChange={(e) => setDateTime(e.target.value)}
                className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                required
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
                Crear
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Pending Reminders */}
      {pendingReminders.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-gray-400 px-2">Pendientes</h3>
          {pendingReminders.map(reminder => (
            <div
              key={reminder.id}
              className={`bg-gray-800/50 backdrop-blur-xl rounded-xl p-4 border transition-all ${
                isPast(reminder.dateTime)
                  ? 'border-red-500/50 bg-red-500/10'
                  : 'border-gray-700/50'
              }`}
            >
              <div className="flex items-start gap-3">
                <button
                  onClick={() => toggleReminder(reminder.id)}
                  className="mt-1 w-5 h-5 rounded-full border-2 border-gray-500 hover:border-violet-500 transition-all flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-white font-medium">{reminder.title}</p>
                  {reminder.description && (
                    <p className="text-gray-400 text-sm mt-1">{reminder.description}</p>
                  )}
                  <p className={`text-sm mt-2 ${
                    isPast(reminder.dateTime) ? 'text-red-400' : 'text-gray-500'
                  }`}>
                    🕐 {formatDateTime(reminder.dateTime)}
                    {isPast(reminder.dateTime) && ' (vencido)'}
                  </p>
                </div>
                <button
                  onClick={() => deleteReminder(reminder.id)}
                  className="p-1 text-gray-500 hover:text-red-400 transition-all"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Completed Reminders */}
      {completedReminders.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-gray-400 px-2">Completados</h3>
          {completedReminders.map(reminder => (
            <div
              key={reminder.id}
              className="bg-gray-800/30 backdrop-blur-xl rounded-xl p-4 border border-gray-700/30"
            >
              <div className="flex items-start gap-3">
                <button
                  onClick={() => toggleReminder(reminder.id)}
                  className="mt-1 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0"
                >
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </button>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-500 line-through">{reminder.title}</p>
                  <p className="text-gray-600 text-sm mt-1">
                    🕐 {formatDateTime(reminder.dateTime)}
                  </p>
                </div>
                <button
                  onClick={() => deleteReminder(reminder.id)}
                  className="p-1 text-gray-600 hover:text-red-400 transition-all"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {reminders.length === 0 && (
        <div className="text-center py-12">
          <span className="text-4xl">🔔</span>
          <p className="text-gray-400 mt-2">No tienes recordatorios</p>
          <p className="text-gray-500 text-sm">Crea uno para no olvidar nada importante</p>
        </div>
      )}
    </div>
  );
}
