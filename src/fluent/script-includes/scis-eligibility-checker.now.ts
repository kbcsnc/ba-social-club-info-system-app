import '@servicenow/sdk/global';
import { ScriptInclude } from '@servicenow/sdk/core';

export const SCISEligibilityChecker = ScriptInclude({
    $id: Now.ID['SCISEligibilityChecker'],
    name: 'SCISEligibilityChecker',
    script: Now.include('../../server/script-includes/scis-eligibility-checker.js'),
    description: 'Checks member eligibility for various posting types including monthly subscription, gymnasium, and event postings. Returns eligibility status with reasons.',
    accessibleFrom: 'package_private',
    active: true
});
