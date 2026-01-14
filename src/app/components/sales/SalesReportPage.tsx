import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Calendar, Download, TrendingUp, Users, FileText, DollarSign, BarChart3 } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '../ui/select';

export const SalesReportPage: React.FC = () => {
    const [dateRange, setDateRange] = useState<'week' | 'month' | 'year'>('month');

    // Mock data for Sales Performance
    const performanceData = [
        { name: 'Minggu 1', pengajuan: 25, disetujui: 20, ditolak: 5 },
        { name: 'Minggu 2', pengajuan: 30, disetujui: 25, ditolak: 5 },
        { name: 'Minggu 3', pengajuan: 35, disetujui: 30, ditolak: 5 },
        { name: 'Minggu 4', pengajuan: 28, disetujui: 23, ditolak: 5 },
    ];

    const packageData = [
        { name: '20Mbps', value: 45, color: '#10b981' },
        { name: '50Mbps', value: 80, color: '#667eea' },
        { name: '100Mbps', value: 35, color: '#f59e0b' },
        { name: 'Gaming Pro', value: 15, color: '#ef4444' },
    ];

    const dailySubmissions = [
        { day: 'Sen', count: 12 },
        { day: 'Sel', count: 19 },
        { day: 'Rab', count: 15 },
        { day: 'Kam', count: 22 },
        { day: 'Jum', count: 18 },
        { day: 'Sab', count: 8 },
        { day: 'Min', count: 5 },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold" style={{ color: '#1f2937' }}>Laporan Penjualan</h1>
                    <p style={{ color: '#6b7280' }}>Ringkasan performa penjualan Anda</p>
                </div>
                <div className="flex items-center gap-2">
                    <Select value={dateRange} onValueChange={(val: 'week' | 'month' | 'year') => setDateRange(val)}>
                        <SelectTrigger className="w-40">
                            <Calendar className="w-4 h-4 mr-2" />
                            <SelectValue placeholder="Periode" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="week">Minggu Ini</SelectItem>
                            <SelectItem value="month">Bulan Ini</SelectItem>
                            <SelectItem value="year">Tahun Ini</SelectItem>
                        </SelectContent>
                    </Select>
                    <Button variant="outline">
                        <Download className="w-4 h-4 mr-2" />
                        Ekspor
                    </Button>
                </div>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                    <CardContent className="p-4 flex items-center space-x-4">
                        <div className="p-3 rounded-full" style={{ backgroundColor: '#667eea20' }}>
                            <FileText className="w-6 h-6" style={{ color: '#667eea' }} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Total Pengajuan</p>
                            <p className="text-2xl font-bold">118</p>
                            <Badge className="text-xs bg-green-100 text-green-700">+12%</Badge>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center space-x-4">
                        <div className="p-3 rounded-full" style={{ backgroundColor: '#10b98120' }}>
                            <TrendingUp className="w-6 h-6" style={{ color: '#10b981' }} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Tingkat Disetujui</p>
                            <p className="text-2xl font-bold">83%</p>
                            <Badge className="text-xs bg-green-100 text-green-700">+5%</Badge>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center space-x-4">
                        <div className="p-3 rounded-full" style={{ backgroundColor: '#f59e0b20' }}>
                            <Users className="w-6 h-6" style={{ color: '#f59e0b' }} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Pelanggan Baru</p>
                            <p className="text-2xl font-bold">98</p>
                            <Badge className="text-xs bg-green-100 text-green-700">+8%</Badge>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center space-x-4">
                        <div className="p-3 rounded-full" style={{ backgroundColor: '#ef444420' }}>
                            <DollarSign className="w-6 h-6" style={{ color: '#ef4444' }} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Est. Pendapatan</p>
                            <p className="text-2xl font-bold">Rp 12.5jt</p>
                            <Badge className="text-xs bg-green-100 text-green-700">+15%</Badge>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Performance Trend */}
                <Card>
                    <CardHeader>
                        <CardTitle>Tren Pengajuan per Minggu</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={280}>
                            <BarChart data={performanceData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                <XAxis dataKey="name" stroke="#6b7280" />
                                <YAxis stroke="#6b7280" />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="pengajuan" name="Pengajuan" fill="#667eea" />
                                <Bar dataKey="disetujui" name="Disetujui" fill="#10b981" />
                                <Bar dataKey="ditolak" name="Ditolak" fill="#ef4444" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Package Distribution */}
                <Card>
                    <CardHeader>
                        <CardTitle>Distribusi Paket Terjual</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={280}>
                            <PieChart>
                                <Pie
                                    data={packageData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                    outerRadius={100}
                                    dataKey="value"
                                >
                                    {packageData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>

            {/* Daily Submissions */}
            <Card>
                <CardHeader>
                    <CardTitle>Pengajuan Harian (Minggu Ini)</CardTitle>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={200}>
                        <LineChart data={dailySubmissions}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                            <XAxis dataKey="day" stroke="#6b7280" />
                            <YAxis stroke="#6b7280" />
                            <Tooltip />
                            <Line type="monotone" dataKey="count" name="Pengajuan" stroke="#667eea" strokeWidth={2} dot={{ fill: '#667eea', r: 5 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </div>
    );
};
