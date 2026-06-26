var SCISEligibilityChecker = Class.create();
SCISEligibilityChecker.prototype = {
    initialize: function() {},

    isEligibleForMonthlySubscription: function(memberSysId, postingDate) {
        var memberGr = new GlideRecord('x_snc_social_club_member');
        if (!memberGr.get(memberSysId)) {
            return { eligible: false, reason: 'Member not found' };
        }

        var status = memberGr.getValue('current_status');
        if (status !== 'normal') {
            return { eligible: false, reason: 'Member status is not normal (current: ' + status + ')' };
        }

        var manualCard = memberGr.getValue('manual_card');
        if (manualCard == 'true' || manualCard == '1') {
            return { eligible: false, reason: 'Member is flagged as manual_card' };
        }

        var paidThrough = memberGr.getValue('subscription_paid_through');
        if (paidThrough && paidThrough >= postingDate) {
            return { eligible: false, reason: 'Subscription already paid through ' + paidThrough };
        }

        var memberName = memberGr.getValue('name');
        var cardGr = new GlideRecord('x_snc_social_club_member_card');
        cardGr.addQuery('member', memberSysId);
        cardGr.addQuery('holder_no', '01');
        cardGr.addQuery('card_status', 'active');
        cardGr.query();

        if (!cardGr.hasNext()) {
            cardGr = new GlideRecord('x_snc_social_club_member_card');
            cardGr.addQuery('holder_name', memberName);
            cardGr.addQuery('holder_no', '01');
            cardGr.addQuery('card_status', 'active');
            cardGr.query();
        }

        if (!cardGr.next()) {
            return { eligible: false, reason: 'No active primary card (holder_no 01) found' };
        }

        return { eligible: true, reason: 'Eligible for monthly subscription posting' };
    },

    isEligibleForGymPosting: function(memberSysId, postingDate) {
        var memberGr = new GlideRecord('x_snc_social_club_member');
        if (!memberGr.get(memberSysId)) {
            return { eligible: false, reason: 'Member not found' };
        }

        var status = memberGr.getValue('current_status');
        if (status !== 'normal') {
            return { eligible: false, reason: 'Member status is not normal (current: ' + status + ')' };
        }

        var manualCard = memberGr.getValue('manual_card');
        if (manualCard == 'true' || manualCard == '1') {
            return { eligible: false, reason: 'Member is flagged as manual_card' };
        }

        var gymMember = memberGr.getValue('gym_member');
        if (gymMember != 'true' && gymMember != '1') {
            return { eligible: false, reason: 'Member is not a gym member' };
        }

        return { eligible: true, reason: 'Eligible for gymnasium posting' };
    },

    isEligibleForEventPosting: function(applicationSysId) {
        var appGr = new GlideRecord('x_snc_social_club_application');
        if (!appGr.get(applicationSysId)) {
            return { eligible: false, reason: 'Application not found' };
        }

        var status = appGr.getValue('status');
        if (status !== 'confirm') {
            return { eligible: false, reason: 'Application status is not confirm (current: ' + status + ')' };
        }

        var posted = appGr.getValue('posted');
        if (posted == 'true' || posted == '1') {
            return { eligible: false, reason: 'Application has already been posted' };
        }

        return { eligible: true, reason: 'Eligible for event posting' };
    },

    type: 'SCISEligibilityChecker'
};
