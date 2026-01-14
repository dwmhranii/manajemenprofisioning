import React, { useState } from 'react';
import { FileText, Clock, CheckCircle, TrendingUp, Plus, Search } from 'lucide-react';
import { StatsCard } from '../dashboard/StatsCard';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { MoreVertical, Eye, Edit, Trash2 } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface SalesDashboardProps {
  onNavigate: (path: string) => void;
}

export const SalesDashboard: React.FC<SalesDashboardProps> = ({ onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  // Mock data for charts
  const trendData = [
    { name: 'Mon', submissions: 12 },
    { name: 'Tue', submissions: 19 },
    { name: 'Wed', submissions: 15 },
    { name: 'Thu', submissions: 25 },
    { name: 'Fri', submissions: 22 },
    { name: 'Sat', submissions: 18 },
    { name: 'Sun', submissions: 20 },
  ];

  const statusData = [
    { name: 'Menunggu', value: 23, color: '#f59e0b' },
    { name: 'Disetujui', value: 45, color: '#10b981' },
    { name: 'Ditolak', value: 8, color: '#ef4444' },
    { name: 'Selesai', value: 34, color: '#667eea' },
  ];

  // Mock recent submissions
  const recentSubmissions = [
    {
      id: 'SLS-20240109-00001',
      customer: 'Ahmad Suryanto',
      ktp: '3201012345678901',
      package: '50Mbps',
      status: 'pending_validation',
      date: '09 Jan 2024, 14:30',
    },
    {
      id: 'SLS-20240109-00002',
      customer: 'Siti Rahmawati',
      ktp: '3201019876543210',
      package: '20Mbps',
      status: 'approved',
      date: '09 Jan 2024, 13:15',
    },
    {
      id: 'SLS-20240109-00003',
      customer: 'Budi Santoso',
      ktp: '3201011122334455',
      package: '100Mbps',
      status: 'in_review',
      date: '09 Jan 2024, 11:45',
    },
    {
      id: 'SLS-20240108-00025',
      customer: 'Dewi Lestari',
      ktp: '3201015566778899',
      package: '50Mbps',
      status: 'provisioned',
      date: '08 Jan 2024, 16:20',
    },
    {
      id: 'SLS-20240108-00024',
      customer: 'Agus Wijaya',
      ktp: '3201014433221100',
      package: '20Mbps',
      status: 'rejected',
      date: '08 Jan 2024, 15:00',
    },
  ];

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { label: string; color: string }> = {
      pending_validation: { label: 'Menunggu Validasi', color: '#f59e0b' },
      in_review: { label: 'Sedang Ditinjau', color: '#3b82f6' },
      approved: { label: 'Disetujui', color: '#10b981' },
      rejected: { label: 'Ditolak', color: '#ef4444' },
      provisioned: { label: 'Terprovisi', color: '#667eea' },
      completed: { label: 'Selesai', color: '#10b981' },
    };

    const config = statusConfig[status] || { label: status, color: '#6b7280' };

    return (
      <Badge style={{ backgroundColor: `${config.color}20`, color: config.color }}>
        {config.label}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl mb-2" style={{ color: '#1f2937' }}>
            Dashboard Penjualan
          </h1>
          <p style={{ color: '#6b7280' }}>
            Selamat datang kembali! Berikut ringkasan hari ini.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {/* Global Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Cari pelanggan, ID..."
              className="pl-10 w-48 sm:w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button
            onClick={() => onNavigate('/submissions/new')}
            className="text-white"
            style={{ backgroundColor: '#667eea' }}
          >
            <Plus className="w-4 h-4 mr-2" />
            Pengajuan Baru
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          label="Total Pengajuan"
          value={245}
          change="+12% dari bulan lalu"
          trend="up"
          icon={FileText}
          color="#667eea"
        />
        <StatsCard
          label="Menunggu Persetujuan"
          value={23}
          change="Menunggu validasi"
          trend="neutral"
          icon={Clock}
          color="#f59e0b"
        />
        <StatsCard
          label="Disetujui"
          value={189}
          change="+8% minggu ini"
          trend="up"
          icon={CheckCircle}
          color="#10b981"
        />
        <StatsCard
          label="Tingkat Konversi"
          value="68%"
          change="+5% peningkatan"
          trend="up"
          icon={TrendingUp}
          color="#3b82f6"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Line Chart - Submission Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Tren Pengajuan (7 Hari)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="submissions"
                  name="Pengajuan"
                  stroke="#667eea"
                  strokeWidth={2}
                  dot={{ fill: '#667eea', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Pie Chart - Status Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Distribusi Status</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Submissions Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Pengajuan Terbaru</CardTitle>
            <Button variant="outline" onClick={() => onNavigate('/submissions')}>
              Lihat Semua
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>No. Pengajuan</TableHead>
                <TableHead>Nama Pelanggan</TableHead>
                <TableHead>KTP</TableHead>
                <TableHead>Paket</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Tanggal</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentSubmissions.map((submission) => (
                <TableRow key={submission.id} className="hover:bg-gray-50">
                  <TableCell className="font-medium">{submission.id}</TableCell>
                  <TableCell>{submission.customer}</TableCell>
                  <TableCell className="font-mono text-sm">{submission.ktp}</TableCell>
                  <TableCell>{submission.package}</TableCell>
                  <TableCell>{getStatusBadge(submission.status)}</TableCell>
                  <TableCell className="text-sm" style={{ color: '#6b7280' }}>
                    {submission.date}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="w-4 h-4 mr-2" />
                          Lihat Detail
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Hapus
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};
