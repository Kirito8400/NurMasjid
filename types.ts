
export type Role = 'ADMIN' | 'COMMITTEE' | 'MEMBER';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

export interface Member {
  id: string;
  name: string;
  phone: string;
  address: string;
  status: 'ACTIVE' | 'INACTIVE';
  totalContributed: number;
  joinDate: string;
  email?: string;
}

export interface Donation {
  id: string;
  donorId?: string;
  donorName: string;
  amount: number;
  category: 'ZAKAT' | 'SADAQAH' | 'GENERAL' | 'CONSTRUCTION';
  date: string;
  type: 'ONE-TIME' | 'MONTHLY';
  paymentMethod: 'ONLINE' | 'OFFLINE';
}

export interface Transaction {
  id: string;
  type: 'INCOME' | 'EXPENSE';
  category: string;
  amount: number;
  date: string;
  description: string;
  status: 'COMPLETED' | 'PENDING';
}

export interface SalaryRecord {
  id: string;
  employeeName: string;
  month: string;
  amount: number;
  status: 'PAID' | 'UNPAID';
  paymentDate?: string;
  role: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'INFO' | 'WARNING' | 'SUCCESS';
  time: string;
  isRead: boolean;
}
