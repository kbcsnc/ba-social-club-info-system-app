import '@servicenow/sdk/global';
import { ScriptInclude } from '@servicenow/sdk/core';

export const SCISMemberIDGenerator = ScriptInclude({
    $id: Now.ID['SCISMemberIDGenerator'],
    name: 'SCISMemberIDGenerator',
    script: Now.include('../../server/script-includes/scis-member-id-generator.js'),
    description: 'Generates unique member IDs with format {letter}{5-digit-sequence}. Provides methods to generate new IDs, extract sequence numbers, and check availability.',
    accessibleFrom: 'package_private',
    active: true
});
