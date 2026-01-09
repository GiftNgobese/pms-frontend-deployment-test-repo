'use client';

import { useState, useEffect } from 'react';
import { VitalSigns } from '@/lib/types';
import Button from '@/components/button';
import Input from '@/components/input';
import Textarea from '@/components/textarea';
import { Save, Activity, Thermometer, Heart, Wind, Droplet, Weight, Ruler } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface VitalSignsFormProps {
  patientId: string;
  patientName: string;
  appointmentId?: string;
  onSave: (vitalSigns: Omit<VitalSigns, 'id' | 'createdAt'>) => void;
  onCancel: () => void;
}

export default function VitalSignsForm({
  patientId,
  patientName,
  appointmentId,
  onSave,
  onCancel
}: VitalSignsFormProps) {
  const [formData, setFormData] = useState({
    // Temperature
    temperature: '',
    temperatureMethod: 'oral' as 'oral' | 'rectal' | 'axillary' | 'tympanic' | 'temporal',
    // Blood Pressure
    systolic: '',
    diastolic: '',
    bpPosition: 'sitting' as 'sitting' | 'standing' | 'lying',
    // Pulse
    pulseRate: '',
    pulseRhythm: 'regular' as 'regular' | 'irregular',
    pulseStrength: 'normal' as 'weak' | 'normal' | 'bounding',
    // Respiratory
    respiratoryRate: '',
    // Oxygen Saturation
    oxygenSaturation: '',
    onRoomAir: true,
    oxygenFlow: '',
    // Body Measurements
    weight: '',
    weightUnit: 'kg' as 'kg' | 'lbs',
    height: '',
    heightUnit: 'cm' as 'cm' | 'inches',
    // Additional
    painLevel: '',
    notes: ''
  });

  const [bmi, setBmi] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Calculate BMI whenever weight or height changes
  useEffect(() => {
    if (formData.weight && formData.height) {
      let weightInKg = parseFloat(formData.weight);
      let heightInM = parseFloat(formData.height);

      // Convert to metric if needed
      if (formData.weightUnit === 'lbs') {
        weightInKg = weightInKg * 0.453592;
      }
      if (formData.heightUnit === 'inches') {
        heightInM = heightInM * 0.0254;
      } else {
        heightInM = heightInM / 100; // cm to m
      }

      if (weightInKg > 0 && heightInM > 0) {
        const calculatedBmi = weightInKg / (heightInM * heightInM);
        setBmi(parseFloat(calculatedBmi.toFixed(1)));
      } else {
        setBmi(null);
      }
    } else {
      setBmi(null);
    }
  }, [formData.weight, formData.height, formData.weightUnit, formData.heightUnit]);

  const getBmiCategory = (bmi: number) => {
    if (bmi < 18.5) return { text: 'Underweight', color: 'text-blue-600' };
    if (bmi < 25) return { text: 'Normal', color: 'text-green-600' };
    if (bmi < 30) return { text: 'Overweight', color: 'text-yellow-600' };
    return { text: 'Obese', color: 'text-red-600' };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    // Validate that at least one vital sign is entered
    const hasData = formData.temperature || formData.systolic || formData.pulseRate || 
                    formData.respiratoryRate || formData.oxygenSaturation || 
                    formData.weight || formData.height;

    if (!hasData) {
      toast.error('Please enter at least one vital sign');
      setIsSaving(false);
      return;
    }

    // Validate blood pressure (both systolic and diastolic should be present if one is entered)
    if ((formData.systolic && !formData.diastolic) || (!formData.systolic && formData.diastolic)) {
      toast.error('Please enter both systolic and diastolic blood pressure');
      setIsSaving(false);
      return;
    }

    // Validate ranges
    if (formData.temperature && (parseFloat(formData.temperature) < 30 || parseFloat(formData.temperature) > 45)) {
      toast.error('Temperature should be between 30°C and 45°C');
      setIsSaving(false);
      return;
    }

    if (formData.oxygenSaturation && (parseFloat(formData.oxygenSaturation) < 0 || parseFloat(formData.oxygenSaturation) > 100)) {
      toast.error('Oxygen saturation should be between 0% and 100%');
      setIsSaving(false);
      return;
    }

    // Build data in backend's expected flat format
    const vitalSignsData: any = {
      patient_id: patientId,
      appointment_id: appointmentId || undefined,
      measurement_date: new Date().toISOString(),
      
      // Temperature
      temperature: formData.temperature ? parseFloat(formData.temperature) : undefined,
      temperature_method: formData.temperature ? formData.temperatureMethod : undefined,
      
      // Blood Pressure
      systolic_bp: formData.systolic ? parseInt(formData.systolic) : undefined,
      diastolic_bp: formData.diastolic ? parseInt(formData.diastolic) : undefined,
      bp_position: (formData.systolic && formData.diastolic) ? formData.bpPosition : undefined,
      
      // Pulse/Heart Rate
      heart_rate: formData.pulseRate ? parseInt(formData.pulseRate) : undefined,
      pulse_rhythm: formData.pulseRate ? formData.pulseRhythm : undefined,
      pulse_strength: formData.pulseRate ? formData.pulseStrength : undefined,
      
      // Respiratory
      respiratory_rate: formData.respiratoryRate ? parseInt(formData.respiratoryRate) : undefined,
      
      // Oxygen
      oxygen_saturation: formData.oxygenSaturation ? parseFloat(formData.oxygenSaturation) : undefined,
      on_room_air: formData.onRoomAir,
      oxygen_flow: (!formData.onRoomAir && formData.oxygenFlow) ? parseFloat(formData.oxygenFlow) : undefined,
      
      // Body Measurements
      weight: formData.weight ? parseFloat(formData.weight) : undefined,
      weight_unit: formData.weight ? formData.weightUnit : undefined,
      height: formData.height ? parseFloat(formData.height) : undefined,
      height_unit: formData.height ? formData.heightUnit : undefined,
      
      // Additional
      pain_level: formData.painLevel ? parseInt(formData.painLevel) : undefined,
      notes: formData.notes || undefined
    };

    // Remove undefined fields
    Object.keys(vitalSignsData).forEach(key => {
      if (vitalSignsData[key] === undefined) {
        delete vitalSignsData[key];
      }
    });

    try {
      await onSave(vitalSignsData);
      toast.success('Vital signs recorded successfully');
    } catch (error) {
      toast.error('Failed to save vital signs');
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header */}
      <div className="bg-[#2c5f6f] text-white p-4 rounded-lg">
        <div className="flex items-center gap-3">
          <Activity className="h-6 w-6" />
          <div>
            <h3 className="text-lg font-semibold">Record Vital Signs</h3>
            <p className="text-sm text-white/80">Patient: {patientName}</p>
          </div>
        </div>
      </div>

      {/* Temperature */}
      <div className="border rounded-lg p-4">
        <div className="flex items-center gap-2 mb-3">
          <Thermometer className="h-5 w-5 text-[#2c5f6f]" />
          <h4 className="font-semibold text-gray-900">Temperature</h4>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Value (°C)</label>
            <Input
              type="number"
              step="0.1"
              placeholder="37.0"
              value={formData.temperature}
              onChange={(e) => setFormData({ ...formData, temperature: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Method</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4a9aaf]"
              value={formData.temperatureMethod}
              onChange={(e) => setFormData({ ...formData, temperatureMethod: e.target.value as any })}
            >
              <option value="oral">Oral</option>
              <option value="rectal">Rectal</option>
              <option value="axillary">Axillary</option>
              <option value="tympanic">Tympanic</option>
              <option value="temporal">Temporal</option>
            </select>
          </div>
        </div>
      </div>

      {/* Blood Pressure */}
      <div className="border rounded-lg p-4">
        <div className="flex items-center gap-2 mb-3">
          <Activity className="h-5 w-5 text-[#2c5f6f]" />
          <h4 className="font-semibold text-gray-900">Blood Pressure</h4>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Systolic (mmHg)</label>
            <Input
              type="number"
              placeholder="120"
              value={formData.systolic}
              onChange={(e) => setFormData({ ...formData, systolic: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Diastolic (mmHg)</label>
            <Input
              type="number"
              placeholder="80"
              value={formData.diastolic}
              onChange={(e) => setFormData({ ...formData, diastolic: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Position</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4a9aaf]"
              value={formData.bpPosition}
              onChange={(e) => setFormData({ ...formData, bpPosition: e.target.value as any })}
            >
              <option value="sitting">Sitting</option>
              <option value="standing">Standing</option>
              <option value="lying">Lying</option>
            </select>
          </div>
        </div>
      </div>

      {/* Pulse */}
      <div className="border rounded-lg p-4">
        <div className="flex items-center gap-2 mb-3">
          <Heart className="h-5 w-5 text-[#2c5f6f]" />
          <h4 className="font-semibold text-gray-900">Pulse</h4>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Rate (bpm)</label>
            <Input
              type="number"
              placeholder="72"
              value={formData.pulseRate}
              onChange={(e) => setFormData({ ...formData, pulseRate: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Rhythm</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4a9aaf]"
              value={formData.pulseRhythm}
              onChange={(e) => setFormData({ ...formData, pulseRhythm: e.target.value as any })}
            >
              <option value="regular">Regular</option>
              <option value="irregular">Irregular</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Strength</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4a9aaf]"
              value={formData.pulseStrength}
              onChange={(e) => setFormData({ ...formData, pulseStrength: e.target.value as any })}
            >
              <option value="weak">Weak</option>
              <option value="normal">Normal</option>
              <option value="bounding">Bounding</option>
            </select>
          </div>
        </div>
      </div>

      {/* Respiratory Rate */}
      <div className="border rounded-lg p-4">
        <div className="flex items-center gap-2 mb-3">
          <Wind className="h-5 w-5 text-[#2c5f6f]" />
          <h4 className="font-semibold text-gray-900">Respiratory Rate</h4>
        </div>
        <div className="w-1/3">
          <label className="block text-sm text-gray-700 mb-1">Rate (breaths/min)</label>
          <Input
            type="number"
            placeholder="16"
            value={formData.respiratoryRate}
            onChange={(e) => setFormData({ ...formData, respiratoryRate: e.target.value })}
          />
        </div>
      </div>

      {/* Oxygen Saturation */}
      <div className="border rounded-lg p-4">
        <div className="flex items-center gap-2 mb-3">
          <Droplet className="h-5 w-5 text-[#2c5f6f]" />
          <h4 className="font-semibold text-gray-900">Oxygen Saturation</h4>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-sm text-gray-700 mb-1">SpO2 (%)</label>
            <Input
              type="number"
              step="0.1"
              placeholder="98"
              value={formData.oxygenSaturation}
              onChange={(e) => setFormData({ ...formData, oxygenSaturation: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Oxygen Status</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4a9aaf]"
              value={formData.onRoomAir ? 'room_air' : 'supplemental'}
              onChange={(e) => setFormData({ ...formData, onRoomAir: e.target.value === 'room_air' })}
            >
              <option value="room_air">Room Air</option>
              <option value="supplemental">Supplemental O2</option>
            </select>
          </div>
          {!formData.onRoomAir && (
            <div>
              <label className="block text-sm text-gray-700 mb-1">O2 Flow (L/min)</label>
              <Input
                type="number"
                step="0.5"
                placeholder="2"
                value={formData.oxygenFlow}
                onChange={(e) => setFormData({ ...formData, oxygenFlow: e.target.value })}
              />
            </div>
          )}
        </div>
      </div>

      {/* Body Measurements */}
      <div className="border rounded-lg p-4">
        <div className="flex items-center gap-2 mb-3">
          <Weight className="h-5 w-5 text-[#2c5f6f]" />
          <h4 className="font-semibold text-gray-900">Body Measurements</h4>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Weight</label>
            <div className="flex gap-2">
              <Input
                type="number"
                step="0.1"
                placeholder="70"
                value={formData.weight}
                onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                className="flex-1"
              />
              <select 
                value={formData.weightUnit}
                onChange={(e) => setFormData({ ...formData, weightUnit: e.target.value as any })}
                className="w-20 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4a9aaf]"
              >
                <option value="kg">kg</option>
                <option value="lbs">lbs</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Height</label>
            <div className="flex gap-2">
              <Input
                type="number"
                step="0.1"
                placeholder="170"
                value={formData.height}
                onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                className="flex-1"
              />
              <select 
                value={formData.heightUnit}
                onChange={(e) => setFormData({ ...formData, heightUnit: e.target.value as any })}
                className="w-24 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4a9aaf]"
              >
                <option value="cm">cm</option>
                <option value="inches">inches</option>
              </select>
            </div>
          </div>
        </div>
        {bmi && (
          <div className="mt-3 p-3 bg-[#e8f4f7] rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">Body Mass Index (BMI)</span>
              <div className="text-right">
                <span className="text-lg font-bold text-[#2c5f6f]">{bmi}</span>
                <span className={`ml-2 text-sm font-medium ${getBmiCategory(bmi).color}`}>
                  {getBmiCategory(bmi).text}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Pain Level */}
      <div className="border rounded-lg p-4">
        <div className="mb-3">
          <h4 className="font-semibold text-gray-900 mb-1">Pain Level</h4>
          <p className="text-sm text-gray-600">On a scale of 0-10 (0 = No pain, 10 = Worst pain)</p>
        </div>
        <Input
          type="number"
          min="0"
          max="10"
          placeholder="0-10"
          value={formData.painLevel}
          onChange={(e) => setFormData({ ...formData, painLevel: e.target.value })}
          className="w-32"
        />
      </div>

      {/* Additional Notes */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Additional Notes</label>
        <Textarea
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="Any additional observations or notes..."
          rows={3}
        />
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 justify-end border-t pt-4">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={isSaving}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isSaving}
          className="bg-[#2c5f6f] hover:bg-[#234d5a]"
        >
          <Save className="h-4 w-4 mr-2" />
          {isSaving ? 'Saving...' : 'Save Vital Signs'}
        </Button>
      </div>
    </form>
  );
}


