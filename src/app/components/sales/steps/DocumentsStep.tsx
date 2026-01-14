import React, { useState, useCallback } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { Button } from '../../ui/button';
import { Upload, X, CheckCircle, Image } from 'lucide-react';
import {
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '../../ui/form';

interface DocumentsStepProps {
    form: UseFormReturn<any>;
}

interface FileUploadProps {
    label: string;
    file: File | null;
    onFileChange: (file: File | null) => void;
    required?: boolean;
    error?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({
    label,
    file,
    onFileChange,
    required = true,
    error,
}) => {
    const [isDragging, setIsDragging] = useState(false);
    const [preview, setPreview] = useState<string | null>(null);
    const inputId = `file-${label.replace(/\s/g, '-').toLowerCase()}`;

    // Generate preview when file changes
    React.useEffect(() => {
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        } else {
            setPreview(null);
        }
    }, [file]);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const handleDrop = useCallback(
        (e: React.DragEvent) => {
            e.preventDefault();
            setIsDragging(false);
            const droppedFile = e.dataTransfer.files[0];
            if (droppedFile) {
                validateAndSetFile(droppedFile);
            }
        },
        [onFileChange]
    );

    const validateAndSetFile = (selectedFile: File) => {
        // Validate file type
        if (!['image/jpeg', 'image/png', 'image/jpg'].includes(selectedFile.type)) {
            alert('File harus berformat JPG atau PNG');
            return;
        }
        // Validate file size (5MB)
        if (selectedFile.size > 5 * 1024 * 1024) {
            alert('File maksimal 5MB');
            return;
        }
        onFileChange(selectedFile);
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            validateAndSetFile(selectedFile);
        }
    };

    return (
        <div className="space-y-2">
            <label className="text-sm font-medium">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <div
                className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${file
                    ? 'border-green-500 bg-green-50'
                    : isDragging
                        ? 'border-primary bg-primary/5'
                        : error
                            ? 'border-red-500 bg-red-50'
                            : 'border-gray-300 hover:border-primary'
                    }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                {file ? (
                    <div className="space-y-3">
                        {preview ? (
                            <div className="relative inline-block">
                                <img
                                    src={preview}
                                    alt="Preview"
                                    className="max-h-32 mx-auto rounded-lg shadow-sm"
                                />
                            </div>
                        ) : (
                            <CheckCircle className="w-8 h-8 mx-auto" style={{ color: '#10b981' }} />
                        )}
                        <p className="text-sm" style={{ color: '#1f2937' }}>
                            {file.name}
                        </p>
                        <p className="text-xs" style={{ color: '#6b7280' }}>
                            {(file.size / 1024).toFixed(2)} KB
                        </p>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => onFileChange(null)}
                        >
                            <X className="w-4 h-4 mr-1" />
                            Hapus
                        </Button>
                    </div>
                ) : (
                    <div className="space-y-2">
                        <div className="flex justify-center">
                            <div className="p-3 bg-gray-100 rounded-full">
                                <Image className="w-8 h-8" style={{ color: '#6b7280' }} />
                            </div>
                        </div>
                        <p className="text-sm" style={{ color: '#1f2937' }}>
                            Seret & lepas atau klik untuk memilih file
                        </p>
                        <p className="text-xs" style={{ color: '#6b7280' }}>
                            Maks 5MB, hanya JPG/PNG
                        </p>
                        <input
                            type="file"
                            accept="image/jpeg,image/png"
                            className="hidden"
                            id={inputId}
                            onChange={handleFileSelect}
                        />
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => document.getElementById(inputId)?.click()}
                        >
                            <Upload className="w-4 h-4 mr-1" />
                            Pilih File
                        </Button>
                    </div>
                )}
            </div>
            {error && <p className="text-sm text-red-500">{error}</p>}
        </div>
    );
};

export const DocumentsStep: React.FC<DocumentsStepProps> = ({ form }) => {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl mb-2" style={{ color: '#1f2937' }}>
                    Upload Dokumen
                </h2>
                <p style={{ color: '#6b7280' }}>
                    Upload foto KTP dan foto rumah pelanggan
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* KTP Photo */}
                <FormField
                    control={form.control}
                    name="ktpPhoto"
                    render={({ field, fieldState }) => (
                        <FormItem>
                            <FileUpload
                                label="Foto KTP"
                                file={field.value}
                                onFileChange={field.onChange}
                                required={true}
                                error={fieldState.error?.message}
                            />
                        </FormItem>
                    )}
                />

                {/* House Front */}
                <FormField
                    control={form.control}
                    name="houseFront"
                    render={({ field, fieldState }) => (
                        <FormItem>
                            <FileUpload
                                label="Foto Rumah Depan"
                                file={field.value}
                                onFileChange={field.onChange}
                                required={true}
                                error={fieldState.error?.message}
                            />
                        </FormItem>
                    )}
                />

                {/* House Side */}
                <FormField
                    control={form.control}
                    name="houseSide"
                    render={({ field, fieldState }) => (
                        <FormItem>
                            <FileUpload
                                label="Foto Rumah Samping"
                                file={field.value}
                                onFileChange={field.onChange}
                                required={false}
                                error={fieldState.error?.message}
                            />
                        </FormItem>
                    )}
                />

                {/* House Inside */}
                <FormField
                    control={form.control}
                    name="houseInside"
                    render={({ field, fieldState }) => (
                        <FormItem>
                            <FileUpload
                                label="Foto Dalam Rumah"
                                file={field.value}
                                onFileChange={field.onChange}
                                required={false}
                                error={fieldState.error?.message}
                            />
                        </FormItem>
                    )}
                />
            </div>
        </div>
    );
};
