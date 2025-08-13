import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, sortableKeyboardCoordinates, rectSortingStrategy } from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Plus, Target, DollarSign, Calendar, User, LayoutGrid, List } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { leadsApi } from '../utils/api';
import { Lead } from '../types';
import { en } from '../locales/en';
import { cn } from '../utils/cn';
import toast from 'react-hot-toast';

const stageColors = {
  new: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  qualified: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  proposal: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  won: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  lost: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
};

interface LeadCardProps {
  lead: Lead;
  onEdit: (lead: Lead) => void;
}

const LeadCard: React.FC<LeadCardProps> = ({ lead, onEdit }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: lead._id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      layout
      className={cn(
        'bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 cursor-move hover:shadow-md transition-all duration-200',
        isDragging && 'opacity-50 shadow-xl'
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-medium text-gray-900 dark:text-gray-100 text-sm leading-tight">
          {lead.title}
        </h3>
        <Badge 
          className={cn('text-xs', stageColors[lead.stage])}
        >
          {en.leads.stages[lead.stage]}
        </Badge>
      </div>

      {/* Company */}
      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-2">
        <Target className="h-4 w-4 mr-1.5" />
        {typeof lead.company === 'object' ? lead.company.name : 'Unknown Company'}
      </div>

      {/* Value */}
      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-3">
        <DollarSign className="h-4 w-4 mr-1.5" />
        ${lead.value.toLocaleString()}
      </div>

      {/* Expected Close Date */}
      {lead.expectedCloseDate && (
        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-3">
          <Calendar className="h-4 w-4 mr-1.5" />
          {new Date(lead.expectedCloseDate).toLocaleDateString()}
        </div>
      )}

      {/* Assigned To */}
      {lead.assignedTo && (
        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-3">
          <User className="h-4 w-4 mr-1.5" />
          {typeof lead.assignedTo === 'object' 
            ? `${lead.assignedTo.firstName} ${lead.assignedTo.lastName}`
            : 'Assigned User'
          }
        </div>
      )}

      {/* Tags */}
      {lead.tags && lead.tags.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {lead.tags.slice(0, 2).map((tag, index) => (
            <Badge key={index} variant="secondary" size="sm">
              {tag}
            </Badge>
          ))}
          {lead.tags.length > 2 && (
            <Badge variant="default" size="sm">
              +{lead.tags.length - 2}
            </Badge>
          )}
        </div>
      )}
    </motion.div>
  );
};

interface StageColumnProps {
  stage: keyof typeof stageColors;
  leads: Lead[];
  onEdit: (lead: Lead) => void;
}

const StageColumn: React.FC<StageColumnProps> = ({ stage, leads, onEdit }) => {
  const stageLeads = leads.filter(lead => lead.stage === stage);
  
  return (
    <div className="flex-1 min-w-0">
      <div className="bg-gray-50 dark:bg-gray-800 rounded-t-lg p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900 dark:text-gray-100">
            {en.leads.stages[stage]}
          </h3>
          <Badge variant="default" size="sm">
            {stageLeads.length}
          </Badge>
        </div>
        <div className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          ${stageLeads.reduce((sum, lead) => sum + lead.value, 0).toLocaleString()}
        </div>
      </div>
      
      <div className="bg-gray-25 dark:bg-gray-900 p-2 min-h-96 rounded-b-lg">
        <SortableContext items={stageLeads.map(lead => lead._id)} strategy={rectSortingStrategy}>
          <div className="space-y-2">
            <AnimatePresence>
              {stageLeads.map((lead) => (
                <LeadCard key={lead._id} lead={lead} onEdit={onEdit} />
              ))}
            </AnimatePresence>
          </div>
        </SortableContext>
      </div>
    </div>
  );
};

