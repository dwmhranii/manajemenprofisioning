import React from 'react';
import {
  Users,
  FileText,
  TrendingUp,
  Server,
  DollarSign,
  AlertCircle,
  Activity,
  CheckCircle,
} from 'lucide-react';
import { StatsCard } from '../dashboard/StatsCard';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface SuperadminDashboardProps {
  onNavigate: (path: string) => void;
}

export const SuperadminDashboard: React.FC<SuperadminDashboardProps> = ({
  onNavigate,
}) => {
  // Mock data - Overall performance
  const overallPerformance = [
    { month: 'Jan', submissions: 120, revenue: 45000000, users: 580 },
    { month: 'Feb', submissions: 145, revenue: 52000000, users: 642 },
    { month: 'Mar', submissions: 132, revenue: 48000000, users: 687 },
    { month: 'Apr', submissions: 168, revenue: 61000000, users: 745 },
    { month: 'May', submissions: 156, revenue: 58000000, users: 812 },
    { month: 'Jun', submissions: 182, revenue: 67000000, users: 891 },
  ];

  // Mock data - Department performance
  const departmentStats = [
    { name: 'Sales', count: 12, active: 11, performance: 92 },
    { name: 'Admin Provisioning', count: 5, active: 5, performance: 98 },
    { name: 'Teknisi', count: 18, active: 16, performance: 89 },
  ];

  // Mock data - System health
  const systemHealth = [
    { name: 'API Server', status: 'healthy', uptime: 99.8, responseTime: 45 },
    { name: 'Database', status: 'healthy', uptime: 99.9, responseTime: 12 },
    { name: 'BFASS Server 1', status: 'healthy', uptime: 99.7, responseTime: 28 },
    { name: 'BFASS Server 2', status: 'warning', uptime: 98.2, responseTime: 89 },
    { name: 'Storage', status: 'healthy', uptime: 99.9, responseTime: 15 },
  ];

  // Mock data - Recent activities
  const recentActivities = [
    {
      user: 'Budi Santoso',
      role: 'sales',
      action: 'Created submission',
      target: '#SLS-20240109-00026',
      time: '5 min ago',
    },
    {
      user: 'Siti Aminah',
      role: 'admin',
      action: 'Approved submission',
      target: '#SLS-20240109-00025',
      time: '12 min ago',
    },
    {
      user: 'Ahmad Rifai',
      role: 'teknisi',
      action: 'Completed installation',
      target: '#TSK-20240109-004',
      time: '25 min ago',
    },
    {
      user: 'Dewi Lestari',
      role: 'sales',
      action: 'Updated customer data',
      target: '#SLS-20240109-00024',
      time: '1 hour ago',
    },
  ];

  const getRoleColor = (role: string) => {
    const colors: Record<string, string> = {
      sales: '#3b82f6',
      admin: '#10b981',
      teknisi: '#f59e0b',
      superadmin: '#ef4444',
    };
    return colors[role] || '#6b7280';
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      healthy: '#10b981',
      warning: '#f59e0b',
      critical: '#ef4444',
    };
    return colors[status] || '#6b7280';
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2" style={{ color: '#1f2937' }}>
            Dashboard Superadmin
          </h1>
          <p style={{ color: '#6b7280' }}>
            Ringkasan sistem dan manajemen lengkap
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            onClick={() => onNavigate('/sales-report')}
          >
            📊 Laporan Penjualan
          </Button>
          <Button
            className="text-white"
            style={{ backgroundColor: '#667eea' }}
            onClick={() => onNavigate('/users')}
          >
            <Users className="w-4 h-4 mr-2" />
            Kelola Pengguna
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          label="Total Pengguna"
          value={891}
          change="+79 bulan ini"
          trend="up"
          icon={Users}
          color="#667eea"
        />
        <StatsCard
          label="Total Pengajuan"
          value={182}
          change="+26 dari bulan lalu"
          trend="up"
          icon={FileText}
          color="#3b82f6"
        />
        <StatsCard
          label="Pendapatan Bulanan"
          value={formatCurrency(67000000)}
          change="+15.5% pertumbuhan"
          trend="up"
          icon={DollarSign}
          color="#10b981"
        />
        <StatsCard
          label="Kesehatan Sistem"
          value="99.5%"
          change="Semua sistem operasional"
          trend="up"
          icon={Activity}
          color="#f59e0b"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card
          className="cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => onNavigate('/sales-report')}
        >
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: '#667eea20' }}
              >
                <TrendingUp className="w-6 h-6" style={{ color: '#667eea' }} />
              </div>
              <div>
                <h3 style={{ color: '#1f2937' }}>Analisis Penjualan</h3>
                <p className="text-sm" style={{ color: '#6b7280' }}>
                  Lihat laporan rinci
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => onNavigate('/users')}
        >
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: '#10b98120' }}
              >
                <Users className="w-6 h-6" style={{ color: '#10b981' }} />
              </div>
              <div>
                <h3 style={{ color: '#1f2937' }}>Manajemen Pengguna</h3>
                <p className="text-sm" style={{ color: '#6b7280' }}>
                  Kelola semua pengguna
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => onNavigate('/settings')}
        >
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: '#f59e0b20' }}
              >
                <Server className="w-6 h-6" style={{ color: '#f59e0b' }} />
              </div>
              <div>
                <h3 style={{ color: '#1f2937' }}>Pengaturan Sistem</h3>
                <p className="text-sm" style={{ color: '#6b7280' }}>
                  Konfigurasi sistem
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Overall Performance Trend */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Performa Keseluruhan (6 Bulan)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={overallPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis yAxisId="left" stroke="#6b7280" />
                <YAxis yAxisId="right" orientation="right" stroke="#6b7280" />
                <Tooltip
                  formatter={(value: any, name: string) => {
                    if (name === 'revenue') return formatCurrency(value);
                    return value;
                  }}
                />
                <Legend />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="submissions"
                  stroke="#667eea"
                  strokeWidth={2}
                  dot={{ fill: '#667eea', r: 4 }}
                  name="Pengajuan"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="users"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ fill: '#10b981', r: 4 }}
                  name="Total Pengguna"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Department Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Performa Departemen</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={departmentStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#667eea" name="Total Staf" />
                <Bar dataKey="active" fill="#10b981" name="Staf Aktif" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* System Health */}
        <Card>
          <CardHeader>
            <CardTitle>Status Kesehatan Sistem</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {systemHealth.map((system, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 rounded-lg"
                style={{ backgroundColor: '#f9fafb' }}
              >
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="text-sm" style={{ color: '#1f2937' }}>
                      {system.name}
                    </h4>
                    <Badge
                      style={{
                        backgroundColor: `${getStatusColor(system.status)}20`,
                        color: getStatusColor(system.status),
                      }}
                    >
                      {system.status}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-4 text-xs" style={{ color: '#6b7280' }}>
                    <span>Uptime: {system.uptime}%</span>
                    <span>Response: {system.responseTime}ms</span>
                  </div>
                </div>
                {system.status === 'healthy' ? (
                  <CheckCircle className="w-5 h-5" style={{ color: '#10b981' }} />
                ) : (
                  <AlertCircle className="w-5 h-5" style={{ color: '#f59e0b' }} />
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Aktivitas Terbaru</CardTitle>
            <Button variant="outline" size="sm">
              Lihat Semua
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentActivities.map((activity, index) => (
              <div
                key={index}
                className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div
                  className="w-2 h-2 rounded-full mt-2"
                  style={{ backgroundColor: getRoleColor(activity.role) }}
                ></div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span style={{ color: '#1f2937' }}>{activity.user}</span>
                    <Badge
                      style={{
                        backgroundColor: `${getRoleColor(activity.role)}20`,
                        color: getRoleColor(activity.role),
                      }}
                    >
                      {activity.role}
                    </Badge>
                  </div>
                  <p className="text-sm mt-1" style={{ color: '#6b7280' }}>
                    {activity.action}{' '}
                    <span style={{ color: '#667eea' }}>{activity.target}</span>
                  </p>
                  <p className="text-xs mt-1" style={{ color: '#9ca3af' }}>
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
