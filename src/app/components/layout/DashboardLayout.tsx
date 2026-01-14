import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  FileText,
  Users,
  Settings,
  LogOut,
  Bell,
  Search,
  Menu,
  X,
  Wifi,
  ClipboardList,
  CheckCircle,
  Wrench,
  BarChart3,
  User,
  AlertTriangle,
} from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Avatar, AvatarFallback } from '../ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { Badge } from '../ui/badge';

interface MenuItem {
  label: string;
  icon: React.ReactNode;
  path: string;
  badge?: number;
  roles: string[];
}

interface DashboardLayoutProps {
  children: React.ReactNode;
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  currentPath,
  onNavigate,
}) => {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems: MenuItem[] = [
    {
      label: 'Dashboard',
      icon: <LayoutDashboard className="w-5 h-5" />,
      path: '/dashboard',
      roles: ['sales', 'admin', 'teknisi', 'superadmin'],
    },
    {
      label: 'Pengajuan',
      icon: <FileText className="w-5 h-5" />,
      path: '/submissions',
      roles: ['sales', 'superadmin'],
    },
    {
      label: 'Antrian Validasi',
      icon: <ClipboardList className="w-5 h-5" />,
      path: '/validation',
      badge: 5,
      roles: ['admin', 'superadmin'],
    },
    {
      label: 'Provisioning',
      icon: <CheckCircle className="w-5 h-5" />,
      path: '/provisioning',
      roles: ['admin', 'superadmin'],
    },
    {
      label: 'Laporan Gangguan',
      icon: <AlertTriangle className="w-5 h-5" />,
      path: '/maintenance',
      roles: ['admin', 'superadmin'],
    },
    {
      label: 'Tugas Saya',
      icon: <Wrench className="w-5 h-5" />,
      path: '/tasks',
      badge: 3,
      roles: ['teknisi', 'superadmin'],
    },
    {
      label: 'Laporan Sales',
      icon: <BarChart3 className="w-5 h-5" />,
      path: '/sales-report',
      roles: ['admin', 'superadmin'],
    },
    {
      label: 'Laporan',
      icon: <BarChart3 className="w-5 h-5" />,
      path: '/reports',
      roles: ['sales', 'admin'],
    },
    {
      label: 'Pengguna',
      icon: <Users className="w-5 h-5" />,
      path: '/users',
      roles: ['superadmin'],
    },
    {
      label: 'Pengaturan',
      icon: <Settings className="w-5 h-5" />,
      path: '/settings',
      roles: ['sales', 'admin', 'teknisi', 'superadmin'],
    },
  ];

  const visibleMenuItems = menuItems.filter((item) =>
    item.roles.includes(user?.role || '')
  );

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getRoleBadgeColor = (role: string) => {
    const colors: Record<string, string> = {
      sales: '#3b82f6',
      admin: '#10b981',
      teknisi: '#f59e0b',
      superadmin: '#ef4444',
    };
    return colors[role] || '#6b7280';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navbar */}
      <div className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 z-30">
        <div className="h-full px-4 flex items-center justify-between">
          {/* Left - Logo & Menu Toggle */}
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>

            <div className="flex items-center">
              <img
                src="/logo-fibermedia.png"
                alt="Fibermedia Play"
                className="h-10 object-contain"
              />
            </div>
          </div>

          {/* Center - Search (hidden on mobile) */}
          <div className="hidden md:block flex-1 max-w-md mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Cari..."
                className="pl-10 h-10"
              />
            </div>
          </div>

          {/* Right - Notifications & User */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center space-x-3 h-10">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback style={{ backgroundColor: '#667eea', color: 'white' }}>
                      {getInitials(user?.name || '')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="hidden sm:block text-left">
                    <p className="text-sm" style={{ color: '#1f2937' }}>
                      {user?.name}
                    </p>
                    <p className="text-xs" style={{ color: '#6b7280' }}>
                      {user?.role}
                    </p>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Akun Saya</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => onNavigate('/profile')}>
                  <User className="mr-2 h-4 w-4" />
                  Profil
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onNavigate('/settings')}>
                  <Settings className="mr-2 h-4 w-4" />
                  Pengaturan
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-red-600">
                  <LogOut className="mr-2 h-4 w-4" />
                  Keluar
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed top-16 left-0 bottom-0 w-64 bg-white border-r border-gray-200 z-20 transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div className="h-full overflow-y-auto p-4">
          <nav className="space-y-1">
            {visibleMenuItems.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => {
                    onNavigate(item.path);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${isActive
                    ? 'text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  style={
                    isActive
                      ? { backgroundColor: '#667eea' }
                      : {}
                  }
                >
                  <div className="flex items-center space-x-3">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <Badge
                      className="h-5 px-2"
                      style={{
                        backgroundColor: isActive ? 'white' : '#ef4444',
                        color: isActive ? '#667eea' : 'white',
                      }}
                    >
                      {item.badge}
                    </Badge>
                  )}
                </button>
              );
            })}
          </nav>

          {/* User Role Badge */}
          <div className="mt-8 p-4 rounded-lg" style={{ backgroundColor: '#f9fafb' }}>
            <p className="text-xs mb-2" style={{ color: '#6b7280' }}>
              Peran Saat Ini
            </p>
            <Badge
              className="text-white"
              style={{ backgroundColor: getRoleBadgeColor(user?.role || '') }}
            >
              {user?.role?.toUpperCase()}
            </Badge>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:ml-64 pt-16 min-h-screen">
        <div className="p-6">{children}</div>
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-10 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};