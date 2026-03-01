// Centralized storage layer - easy to migrate to database later
import { 
  User, 
  Transaction, 
  SavingsGoal, 
  Reminder, 
  CalendarEvent, 
  MedicalAppointment 
} from './types';

const STORAGE_KEYS = {
  USER: 'cdv_user',
  TRANSACTIONS: 'cdv_transactions',
  SAVINGS_GOALS: 'cdv_savings_goals',
  REMINDERS: 'cdv_reminders',
  EVENTS: 'cdv_events',
  MEDICAL_APPOINTMENTS: 'cdv_medical_appointments',
} as const;

// Generic storage helpers
function getItem<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function setItem<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Storage error:', error);
  }
}

// User
export const userStorage = {
  get: (): User | null => getItem(STORAGE_KEYS.USER, null),
  set: (user: User) => setItem(STORAGE_KEYS.USER, user),
  clear: () => localStorage.removeItem(STORAGE_KEYS.USER),
};

// Transactions
export const transactionStorage = {
  getAll: (): Transaction[] => getItem(STORAGE_KEYS.TRANSACTIONS, []),
  save: (transactions: Transaction[]) => setItem(STORAGE_KEYS.TRANSACTIONS, transactions),
  add: (transaction: Transaction) => {
    const transactions = transactionStorage.getAll();
    transactions.push(transaction);
    transactionStorage.save(transactions);
  },
  update: (id: string, updates: Partial<Transaction>) => {
    const transactions = transactionStorage.getAll();
    const index = transactions.findIndex(t => t.id === id);
    if (index !== -1) {
      transactions[index] = { ...transactions[index], ...updates };
      transactionStorage.save(transactions);
    }
  },
  delete: (id: string) => {
    const transactions = transactionStorage.getAll().filter(t => t.id !== id);
    transactionStorage.save(transactions);
  },
};

// Savings Goals
export const savingsStorage = {
  getAll: (): SavingsGoal[] => getItem(STORAGE_KEYS.SAVINGS_GOALS, []),
  save: (goals: SavingsGoal[]) => setItem(STORAGE_KEYS.SAVINGS_GOALS, goals),
  add: (goal: SavingsGoal) => {
    const goals = savingsStorage.getAll();
    goals.push(goal);
    savingsStorage.save(goals);
  },
  update: (id: string, updates: Partial<SavingsGoal>) => {
    const goals = savingsStorage.getAll();
    const index = goals.findIndex(g => g.id === id);
    if (index !== -1) {
      goals[index] = { ...goals[index], ...updates };
      savingsStorage.save(goals);
    }
  },
  delete: (id: string) => {
    const goals = savingsStorage.getAll().filter(g => g.id !== id);
    savingsStorage.save(goals);
  },
};

// Reminders
export const reminderStorage = {
  getAll: (): Reminder[] => getItem(STORAGE_KEYS.REMINDERS, []),
  save: (reminders: Reminder[]) => setItem(STORAGE_KEYS.REMINDERS, reminders),
  add: (reminder: Reminder) => {
    const reminders = reminderStorage.getAll();
    reminders.push(reminder);
    reminderStorage.save(reminders);
  },
  update: (id: string, updates: Partial<Reminder>) => {
    const reminders = reminderStorage.getAll();
    const index = reminders.findIndex(r => r.id === id);
    if (index !== -1) {
      reminders[index] = { ...reminders[index], ...updates };
      reminderStorage.save(reminders);
    }
  },
  delete: (id: string) => {
    const reminders = reminderStorage.getAll().filter(r => r.id !== id);
    reminderStorage.save(reminders);
  },
};

// Calendar Events
export const eventStorage = {
  getAll: (): CalendarEvent[] => getItem(STORAGE_KEYS.EVENTS, []),
  save: (events: CalendarEvent[]) => setItem(STORAGE_KEYS.EVENTS, events),
  add: (event: CalendarEvent) => {
    const events = eventStorage.getAll();
    events.push(event);
    eventStorage.save(events);
  },
  update: (id: string, updates: Partial<CalendarEvent>) => {
    const events = eventStorage.getAll();
    const index = events.findIndex(e => e.id === id);
    if (index !== -1) {
      events[index] = { ...events[index], ...updates };
      eventStorage.save(events);
    }
  },
  delete: (id: string) => {
    const events = eventStorage.getAll().filter(e => e.id !== id);
    eventStorage.save(events);
  },
};

// Medical Appointments
export const medicalStorage = {
  getAll: (): MedicalAppointment[] => getItem(STORAGE_KEYS.MEDICAL_APPOINTMENTS, []),
  save: (appointments: MedicalAppointment[]) => setItem(STORAGE_KEYS.MEDICAL_APPOINTMENTS, appointments),
  add: (appointment: MedicalAppointment) => {
    const appointments = medicalStorage.getAll();
    appointments.push(appointment);
    medicalStorage.save(appointments);
  },
  update: (id: string, updates: Partial<MedicalAppointment>) => {
    const appointments = medicalStorage.getAll();
    const index = appointments.findIndex(a => a.id === id);
    if (index !== -1) {
      appointments[index] = { ...appointments[index], ...updates };
      medicalStorage.save(appointments);
    }
  },
  delete: (id: string) => {
    const appointments = medicalStorage.getAll().filter(a => a.id !== id);
    medicalStorage.save(appointments);
  },
};

// Clear all data
export const clearAllData = () => {
  Object.values(STORAGE_KEYS).forEach(key => {
    localStorage.removeItem(key);
  });
};

// Generate unique ID
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};
