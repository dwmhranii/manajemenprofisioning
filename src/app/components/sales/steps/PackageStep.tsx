import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { Button } from '../../ui/button';
import { Input } from '../../ui/input';
import { Badge } from '../../ui/badge';
import { CheckCircle } from 'lucide-react';
import {
    FormField,
    FormItem,
    FormLabel,
    FormControl,
    FormMessage,
} from '../../ui/form';

interface PackageStepProps {
    form: UseFormReturn<any>;
}

const packages = [
    {
        id: '1',
        name: 'BASIC',
        speed: '10Mbps',
        price: 200000,
        installFee: 50000,
        popular: false,
        description: 'Untuk kebutuhan dasar browsing dan streaming SD',
    },
    {
        id: '2',
        name: 'POPULAR',
        speed: '20Mbps',
        price: 300000,
        installFee: 50000,
        popular: true,
        description: 'Ideal untuk keluarga dengan streaming HD',
    },
    {
        id: '3',
        name: 'PRO',
        speed: '50Mbps',
        price: 450000,
        installFee: 50000,
        popular: false,
        description: 'Untuk gaming dan work from home',
    },
    {
        id: '4',
        name: 'ULTRA',
        speed: '100Mbps',
        price: 650000,
        installFee: 75000,
        popular: false,
        description: 'Kecepatan maksimal untuk power users',
    },
];

export const PackageStep: React.FC<PackageStepProps> = ({ form }) => {
    const selectedPackage = form.watch('selectedPackage');
    const selectedPkg = packages.find((p) => p.id === selectedPackage);

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl mb-2" style={{ color: '#1f2937' }}>
                    Pilih Paket Layanan
                </h2>
                <p style={{ color: '#6b7280' }}>
                    Pilih paket yang sesuai dengan kebutuhan pelanggan
                </p>
            </div>

            {/* Package Selection */}
            <FormField
                control={form.control}
                name="selectedPackage"
                render={({ field }) => (
                    <FormItem>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {packages.map((pkg) => (
                                <div
                                    key={pkg.id}
                                    onClick={() => field.onChange(pkg.id)}
                                    className={`relative border-2 rounded-lg p-6 cursor-pointer transition-all ${field.value === pkg.id
                                        ? 'border-primary shadow-lg scale-105'
                                        : 'border-gray-200 hover:border-gray-300 hover:shadow'
                                        }`}
                                    style={
                                        field.value === pkg.id
                                            ? { borderColor: '#667eea' }
                                            : {}
                                    }
                                >
                                    {pkg.popular && (
                                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                                            <Badge className="text-white" style={{ backgroundColor: '#f59e0b' }}>
                                                🏆 POPULAR
                                            </Badge>
                                        </div>
                                    )}
                                    {field.value === pkg.id && (
                                        <div className="absolute top-4 right-4">
                                            <CheckCircle className="w-6 h-6" style={{ color: '#10b981' }} />
                                        </div>
                                    )}
                                    <div className="text-center space-y-3">
                                        <h3 className="text-xl font-semibold" style={{ color: '#1f2937' }}>
                                            {pkg.name}
                                        </h3>
                                        <div className="text-3xl font-bold" style={{ color: '#667eea' }}>
                                            {pkg.speed}
                                        </div>
                                        <p className="text-xs" style={{ color: '#6b7280' }}>
                                            {pkg.description}
                                        </p>
                                        <div>
                                            <div className="text-2xl font-semibold" style={{ color: '#1f2937' }}>
                                                Rp {(pkg.price / 1000).toFixed(0)}K
                                            </div>
                                            <div className="text-sm" style={{ color: '#6b7280' }}>
                                                per bulan
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <FormMessage />
                    </FormItem>
                )}
            />

            {/* Promo Code */}
            <FormField
                control={form.control}
                name="promoCode"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Punya Kode Promo?</FormLabel>
                        <div className="flex space-x-2">
                            <FormControl>
                                <Input
                                    placeholder="Masukkan kode promo"
                                    className="flex-1"
                                    {...field}
                                />
                            </FormControl>
                            <Button type="button" variant="outline">
                                Gunakan
                            </Button>
                        </div>
                        <FormMessage />
                    </FormItem>
                )}
            />

            {/* Price Summary */}
            {selectedPkg && (
                <div className="border-t pt-4 space-y-3 bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold" style={{ color: '#1f2937' }}>
                        Ringkasan Harga
                    </h4>
                    <div className="flex justify-between">
                        <span style={{ color: '#6b7280' }}>
                            Paket {selectedPkg.name} ({selectedPkg.speed})
                        </span>
                        <span style={{ color: '#1f2937' }}>
                            Rp {selectedPkg.price.toLocaleString('id-ID')}
                        </span>
                    </div>
                    <div className="flex justify-between">
                        <span style={{ color: '#6b7280' }}>Biaya Instalasi</span>
                        <span style={{ color: '#1f2937' }}>
                            Rp {selectedPkg.installFee.toLocaleString('id-ID')}
                        </span>
                    </div>
                    <div className="border-t pt-2 flex justify-between">
                        <span className="font-semibold" style={{ color: '#1f2937' }}>
                            Total Pembayaran Awal
                        </span>
                        <span className="text-xl font-bold" style={{ color: '#667eea' }}>
                            Rp {(selectedPkg.price + selectedPkg.installFee).toLocaleString('id-ID')}
                        </span>
                    </div>
                </div>
            )}
        </div>
    );
};

export { packages };
