import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { MaintenanceProvider } from './context/MaintenanceContext';
import { LoginPage } from './components/auth/LoginPage';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { SalesDashboard } from './components/sales/SalesDashboard';
import { NewSubmissionForm } from './components/sales/NewSubmissionForm';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { TeknisiDashboard } from './components/teknisi/TeknisiDashboard';
import { SuperadminDashboard } from './components/superadmin/SuperadminDashboard';
import { SalesReport } from './components/superadmin/SalesReport';
import { ValidationQueue } from './components/superadmin/ValidationQueue';
import { ProvisioningManagement } from './components/superadmin/ProvisioningManagement';
import { UserManagement } from './components/superadmin/UserManagement';
import { MaintenanceManagement } from './components/admin/MaintenanceManagement';
import { Settings } from './components/common/Settings';
import { SalesReportPage } from './components/sales/SalesReportPage';
import { Toaster } from './components/ui/sonner';

const AppContent = () => {
  const { user, isAuthenticated } = useAuth();
  const [currentPath, setCurrentPath] = useState('/dashboard');

  const handleNavigate = (path: string) => {
    setCurrentPath(path);
  };

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  const renderContent = () => {
    // Common paths for all roles
    if (currentPath === '/dashboard') {
      if (user?.role === 'sales') {
        return <SalesDashboard onNavigate={handleNavigate} />;
      }
      if (user?.role === 'admin') {
        return <AdminDashboard onNavigate={handleNavigate} />;
      }
      if (user?.role === 'teknisi') {
        return <TeknisiDashboard onNavigate={handleNavigate} />;
      }
      if (user?.role === 'superadmin') {
        return <SuperadminDashboard onNavigate={handleNavigate} />;
      }
    }

    // Superadmin & Admin specific paths
    if (user?.role === 'superadmin' || user?.role === 'admin') {
      if (currentPath === '/sales-report') {
        return <SalesReport />;
      }
    }

    // Superadmin specific paths
    if (user?.role === 'superadmin') {
      if (currentPath === '/users') {
        return <UserManagement />;
      }
    }

    // Sales specific paths
    if (user?.role === 'sales' || user?.role === 'superadmin') {
      if (currentPath === '/submissions/new') {
        return <NewSubmissionForm onNavigate={handleNavigate} />;
      }
      if (currentPath === '/submissions') {
        return <SalesDashboard onNavigate={handleNavigate} />;
      }
    }

    // Admin specific paths (including superadmin)
    if (user?.role === 'admin' || user?.role === 'superadmin') {
      if (currentPath === '/validation') {
        return <ValidationQueue />;
      }
      if (currentPath === '/provisioning') {
        return <ProvisioningManagement />;
      }
      if (currentPath === '/maintenance') {
        return <MaintenanceManagement />;
      }
    }

    // Teknisi specific paths
    if (user?.role === 'teknisi' || user?.role === 'superadmin') {
      if (currentPath === '/tasks') {
        return <TeknisiDashboard onNavigate={handleNavigate} />;
      }
    }

    // Reports (all except teknisi)
    if (currentPath === '/reports') {
      // Redirect superadmin to sales report
      if (user?.role === 'superadmin') {
        return <SalesReport />;
      }
      // Sales role gets their own report page
      if (user?.role === 'sales') {
        return <SalesReportPage />;
      }
      // Admin gets a placeholder or redirect
      return (
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl mb-2" style={{ color: '#1f2937' }}>Laporan</h1>
            <p style={{ color: '#6b7280' }}>Lihat dan unduh laporan</p>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-8 text-center">
            <p style={{ color: '#1f2937' }}>Halaman laporan segera hadir...</p>
          </div>
        </div>
      );
    }

    // Settings (all roles)
    if (currentPath === '/settings') {
      return <Settings />;
    }

    // Profile (all roles)
    if (currentPath === '/profile') {
      return (
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl mb-2" style={{ color: '#1f2937' }}>
              My Profile
            </h1>
            <p style={{ color: '#6b7280' }}>
              View and edit your profile
            </p>
          </div>
          <div className="max-w-2xl">
            <div className="bg-white border rounded-lg p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm mb-1" style={{ color: '#6b7280' }}>
                    Full Name
                  </p>
                  <p style={{ color: '#1f2937' }}>{user?.name}</p>
                </div>
                <div>
                  <p className="text-sm mb-1" style={{ color: '#6b7280' }}>
                    Username
                  </p>
                  <p style={{ color: '#1f2937' }}>{user?.username}</p>
                </div>
                <div>
                  <p className="text-sm mb-1" style={{ color: '#6b7280' }}>
                    Email
                  </p>
                  <p style={{ color: '#1f2937' }}>{user?.email}</p>
                </div>
                <div>
                  <p className="text-sm mb-1" style={{ color: '#6b7280' }}>
                    Role
                  </p>
                  <p style={{ color: '#1f2937' }}>{user?.role}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Default fallback to dashboard
    if (user?.role === 'superadmin') {
      return <SuperadminDashboard onNavigate={handleNavigate} />;
    }
    return <SalesDashboard onNavigate={handleNavigate} />;
  };

  return (
    <DashboardLayout currentPath={currentPath} onNavigate={handleNavigate}>
      {renderContent()}
    </DashboardLayout>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <MaintenanceProvider>
        <AppContent />
      </MaintenanceProvider>
      <Toaster />
    </AuthProvider>
  );
}