'use client';

import { useState } from 'react';
import { useData } from '@/contexts/DataContext';

const SPECIALTIES = [
  'General',
  'Dentista',
  'Oftalmólogo',
  'Dermatólogo',
  'Ginecólogo',
  'Cardiólogo',
  'Psicólogo',
  'Nutriólogo',
  'Traumatólogo',
  'Otro',
];

export default function MedicalModule() {
  const { medicalAppointments, addMedicalAppointment, toggleMedicalAppointment, deleteMedicalAppointment } = useData();
  const [showForm, setShowForm] = useState(false);
  const [doctor, setDoctor] = useState('');
  const [specialty, setSpecialty] = useState('General');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!doctor || !date || !time) return;

    addMedicalAppointment({
      doctor,
      specialty,
      date,
      time,
      notes: notes || undefined,
    });

    setDoctor('');
    setSpecialty('General');
    setDate('');
    setTime('');
    setNotes('');
    setShowForm(false);
  };

  const upcomingAppointments = medicalAppointments
    .filter(a => !a.completed)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const pastAppointments = medicalAppointments
    .filter(a => a.completed)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const formatDate = (date: string) => {
    return new Date(date + 'T12:00:00').toLocaleDateString('es-MX', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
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
        Nueva cita médica
      </button>

      {/* Form */}
      {showForm && (
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Nombre del doctor
              </label>
              <input
                type="text"
                value={doctor}
                onChange={(e) => setDoctor(e.target.value)}
                className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
                placeholder="Dr. García"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Especialidad
              </label>
              <select
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
              >
                {SPECIALTIES.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Fecha
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Hora
                </label>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Notas (opcional)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none"
                placeholder="Llevar estudios, preguntar sobre..."
                rows={2}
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
                Guardar cita
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Upcoming Appointments */}
      {upcomingAppointments.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-gray-400 px-2">Próximas citas</h3>
          {upcomingAppointments.map(appointment => (
            <div
              key={appointment.id}
              className="bg-gray-800/50 backdrop-blur-xl rounded-xl p-4 border border-gray-700/50"
            >
              <div className="flex items-start gap-3">
                <button
                  onClick={() => toggleMedicalAppointment(appointment.id)}
                  className="mt-1 w-5 h-5 rounded-full border-2 border-gray-500 hover:border-green-500 transition-all flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🏥</span>
                    <p className="text-white font-medium">{appointment.doctor}</p>
                  </div>
                  <p className="text-sm text-violet-400">{appointment.specialty}</p>
                  <p className="text-sm text-gray-400 mt-1">
                    📅 {formatDate(appointment.date)} a las {appointment.time}
                  </p>
                  {appointment.notes && (
                    <p className="text-sm text-gray-500 mt-2 bg-gray-700/30 rounded-lg p-2">
                      📝 {appointment.notes}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => deleteMedicalAppointment(appointment.id)}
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

      {/* Past Appointments (History) */}
      {pastAppointments.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-gray-400 px-2">Historial de citas</h3>
          {pastAppointments.map(appointment => (
            <div
              key={appointment.id}
              className="bg-gray-800/30 backdrop-blur-xl rounded-xl p-4 border border-gray-700/30"
            >
              <div className="flex items-start gap-3">
                <button
                  onClick={() => toggleMedicalAppointment(appointment.id)}
                  className="mt-1 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0"
                >
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </button>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-400">{appointment.doctor}</p>
                  <p className="text-sm text-gray-500">{appointment.specialty}</p>
                  <p className="text-xs text-gray-600 mt-1">
                    {formatDate(appointment.date)}
                  </p>
                  {appointment.notes && (
                    <p className="text-sm text-gray-600 mt-1">📝 {appointment.notes}</p>
                  )}
                </div>
                <button
                  onClick={() => deleteMedicalAppointment(appointment.id)}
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

      {medicalAppointments.length === 0 && (
        <div className="text-center py-12">
          <span className="text-4xl">🏥</span>
          <p className="text-gray-400 mt-2">No tienes citas médicas</p>
          <p className="text-gray-500 text-sm">Agenda tu próxima cita para llevar un historial</p>
        </div>
      )}
    </div>
  );
}
