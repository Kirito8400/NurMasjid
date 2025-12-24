
import React from 'react';
import { LayoutDashboard, Users, HeartHandshake, Banknote, Briefcase, Settings } from 'lucide-react';
import { Member, Donation, SalaryRecord, AppNotification } from './types';

export const COLORS = {
  primary: '#065f46',
  secondary: '#b45309',
  accent: '#10b981',
  background: '#f8fafc',
};

export const NAVIGATION = [
  { name: 'Dashboard', icon: <LayoutDashboard size={20} />, id: 'dashboard' },
  { name: 'Members', icon: <Users size={20} />, id: 'members' },
  { name: 'Donations', icon: <HeartHandshake size={20} />, id: 'donations' },
  { name: 'Finance', icon: <Banknote size={20} />, id: 'finance' },
  { name: 'Salary', icon: <Briefcase size={20} />, id: 'salary' },
  { name: 'Settings', icon: <Settings size={20} />, id: 'settings' },
];

export const MOCK_MEMBERS: Member[] = [
  { id: '1', name: 'Ahmed Khan', phone: '+1234567890', address: '123 Islamic Way', status: 'ACTIVE', totalContributed: 5200, joinDate: '2023-01-15', email: 'ahmed@example.com' },
  { id: '2', name: 'Zaid Ali', phone: '+1234567891', address: '456 Peace St', status: 'ACTIVE', totalContributed: 1200, joinDate: '2023-03-20', email: 'zaid@example.com' },
  { id: '3', name: 'Omar Farooq', phone: '+1234567892', address: '789 Faith Ave', status: 'INACTIVE', totalContributed: 300, joinDate: '2023-06-10', email: 'omar@example.com' },
  { id: '4', name: 'Mustafa Hassan', phone: '+1234567893', address: '101 Mosque Rd', status: 'ACTIVE', totalContributed: 8500, joinDate: '2022-11-05', email: 'mustafa@example.com' },
];

export const MOCK_CHART_DATA = [
  { month: 'Jan', income: 4500, expense: 3200 },
  { month: 'Feb', income: 5200, expense: 3100 },
  { month: 'Mar', income: 6100, expense: 4000 },
  { month: 'Apr', income: 8000, expense: 4500 },
  { month: 'May', income: 5500, expense: 4200 },
  { month: 'Jun', income: 7200, expense: 3800 },
];

export const MOCK_DONATIONS: Donation[] = [
  { id: 'd1', donorName: 'Ahmed Khan', amount: 500, category: 'ZAKAT', date: '2023-10-25', type: 'ONE-TIME', paymentMethod: 'ONLINE' },
  { id: 'd2', donorName: 'Anonymous', amount: 50, category: 'SADAQAH', date: '2023-10-24', type: 'ONE-TIME', paymentMethod: 'OFFLINE' },
  { id: 'd3', donorName: 'Zaid Ali', amount: 200, category: 'GENERAL', date: '2023-10-23', type: 'MONTHLY', paymentMethod: 'ONLINE' },
  { id: 'd4', donorName: 'Fatima Zahra', amount: 1000, category: 'CONSTRUCTION', date: '2023-10-22', type: 'ONE-TIME', paymentMethod: 'ONLINE' },
];

export const MOCK_SALARIES: SalaryRecord[] = [
  { id: 's1', employeeName: 'Imam Abdullah', month: 'October 2023', amount: 3500, status: 'PAID', paymentDate: '2023-10-01', role: 'Head Imam' },
  { id: 's2', employeeName: 'Muezzin Bilal', month: 'October 2023', amount: 2000, status: 'UNPAID', role: 'Muezzin' },
  { id: 's3', employeeName: 'Carefaker Rashid', month: 'October 2023', amount: 1500, status: 'PAID', paymentDate: '2023-10-02', role: 'Maintenance' },
];

export const MOCK_NOTIFICATIONS: AppNotification[] = [
  { id: 'n1', title: 'Low Balance Alert', message: 'Main account balance is below $1,000.', type: 'WARNING', time: '10 mins ago', isRead: false },
  { id: 'n2', title: 'Salary Reminder', message: 'Muezzin salary for October is still pending.', type: 'INFO', time: '1 hour ago', isRead: false },
  { id: 'n3', title: 'New Donation', message: 'A new donation of $1,000 received for Construction.', type: 'SUCCESS', time: '3 hours ago', isRead: true },
];
