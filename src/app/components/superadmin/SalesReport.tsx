import React, { useState } from 'react';
import {
  FileText,
  TrendingUp,
  DollarSign,
  Users,
  Calendar,
  Download,
  Filter,
  Search,
} from 'lucide-react';
import { StatsCard } from '../dashboard/StatsCard';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import { Avatar, AvatarFallback } from '../ui/avatar';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

export const SalesReport: React.FC = () => {
  const [dateRange, setDateRange] = useState('30days');
  const [selectedSales, setSelectedSales] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data - Sales Performance
  const salesPerformance = [
    {
      id: '1',
      name: 'Budi Santoso',
      avatar: 'BS',
      submissions: 45,
      approved: 38,
      rejected: 4,
      pending: 3,
      revenue: 15200000,
      conversionRate: 84.4,
      avgResponseTime: '2.3 hours',
      trend: 'up',
    },
    {
      id: '2',
      name: 'Siti Aminah',
      avatar: 'SA',
      submissions: 52,
      approved: 41,
      rejected: 6,
      pending: 5,
      revenue: 18900000,
      conversionRate: 78.8,
      avgResponseTime: '3.1 hours',
      trend: 'up',
    },
    {
      id: '3',
      name: 'Ahmad Rifai',
      avatar: 'AR',
      submissions: 38,
      approved: 30,
      rejected: 5,
      pending: 3,
      revenue: 12600000,
      conversionRate: 78.9,
      avgResponseTime: '2.8 hours',
      trend: 'down',
    },
    {
      id: '4',
      name: 'Dewi Lestari',
      avatar: 'DL',
      submissions: 41,
      approved: 35,
      rejected: 3,
      pending: 3,
      revenue: 14800000,
      conversionRate: 85.4,
      avgResponseTime: '2.1 hours',
      trend: 'up',
    },
  ];

  // Mock data - Revenue trend
  const revenueTrend = [
    { month: 'Jan', revenue: 45000000, submissions: 120 },
    { month: 'Feb', revenue: 52000000, submissions: 145 },
    { month: 'Mar', revenue: 48000000, submissions: 132 },
    { month: 'Apr', revenue: 61000000, submissions: 168 },
    { month: 'May', revenue: 58000000, submissions: 156 },
    { month: 'Jun', revenue: 67000000, submissions: 182 },
  ];

  // Mock data - Package distribution
  const packageDistribution = [
    { name: '10Mbps', value: 45, color: '#3b82f6' },
    { name: '20Mbps', value: 78, color: '#10b981' },
    { name: '50Mbps', value: 112, color: '#f59e0b' },
    { name: '100Mbps', value: 56, color: '#ef4444' },
  ];

  // Mock data - Daily submissions trend
  const dailySubmissions = [
    { day: 'Mon', submissions: 12, approved: 10, rejected: 2 },
    { day: 'Tue', submissions: 19, approved: 16, rejected: 3 },
    { day: 'Wed', submissions: 15, approved: 13, rejected: 2 },
    { day: 'Thu', submissions: 25, approved: 21, rejected: 4 },
    { day: 'Fri', submissions: 22, approved: 19, rejected: 3 },
    { day: 'Sat', submissions: 18, approved: 15, rejected: 3 },
    { day: 'Sun', submissions: 20, approved: 17, rejected: 3 },
  ];

  // Calculate totals
  const totalSubmissions = salesPerformance.reduce((sum, s) => sum + s.submissions, 0);
  const totalApproved = salesPerformance.reduce((sum, s) => sum + s.approved, 0);
  const totalRevenue = salesPerformance.reduce((sum, s) => sum + s.revenue, 0);
  const avgConversionRate = (
    salesPerformance.reduce((sum, s) => sum + s.conversionRate, 0) /
    salesPerformance.length
  ).toFixed(1);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getTrendIcon = (trend: string) => {
    return trend === 'up' ? (
      <TrendingUp className="w-4 h-4" style={{ color: '#10b981' }} />
    ) : (
      <TrendingUp className="w-4 h-4 rotate-180" style={{ color: '#ef4444' }} />
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2" style={{ color: '#1f2937' }}>
            Laporan Penjualan
          </h1>
          <p style={{ color: '#6b7280' }}>
            Analisis dan performa penjualan komprehensif
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">7 Hari Terakhir</SelectItem>
              <SelectItem value="30days">30 Hari Terakhir</SelectItem>
              <SelectItem value="90days">90 Hari Terakhir</SelectItem>
              <SelectItem value="1year">Tahun Lalu</SelectItem>
            </SelectContent>
          </Select>
          <Button className="text-white" style={{ backgroundColor: '#10b981' }}>
            <Download className="w-4 h-4 mr-2" />
            Ekspor PDF
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          label="Total Pengajuan"
          value={totalSubmissions}
          change="+18% dari bulan lalu"
          trend="up"
          icon={FileText}
          color="#667eea"
        />
        <StatsCard
          label="Pengajuan Disetujui"
          value={totalApproved}
          change="+12% dari bulan lalu"
          trend="up"
          icon={TrendingUp}
          color="#10b981"
        />
        <StatsCard
          label="Total Pendapatan"
          value={formatCurrency(totalRevenue)}
          change="+24% dari bulan lalu"
          trend="up"
          icon={DollarSign}
          color="#f59e0b"
        />
        <StatsCard
          label="Rata-rata Konversi"
          value={`${avgConversionRate}%`}
          change="+3.2% dari bulan lalu"
          trend="up"
          icon={Users}
          color="#3b82f6"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Tren Pendapatan (6 Bulan)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  formatter={(value: any) =>
                    typeof value === 'number' && value > 1000000
                      ? formatCurrency(value)
                      : value
                  }
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={{ fill: '#10b981', r: 5 }}
                  name="Pendapatan"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Package Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Distribusi Paket</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={packageDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {packageDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Daily Submissions */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Pengajuan Harian (7 Hari Terakhir)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dailySubmissions}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Legend />
                <Bar dataKey="approved" fill="#10b981" name="Disetujui" />
                <Bar dataKey="rejected" fill="#ef4444" name="Ditolak" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Sales Performance Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Performa Penjualan</CardTitle>
            <div className="flex items-center space-x-3">
              <div className="relative w-64">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4"
                  style={{ color: '#6b7280' }}
                />
                <Input
                  type="text"
                  placeholder="Cari sales..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedSales} onValueChange={setSelectedSales}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Sales</SelectItem>
                  <SelectItem value="top">Performa Terbaik</SelectItem>
                  <SelectItem value="low">Perlu Peningkatan</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Sales Person</TableHead>
                <TableHead className="text-center">Pengajuan</TableHead>
                <TableHead className="text-center">Disetujui</TableHead>
                <TableHead className="text-center">Ditolak</TableHead>
                <TableHead className="text-center">Menunggu</TableHead>
                <TableHead className="text-right">Pendapatan</TableHead>
                <TableHead className="text-center">Konversi</TableHead>
                <TableHead className="text-center">Rata-rata Respon</TableHead>
                <TableHead className="text-center">Tren</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {salesPerformance
                .filter((sales) =>
                  sales.name.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map((sales) => (
                  <TableRow key={sales.id} className="hover:bg-gray-50">
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <Avatar className="w-10 h-10">
                          <AvatarFallback
                            style={{ backgroundColor: '#667eea', color: 'white' }}
                          >
                            {sales.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p style={{ color: '#1f2937' }}>{sales.name}</p>
                          <p className="text-xs" style={{ color: '#6b7280' }}>
                            ID: {sales.id}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge
                        style={{
                          backgroundColor: '#667eea20',
                          color: '#667eea',
                        }}
                      >
                        {sales.submissions}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge
                        style={{
                          backgroundColor: '#10b98120',
                          color: '#10b981',
                        }}
                      >
                        {sales.approved}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge
                        style={{
                          backgroundColor: '#ef444420',
                          color: '#ef4444',
                        }}
                      >
                        {sales.rejected}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge
                        style={{
                          backgroundColor: '#f59e0b20',
                          color: '#f59e0b',
                        }}
                      >
                        {sales.pending}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right" style={{ color: '#1f2937' }}>
                      {formatCurrency(sales.revenue)}
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex flex-col items-center">
                        <span style={{ color: '#1f2937' }}>
                          {sales.conversionRate}%
                        </span>
                        <div className="w-full max-w-[80px] bg-gray-200 rounded-full h-1.5 mt-1">
                          <div
                            className="h-1.5 rounded-full"
                            style={{
                              width: `${sales.conversionRate}%`,
                              backgroundColor:
                                sales.conversionRate >= 80
                                  ? '#10b981'
                                  : sales.conversionRate >= 60
                                    ? '#f59e0b'
                                    : '#ef4444',
                            }}
                          ></div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center" style={{ color: '#6b7280' }}>
                      {sales.avgResponseTime}
                    </TableCell>
                    <TableCell className="text-center">
                      {getTrendIcon(sales.trend)}
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Additional Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Performers */}
        <Card>
          <CardHeader>
            <CardTitle>🏆 Performa Terbaik</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {salesPerformance
              .sort((a, b) => b.conversionRate - a.conversionRate)
              .slice(0, 3)
              .map((sales, index) => (
                <div
                  key={sales.id}
                  className="flex items-center justify-between p-3 rounded-lg"
                  style={{ backgroundColor: '#f9fafb' }}
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
                      style={{
                        backgroundColor:
                          index === 0
                            ? '#f59e0b'
                            : index === 1
                              ? '#d1d5db'
                              : '#a87b50',
                        color: 'white',
                      }}
                    >
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-sm" style={{ color: '#1f2937' }}>
                        {sales.name}
                      </p>
                      <p className="text-xs" style={{ color: '#6b7280' }}>
                        {sales.conversionRate}% konversi
                      </p>
                    </div>
                  </div>
                  <Badge
                    style={{
                      backgroundColor: '#10b98120',
                      color: '#10b981',
                    }}
                  >
                    {sales.approved}
                  </Badge>
                </div>
              ))}
          </CardContent>
        </Card>

        {/* Revenue Leaders */}
        <Card>
          <CardHeader>
            <CardTitle>💰 Pemimpin Pendapatan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {salesPerformance
              .sort((a, b) => b.revenue - a.revenue)
              .slice(0, 3)
              .map((sales, index) => (
                <div
                  key={sales.id}
                  className="flex items-center justify-between p-3 rounded-lg"
                  style={{ backgroundColor: '#f9fafb' }}
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
                      style={{
                        backgroundColor: '#10b981',
                        color: 'white',
                      }}
                    >
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-sm" style={{ color: '#1f2937' }}>
                        {sales.name}
                      </p>
                      <p className="text-xs" style={{ color: '#6b7280' }}>
                        {formatCurrency(sales.revenue)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card>
          <CardHeader>
            <CardTitle>📊 Statistik Cepat</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: '#f9fafb' }}>
              <span className="text-sm" style={{ color: '#6b7280' }}>
                Tim Sales Aktif
              </span>
              <span style={{ color: '#1f2937' }}>{salesPerformance.length}</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: '#f9fafb' }}>
              <span className="text-sm" style={{ color: '#6b7280' }}>
                Rata-rata Pengajuan/Orang
              </span>
              <span style={{ color: '#1f2937' }}>
                {(totalSubmissions / salesPerformance.length).toFixed(1)}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: '#f9fafb' }}>
              <span className="text-sm" style={{ color: '#6b7280' }}>
                Rata-rata Pendapatan/Orang
              </span>
              <span style={{ color: '#1f2937' }}>
                {formatCurrency(totalRevenue / salesPerformance.length)}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: '#f9fafb' }}>
              <span className="text-sm" style={{ color: '#6b7280' }}>
                Tingkat Konversi Terbaik
              </span>
              <span style={{ color: '#10b981' }}>
                {Math.max(...salesPerformance.map((s) => s.conversionRate))}%
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
