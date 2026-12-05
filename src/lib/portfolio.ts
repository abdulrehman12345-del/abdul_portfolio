import { PROJECTS_LIST, type ProjectItem } from '../data/projects';
import { SKILL_GROUPS, type SkillCategoryId, type SkillGroup } from '../data/skills';
import { SERVICES_LIST, type ServiceItem } from '../data/services';
import { CONTACT_DETAILS } from '../data/social-links';

export function filterSkillGroups(
  category: SkillCategoryId,
  groups: SkillGroup[] = SKILL_GROUPS,
): SkillGroup[] {
  if (category === 'all') {
    return groups;
  }
  return groups.filter((group) => group.id === category);
}

export function findServiceById(
  id: string | null,
  services: ServiceItem[] = SERVICES_LIST,
): ServiceItem | null {
  if (!id) return null;
  return services.find((service) => service.id === id) ?? null;
}

export function findRelatedProjectForService(
  service: ServiceItem | null,
  projects: ProjectItem[] = PROJECTS_LIST,
): ProjectItem | null {
  if (!service?.relatedProjectId) return null;
  return projects.find((project) => project.id === service.relatedProjectId) ?? null;
}

export type GateEntryPhase = 'idle' | 'entering' | 'interior';

export interface GateInteractionState {
  openGateId: string | null;
  enteredGateId: string | null;
  entryPhase: GateEntryPhase;
}

export const INITIAL_GATE_STATE: GateInteractionState = {
  openGateId: null,
  enteredGateId: null,
  entryPhase: 'idle',
};

export function resolveGateHoverEnter(
  state: GateInteractionState,
  gateId: string,
  pointerType: string,
): GateInteractionState {
  if (pointerType === 'touch' || state.entryPhase !== 'idle') {
    return state;
  }
  return {
    ...state,
    openGateId: gateId,
  };
}

export function resolveGateHoverLeave(
  state: GateInteractionState,
  gateId: string,
  pointerType: string,
): GateInteractionState {
  if (pointerType === 'touch') {
    return state;
  }
  if (state.enteredGateId === gateId || state.entryPhase !== 'idle') {
    return state;
  }
  if (state.openGateId !== gateId) {
    return state;
  }
  return {
    ...state,
    openGateId: null,
  };
}

export function resolveGateActivate(
  state: GateInteractionState,
  gateId: string,
  pointerType: string,
): GateInteractionState {
  if (state.entryPhase !== 'idle') {
    return state;
  }

  if (pointerType === 'touch') {
    if (state.openGateId !== gateId) {
      return {
        openGateId: gateId,
        enteredGateId: null,
        entryPhase: 'idle',
      };
    }
    return {
      openGateId: gateId,
      enteredGateId: gateId,
      entryPhase: 'entering',
    };
  }

  return {
    openGateId: gateId,
    enteredGateId: gateId,
    entryPhase: 'entering',
  };
}

export function completeGateEntry(
  state: GateInteractionState,
  gateId: string,
): GateInteractionState {
  if (state.enteredGateId !== gateId || state.entryPhase !== 'entering') {
    return state;
  }
  return {
    openGateId: gateId,
    enteredGateId: gateId,
    entryPhase: 'interior',
  };
}

export function resolveGateExit(): GateInteractionState {
  return {
    openGateId: null,
    enteredGateId: null,
    entryPhase: 'idle',
  };
}

export interface ProjectInquiryPayload {
  senderName: string;
  companyName?: string;
  email?: string;
  whatsapp?: string;
  serviceInterest: string;
  estimatedBudget?: string;
  projectTimeline?: string;
  message: string;
}

export function buildMailtoInquiryUrl(payload: ProjectInquiryPayload): string {
  const subject = payload.serviceInterest
    ? `Project Inquiry — ${payload.serviceInterest}`
    : 'Project Inquiry';
  const lines = [
    payload.senderName.trim() ? `Name: ${payload.senderName.trim()}` : '',
    payload.companyName?.trim() ? `Company: ${payload.companyName.trim()}` : '',
    payload.email?.trim() ? `Email: ${payload.email.trim()}` : '',
    payload.whatsapp?.trim() ? `WhatsApp: ${payload.whatsapp.trim()}` : '',
    payload.serviceInterest.trim() ? `Service: ${payload.serviceInterest.trim()}` : '',
    payload.estimatedBudget?.trim() ? `Budget: ${payload.estimatedBudget.trim()}` : '',
    payload.projectTimeline?.trim() ? `Timeline: ${payload.projectTimeline.trim()}` : '',
    '',
    payload.message.trim() || 'Hello Abdul, I would like to discuss a project.',
  ].filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''));

  const body = lines.join('\n').trim();
  return `mailto:${CONTACT_DETAILS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildWhatsAppInquiryUrl(payload: ProjectInquiryPayload, targetNumber?: string): string {
  const parts = [
    'Hello Abdul,',
    payload.senderName.trim() ? `Name: ${payload.senderName.trim()}.` : '',
    payload.companyName?.trim() ? `Company: ${payload.companyName.trim()}.` : '',
    payload.email?.trim() ? `Email: ${payload.email.trim()}.` : '',
    payload.whatsapp?.trim() ? `WhatsApp: ${payload.whatsapp.trim()}.` : '',
    payload.serviceInterest.trim() ? `Service: ${payload.serviceInterest.trim()}.` : '',
    payload.estimatedBudget?.trim() ? `Budget: ${payload.estimatedBudget.trim()}.` : '',
    payload.projectTimeline?.trim() ? `Timeline: ${payload.projectTimeline.trim()}.` : '',
    `Project: ${payload.message.trim()}`,
  ].filter(Boolean);

  const cleanNumber = (targetNumber || CONTACT_DETAILS.whatsappNumber).replace(/\D/g, '');
  const text = parts.join('\n');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}

export function validateInquiryInput(payload: ProjectInquiryPayload): {
  valid: boolean;
  error: string | null;
} {
  if (!payload.senderName.trim()) {
    return { valid: false, error: 'Please enter your name before preparing the message.' };
  }
  if (!payload.message.trim() || payload.message.trim().length < 8) {
    return { valid: false, error: 'Please include a short project summary (at least 8 characters).' };
  }
  return { valid: true, error: null };
}

export function isValidPdfResponse(contentType: string | null, ok: boolean): boolean {
  if (!ok) return false;
  if (!contentType) return false;
  return contentType.toLowerCase().includes('application/pdf');
}

export function getCopyrightYear(date: Date = new Date()): number {
  return date.getFullYear();
}
