import '@servicenow/sdk/global';
import { ScriptInclude } from '@servicenow/sdk/core';

export const SCISFeeResolver = ScriptInclude({
    $id: Now.ID['SCISFeeResolver'],
    name: 'SCISFeeResolver',
    script: Now.include('../../server/script-includes/scis-fee-resolver.js'),
    description: 'Resolves fee amounts from the fee_schedule table based on fee type and effective date. Supports single-type lookups and bulk rate retrieval.',
    accessibleFrom: 'package_private',
    active: true
});
