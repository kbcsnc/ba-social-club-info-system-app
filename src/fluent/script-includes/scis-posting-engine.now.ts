import '@servicenow/sdk/global';
import { ScriptInclude } from '@servicenow/sdk/core';

export const SCISPostingEngine = ScriptInclude({
    $id: Now.ID['SCISPostingEngine'],
    name: 'SCISPostingEngine',
    script: Now.include('../../server/script-includes/scis-posting-engine.js'),
    description: 'Orchestrates the posting process for subscriptions, gymnasium fees, and event applications. Uses SCISEligibilityChecker, SCISFeeResolver, and SCISBankFileFormatter to generate bank files and create posting records.',
    accessibleFrom: 'package_private',
    active: true
});
