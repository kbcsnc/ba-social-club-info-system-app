import '@servicenow/sdk/global';
import { BusinessRule } from '@servicenow/sdk/core';
import { setApplicationDefaults } from '../../server/business-rules/application-defaults.js';
import { calculateTotalAmount } from '../../server/business-rules/calculate-total.js';
import { validateStateTransition } from '../../server/business-rules/validate-state-transition.js';
import { setPostDateOnConfirm } from '../../server/business-rules/set-post-date.js';

// BR1: Auto-set Application Date on Insert
BusinessRule({
    $id: Now.ID['x_snc_social_club_br_application_defaults'],
    name: 'SSC Application Defaults on Insert',
    table: 'x_snc_social_club_application',
    when: 'before',
    action: ['insert'],
    script: setApplicationDefaults,
    order: 50,
    active: true,
    description: 'Sets application_date to current date/time, status to waiting, and submitted_by to self_service if not already set on insert.',
});

// BR2: Calculate Total Amount
BusinessRule({
    $id: Now.ID['x_snc_social_club_br_calculate_total'],
    name: 'SSC Calculate Total Amount',
    table: 'x_snc_social_club_application',
    when: 'before',
    action: ['insert', 'update'],
    script: calculateTotalAmount,
    order: 100,
    active: true,
    description: 'Calculates total_amount as sum of (ticket_qty_N * ticket_amount_N) for N=1..8.',
});

// BR3: Validate State Transitions
BusinessRule({
    $id: Now.ID['x_snc_social_club_br_validate_state_transition'],
    name: 'SSC Validate State Transition',
    table: 'x_snc_social_club_application',
    when: 'before',
    action: ['update'],
    script: validateStateTransition,
    order: 200,
    active: true,
    condition: 'current.status.changesTo()',
    description: 'Only allows status transitions: waiting→confirm, waiting→cancel. Aborts with error message on invalid transitions.',
});

// BR4: Auto-set post_date when confirmed
BusinessRule({
    $id: Now.ID['br_app_set_post_date'],
    name: 'SSC Set Post Date on Confirm',
    table: 'x_snc_social_club_application',
    when: 'before',
    action: ['update'],
    script: setPostDateOnConfirm,
    order: 150,
    active: true,
    condition: "current.status.changesTo('confirm')",
    description: 'Auto-sets post_date to current date when application status changes to confirm if not already set.',
});
