import React from 'react';
import { ClipboardList, CheckCircle, Server, AlertTriangle } from 'lucide-react';
import { StatsCard } from '../dashboard/StatsCard';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';

interface AdminDashboardProps {
  onNavigate: (path: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigate }) => {
  const pendingValidations = [
    {
      id: 'SLS-20240109-00001',
      customer: 'Ahmad Suryanto',
      package: '50Mbps',
      location: 'Kepanjen, Malang',
      submittedAt: '2 hours ago',
      priority: 'high',
    },
    {
      id: 'SLS-20240109-00002',
      customer: 'Siti Rahmawati',
      package: '20Mbps',
      location: 'Singosari, Malang',
      submittedAt: '3 hours ago',
      priority: 'medium',
    },
    {
      id: 'SLS-20240109-00003',
      customer: 'Budi Santoso',
      package: '100Mbps',
      location: 'Lawang, Malang',
      submittedAt: '4 hours ago',
      priority: 'low',
    },
  ];

  const getPriorityColor = (priority: string) => {
    const colors: Record<string, string> = {
      high: '#ef4444',
      medium: '#f59e0b',
      low: '#3b82f6',
    };
    return colors[priority] || '#6b7280';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl mb-2" style={{ color: '#1f2937' }}>
          Dashboard Provisioning Admin
        </h1>
        <p style={{ color: '#6b7280' }}>
          Kelola validasi dan provisioning BFASS
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          label="Validasi Menunggu"
          value={23}
          change="5 prioritas tinggi"
          trend="neutral"
          icon={ClipboardList}
          color="#f59e0b"
        />
        <StatsCard
          label="Terprovisi Hari Ini"
          value={12}
          change="+3 dari kemarin"
          trend="up"
          icon={CheckCircle}
          color="#10b981"
        />
        <StatsCard
          label="Akun BFASS Aktif"
          value={1247}
          change="98% uptime"
          trend="up"
          icon={Server}
          color="#667eea"
        />
        <StatsCard
          label="Gagal Provisioning"
          value={3}
          change="Butuh perhatian"
          trend="down"
          icon={AlertTriangle}
          color="#ef4444"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Validation Queue */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Antrian Validasi</CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onNavigate('/validation')}
                >
                  Lihat Semua
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {pendingValidations.map((item) => (
                <div
                  key={item.id}
                  className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => onNavigate(`/validation/${item.id}`)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-mono text-sm" style={{ color: '#667eea' }}>
                          {item.id}
                        </span>
                        <Badge
                          style={{
                            backgroundColor: `${getPriorityColor(item.priority)}20`,
                            color: getPriorityColor(item.priority),
                          }}
                        >
                          {item.priority}
                        </Badge>
                      </div>
                      <h4 style={{ color: '#1f2937' }}>{item.customer}</h4>
                    </div>
                    <Avatar className="w-10 h-10">
                      <AvatarFallback style={{ backgroundColor: '#667eea', color: 'white' }}>
                        {item.customer
                          .split(' ')
                          .map((n) => n[0])
                          .join('')
                          .toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <p style={{ color: '#6b7280' }}>Package:</p>
                      <p style={{ color: '#1f2937' }}>{item.package}</p>
                    </div>
                    <div>
                      <p style={{ color: '#6b7280' }}>Location:</p>
                      <p style={{ color: '#1f2937' }}>{item.location}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <p className="text-sm" style={{ color: '#6b7280' }}>
                      Diajukan: {item.submittedAt}
                    </p>
                    <div className="space-x-2">
                      <Button size="sm" variant="outline">
                        Lihat Cepat
                      </Button>
                      <Button
                        size="sm"
                        className="text-white"
                        style={{ backgroundColor: '#667eea' }}
                      >
                        Validasi
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* BFASS Server Status */}
          <Card>
            <CardHeader>
              <CardTitle>BFASS Server Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { name: 'Malang-NAS-01', load: 65, status: 'healthy' },
                { name: 'Malang-NAS-02', load: 78, status: 'healthy' },
                { name: 'Malang-NAS-03', load: 92, status: 'warning' },
              ].map((server) => (
                <div key={server.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm" style={{ color: '#1f2937' }}>
                      {server.name}
                    </span>
                    <Badge
                      style={{
                        backgroundColor:
                          server.status === 'healthy' ? '#10b98120' : '#f59e0b20',
                        color: server.status === 'healthy' ? '#10b981' : '#f59e0b',
                      }}
                    >
                      {server.load}%
                    </Badge>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all"
                      style={{
                        width: `${server.load}%`,
                        backgroundColor:
                          server.status === 'healthy' ? '#10b981' : '#f59e0b',
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Aksi Cepat</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                className="w-full justify-start"
                variant="outline"
                onClick={() => onNavigate('/provisioning/new')}
              >
                <Server className="w-4 h-4 mr-2" />
                Buat Akun BFASS
              </Button>
              <Button
                className="w-full justify-start"
                variant="outline"
                onClick={() => onNavigate('/validation')}
              >
                <ClipboardList className="w-4 h-4 mr-2" />
                Antrian Validasi
              </Button>
              <Button
                className="w-full justify-start"
                variant="outline"
                onClick={() => onNavigate('/provisioning')}
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Manajemen BFASS
              </Button>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card>
            <CardHeader>
              <CardTitle>Aktivitas Terbaru</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  {
                    action: 'Validated',
                    item: 'SLS-20240109-00005',
                    user: 'You',
                    time: '10 min ago',
                  },
                  {
                    action: 'Provisioned',
                    item: 'BFASS-00234',
                    user: 'You',
                    time: '25 min ago',
                  },
                  {
                    action: 'Rejected',
                    item: 'SLS-20240109-00004',
                    user: 'You',
                    time: '1 hour ago',
                  },
                ].map((activity, index) => (
                  <div key={index} className="flex items-start space-x-2 text-sm">
                    <div className="w-2 h-2 rounded-full mt-1.5" style={{ backgroundColor: '#667eea' }}></div>
                    <div className="flex-1">
                      <p style={{ color: '#1f2937' }}>
                        <span style={{ color: '#667eea' }}>{activity.action}</span>{' '}
                        {activity.item}
                      </p>
                      <p className="text-xs" style={{ color: '#6b7280' }}>
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
