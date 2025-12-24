
import React from 'react';
import { LayoutDashboard, Users, HeartHandshake, Banknote, Briefcase, Settings, LogOut } from 'lucide-react';

export const COLORS = {
  primary: '#065f46', // Emerald 800
  secondary: '#b45309', // Amber 700
  accent: '#10b981', // Emerald 500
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

export const MOCK_MEMBERS = [
  { id: '1', name: 'Ahmed Khan', phone: '+1234567890', address: '123 Islamic Way', status: 'ACTIVE', totalContributed: 5200, joinDate: '2023-01-15' },
  { id: '2', name: 'Zaid Ali', phone: '+1234567891', address: '456 Peace St', status: 'ACTIVE', totalContributed: 1200, joinDate: '2023-03-20' },
  { id: '3', name: 'Omar Farooq', phone: '+1234567892', address: '789 Faith Ave', status: 'INACTIVE', totalContributed: 300, joinDate: '2023-06-10' },
];

export const MOCK_CHART_DATA = [
  { month: 'Jan', income: 4500, expense: 3200 },
  { month: 'Feb', income: 5200, expense: 3100 },
  { month: 'Mar', income: 6100, expense: 4000 },
  { month: 'Apr', income: 8000, expense: 4500 },
  { month: 'May', income: 5500, expense: 4200 },
  { month: 'Jun', income: 7200, expense: 3800 },
];
