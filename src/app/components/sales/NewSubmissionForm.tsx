import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Progress } from '../ui/progress';
import { Form } from '../ui/form';
import { ArrowLeft, ArrowRight, Check, Send, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

// Import step components
import {
  CustomerDataStep,
  AddressStep,
  DocumentsStep,
  PackageStep,
  ReviewStep,
} from './steps';

// Import validation schemas
import {
  customerDataSchema,
  addressSchema,
  documentsSchema,
  packageSchema,
  reviewSchema,
} from '../../lib/validation';

interface NewSubmissionFormProps {
  onNavigate: (path: string) => void;
}

// Combined schema for the entire form
const formSchema = z.object({
  // Step 1: Customer Data
  ktp: z.string().length(16, 'NIK harus 16 digit').regex(/^\d{16}$/, 'NIK hanya boleh berisi angka'),
  name: z.string().min(3, 'Nama minimal 3 karakter').max(100, 'Nama maksimal 100 karakter'),
  phone: z.string().min(9, 'Nomor telepon minimal 9 digit').max(13, 'Nomor telepon maksimal 13 digit').regex(/^8\d+$/, 'Nomor telepon harus dimulai dengan 8'),
  whatsapp: z.boolean().default(true),
  email: z.string().email('Format email tidak valid').optional().or(z.literal('')),
  // Step 2: Address
  ktpAddress: z.string().min(10, 'Alamat KTP minimal 10 karakter'),
  installAddress: z.string().optional(),
  sameAsKtp: z.boolean().default(false),
  province: z.string().min(1, 'Pilih provinsi'),
  city: z.string().min(1, 'Pilih kota/kabupaten'),
  district: z.string().min(1, 'Pilih kecamatan'),
  subDistrict: z.string().min(1, 'Pilih kelurahan'),
  postalCode: z.string().length(5, 'Kode pos harus 5 digit'),
  coordinates: z.object({ lat: z.number(), lng: z.number() }).optional(),
  // Step 3: Documents (File validation handled separately)
  ktpPhoto: z.any().optional(),
  houseFront: z.any().optional(),
  houseSide: z.any().optional().nullable(),
  houseInside: z.any().optional().nullable(),
  // Step 4: Package
  selectedPackage: z.string().min(1, 'Pilih paket layanan'),
  promoCode: z.string().optional(),
  // Step 5: Review
  termsAccepted: z.boolean().refine((val) => val === true, 'Anda harus menyetujui syarat dan ketentuan'),
  dataConfirmed: z.boolean().refine((val) => val === true, 'Anda harus mengonfirmasi data sudah benar'),
});

type FormData = z.infer<typeof formSchema>;

const steps = [
  { number: 1, title: 'Data Pelanggan', fields: ['ktp', 'name', 'phone'] },
  { number: 2, title: 'Alamat', fields: ['ktpAddress', 'province', 'city', 'district', 'subDistrict', 'postalCode'] },
  { number: 3, title: 'Upload Dokumen', fields: ['ktpPhoto', 'houseFront'] },
  { number: 4, title: 'Pilih Paket', fields: ['selectedPackage'] },
  { number: 5, title: 'Review & Submit', fields: ['termsAccepted', 'dataConfirmed'] },
];

export const NewSubmissionForm: React.FC<NewSubmissionFormProps> = ({ onNavigate }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const totalSteps = 5;

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ktp: '',
      name: '',
      phone: '',
      whatsapp: true,
      email: '',
      ktpAddress: '',
      installAddress: '',
      sameAsKtp: false,
      province: '',
      city: '',
      district: '',
      subDistrict: '',
      postalCode: '',
      coordinates: { lat: 0, lng: 0 },
      ktpPhoto: null,
      houseFront: null,
      houseSide: null,
      houseInside: null,
      selectedPackage: '',
      promoCode: '',
      termsAccepted: false,
      dataConfirmed: false,
    },
    mode: 'onChange',
  });

  const progress = (currentStep / totalSteps) * 100;

  // Validate current step fields before proceeding
  const validateCurrentStep = async (): Promise<boolean> => {
    const currentStepConfig = steps[currentStep - 1];
    const fieldsToValidate = currentStepConfig.fields as (keyof FormData)[];

    // Special handling for step 2 - check installAddress if sameAsKtp is false
    if (currentStep === 2) {
      const sameAsKtp = form.getValues('sameAsKtp');
      if (!sameAsKtp) {
        const installAddress = form.getValues('installAddress');
        if (!installAddress || installAddress.length < 10) {
          form.setError('installAddress', { message: 'Alamat instalasi minimal 10 karakter' });
          return false;
        }
      }
    }

    // Special handling for step 3 - validate file uploads
    if (currentStep === 3) {
      const ktpPhoto = form.getValues('ktpPhoto');
      const houseFront = form.getValues('houseFront');
      let hasError = false;

      if (!ktpPhoto) {
        form.setError('ktpPhoto', { message: 'Foto KTP wajib diupload' });
        hasError = true;
      }
      if (!houseFront) {
        form.setError('houseFront', { message: 'Foto rumah depan wajib diupload' });
        hasError = true;
      }

      if (hasError) return false;
    }

    // Trigger validation for step fields
    const result = await form.trigger(fieldsToValidate);
    return result;
  };

  const handleNext = async () => {
    const isValid = await validateCurrentStep();

    if (!isValid) {
      toast.error('Mohon lengkapi semua field yang wajib diisi');
      return;
    }

    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
      window.scrollTo(0, 0);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo(0, 0);
    }
  };

  const handleEditStep = (step: number) => {
    setCurrentStep(step);
    window.scrollTo(0, 0);
  };

  const handleSubmit = async () => {
    const isValid = await validateCurrentStep();

    if (!isValid) {
      toast.error('Mohon centang semua persetujuan');
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const submissionNumber = `SLS-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${String(Math.floor(Math.random() * 100000)).padStart(5, '0')}`;

    toast.success('Submission berhasil dibuat!', {
      description: `Nomor submission: ${submissionNumber}`,
    });

    setIsSubmitting(false);

    setTimeout(() => {
      onNavigate('/submissions');
    }, 1500);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return <CustomerDataStep form={form} />;
      case 2:
        return <AddressStep form={form} />;
      case 3:
        return <DocumentsStep form={form} />;
      case 4:
        return <PackageStep form={form} />;
      case 5:
        return <ReviewStep form={form} onEditStep={handleEditStep} />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="icon" onClick={() => onNavigate('/dashboard')}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold" style={{ color: '#1f2937' }}>
            Pengajuan Baru
          </h1>
          <p style={{ color: '#6b7280' }}>
            Langkah {currentStep} dari {totalSteps}
          </p>
        </div>
      </div>

      {/* Step Indicator */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <React.Fragment key={step.number}>
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-medium ${step.number === currentStep
                    ? 'text-white'
                    : step.number < currentStep
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 text-gray-500'
                    }`}
                  style={
                    step.number === currentStep
                      ? { backgroundColor: '#667eea' }
                      : {}
                  }
                >
                  {step.number < currentStep ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    step.number
                  )}
                </div>
                <p
                  className={`text-xs mt-2 hidden sm:block ${step.number === currentStep ? 'font-medium' : ''
                    }`}
                  style={{
                    color: step.number === currentStep ? '#667eea' : '#6b7280',
                  }}
                >
                  {step.title}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div
                  className="flex-1 h-1 mx-2"
                  style={{
                    backgroundColor: step.number < currentStep ? '#10b981' : '#e5e7eb',
                  }}
                ></div>
              )}
            </React.Fragment>
          ))}
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Form Content */}
      <Form {...form}>
        <form onSubmit={(e) => e.preventDefault()}>
          <Card>
            <CardContent className="p-6">
              {renderStepContent()}
            </CardContent>
          </Card>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 1}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Kembali
            </Button>

            {currentStep < totalSteps ? (
              <Button
                type="button"
                onClick={handleNext}
                style={{ backgroundColor: '#667eea' }}
              >
                Lanjut
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                style={{ backgroundColor: '#10b981' }}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Memproses...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Kirim
                  </>
                )}
              </Button>
            )}
          </div>
        </form>
      </Form>
    </div>
  );
};
