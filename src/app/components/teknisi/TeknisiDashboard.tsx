import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useMaintenance, Team, Ticket } from '../../context/MaintenanceContext';
import { Wrench, Navigation, Clock, CheckCircle, MapPin, Phone, Eye, Camera, Wifi, AlertTriangle } from 'lucide-react';
import { StatsCard } from '../dashboard/StatsCard';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Avatar, AvatarFallback } from '../ui/avatar';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';

interface TeknisiDashboardProps {
  onNavigate: (path: string) => void;
}

// Mock data for Installation Tasks
const mockInstallationTasks = [
  {
    id: 'TSK-20240114-001',
    customer: 'Ahmad Suryanto',
    phone: '081234567890',
    address: 'Jl. Merdeka No. 123',
    location: 'Kepanjen, Malang',
    package: '50Mbps',
    scheduledTime: 'Hari ini, 14:00',
    priority: 'high',
    status: 'assigned',
  },
  {
    id: 'TSK-20240114-002',
    customer: 'Siti Rahmawati',
    phone: '081234567891',
    address: 'Jl. Sudirman No. 45',
    location: 'Singosari, Malang',
    package: '20Mbps',
    scheduledTime: 'Hari ini, 16:00',
    priority: 'medium',
    status: 'in_progress',
  },
];

