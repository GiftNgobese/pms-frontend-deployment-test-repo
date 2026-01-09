'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from './button';
import Input from './input';
import Select from './select';
import { 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Shield, 
  Heart, 
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  Plus,
  X
} from 'lucide-react';
import { PatientRegistrationData, Gender } from '@/lib/types';
import { toast } from 'react-hot-toast';

interface PatientRegistrationFormProps {
  onSubmit: (data: PatientRegistrationData) => Promise<void>;
  initialData?: Partial<PatientRegistrationData>;
}

const STEPS = [
  { id: 1, title: 'Personal Information', icon: User },
  { id: 2, title: 'Contact Information', icon: Phone },
  { id: 3, title: 'Emergency Contact', icon: Shield },
  { id: 4, title: 'Medical Aid', icon: Heart },
  { id: 5, title: 'Medical History', icon: AlertCircle },
  { id: 6, title: 'Review & Submit', icon: CheckCircle },
];

export default function PatientRegistrationForm({ 
  onSubmit, 
  initialData 
}: PatientRegistrationFormProps) {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const [formData, setFormData] = useState<PatientRegistrationData>({
    firstName: initialData?.firstName || '',
    lastName: initialData?.lastName || '',
    dateOfBirth: initialData?.dateOfBirth || '',
    gender: initialData?.gender || 'male',
    idNumber: initialData?.idNumber || '',
    phone: initialData?.phone || '',
    email: initialData?.email || '',
    address: {
      street: initialData?.address?.street || '',
      suburb: initialData?.address?.suburb || '',
      city: initialData?.address?.city || '',
      province: initialData?.address?.province || '',
      postalCode: initialData?.address?.postalCode || '',
    },
    emergencyContact: {
      name: initialData?.emergencyContact?.name || '',
      relationship: initialData?.emergencyContact?.relationship || '',
      phone: initialData?.emergencyContact?.phone || '',
    },
    medicalAid: initialData?.medicalAid ? {
      provider: initialData.medicalAid.provider,
      memberNumber: initialData.medicalAid.memberNumber,
      plan: initialData.medicalAid.plan,
    } : undefined,
    allergies: initialData?.allergies || [],
    chronicConditions: initialData?.chronicConditions || [],
    currentMedications: initialData?.currentMedications || [],
    previousSurgeries: initialData?.previousSurgeries || [],
    consent: initialData?.consent || false,
    dataProcessingConsent: initialData?.dataProcessingConsent || false,
  });

  const [tempInputs, setTempInputs] = useState({
    allergy: '',
    condition: '',
    medication: '',
    surgery: '',
  });

  const updateField = (field: string, value: any) => {
    setFormData(prev => {
      const keys = field.split('.');
      if (keys.length === 1) {
        return { ...prev, [field]: value };
      } else if (keys.length === 2) {
        return {
          ...prev,
          [keys[0]]: {
            ...(prev as any)[keys[0]],
            [keys[1]]: value,
          },
        };
      }
      return prev;
    });
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const addArrayItem = (field: keyof PatientRegistrationData, value: string) => {
    if (!value.trim()) return;
    
    const currentArray = formData[field] as string[];
    if (currentArray.includes(value.trim())) {
      toast.error('This item already exists');
      return;
    }
    
    setFormData(prev => ({
      ...prev,
      [field]: [...(prev[field] as string[]), value.trim()],
    }));
    
    // Clear temp input
    const tempField = field.replace(/([A-Z])/g, (match) => match.toLowerCase()) as keyof typeof tempInputs;
    if (field === 'allergies') setTempInputs(prev => ({ ...prev, allergy: '' }));
    else if (field === 'chronicConditions') setTempInputs(prev => ({ ...prev, condition: '' }));
    else if (field === 'currentMedications') setTempInputs(prev => ({ ...prev, medication: '' }));
    else if (field === 'previousSurgeries') setTempInputs(prev => ({ ...prev, surgery: '' }));
  };

  const removeArrayItem = (field: keyof PatientRegistrationData, index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: (prev[field] as string[]).filter((_, i) => i !== index),
    }));
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};
    
    switch (step) {
      case 1:
        if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
        if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
        if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
        if (!formData.idNumber.trim()) newErrors.idNumber = 'ID number is required';
        break;
      case 2:
        if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
        if (!formData.address.street.trim()) newErrors['address.street'] = 'Street address is required';
        if (!formData.address.city.trim()) newErrors['address.city'] = 'City is required';
        if (!formData.address.province.trim()) newErrors['address.province'] = 'Province is required';
        break;
      case 3:
        if (!formData.emergencyContact.name.trim()) newErrors['emergencyContact.name'] = 'Emergency contact name is required';
        if (!formData.emergencyContact.phone.trim()) newErrors['emergencyContact.phone'] = 'Emergency contact phone is required';
        if (!formData.emergencyContact.relationship.trim()) newErrors['emergencyContact.relationship'] = 'Relationship is required';
        break;
      case 6:
        if (!formData.consent) newErrors.consent = 'You must provide consent to continue';
        if (!formData.dataProcessingConsent) newErrors.dataProcessingConsent = 'You must consent to data processing';
        break;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 6));
    } else {
      toast.error('Please fill in all required fields');
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    if (!validateStep(6)) {
      toast.error('Please accept all consent forms');
      return;
    }
    
    setIsSubmitting(true);
    try {
      await onSubmit(formData);
      toast.success('Patient registered successfully!');
      router.push('/patients');
    } catch (error) {
      toast.error('Failed to register patient');
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333] mb-4">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="First Name"
                required
                value={formData.firstName}
                onChange={(e) => updateField('firstName', e.target.value)}
                error={errors.firstName}
              />
              <Input
                label="Last Name"
                required
                value={formData.lastName}
                onChange={(e) => updateField('lastName', e.target.value)}
                error={errors.lastName}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Date of Birth"
                type="date"
                required
                value={formData.dateOfBirth}
                onChange={(e) => updateField('dateOfBirth', e.target.value)}
                error={errors.dateOfBirth}
              />
              <Select
                label="Gender"
                required
                value={formData.gender}
                onChange={(e) => updateField('gender', e.target.value as Gender)}
                options={[
                  { value: 'male', label: 'Male' },
                  { value: 'female', label: 'Female' },
                  { value: 'other', label: 'Other' },
                ]}
              />
            </div>
            <Input
              label="ID/Passport Number"
              required
              value={formData.idNumber}
              onChange={(e) => updateField('idNumber', e.target.value)}
              error={errors.idNumber}
              placeholder="Enter ID or passport number"
            />
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333] mb-4">Contact Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Phone Number"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                error={errors.phone}
                placeholder="+27 XX XXX XXXX"
              />
              <Input
                label="Email Address"
                type="email"
                value={formData.email}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder="email@example.com"
              />
            </div>
            <Input
              label="Street Address"
              required
              value={formData.address.street}
              onChange={(e) => updateField('address.street', e.target.value)}
              error={errors['address.street']}
              placeholder="123 Main Street"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Suburb"
                value={formData.address.suburb}
                onChange={(e) => updateField('address.suburb', e.target.value)}
              />
              <Input
                label="City"
                required
                value={formData.address.city}
                onChange={(e) => updateField('address.city', e.target.value)}
                error={errors['address.city']}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Province"
                required
                value={formData.address.province}
                onChange={(e) => updateField('address.province', e.target.value)}
                error={errors['address.province']}
              />
              <Input
                label="Postal Code"
                value={formData.address.postalCode}
                onChange={(e) => updateField('address.postalCode', e.target.value)}
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333] mb-4">Emergency Contact</h3>
            <Input
              label="Full Name"
              required
              value={formData.emergencyContact.name}
              onChange={(e) => updateField('emergencyContact.name', e.target.value)}
              error={errors['emergencyContact.name']}
              placeholder="John Doe"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Relationship"
                required
                value={formData.emergencyContact.relationship}
                onChange={(e) => updateField('emergencyContact.relationship', e.target.value)}
                error={errors['emergencyContact.relationship']}
                placeholder="Spouse, Parent, Sibling, etc."
              />
              <Input
                label="Phone Number"
                type="tel"
                required
                value={formData.emergencyContact.phone}
                onChange={(e) => updateField('emergencyContact.phone', e.target.value)}
                error={errors['emergencyContact.phone']}
                placeholder="+27 XX XXX XXXX"
              />
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333] mb-4">Medical Aid Information</h3>
            <p className="text-sm text-[#666666] mb-4">If you have medical aid, please provide the details below. Otherwise, you can skip this step.</p>
            <Input
              label="Medical Aid Provider"
              value={formData.medicalAid?.provider || ''}
              onChange={(e) => {
                const value = e.target.value;
                if (value) {
                  updateField('medicalAid', {
                    ...formData.medicalAid,
                    provider: value,
                    memberNumber: formData.medicalAid?.memberNumber || '',
                    plan: formData.medicalAid?.plan || '',
                  });
                } else {
                  updateField('medicalAid', undefined);
                }
              }}
              placeholder="e.g., Discovery Health, Bonitas, Momentum"
            />
            {formData.medicalAid && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Member Number"
                    value={formData.medicalAid.memberNumber}
                    onChange={(e) => updateField('medicalAid', {
                      ...formData.medicalAid!,
                      memberNumber: e.target.value,
                    })}
                    placeholder="123456789"
                  />
                  <Input
                    label="Plan Name"
                    value={formData.medicalAid.plan}
                    onChange={(e) => updateField('medicalAid', {
                      ...formData.medicalAid!,
                      plan: e.target.value,
                    })}
                    placeholder="e.g., KeyCare Plus"
                  />
                </div>
              </>
            )}
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-[#333333] mb-4">Medical History</h3>
            
            {/* Allergies */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#333333]">Allergies</label>
              <div className="flex gap-2">
                <Input
                  value={tempInputs.allergy}
                  onChange={(e) => setTempInputs(prev => ({ ...prev, allergy: e.target.value }))}
                  placeholder="e.g., Penicillin, Peanuts"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addArrayItem('allergies', tempInputs.allergy);
                    }
                  }}
                />
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => addArrayItem('allergies', tempInputs.allergy)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              {formData.allergies.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.allergies.map((allergy, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm"
                    >
                      {allergy}
                      <button
                        type="button"
                        onClick={() => removeArrayItem('allergies', index)}
                        className="hover:text-red-900"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Chronic Conditions */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#333333]">Chronic Conditions</label>
              <div className="flex gap-2">
                <Input
                  value={tempInputs.condition}
                  onChange={(e) => setTempInputs(prev => ({ ...prev, condition: e.target.value }))}
                  placeholder="e.g., Diabetes, Hypertension"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addArrayItem('chronicConditions', tempInputs.condition);
                    }
                  }}
                />
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => addArrayItem('chronicConditions', tempInputs.condition)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              {formData.chronicConditions.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.chronicConditions.map((condition, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm"
                    >
                      {condition}
                      <button
                        type="button"
                        onClick={() => removeArrayItem('chronicConditions', index)}
                        className="hover:text-orange-900"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Current Medications */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#333333]">Current Medications</label>
              <div className="flex gap-2">
                <Input
                  value={tempInputs.medication}
                  onChange={(e) => setTempInputs(prev => ({ ...prev, medication: e.target.value }))}
                  placeholder="e.g., Aspirin 100mg daily"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addArrayItem('currentMedications', tempInputs.medication);
                    }
                  }}
                />
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => addArrayItem('currentMedications', tempInputs.medication)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              {formData.currentMedications.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.currentMedications.map((medication, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                    >
                      {medication}
                      <button
                        type="button"
                        onClick={() => removeArrayItem('currentMedications', index)}
                        className="hover:text-blue-900"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Previous Surgeries */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#333333]">Previous Surgeries</label>
              <div className="flex gap-2">
                <Input
                  value={tempInputs.surgery}
                  onChange={(e) => setTempInputs(prev => ({ ...prev, surgery: e.target.value }))}
                  placeholder="e.g., Appendectomy (2020)"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addArrayItem('previousSurgeries', tempInputs.surgery);
                    }
                  }}
                />
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => addArrayItem('previousSurgeries', tempInputs.surgery)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              {formData.previousSurgeries.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.previousSurgeries.map((surgery, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm"
                    >
                      {surgery}
                      <button
                        type="button"
                        onClick={() => removeArrayItem('previousSurgeries', index)}
                        className="hover:text-purple-900"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-[#333333] mb-4">Review & Submit</h3>
            
            {/* Review Summary */}
            <div className="bg-[#f8f9fa] rounded-lg p-6 space-y-4">
              <div>
                <h4 className="font-semibold text-[#333333] mb-2">Personal Information</h4>
                <p className="text-sm text-[#666666]">
                  {formData.firstName} {formData.lastName} • {formData.gender} • {formData.dateOfBirth}
                </p>
                <p className="text-sm text-[#666666]">ID: {formData.idNumber}</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-[#333333] mb-2">Contact Information</h4>
                <p className="text-sm text-[#666666]">{formData.phone}</p>
                {formData.email && <p className="text-sm text-[#666666]">{formData.email}</p>}
                <p className="text-sm text-[#666666]">
                  {formData.address.street}, {formData.address.city}, {formData.address.province}
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold text-[#333333] mb-2">Emergency Contact</h4>
                <p className="text-sm text-[#666666]">
                  {formData.emergencyContact.name} ({formData.emergencyContact.relationship})
                </p>
                <p className="text-sm text-[#666666]">{formData.emergencyContact.phone}</p>
              </div>
              
              {formData.medicalAid && (
                <div>
                  <h4 className="font-semibold text-[#333333] mb-2">Medical Aid</h4>
                  <p className="text-sm text-[#666666]">
                    {formData.medicalAid.provider} - {formData.medicalAid.plan}
                  </p>
                  <p className="text-sm text-[#666666]">Member: {formData.medicalAid.memberNumber}</p>
                </div>
              )}
              
              <div>
                <h4 className="font-semibold text-[#333333] mb-2">Medical History</h4>
                {formData.allergies.length > 0 && (
                  <p className="text-sm text-[#666666]">
                    <strong>Allergies:</strong> {formData.allergies.join(', ')}
                  </p>
                )}
                {formData.chronicConditions.length > 0 && (
                  <p className="text-sm text-[#666666]">
                    <strong>Chronic Conditions:</strong> {formData.chronicConditions.join(', ')}
                  </p>
                )}
                {formData.currentMedications.length > 0 && (
                  <p className="text-sm text-[#666666]">
                    <strong>Current Medications:</strong> {formData.currentMedications.join(', ')}
                  </p>
                )}
                {formData.previousSurgeries.length > 0 && (
                  <p className="text-sm text-[#666666]">
                    <strong>Previous Surgeries:</strong> {formData.previousSurgeries.join(', ')}
                  </p>
                )}
              </div>
            </div>

            {/* Consent Forms */}
            <div className="space-y-4 mt-6">
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="consent"
                  checked={formData.consent}
                  onChange={(e) => updateField('consent', e.target.checked)}
                  className="mt-1"
                />
                <label htmlFor="consent" className="text-sm text-[#333333]">
                  I consent to receive medical treatment at this clinic and understand that I am responsible for any costs not covered by my medical aid.
                </label>
              </div>
              {errors.consent && <p className="text-sm text-red-600">{errors.consent}</p>}
              
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="dataProcessing"
                  checked={formData.dataProcessingConsent}
                  onChange={(e) => updateField('dataProcessingConsent', e.target.checked)}
                  className="mt-1"
                />
                <label htmlFor="dataProcessing" className="text-sm text-[#333333]">
                  I consent to the processing of my personal and medical information in accordance with POPIA (Protection of Personal Information Act).
                </label>
              </div>
              {errors.dataProcessingConsent && <p className="text-sm text-red-600">{errors.dataProcessingConsent}</p>}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            const isActive = currentStep === step.id;
            const isCompleted = currentStep > step.id;
            
            return (
              <React.Fragment key={step.id}>
                <div className="flex flex-col items-center">
                  <div
                    className={`
                      w-12 h-12 rounded-full flex items-center justify-center mb-2
                      ${isActive ? 'bg-[#4a9aaf] text-white' : ''}
                      ${isCompleted ? 'bg-green-500 text-white' : ''}
                      ${!isActive && !isCompleted ? 'bg-gray-200 text-gray-500' : ''}
                    `}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className={`text-xs text-center max-w-[80px] ${
                    isActive ? 'text-[#4a9aaf] font-semibold' : 'text-[#666666]'
                  }`}>
                    {step.title}
                  </span>
                </div>
                {index < STEPS.length - 1 && (
                  <div
                    className={`flex-1 h-1 mx-2 ${
                      isCompleted ? 'bg-green-500' : 'bg-gray-200'
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Form Content */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        {renderStepContent()}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
          <Button
            type="button"
            variant="ghost"
            onClick={handlePrevious}
            disabled={currentStep === 1}
          >
            <ChevronLeft className="h-4 w-4 mr-2" />
            Previous
          </Button>
          
          {currentStep < 6 ? (
            <Button
              type="button"
              onClick={handleNext}
            >
              Next
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          ) : (
            <Button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Registration'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
