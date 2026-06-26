import '@servicenow/sdk/global';
import { ScriptInclude } from '@servicenow/sdk/core';

export const SCISBankFileFormatter = ScriptInclude({
    $id: Now.ID['SCISBankFileFormatter'],
    name: 'SCISBankFileFormatter',
    script: Now.include('../../server/script-includes/scis-bank-file-formatter.js'),
    description: 'Formats fixed-width bank files for CMB Wing Lung Bank credit card debit. Generates 80-character header, transaction, and trailer lines per the bank file specification.',
    accessibleFrom: 'package_private',
    active: true
});
