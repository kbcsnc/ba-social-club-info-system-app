var SCISFeeResolver = Class.create();
SCISFeeResolver.prototype = {
    initialize: function() {},

    /**
     * Resolves the fee amount for a given fee type and effective date.
     * @param {string} feeType - The fee type (e.g., "monthly_subscription", "gym_member")
     * @param {string} effectiveDate - The date to check against (format: YYYY-MM-DD)
     * @returns {number|null} The fee amount as a number, or null if no matching schedule found
     */
    resolve: function(feeType, effectiveDate) {
        var gr = new GlideRecord('x_snc_social_club_fee_schedule');
        gr.addQuery('fee_type', feeType);
        gr.addQuery('effective_start', '<=', effectiveDate);

        var qc = gr.addQuery('effective_end', '>=', effectiveDate);
        qc.addOrCondition('effective_end', '');
        qc.addOrCondition('effective_end', 'NULL');

        gr.query();

        if (gr.next()) {
            var amount = parseFloat(gr.getValue('amount'));
            return isNaN(amount) ? null : amount;
        }

        return null;
    },

    /**
     * Returns an object with all fee types and their current rates for a given date.
     * @param {string} effectiveDate - The date to check against (format: YYYY-MM-DD)
     * @returns {object} An object keyed by fee_type with amount values
     */
    getAllRates: function(effectiveDate) {
        var rates = {};
        var gr = new GlideRecord('x_snc_social_club_fee_schedule');
        gr.addQuery('effective_start', '<=', effectiveDate);

        var qc = gr.addQuery('effective_end', '>=', effectiveDate);
        qc.addOrCondition('effective_end', '');
        qc.addOrCondition('effective_end', 'NULL');

        gr.query();

        while (gr.next()) {
            var feeType = gr.getValue('fee_type');
            var amount = parseFloat(gr.getValue('amount'));
            if (!isNaN(amount)) {
                rates[feeType] = amount;
            }
        }

        return rates;
    },

    type: 'SCISFeeResolver'
};
