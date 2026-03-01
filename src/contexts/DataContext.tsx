'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  Transaction, 
  SavingsGoal, 
  Reminder, 
  CalendarEvent, 
  MedicalAppointment 
} from '@/lib/types';
import {
  transactionStorage,
  savingsStorage,
  reminderStorage,
  eventStorage,
  medicalStorage,
  generateId,
} from '@/lib/storage';

interface DataContextType {
  // Transactions
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  
  // Savings Goals
  savingsGoals: SavingsGoal[];
  addSavingsGoal: (goal: Omit<SavingsGoal, 'id' | 'createdAt'>) => void;
  updateSavingsGoal: (id: string, amount: number) => void;
  deleteSavingsGoal: (id: string) => void;
  
  // Reminders
  reminders: Reminder[];
  addReminder: (reminder: Omit<Reminder, 'id' | 'completed' | 'notified'>) => void;
  toggleReminder: (id: string) => void;
  deleteReminder: (id: string) => void;
  
  // Calendar Events
  events: CalendarEvent[];
  addEvent: (event: Omit<CalendarEvent, 'id'>) => void;
  deleteEvent: (id: string) => void;
  
  // Medical Appointments
  medicalAppointments: MedicalAppointment[];
  addMedicalAppointment: (appointment: Omit<MedicalAppointment, 'id' | 'completed'>) => void;
  toggleMedicalAppointment: (id: string) => void;
  deleteMedicalAppointment: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>([]);
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [medicalAppointments, setMedicalAppointments] = useState<MedicalAppointment[]>([]);

  // Load data on mount
  useEffect(() => {
    setTransactions(transactionStorage.getAll());
    setSavingsGoals(savingsStorage.getAll());
    setReminders(reminderStorage.getAll());
    setEvents(eventStorage.getAll());
    setMedicalAppointments(medicalStorage.getAll());
  }, []);

  // Transactions
  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction = { ...transaction, id: generateId() };
    const updated = [...transactions, newTransaction];
    setTransactions(updated);
    transactionStorage.save(updated);
  };

  const deleteTransaction = (id: string) => {
    const updated = transactions.filter(t => t.id !== id);
    setTransactions(updated);
    transactionStorage.save(updated);
  };

  // Savings Goals
  const addSavingsGoal = (goal: Omit<SavingsGoal, 'id' | 'createdAt'>) => {
    const newGoal = { 
      ...goal, 
      id: generateId(), 
      createdAt: new Date().toISOString() 
    };
    const updated = [...savingsGoals, newGoal];
    setSavingsGoals(updated);
    savingsStorage.save(updated);
  };

  const updateSavingsGoal = (id: string, amount: number) => {
    const updated = savingsGoals.map(g => 
      g.id === id ? { ...g, currentAmount: g.currentAmount + amount } : g
    );
    setSavingsGoals(updated);
    savingsStorage.save(updated);
  };

  const deleteSavingsGoal = (id: string) => {
    const updated = savingsGoals.filter(g => g.id !== id);
    setSavingsGoals(updated);
    savingsStorage.save(updated);
  };

  // Reminders
  const addReminder = (reminder: Omit<Reminder, 'id' | 'completed' | 'notified'>) => {
    const newReminder = { 
      ...reminder, 
      id: generateId(), 
      completed: false, 
      notified: false 
    };
    const updated = [...reminders, newReminder];
    setReminders(updated);
    reminderStorage.save(updated);
  };

  const toggleReminder = (id: string) => {
    const updated = reminders.map(r => 
      r.id === id ? { ...r, completed: !r.completed } : r
    );
    setReminders(updated);
    reminderStorage.save(updated);
  };

  const deleteReminder = (id: string) => {
    const updated = reminders.filter(r => r.id !== id);
    setReminders(updated);
    reminderStorage.save(updated);
  };

  // Calendar Events
  const addEvent = (event: Omit<CalendarEvent, 'id'>) => {
    const newEvent = { ...event, id: generateId() };
    const updated = [...events, newEvent];
    setEvents(updated);
    eventStorage.save(updated);
  };

  const deleteEvent = (id: string) => {
    const updated = events.filter(e => e.id !== id);
    setEvents(updated);
    eventStorage.save(updated);
  };

  // Medical Appointments
  const addMedicalAppointment = (appointment: Omit<MedicalAppointment, 'id' | 'completed'>) => {
    const newAppointment = { ...appointment, id: generateId(), completed: false };
    const updated = [...medicalAppointments, newAppointment];
    setMedicalAppointments(updated);
    medicalStorage.save(updated);
  };

  const toggleMedicalAppointment = (id: string) => {
    const updated = medicalAppointments.map(a => 
      a.id === id ? { ...a, completed: !a.completed } : a
    );
    setMedicalAppointments(updated);
    medicalStorage.save(updated);
  };

  const deleteMedicalAppointment = (id: string) => {
    const updated = medicalAppointments.filter(a => a.id !== id);
    setMedicalAppointments(updated);
    medicalStorage.save(updated);
  };

  return (
    <DataContext.Provider value={{
      transactions,
      addTransaction,
      deleteTransaction,
      savingsGoals,
      addSavingsGoal,
      updateSavingsGoal,
      deleteSavingsGoal,
      reminders,
      addReminder,
      toggleReminder,
      deleteReminder,
      events,
      addEvent,
      deleteEvent,
      medicalAppointments,
      addMedicalAppointment,
      toggleMedicalAppointment,
      deleteMedicalAppointment,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