export const Leads: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'kanban' | 'list'>('kanban');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    loadLeads();
  }, []);

  const loadLeads = async () => {
    try {
      const response = await leadsApi.getAll();
      setLeads(response.data?.data || []);
    } catch (error) {
      toast.error('Failed to load leads');
    } finally {
      setLoading(false);
    }
  };

  const handleDragEnd = async (event: any) => {
    const { active, over } = event;

    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    // Find the lead being dragged
    const activeLead = leads.find(lead => lead._id === activeId);
    if (!activeLead) return;

    // Find the target stage
    let targetStage: keyof typeof stageColors;
    
    // Check if dropped on another lead
    const overLead = leads.find(lead => lead._id === overId);
    if (overLead) {
      targetStage = overLead.stage;
    } else {
      // Dropped on column header or empty space - need to determine stage
      return;
    }

    if (activeLead.stage === targetStage) return;

    try {
      // Optimistically update UI
      setLeads(prev => prev.map(lead => 
        lead._id === activeId ? { ...lead, stage: targetStage } : lead
      ));

      // Update on server
      await leadsApi.updateStage(activeId, targetStage);
      toast.success(en.leads.stageUpdated);
    } catch (error) {
      // Revert on error
      loadLeads();
      toast.error('Failed to update lead stage');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            {en.leads.title}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Manage your sales pipeline
          </p>
        </div>
        <div className="flex items-center space-x-4">
          {/* View Toggle */}
          <div className="flex rounded-lg border border-gray-300 dark:border-gray-600">
            <button
              onClick={() => setViewMode('kanban')}
              className={cn(
                'px-3 py-2 rounded-l-lg text-sm font-medium transition-colors',
                viewMode === 'kanban'
                  ? 'bg-primary-500 text-white'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
              )}
            >
              <LayoutGrid className="h-4 w-4 mr-2 inline" />
              {en.leads.kanbanView}
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={cn(
                'px-3 py-2 rounded-r-lg text-sm font-medium transition-colors',
                viewMode === 'list'
                  ? 'bg-primary-500 text-white'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
              )}
            >
              <List className="h-4 w-4 mr-2 inline" />
              {en.leads.listView}
            </button>
          </div>
          
          <Button onClick={() => setShowCreateModal(true)}>
            <Plus className="h-4 w-4 mr-2" />
            {en.leads.addLead}
          </Button>
        </div>
      </div>

      {/* Kanban View */}
      {viewMode === 'kanban' && (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <div className="flex gap-6 overflow-x-auto pb-4">
            {(['new', 'qualified', 'proposal', 'won', 'lost'] as const).map((stage) => (
              <StageColumn
                key={stage}
                stage={stage}
                leads={leads}
                onEdit={setEditingLead}
              />
            ))}
          </div>
        </DndContext>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Lead
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Company
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Value
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Stage
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Assigned To
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Expected Close
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {leads.map((lead, index) => (
                  <motion.tr
                    key={lead._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900 dark:text-gray-100">
                        {lead.title}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                      {typeof lead.company === 'object' ? lead.company.name : 'Unknown'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                      ${lead.value.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge className={stageColors[lead.stage]}>
                        {en.leads.stages[lead.stage]}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                      {lead.assignedTo && typeof lead.assignedTo === 'object'
                        ? `${lead.assignedTo.firstName} ${lead.assignedTo.lastName}`
                        : 'Unassigned'
                      }
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                      {lead.expectedCloseDate
                        ? new Date(lead.expectedCloseDate).toLocaleDateString()
                        : '-'
                      }
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Empty State */}
      {leads.length === 0 && !loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
            {en.leads.noLeads}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Start building your sales pipeline by creating your first lead.
          </p>
          <Button onClick={() => setShowCreateModal(true)}>
            <Plus className="h-4 w-4 mr-2" />
            {en.leads.addLead}
          </Button>
        </motion.div>
      )}

      {/* Create Lead Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title={en.leads.addLead}
        maxWidth="lg"
      >
        <div className="text-center py-8">
          <p className="text-gray-600 dark:text-gray-400">
            Lead creation form will be implemented here with React Hook Form + Zod validation
          </p>
        </div>
      </Modal>

      {/* Edit Lead Modal */}
      <Modal
        isOpen={!!editingLead}
        onClose={() => setEditingLead(null)}
        title={en.leads.editLead}
        maxWidth="lg"
      >
        <div className="text-center py-8">
          <p className="text-gray-600 dark:text-gray-400">
            Lead editing form will be implemented here
          </p>
        </div>
      </Modal>
    </div>
  );
};