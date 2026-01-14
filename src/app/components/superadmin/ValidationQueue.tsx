import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Avatar, AvatarFallback } from '../ui/avatar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import {
  Search,
  Filter,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  User,
  MapPin,
  FileText,
  Download,
  AlertCircle,
} from 'lucide-react';
import { toast } from 'sonner';

export const ValidationQueue: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState('all');
  const [adminFilter, setAdminFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubmission, setSelectedSubmission] = useState<any>(null);

  const submissions = [
    {
      id: 'SLS-20240109-00001',
      customer: 'Ahmad Suryanto',
      ktp: '3201012345678901',
      phone: '081234567890',
      package: '50Mbps',
      location: 'Kepanjen, Malang',
      status: 'pending_validation',
      priority: 'high',
      submittedBy: 'Budi Santoso',
      submittedAt: '2 hours ago',
      assignedTo: null,
      validatedBy: null,
    },
    {
      id: 'SLS-20240109-00002',
      customer: 'Siti Rahmawati',
      ktp: '3201019876543210',
      phone: '081234567891',
      package: '20Mbps',
      location: 'Singosari, Malang',
      status: 'in_review',
      priority: 'medium',
      submittedBy: 'Siti Aminah',
      submittedAt: '3 hours ago',
      assignedTo: 'Admin 1',
      validatedBy: null,
    },
    {
      id: 'SLS-20240109-00003',
      customer: 'Budi Santoso',
      ktp: '3201011122334455',
      phone: '081234567892',
      package: '100Mbps',
      location: 'Lawang, Malang',
      status: 'approved',
      priority: 'low',
      submittedBy: 'Ahmad Rifai',
      submittedAt: '4 hours ago',
      assignedTo: 'Admin 2',
      validatedBy: 'Admin 2',
    },
    {
      id: 'SLS-20240108-00025',
      customer: 'Dewi Lestari',
      ktp: '3201015566778899',
      phone: '081234567893',
      package: '50Mbps',
      location: 'Kepanjen, Malang',
      status: 'rejected',
      priority: 'medium',
      submittedBy: 'Dewi Lestari',
      submittedAt: '5 hours ago',
      assignedTo: 'Admin 1',
      validatedBy: 'Admin 1',
    },
  ];

  const admins = [
    { id: '1', name: 'Admin 1', pending: 5, approved: 45, rejected: 8 },
    { id: '2', name: 'Admin 2', pending: 3, approved: 52, rejected: 6 },
    { id: '3', name: 'Admin 3', pending: 2, approved: 38, rejected: 5 },
  ];

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { label: string; color: string }> = {
      pending_validation: { label: 'Pending', color: '#f59e0b' },
      in_review: { label: 'In Review', color: '#3b82f6' },
      approved: { label: 'Approved', color: '#10b981' },
      rejected: { label: 'Rejected', color: '#ef4444' },
    };

    const config = statusConfig[status] || { label: status, color: '#6b7280' };

    return (
      <Badge style={{ backgroundColor: `${config.color}20`, color: config.color }}>
        {config.label}
      </Badge>
    );
  };

  const getPriorityColor = (priority: string) => {
    const colors: Record<string, string> = {
      high: '#ef4444',
      medium: '#f59e0b',
      low: '#3b82f6',
    };
    return colors[priority] || '#6b7280';
  };

  const handleApprove = (id: string) => {
    toast.success('Submission Approved', {
      description: `${id} has been approved successfully.`,
    });
  };

  const handleReject = (id: string) => {
    toast.error('Submission Rejected', {
      description: `${id} has been rejected.`,
    });
  };

  const filteredSubmissions = submissions.filter((sub) => {
    const matchesStatus = statusFilter === 'all' || sub.status === statusFilter;
    const matchesAdmin =
      adminFilter === 'all' ||
      sub.assignedTo === adminFilter ||
      (adminFilter === 'unassigned' && !sub.assignedTo);
    const matchesSearch =
      sub.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.id.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesStatus && matchesAdmin && matchesSearch;
  });

  const stats = {
    pending: submissions.filter((s) => s.status === 'pending_validation').length,
    inReview: submissions.filter((s) => s.status === 'in_review').length,
    approved: submissions.filter((s) => s.status === 'approved').length,
    rejected: submissions.filter((s) => s.status === 'rejected').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl mb-2" style={{ color: '#1f2937' }}>
          Antrian Validasi
        </h1>
        <p style={{ color: '#6b7280' }}>
          Monitor dan kelola semua validasi pengajuan
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm" style={{ color: '#6b7280' }}>
                  Menunggu
                </p>
                <p className="text-2xl mt-1" style={{ color: '#f59e0b' }}>
                  {stats.pending}
                </p>
              </div>
              <Clock className="w-8 h-8" style={{ color: '#f59e0b', opacity: 0.3 }} />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm" style={{ color: '#6b7280' }}>
                  Sedang Ditinjau
                </p>
                <p className="text-2xl mt-1" style={{ color: '#3b82f6' }}>
                  {stats.inReview}
                </p>
              </div>
              <Eye className="w-8 h-8" style={{ color: '#3b82f6', opacity: 0.3 }} />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm" style={{ color: '#6b7280' }}>
                  Disetujui
                </p>
                <p className="text-2xl mt-1" style={{ color: '#10b981' }}>
                  {stats.approved}
                </p>
              </div>
              <CheckCircle className="w-8 h-8" style={{ color: '#10b981', opacity: 0.3 }} />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm" style={{ color: '#6b7280' }}>
                  Ditolak
                </p>
                <p className="text-2xl mt-1" style={{ color: '#ef4444' }}>
                  {stats.rejected}
                </p>
              </div>
              <XCircle className="w-8 h-8" style={{ color: '#ef4444', opacity: 0.3 }} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Admin Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Admin Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {admins.map((admin) => (
              <div
                key={admin.id}
                className="border rounded-lg p-4"
                style={{ backgroundColor: '#f9fafb' }}
              >
                <div className="flex items-center space-x-3 mb-3">
                  <Avatar className="w-10 h-10">
                    <AvatarFallback style={{ backgroundColor: '#667eea', color: 'white' }}>
                      {admin.name.split(' ')[1]}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p style={{ color: '#1f2937' }}>{admin.name}</p>
                    <p className="text-xs" style={{ color: '#6b7280' }}>
                      Provisioning Admin
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div>
                    <p className="text-xs" style={{ color: '#6b7280' }}>
                      Pending
                    </p>
                    <p className="text-lg" style={{ color: '#f59e0b' }}>
                      {admin.pending}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs" style={{ color: '#6b7280' }}>
                      Approved
                    </p>
                    <p className="text-lg" style={{ color: '#10b981' }}>
                      {admin.approved}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs" style={{ color: '#6b7280' }}>
                      Rejected
                    </p>
                    <p className="text-lg" style={{ color: '#ef4444' }}>
                      {admin.rejected}
                    </p>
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
                placeholder="Cari berdasarkan pelanggan atau ID..."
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
                <SelectItem value="pending_validation">Menunggu</SelectItem>
                <SelectItem value="in_review">Sedang Ditinjau</SelectItem>
                <SelectItem value="approved">Disetujui</SelectItem>
                <SelectItem value="rejected">Ditolak</SelectItem>
              </SelectContent>
            </Select>
            <Select value={adminFilter} onValueChange={setAdminFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Admin</SelectItem>
                <SelectItem value="unassigned">Belum Ditugaskan</SelectItem>
                <SelectItem value="Admin 1">Admin 1</SelectItem>
                <SelectItem value="Admin 2">Admin 2</SelectItem>
                <SelectItem value="Admin 3">Admin 3</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Submissions List */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Submissions ({filteredSubmissions.length})</CardTitle>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {filteredSubmissions.map((submission) => (
            <div
              key={submission.id}
              className="border rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="font-mono text-sm" style={{ color: '#667eea' }}>
                      {submission.id}
                    </span>
                    {getStatusBadge(submission.status)}
                    <Badge
                      style={{
                        backgroundColor: `${getPriorityColor(submission.priority)}20`,
                        color: getPriorityColor(submission.priority),
                      }}
                    >
                      {submission.priority}
                    </Badge>
                  </div>
                  <h4 className="mb-1" style={{ color: '#1f2937' }}>
                    {submission.customer}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm">
                    <div className="flex items-center space-x-1">
                      <FileText className="w-4 h-4" style={{ color: '#6b7280' }} />
                      <span style={{ color: '#6b7280' }}>KTP: {submission.ktp}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4" style={{ color: '#6b7280' }} />
                      <span style={{ color: '#6b7280' }}>{submission.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <User className="w-4 h-4" style={{ color: '#6b7280' }} />
                      <span style={{ color: '#6b7280' }}>
                        By: {submission.submittedBy}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t">
                <div className="flex items-center space-x-4 text-sm" style={{ color: '#6b7280' }}>
                  <span>Diajukan: {submission.submittedAt}</span>
                  {submission.assignedTo && (
                    <span>Ditugaskan ke: {submission.assignedTo}</span>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setSelectedSubmission(submission)}
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    Lihat
                  </Button>
                  {submission.status === 'pending_validation' && (
                    <>
                      <Button
                        size="sm"
                        className="text-white"
                        style={{ backgroundColor: '#10b981' }}
                        onClick={() => handleApprove(submission.id)}
                      >
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Setujui
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleReject(submission.id)}
                      >
                        <XCircle className="w-4 h-4 mr-1" />
                        Tolak
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}

          {filteredSubmissions.length === 0 && (
            <div className="text-center py-12">
              <AlertCircle className="w-12 h-12 mx-auto mb-3" style={{ color: '#d1d5db' }} />
              <p style={{ color: '#6b7280' }}>No submissions found</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Detail Modal */}
      <Dialog open={!!selectedSubmission} onOpenChange={() => setSelectedSubmission(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Submission Details</DialogTitle>
            <DialogDescription>
              {selectedSubmission?.id}
            </DialogDescription>
          </DialogHeader>
          {selectedSubmission && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm mb-1" style={{ color: '#6b7280' }}>
                    Customer Name
                  </p>
                  <p style={{ color: '#1f2937' }}>{selectedSubmission.customer}</p>
                </div>
                <div>
                  <p className="text-sm mb-1" style={{ color: '#6b7280' }}>
                    KTP Number
                  </p>
                  <p style={{ color: '#1f2937' }}>{selectedSubmission.ktp}</p>
                </div>
                <div>
                  <p className="text-sm mb-1" style={{ color: '#6b7280' }}>
                    Phone
                  </p>
                  <p style={{ color: '#1f2937' }}>{selectedSubmission.phone}</p>
                </div>
                <div>
                  <p className="text-sm mb-1" style={{ color: '#6b7280' }}>
                    Package
                  </p>
                  <p style={{ color: '#1f2937' }}>{selectedSubmission.package}</p>
                </div>
                <div>
                  <p className="text-sm mb-1" style={{ color: '#6b7280' }}>
                    Location
                  </p>
                  <p style={{ color: '#1f2937' }}>{selectedSubmission.location}</p>
                </div>
                <div>
                  <p className="text-sm mb-1" style={{ color: '#6b7280' }}>
                    Status
                  </p>
                  {getStatusBadge(selectedSubmission.status)}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
