// Types for Control de Vida

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  provider: 'email' | 'google' | 'github';
  activeModules: ModuleType[];
  createdAt: string;
}

export type ModuleType = 'personal' | 'work' | 'health';

// Personal Module Types
export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: TransactionCategory;
  description: string;
  date: string;
}

export type TransactionCategory = 
  | 'comida' 
  | 'transporte' 
  | 'entretenimiento' 
  | 'salud' 
  | 'gym' 
  | 'hobbies' 
  | 'trabajo'
  | 'otros';

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline?: string;
  createdAt: string;
}

export interface Reminder {
  id: string;
  title: string;
  description?: string;
  dateTime: string;
  completed: boolean;
  notified: boolean;
}

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  date: string;
  time?: string;
  type: 'event' | 'appointment' | 'reminder';
}

export interface MedicalAppointment {
  id: string;
  doctor: string;
  specialty: string;
  date: string;
  time: string;
  notes?: string;
  completed: boolean;
}

// App State
export interface AppState {
  user: User | null;
  transactions: Transaction[];
  savingsGoals: SavingsGoal[];
  reminders: Reminder[];
  events: CalendarEvent[];
  medicalAppointments: MedicalAppointment[];
}
