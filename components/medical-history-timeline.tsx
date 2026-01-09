'use client';

import React, { useState } from 'react';
import { MedicalHistoryEvent, MedicalEventType } from '@/lib/types';
import { 
  Calendar,
  Stethoscope,
  Pill,
  FlaskConical,
  Scissors,
  Syringe,
  AlertCircle,
  FileText,
  ChevronDown,
  ChevronUp,
  Filter
} from 'lucide-react';
import { format } from 'date-fns';
import Button from './button';

interface MedicalHistoryTimelineProps {
  events: MedicalHistoryEvent[];
  patientName?: string;
}

const EVENT_ICONS: Record<MedicalEventType, React.ElementType> = {
  visit: Stethoscope,
  diagnosis: AlertCircle,
  prescription: Pill,
  lab_test: FlaskConical,
  procedure: Scissors,
  vaccination: Syringe,
  allergy_recorded: AlertCircle,
  note: FileText,
};

const EVENT_COLORS: Record<MedicalEventType, { bg: string; text: string; border: string }> = {
  visit: { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-300' },
  diagnosis: { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-300' },
  prescription: { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-300' },
  lab_test: { bg: 'bg-purple-100', text: 'text-purple-800', border: 'border-purple-300' },
  procedure: { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-300' },
  vaccination: { bg: 'bg-teal-100', text: 'text-teal-800', border: 'border-teal-300' },
  allergy_recorded: { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-300' },
  note: { bg: 'bg-gray-100', text: 'text-gray-800', border: 'border-gray-300' },
};

const EVENT_LABELS: Record<MedicalEventType, string> = {
  visit: 'Visit',
  diagnosis: 'Diagnosis',
  prescription: 'Prescription',
  lab_test: 'Lab Test',
  procedure: 'Procedure',
  vaccination: 'Vaccination',
  allergy_recorded: 'Allergy',
  note: 'Note',
};

export default function MedicalHistoryTimeline({ 
  events, 
  patientName 
}: MedicalHistoryTimelineProps) {
  const [expandedEvents, setExpandedEvents] = useState<Set<string>>(new Set());
  const [filterType, setFilterType] = useState<MedicalEventType | 'all'>('all');
  const [showFilters, setShowFilters] = useState(false);

  // Sort events by date (most recent first)
  const sortedEvents = [...events].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  // Filter events by type
  const filteredEvents = filterType === 'all' 
    ? sortedEvents 
    : sortedEvents.filter(event => event.type === filterType);

  const toggleEventExpansion = (eventId: string) => {
    setExpandedEvents(prev => {
      const newSet = new Set(prev);
      if (newSet.has(eventId)) {
        newSet.delete(eventId);
      } else {
        newSet.add(eventId);
      }
      return newSet;
    });
  };

  if (events.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center">
          <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-[#333333] mb-2">No Medical History</h3>
          <p className="text-[#666666]">
            {patientName ? `${patientName} has` : 'This patient has'} no recorded medical history yet.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header with Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-[#333333]">Medical History Timeline</h2>
            <p className="text-sm text-[#666666] mt-1">
              {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'} recorded
            </p>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="h-4 w-4 mr-2" />
            Filter Events
          </Button>
        </div>

        {/* Filter Options */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilterType('all')}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  filterType === 'all'
                    ? 'bg-[#4a9aaf] text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                All Events
              </button>
              {Object.entries(EVENT_LABELS).map(([type, label]) => {
                const colors = EVENT_COLORS[type as MedicalEventType];
                return (
                  <button
                    key={type}
                    onClick={() => setFilterType(type as MedicalEventType)}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                      filterType === type
                        ? `${colors.bg} ${colors.text} border ${colors.border}`
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Timeline */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[23px] top-0 bottom-0 w-0.5 bg-gray-200" />

          {/* Events */}
          <div className="space-y-6">
            {filteredEvents.map((event, index) => {
              const Icon = EVENT_ICONS[event.type];
              const colors = EVENT_COLORS[event.type];
              const isExpanded = expandedEvents.has(event.id);
              const hasDetails = event.description || event.metadata;

              return (
                <div key={event.id} className="relative pl-14">
                  {/* Icon */}
                  <div 
                    className={`absolute left-0 w-12 h-12 rounded-full flex items-center justify-center ${
                      colors.bg
                    } ${colors.border} border-2`}
                  >
                    <Icon className={`h-5 w-5 ${colors.text}`} />
                  </div>

                  {/* Content */}
                  <div className={`bg-[#f8f9fa] rounded-lg p-4 hover:shadow-md transition-shadow ${
                    hasDetails ? 'cursor-pointer' : ''
                  }`}
                    onClick={() => hasDetails && toggleEventExpansion(event.id)}
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                            colors.bg
                          } ${colors.text}`}>
                            {EVENT_LABELS[event.type]}
                          </span>
                          <span className="text-sm text-[#666666]">
                            {format(new Date(event.date), 'MMM dd, yyyy')}
                          </span>
                        </div>
                        <h3 className="text-base font-semibold text-[#333333] mb-1">
                          {event.title}
                        </h3>
                        {event.doctorName && (
                          <p className="text-sm text-[#666666]">
                            by {event.doctorName}
                          </p>
                        )}
                      </div>
                      {hasDetails && (
                        <button className="p-1 hover:bg-gray-200 rounded">
                          {isExpanded ? (
                            <ChevronUp className="h-5 w-5 text-[#666666]" />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-[#666666]" />
                          )}
                        </button>
                      )}
                    </div>

                    {/* Expanded Details */}
                    {isExpanded && hasDetails && (
                      <div className="mt-4 pt-4 border-t border-gray-300 space-y-3">
                        {event.description && (
                          <div>
                            <h4 className="text-sm font-semibold text-[#333333] mb-1">Description</h4>
                            <p className="text-sm text-[#666666]">{event.description}</p>
                          </div>
                        )}

                        {event.metadata && (
                          <div className="space-y-2">
                            {event.metadata.diagnosis && (
                              <div>
                                <span className="text-sm font-semibold text-[#333333]">Diagnosis: </span>
                                <span className="text-sm text-[#666666]">{event.metadata.diagnosis}</span>
                              </div>
                            )}
                            {event.metadata.medication && (
                              <div>
                                <span className="text-sm font-semibold text-[#333333]">Medication: </span>
                                <span className="text-sm text-[#666666]">{event.metadata.medication}</span>
                              </div>
                            )}
                            {event.metadata.dosage && (
                              <div>
                                <span className="text-sm font-semibold text-[#333333]">Dosage: </span>
                                <span className="text-sm text-[#666666]">{event.metadata.dosage}</span>
                              </div>
                            )}
                            {event.metadata.duration && (
                              <div>
                                <span className="text-sm font-semibold text-[#333333]">Duration: </span>
                                <span className="text-sm text-[#666666]">{event.metadata.duration}</span>
                              </div>
                            )}
                            {event.metadata.testResults && (
                              <div>
                                <span className="text-sm font-semibold text-[#333333]">Test Results: </span>
                                <span className="text-sm text-[#666666]">{event.metadata.testResults}</span>
                              </div>
                            )}
                            {event.metadata.severity && (
                              <div>
                                <span className="text-sm font-semibold text-[#333333]">Severity: </span>
                                <span className={`text-sm font-medium ${
                                  event.metadata.severity === 'critical' ? 'text-red-600' :
                                  event.metadata.severity === 'high' ? 'text-orange-600' :
                                  event.metadata.severity === 'medium' ? 'text-yellow-600' :
                                  'text-green-600'
                                }`}>
                                  {event.metadata.severity.charAt(0).toUpperCase() + event.metadata.severity.slice(1)}
                                </span>
                              </div>
                            )}
                          </div>
                        )}

                        {event.attachments && event.attachments.length > 0 && (
                          <div>
                            <h4 className="text-sm font-semibold text-[#333333] mb-2">Attachments</h4>
                            <div className="space-y-1">
                              {event.attachments.map((attachment, i) => (
                                <a
                                  key={i}
                                  href={attachment}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-sm text-[#4a9aaf] hover:underline block"
                                >
                                  Document {i + 1}
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
