var SCISMemberIDGenerator = Class.create();
SCISMemberIDGenerator.prototype = {
    initialize: function() {},

    /**
     * Generates a new member ID based on the family name.
     * Format: {first_uppercase_char_of_surname}{5-digit_zero-padded_sequence}
     * Sequence is global across all members.
     * @param {string} familyName - The member's family name
     * @returns {string} The formatted member ID (e.g., "C00042")
     */
    generate: function(familyName) {
        var prefix = familyName.substring(0, 1).toUpperCase();
        var maxSeq = 0;

        var ga = new GlideAggregate('x_snc_social_club_member');
        ga.addAggregate('MAX', 'member_id');
        ga.query();

        if (ga.next()) {
            var maxId = ga.getAggregate('MAX', 'member_id');
            if (maxId) {
                maxSeq = this._extractSequence(maxId);
            }
        }

        var newSeq = maxSeq + 1;
        var seqStr = '' + newSeq;
        while (seqStr.length < 5) {
            seqStr = '0' + seqStr;
        }

        return prefix + seqStr;
    },

    /**
     * Extracts the numeric sequence portion from a member ID string.
     * @param {string} memberId - The member ID (e.g., "C00042")
     * @returns {number} The numeric sequence value
     */
    _extractSequence: function(memberId) {
        if (!memberId || memberId.length < 2) {
            return 0;
        }
        var numPart = memberId.substring(1);
        var parsed = parseInt(numPart, 10);
        return isNaN(parsed) ? 0 : parsed;
    },

    /**
     * Checks if a given member_id is not currently in use by a Normal-status member.
     * @param {string} memberId - The member ID to check
     * @returns {boolean} true if the ID is available (not in use)
     */
    isAvailable: function(memberId) {
        var gr = new GlideRecord('x_snc_social_club_member');
        gr.addQuery('member_id', memberId);
        gr.addQuery('current_status', 'normal');
        gr.query();
        return !gr.hasNext();
    },

    type: 'SCISMemberIDGenerator'
};