export const TeknisiDashboard: React.FC<TeknisiDashboardProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { getTicketsByTeam, updateTicketStatus, completeTicket } = useMaintenance();
  const [activeTab, setActiveTab] = useState<'installation' | 'maintenance'>('installation');

  // Completion Modal State
  const [completionModalOpen, setCompletionModalOpen] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [completionNotes, setCompletionNotes] = useState('');
  const [completionPhoto, setCompletionPhoto] = useState<File | null>(null);
  const [taskType, setTaskType] = useState<'installation' | 'maintenance'>('installation');

  // Mock Logic to determine Team based on username
  const getTeam = (username: string): Team => {
    if (username === 'teknisi') return 'Tim A';
    if (username === 'teknisi2') return 'Tim B';
    return 'Tim A';
  };

  const myTeam = getTeam(user?.username || '');
  const maintenanceTickets = getTicketsByTeam(myTeam);
  const installationTasks = mockInstallationTasks;

  const getPriorityColor = (priority: string) => {
    const colors: Record<string, string> = {
      urgent: '#ef4444',
      high: '#f59e0b',
      medium: '#3b82f6',
      low: '#10b981',
    };
    return colors[priority] || '#6b7280';
  };

  const handleStartMaintenanceTask = (id: string) => {
    updateTicketStatus(id, 'in_progress');
  };

  const handleOpenCompletionModal = (id: string, type: 'installation' | 'maintenance') => {
    setSelectedTaskId(id);
    setTaskType(type);
    setCompletionModalOpen(true);
    setCompletionNotes('');
    setCompletionPhoto(null);
  };

  const handleCompleteTask = () => {
    if (selectedTaskId && completionPhoto && completionNotes) {
      if (taskType === 'maintenance') {
        completeTicket(selectedTaskId, completionPhoto, completionNotes);
      }
      // For installation, we'd update a different context/state (not implemented for mock data)
      setCompletionModalOpen(false);
    } else {
      alert("Mohon lengkapi foto bukti dan catatan.");
    }
  };

  // Card for Installation Tasks
  const InstallationTaskCard = ({ task }: { task: typeof mockInstallationTasks[0] }) => (
    <div className="border rounded-lg p-4 bg-white hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <span className="font-mono text-sm" style={{ color: '#667eea' }}>{task.id}</span>
            <Badge style={{ backgroundColor: `${getPriorityColor(task.priority)}20`, color: getPriorityColor(task.priority) }}>
              {task.priority}
            </Badge>
          </div>
          <h4 className="font-semibold" style={{ color: '#1f2937' }}>{task.customer}</h4>
        </div>
        <Avatar className="w-10 h-10">
          <AvatarFallback style={{ backgroundColor: '#667eea', color: 'white' }}>
            {task.customer.split(' ').map((n: string) => n[0]).join('').toUpperCase()}
          </AvatarFallback>
        </Avatar>
      </div>
      <div className="space-y-2 mb-3 text-sm">
        <div className="flex items-start space-x-2"><MapPin className="w-4 h-4 mt-0.5 text-gray-500" /><p>{task.address}, {task.location}</p></div>
        <div className="flex items-center space-x-2"><Phone className="w-4 h-4 text-gray-500" /><p>{task.phone}</p></div>
        <div className="flex items-center space-x-2"><Clock className="w-4 h-4 text-gray-500" /><p>{task.scheduledTime}</p></div>
        <div className="flex items-center space-x-2"><Wifi className="w-4 h-4 text-gray-500" /><p>Paket: {task.package}</p></div>
      </div>
      <div className="flex items-center space-x-2">
        {task.status === 'assigned' && (
          <Button size="sm" className="flex-1 text-white" style={{ backgroundColor: '#667eea' }}>
            <Navigation className="w-4 h-4 mr-1" />Mulai Instalasi
          </Button>
        )}
        {task.status === 'in_progress' && (
          <Button size="sm" className="flex-1 text-white" style={{ backgroundColor: '#10b981' }} onClick={() => handleOpenCompletionModal(task.id, 'installation')}>
            <CheckCircle className="w-4 h-4 mr-1" />Selesai
          </Button>
        )}
      </div>
    </div>
  );

  // Card for Maintenance Tasks
  const MaintenanceTaskCard = ({ task }: { task: Ticket }) => (
    <div className="border rounded-lg p-4 bg-white hover:shadow-md transition-shadow border-l-4 border-l-red-500">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <span className="font-mono text-sm" style={{ color: '#ef4444' }}>{task.id}</span>
            <Badge style={{ backgroundColor: `${getPriorityColor(task.severity)}20`, color: getPriorityColor(task.severity) }}>
              {task.severity}
            </Badge>
          </div>
          <h4 className="font-semibold" style={{ color: '#1f2937' }}>{task.title}</h4>
        </div>
      </div>
      <div className="space-y-2 mb-3 text-sm">
        <p className="text-gray-600 line-clamp-2">{task.description}</p>
        <div className="flex items-start space-x-2"><MapPin className="w-4 h-4 mt-0.5 text-gray-500" /><p>{task.location}</p></div>
        <div className="flex items-center space-x-2"><Clock className="w-4 h-4 text-gray-500" /><p>Dilaporkan: {task.createdAt}</p></div>
      </div>
      <div className="flex items-center space-x-2">
        {task.status === 'assigned' && (
          <Button size="sm" className="flex-1 text-white" style={{ backgroundColor: '#ef4444' }} onClick={() => handleStartMaintenanceTask(task.id)}>
            <Navigation className="w-4 h-4 mr-1" />Mulai Perbaikan
          </Button>
        )}
        {task.status === 'in_progress' && (
          <Button size="sm" className="flex-1 text-white" style={{ backgroundColor: '#10b981' }} onClick={() => handleOpenCompletionModal(task.id, 'maintenance')}>
            <CheckCircle className="w-4 h-4 mr-1" />Selesai
          </Button>
        )}
        {task.status === 'completed' && (
          <Button size="sm" variant="outline" className="flex-1 text-green-600 border-green-200 bg-green-50" disabled>
            <CheckCircle className="w-4 h-4 mr-1" />Terselesaikan
          </Button>
        )}
      </div>
    </div>
  );

  const installationCount = installationTasks.length;
  const maintenanceActiveCount = maintenanceTickets.filter(t => t.status !== 'completed').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2" style={{ color: '#1f2937' }}>Dashboard Teknisi ({myTeam})</h1>
        <p style={{ color: '#6b7280' }}>Kelola tugas pemasangan baru dan perbaikan gangguan</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatsCard label="Tugas Instalasi" value={installationCount} icon={Wifi} color="#667eea" />
        <StatsCard label="Tiket Gangguan" value={maintenanceActiveCount} icon={AlertTriangle} color="#ef4444" />
        <StatsCard label="Sedang Dikerjakan" value={installationTasks.filter(t => t.status === 'in_progress').length + maintenanceTickets.filter(t => t.status === 'in_progress').length} icon={Clock} color="#f59e0b" />
        <StatsCard label="Selesai Hari Ini" value={maintenanceTickets.filter(t => t.status === 'completed').length} icon={CheckCircle} color="#10b981" />
      </div>

      {/* Main Tabs for Job Type */}
      <Tabs defaultValue="installation" className="w-full">
        <TabsList className="flex flex-col sm:flex-row w-full mb-4 h-auto sm:h-12 gap-2 sm:gap-0">
          <TabsTrigger value="installation" className="flex-1 text-sm sm:text-base py-3 sm:py-2 data-[state=active]:bg-indigo-600 data-[state=active]:text-white" onClick={() => setActiveTab('installation')}>
            <Wifi className="w-4 h-4 sm:w-5 sm:h-5 mr-2" /> Pemasangan Baru
          </TabsTrigger>
          <TabsTrigger value="maintenance" className="flex-1 text-sm sm:text-base py-3 sm:py-2 data-[state=active]:bg-red-600 data-[state=active]:text-white" onClick={() => setActiveTab('maintenance')}>
            <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 mr-2" /> Perbaikan Gangguan
          </TabsTrigger>
        </TabsList>

        <TabsContent value="installation">
          <Card>
            <CardHeader><CardTitle>Daftar Tugas Pemasangan Sambungan Baru</CardTitle></CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {installationTasks.map((task) => <InstallationTaskCard key={task.id} task={task} />)}
                {installationTasks.length === 0 && <p className="text-gray-400 italic col-span-full text-center py-8">Tidak ada tugas instalasi baru.</p>}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="maintenance">
          <Card>
            <CardHeader><CardTitle>Daftar Tiket Perbaikan Gangguan</CardTitle></CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {maintenanceTickets.map((ticket) => <MaintenanceTaskCard key={ticket.id} task={ticket} />)}
                {maintenanceTickets.length === 0 && <p className="text-gray-400 italic col-span-full text-center py-8">Tidak ada tiket gangguan untuk tim Anda.</p>}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Completion Modal */}
      <Dialog open={completionModalOpen} onOpenChange={setCompletionModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Laporan Penyelesaian {taskType === 'installation' ? 'Instalasi' : 'Perbaikan'}</DialogTitle>
            <DialogDescription>Lengkapi bukti foto dan catatan untuk menyelesaikan tugas ini.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Bukti Foto</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors">
                <input type="file" accept="image/*" className="hidden" id="photo-upload-main" onChange={(e) => { if (e.target.files?.[0]) setCompletionPhoto(e.target.files[0]); }} />
                <label htmlFor="photo-upload-main" className="cursor-pointer flex flex-col items-center">
                  {completionPhoto ? (
                    <div className="relative w-full h-32">
                      <img src={URL.createObjectURL(completionPhoto)} alt="Preview" className="w-full h-full object-contain" />
                      <p className="text-xs text-center mt-2 text-green-600">Foto dipilih: {completionPhoto.name}</p>
                    </div>
                  ) : (<><Camera className="w-8 h-8 text-gray-400 mb-2" /><span className="text-sm text-gray-500">Klik untuk upload foto</span></>)}
                </label>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes-main">Catatan</Label>
              <Textarea id="notes-main" placeholder="Jelaskan tindakan yang dilakukan..." value={completionNotes} onChange={(e) => setCompletionNotes(e.target.value)} rows={4} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCompletionModalOpen(false)}>Batal</Button>
            <Button onClick={handleCompleteTask} className="bg-green-600 text-white">Selesai & Kirim</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

