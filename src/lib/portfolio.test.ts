import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_GATE_STATE,
  buildMailtoInquiryUrl,
  buildWhatsAppInquiryUrl,
  completeGateEntry,
  filterSkillGroups,
  findRelatedProjectForService,
  findServiceById,
  getCopyrightYear,
  isValidPdfResponse,
  resolveGateActivate,
  resolveGateExit,
  resolveGateHoverEnter,
  resolveGateHoverLeave,
  validateInquiryInput,
} from './portfolio';

test('filterSkillGroups returns all groups when category is all', () => {
  const all = filterSkillGroups('all');
  assert.equal(all.length, 6);
});

test('filterSkillGroups filters to a single matching category', () => {
  const mobile = filterSkillGroups('mobile');
  assert.equal(mobile.length, 1);
  assert.equal(mobile[0].title, 'Mobile Development');
  assert.deepEqual(mobile[0].items, ['Flutter', 'Dart', 'XML']);
});

test('findServiceById finds matching service or returns null', () => {
  const service = findServiceById('full-stack-web');
  assert.equal(service?.number, '01');
  assert.equal(service?.title, 'Full Stack Web Development');
  assert.equal(service?.features.length, 4);
  assert.equal(findServiceById('nonexistent'), null);
  assert.equal(findServiceById(null), null);
});

test('findRelatedProjectForService resolves live project when linked and null otherwise', () => {
  const fullStack = findServiceById('full-stack-web');
  const flutter = findServiceById('flutter-mobile');
  assert.equal(findRelatedProjectForService(fullStack)?.title, 'Heritage Antiques');
  assert.equal(findRelatedProjectForService(flutter), null);
});

test('desktop gate interaction opens on hover, closes on leave, and transitions entering -> interior on click', () => {
  let state = resolveGateHoverEnter(INITIAL_GATE_STATE, 'full-stack-web', 'mouse');
  assert.deepEqual(state, {
    openGateId: 'full-stack-web',
    enteredGateId: null,
    entryPhase: 'idle',
  });

  state = resolveGateHoverLeave(state, 'full-stack-web', 'mouse');
  assert.deepEqual(state, {
    openGateId: null,
    enteredGateId: null,
    entryPhase: 'idle',
  });

  state = resolveGateHoverEnter(state, 'ecommerce', 'mouse');
  state = resolveGateActivate(state, 'ecommerce', 'mouse');
  assert.deepEqual(state, {
    openGateId: 'ecommerce',
    enteredGateId: 'ecommerce',
    entryPhase: 'entering',
  });

  // Hover leave during entering or interior never closes or interrupts the transition
  state = resolveGateHoverLeave(state, 'ecommerce', 'mouse');
  assert.equal(state.entryPhase, 'entering');

  // Completing doorway pass-through moves into full editorial interior
  state = completeGateEntry(state, 'ecommerce');
  assert.deepEqual(state, {
    openGateId: 'ecommerce',
    enteredGateId: 'ecommerce',
    entryPhase: 'interior',
  });

  // Back to Services resets all gates to closed
  state = resolveGateExit();
  assert.deepEqual(state, INITIAL_GATE_STATE);
});

test('touch gate interaction opens on first tap and starts cinematic entry on second tap', () => {
  let state = resolveGateActivate(INITIAL_GATE_STATE, 'frontend', 'touch');
  assert.deepEqual(state, {
    openGateId: 'frontend',
    enteredGateId: null,
    entryPhase: 'idle',
  });

  state = resolveGateActivate(state, 'frontend', 'touch');
  assert.deepEqual(state, {
    openGateId: 'frontend',
    enteredGateId: 'frontend',
    entryPhase: 'entering',
  });

  // Tapping a different gate while idle switches open state instead of entering immediately
  state = resolveGateActivate(
    { openGateId: 'frontend', enteredGateId: null, entryPhase: 'idle' },
    'backend-api',
    'touch',
  );
  assert.deepEqual(state, {
    openGateId: 'backend-api',
    enteredGateId: null,
    entryPhase: 'idle',
  });
});

test('validateInquiryInput rejects empty name or short message', () => {
  const missingName = validateInquiryInput({
    senderName: ' ',
    serviceInterest: 'Frontend Development',
    message: 'Need a React site built.',
  });
  assert.equal(missingName.valid, false);

  const shortMessage = validateInquiryInput({
    senderName: 'Sara',
    serviceInterest: '',
    message: 'Hi',
  });
  assert.equal(shortMessage.valid, false);

  const valid = validateInquiryInput({
    senderName: 'Sara',
    serviceInterest: 'E-Commerce Development',
    message: 'Looking to build an online store with Supabase.',
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.error, null);
});

test('buildMailtoInquiryUrl and buildWhatsAppInquiryUrl encode recipient and message', () => {
  const payload = {
    senderName: 'Zain',
    serviceInterest: 'Web Application Development',
    message: 'Need a custom client portal.',
  };

  const mailto = buildMailtoInquiryUrl(payload);
  assert.ok(mailto.startsWith('mailto:abdul.rrehman90123@gmail.com?'));
  assert.ok(mailto.includes('Web%20Application%20Development'));

  const wa = buildWhatsAppInquiryUrl(payload);
  assert.ok(wa.startsWith('https://wa.me/923422469685?text='));
  assert.ok(wa.includes('Zain'));
});

test('isValidPdfResponse distinguishes real PDFs from HTML 404 fallbacks', () => {
  assert.equal(isValidPdfResponse('application/pdf', true), true);
  assert.equal(isValidPdfResponse('text/html; charset=utf-8', true), false);
  assert.equal(isValidPdfResponse('application/pdf', false), false);
  assert.equal(isValidPdfResponse(null, true), false);
});

test('getCopyrightYear returns dynamic numeric year', () => {
  assert.equal(getCopyrightYear(new Date('2026-12-03T12:00:00Z')), 2026);
});
