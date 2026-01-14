import React, { useState } from 'react';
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import {
  Server,
  Plus,
  Search,
  Play,
  Pause,
  Trash2,
  Edit,
  Eye,
  Download,
  Activity,
  Database,
} from 'lucide-react';
import { toast } from 'sonner';

export const ProvisioningManagement: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [serverFilter, setServerFilter] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<any>(null);

  const bfassAccounts = [
    {
      id: 'BFASS-001',
      username: 'ahmad_suryanto',
      submissionId: 'SLS-20240109-00001',
      customer: 'Ahmad Suryanto',
      nasServer: 'Malang-NAS-01',
      ipPool: '10.10.100.0/24',
      serviceType: 'PPPOE',
      bandwidth: '50/50 Mbps',
      status: 'active',
      createdBy: 'Admin 1',
      createdAt: '09 Jan 2024, 10:30',
      lastActivity: '2 hours ago',
    },
    {
      id: 'BFASS-002',
      username: 'siti_rahmawati',
      submissionId: 'SLS-20240109-00002',
      customer: 'Siti Rahmawati',
      nasServer: 'Malang-NAS-02',
      ipPool: '10.10.101.0/24',
      serviceType: 'PPPOE',
      bandwidth: '20/20 Mbps',
      status: 'active',
      createdBy: 'Admin 2',
      createdAt: '09 Jan 2024, 11:15',
      lastActivity: '1 hour ago',
    },
    {
      id: 'BFASS-003',
      username: 'budi_santoso',
      submissionId: 'SLS-20240108-00025',
      customer: 'Budi Santoso',
      nasServer: 'Malang-NAS-01',
      ipPool: '10.10.100.0/24',
      serviceType: 'PPPOE',
      bandwidth: '100/100 Mbps',
      status: 'suspended',
      createdBy: 'Admin 1',
      createdAt: '08 Jan 2024, 14:20',
      lastActivity: '5 hours ago',
    },
    {
      id: 'BFASS-004',
      username: 'dewi_lestari',
      submissionId: 'SLS-20240108-00024',
      customer: 'Dewi Lestari',
      nasServer: 'Malang-NAS-03',
      ipPool: '10.10.102.0/24',
      serviceType: 'Static IP',
      bandwidth: '50/50 Mbps',
      status: 'active',
      createdBy: 'Admin 3',
      createdAt: '08 Jan 2024, 16:45',
      lastActivity: '30 min ago',
    },
  ];

  const nasServers = [
    { name: 'Malang-NAS-01', load: 65, status: 'healthy', accounts: 245 },
    { name: 'Malang-NAS-02', load: 78, status: 'healthy', accounts: 312 },
    { name: 'Malang-NAS-03', load: 92, status: 'warning', accounts: 378 },
  ];

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { label: string; color: string }> = {
      active: { label: 'Active', color: '#10b981' },
      suspended: { label: 'Suspended', color: '#f59e0b' },
      terminated: { label: 'Terminated', color: '#ef4444' },
    };

    const config = statusConfig[status] || { label: status, color: '#6b7280' };

    return (
      <Badge style={{ backgroundColor: `${config.color}20`, color: config.color }}>
        {config.label}
      </Badge>
    );
  };

  const getServerStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      healthy: '#10b981',
      warning: '#f59e0b',
      critical: '#ef4444',
    };
    return colors[status] || '#6b7280';
  };

  const filteredAccounts = bfassAccounts.filter((acc) => {
    const matchesStatus = statusFilter === 'all' || acc.status === statusFilter;
    const matchesServer = serverFilter === 'all' || acc.nasServer === serverFilter;
    const matchesSearch =
      acc.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      acc.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      acc.id.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesStatus && matchesServer && matchesSearch;
  });

  const stats = {
    total: bfassAccounts.length,
    active: bfassAccounts.filter((a) => a.status === 'active').length,
    suspended: bfassAccounts.filter((a) => a.status === 'suspended').length,
    terminated: bfassAccounts.filter((a) => a.status === 'terminated').length,
  };

  const handleSuspend = (id: string) => {
    toast.warning('Account Suspended', {
      description: `${id} has been suspended.`,
    });
  };

  const handleResume = (id: string) => {
    toast.success('Account Resumed', {
      description: `${id} is now active.`,
    });
  };

  const handleDelete = (id: string) => {
    toast.error('Account Deleted', {
      description: `${id} has been deleted.`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2" style={{ color: '#1f2937' }}>
            Manajemen Provisioning
          </h1>
          <p style={{ color: '#6b7280' }}>
            Kelola akun BFASS dan infrastruktur server
          </p>
        </div>
        <Button
          className="text-white"
          style={{ backgroundColor: '#667eea' }}
          onClick={() => setShowCreateModal(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Buat Akun BFASS
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm" style={{ color: '#6b7280' }}>
                  Total Akun
                </p>
                <p className="text-2xl mt-1" style={{ color: '#667eea' }}>
                  {stats.total}
                </p>
              </div>
              <Database className="w-8 h-8" style={{ color: '#667eea', opacity: 0.3 }} />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm" style={{ color: '#6b7280' }}>
                  Aktif
                </p>
                <p className="text-2xl mt-1" style={{ color: '#10b981' }}>
                  {stats.active}
                </p>
              </div>
              <Activity className="w-8 h-8" style={{ color: '#10b981', opacity: 0.3 }} />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm" style={{ color: '#6b7280' }}>
                  Ditangguhkan
                </p>
                <p className="text-2xl mt-1" style={{ color: '#f59e0b' }}>
                  {stats.suspended}
                </p>
              </div>
              <Pause className="w-8 h-8" style={{ color: '#f59e0b', opacity: 0.3 }} />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm" style={{ color: '#6b7280' }}>
                  Dihentikan
                </p>
                <p className="text-2xl mt-1" style={{ color: '#ef4444' }}>
                  {stats.terminated}
                </p>
              </div>
              <Trash2 className="w-8 h-8" style={{ color: '#ef4444', opacity: 0.3 }} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* NAS Servers Status */}
      <Card>
        <CardHeader>
          <CardTitle>NAS Servers Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {nasServers.map((server, index) => (
              <div
                key={index}
                className="border rounded-lg p-4"
                style={{ backgroundColor: '#f9fafb' }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <Server className="w-5 h-5" style={{ color: '#667eea' }} />
                    <h4 style={{ color: '#1f2937' }}>{server.name}</h4>
                  </div>
                  <Badge
                    style={{
                      backgroundColor: `${getServerStatusColor(server.status)}20`,
                      color: getServerStatusColor(server.status),
                    }}
                  >
                    {server.status}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span style={{ color: '#6b7280' }}>Load</span>
                    <span style={{ color: '#1f2937' }}>{server.load}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all"
                      style={{
                        width: `${server.load}%`,
                        backgroundColor: getServerStatusColor(server.status),
                      }}
                    ></div>
                  </div>
                  <div className="flex items-center justify-between text-sm pt-2">
                    <span style={{ color: '#6b7280' }}>Active Accounts</span>
                    <span style={{ color: '#1f2937' }}>{server.accounts}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4"
                style={{ color: '#6b7280' }}
              />
              <Input
                type="text"
                placeholder="Cari akun..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Status</SelectItem>
                <SelectItem value="active">Aktif</SelectItem>
                <SelectItem value="suspended">Ditangguhkan</SelectItem>
                <SelectItem value="terminated">Dihentikan</SelectItem>
              </SelectContent>
            </Select>
            <Select value={serverFilter} onValueChange={setServerFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Server</SelectItem>
                <SelectItem value="Malang-NAS-01">Malang-NAS-01</SelectItem>
                <SelectItem value="Malang-NAS-02">Malang-NAS-02</SelectItem>
                <SelectItem value="Malang-NAS-03">Malang-NAS-03</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Ekspor
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* BFASS Accounts Table */}
      <Card>
        <CardHeader>
          <CardTitle>BFASS Accounts ({filteredAccounts.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID Akun</TableHead>
                <TableHead>Username</TableHead>
                <TableHead>Pelanggan</TableHead>
                <TableHead>Server NAS</TableHead>
                <TableHead>Bandwidth</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Dibuat Oleh</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAccounts.map((account) => (
                <TableRow key={account.id} className="hover:bg-gray-50">
                  <TableCell className="font-mono text-sm" style={{ color: '#667eea' }}>
                    {account.id}
                  </TableCell>
                  <TableCell style={{ color: '#1f2937' }}>{account.username}</TableCell>
                  <TableCell>
                    <div>
                      <p style={{ color: '#1f2937' }}>{account.customer}</p>
                      <p className="text-xs" style={{ color: '#6b7280' }}>
                        {account.submissionId}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p style={{ color: '#1f2937' }}>{account.nasServer}</p>
                      <p className="text-xs" style={{ color: '#6b7280' }}>
                        {account.serviceType}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell style={{ color: '#1f2937' }}>{account.bandwidth}</TableCell>
                  <TableCell>{getStatusBadge(account.status)}</TableCell>
                  <TableCell>
                    <div>
                      <p style={{ color: '#1f2937' }}>{account.createdBy}</p>
                      <p className="text-xs" style={{ color: '#6b7280' }}>
                        {account.createdAt}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setSelectedAccount(account)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      {account.status === 'active' ? (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleSuspend(account.id)}
                        >
                          <Pause className="w-4 h-4" />
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleResume(account.id)}
                        >
                          <Play className="w-4 h-4" />
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDelete(account.id)}
                      >
                        <Trash2 className="w-4 h-4" style={{ color: '#ef4444' }} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Create BFASS Account Modal */}
      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Buat Akun BFASS</DialogTitle>
            <DialogDescription>
              Buat akun BFASS baru untuk pelanggan yang sudah diprovisi
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>ID Pengajuan</Label>
              <Input placeholder="SLS-20240109-00001" />
            </div>
            <div className="space-y-2">
              <Label>Username</Label>
              <Input placeholder="customer_name" />
            </div>
            <div className="space-y-2">
              <Label>Kata Sandi</Label>
              <div className="flex space-x-2">
                <Input type="password" placeholder="Otomatis dibuat" />
                <Button variant="outline">Generate</Button>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Server NAS</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih server" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="nas1">Malang-NAS-01 (65% load)</SelectItem>
                  <SelectItem value="nas2">Malang-NAS-02 (78% load)</SelectItem>
                  <SelectItem value="nas3">Malang-NAS-03 (92% load)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Tipe Layanan</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih tipe" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pppoe">PPPOE</SelectItem>
                  <SelectItem value="static">Static IP</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateModal(false)}>
              Batal
            </Button>
            <Button
              className="text-white"
              style={{ backgroundColor: '#667eea' }}
              onClick={() => {
                toast.success('Akun BFASS Dibuat');
                setShowCreateModal(false);
              }}
            >
              Buat Akun
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Account Detail Modal */}
      <Dialog open={!!selectedAccount} onOpenChange={() => setSelectedAccount(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Account Details</DialogTitle>
            <DialogDescription>{selectedAccount?.id}</DialogDescription>
          </DialogHeader>
          {selectedAccount && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm mb-1" style={{ color: '#6b7280' }}>
                  Username
                </p>
                <p style={{ color: '#1f2937' }}>{selectedAccount.username}</p>
              </div>
              <div>
                <p className="text-sm mb-1" style={{ color: '#6b7280' }}>
                  Customer
                </p>
                <p style={{ color: '#1f2937' }}>{selectedAccount.customer}</p>
              </div>
              <div>
                <p className="text-sm mb-1" style={{ color: '#6b7280' }}>
                  NAS Server
                </p>
                <p style={{ color: '#1f2937' }}>{selectedAccount.nasServer}</p>
              </div>
              <div>
                <p className="text-sm mb-1" style={{ color: '#6b7280' }}>
                  IP Pool
                </p>
                <p style={{ color: '#1f2937' }}>{selectedAccount.ipPool}</p>
              </div>
              <div>
                <p className="text-sm mb-1" style={{ color: '#6b7280' }}>
                  Service Type
                </p>
                <p style={{ color: '#1f2937' }}>{selectedAccount.serviceType}</p>
              </div>
              <div>
                <p className="text-sm mb-1" style={{ color: '#6b7280' }}>
                  Bandwidth
                </p>
                <p style={{ color: '#1f2937' }}>{selectedAccount.bandwidth}</p>
              </div>
              <div>
                <p className="text-sm mb-1" style={{ color: '#6b7280' }}>
                  Status
                </p>
                {getStatusBadge(selectedAccount.status)}
              </div>
              <div>
                <p className="text-sm mb-1" style={{ color: '#6b7280' }}>
                  Created By
                </p>
                <p style={{ color: '#1f2937' }}>{selectedAccount.createdBy}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
