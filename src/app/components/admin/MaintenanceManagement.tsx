import React, { useState } from 'react';
import { useMaintenance, Ticket, Team, Severity, TicketStatus } from '../../context/MaintenanceContext';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '../ui/dialog';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '../ui/select';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Plus, Search, Filter, AlertTriangle, MapPin, Clock, Users } from 'lucide-react';

export const MaintenanceManagement = () => {
    const { tickets, createTicket } = useMaintenance();
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<TicketStatus | 'all'>('all');
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    // Form State
    const [newTicket, setNewTicket] = useState({
        title: '',
        description: '',
        location: '',
        severity: 'medium' as Severity,
        assignedTeam: 'Tim A' as Team,
    });

    const uniqueTeams: Team[] = ['Tim A', 'Tim B', 'Tim C'];

    const filteredTickets = tickets.filter((ticket) => {
        const matchesSearch =
            ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            ticket.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
            ticket.id.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || ticket.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const handleCreateTicket = () => {
        createTicket({
            title: newTicket.title,
            description: newTicket.description,
            location: newTicket.location,
            severity: newTicket.severity,
            assignedTeam: newTicket.assignedTeam,
            reportedBy: 'Admin', // In real app, get from AuthContext
        });
        setIsCreateModalOpen(false);
        setNewTicket({
            title: '',
            description: '',
            location: '',
            severity: 'medium',
            assignedTeam: 'Tim A',
        });
    };

    const getSeverityBadgeColor = (severity: Severity) => {
        switch (severity) {
            case 'urgent': return 'bg-red-500';
            case 'high': return 'bg-orange-500';
            case 'medium': return 'bg-yellow-500';
            case 'low': return 'bg-green-500';
            default: return 'bg-gray-500';
        }
    };

    const getStatusBadgeColor = (status: TicketStatus) => {
        switch (status) {
            case 'completed': return 'bg-green-100 text-green-800';
            case 'in_progress': return 'bg-blue-100 text-blue-800';
            case 'assigned': return 'bg-gray-100 text-gray-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Laporan Gangguan</h1>
                    <p className="text-gray-500">Kelola tiket gangguan dan maintenance</p>
                </div>
                <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
                    <DialogTrigger asChild>
                        <Button className="bg-red-600 hover:bg-red-700 text-white">
                            <Plus className="w-4 h-4 mr-2" />
                            Lapor Gangguan
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>Buat Tiket Gangguan Baru</DialogTitle>
                            <DialogDescription>
                                Isi detail gangguan untuk ditugaskan ke tim teknisi.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="title">Judul Gangguan</Label>
                                <Input
                                    id="title"
                                    placeholder="Contoh: Kabel Putus"
                                    value={newTicket.title}
                                    onChange={(e) => setNewTicket({ ...newTicket, title: e.target.value })}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="location">Lokasi</Label>
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                                    <Input
                                        id="location"
                                        className="pl-9"
                                        placeholder="Alamat lengkap"
                                        value={newTicket.location}
                                        onChange={(e) => setNewTicket({ ...newTicket, location: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label>Tingkat Urgensi</Label>
                                    <Select
                                        value={newTicket.severity}
                                        onValueChange={(val: Severity) => setNewTicket({ ...newTicket, severity: val })}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="low">Low</SelectItem>
                                            <SelectItem value="medium">Medium</SelectItem>
                                            <SelectItem value="high">High</SelectItem>
                                            <SelectItem value="urgent">Urgent</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="grid gap-2">
                                    <Label>Tugaskan Ke</Label>
                                    <Select
                                        value={newTicket.assignedTeam}
                                        onValueChange={(val: Team) => setNewTicket({ ...newTicket, assignedTeam: val })}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {uniqueTeams.map((team) => (
                                                <SelectItem key={team} value={team}>
                                                    {team}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="description">Deskripsi</Label>
                                <Textarea
                                    id="description"
                                    placeholder="Jelaskan detail masalah..."
                                    value={newTicket.description}
                                    onChange={(e) => setNewTicket({ ...newTicket, description: e.target.value })}
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsCreateModalOpen(false)}>
                                Batal
                            </Button>
                            <Button onClick={handleCreateTicket} className="bg-red-600 text-white">
                                Buat Tiket
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 bg-white p-4 rounded-lg shadow-sm">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                        placeholder="Cari tiket..."
                        className="pl-10"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="w-full md:w-48">
                    <Select
                        value={statusFilter}
                        onValueChange={(val) => setStatusFilter(val as TicketStatus | 'all')}
                    >
                        <SelectTrigger>
                            <Filter className="w-4 h-4 mr-2 text-gray-500" />
                            <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Semua Status</SelectItem>
                            <SelectItem value="assigned">Assigned</SelectItem>
                            <SelectItem value="in_progress">In Progress</SelectItem>
                            <SelectItem value="completed">Completed</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Tiket</CardTitle>
                        <AlertTriangle className="h-4 w-4 text-gray-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{tickets.length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Urgent</CardTitle>
                        <AlertTriangle className="h-4 w-4 text-red-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-600">
                            {tickets.filter(t => t.severity === 'urgent' && t.status !== 'completed').length}
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">In Progress</CardTitle>
                        <Clock className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-blue-600">
                            {tickets.filter(t => t.status === 'in_progress').length}
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Selesai Hari Ini</CardTitle>
                        <Users className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">
                            {tickets.filter(t => t.status === 'completed').length}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Ticket List */}
            <div className="grid grid-cols-1 gap-4">
                {filteredTickets.map((ticket) => (
                    <Card key={ticket.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                            <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                                <div className="space-y-1 flex-1">
                                    <div className="flex items-center space-x-2">
                                        <span className="font-mono text-sm text-gray-500">{ticket.id}</span>
                                        <Badge className={`${getSeverityBadgeColor(ticket.severity)} text-white border-0`}>
                                            {ticket.severity}
                                        </Badge>
                                        <Badge variant="outline" className={getStatusBadgeColor(ticket.status)}>
                                            {ticket.status.replace('_', ' ')}
                                        </Badge>
                                    </div>
                                    <h3 className="font-bold text-lg text-gray-900">{ticket.title}</h3>
                                    <p className="text-gray-600">{ticket.description}</p>
                                    <div className="flex items-center space-x-4 text-sm text-gray-500 mt-2">
                                        <div className="flex items-center">
                                            <MapPin className="w-4 h-4 mr-1" />
                                            {ticket.location}
                                        </div>
                                        <div className="flex items-center">
                                            <Clock className="w-4 h-4 mr-1" />
                                            {ticket.createdAt}
                                        </div>
                                        <div className="flex items-center">
                                            <Users className="w-4 h-4 mr-1" />
                                            {ticket.assignedTeam}
                                        </div>
                                    </div>
                                </div>
                                {ticket.status === 'completed' && ticket.completionPhoto && (
                                    <div className="w-full md:w-32 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                                        <img
                                            src={ticket.completionPhoto}
                                            alt="Bukti Selesai"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};
