var SCISPostingEngine = Class.create();
SCISPostingEngine.prototype = {
    initialize: function() {
        this.eligibilityChecker = new SCISEligibilityChecker();
        this.feeResolver = new SCISFeeResolver();
        this.bankFileFormatter = new SCISBankFileFormatter();
    },

    _findActiveCard: function(memberSysId, memberName) {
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

        if (cardGr.next()) {
            return cardGr;
        }
        return null;
    },

    postSubscription: function(postDate) {
        var feeAmount = this.feeResolver.resolve('monthly_subscription', postDate);
        if (feeAmount === null) {
            return { success: false, postingLogSysId: '', count: 0, totalAmount: 0, manualCardMembers: [] };
        }

        var transactions = [];
        var manualCardMembers = [];
        var memberGr = new GlideRecord('x_snc_social_club_member');
        memberGr.addQuery('current_status', 'normal');
        memberGr.query();

        while (memberGr.next()) {
            var memberSysId = memberGr.getUniqueValue();
            var manualCard = memberGr.getValue('manual_card');

            if (manualCard == 'true' || manualCard == '1') {
                manualCardMembers.push({ sys_id: memberSysId, member_id: memberGr.getValue('member_id') });
                continue;
            }

            var paidThrough = memberGr.getValue('subscription_paid_through');
            if (paidThrough && paidThrough >= postDate) {
                continue;
            }

            var memberName = memberGr.getValue('name');
            var card = this._findActiveCard(memberSysId, memberName);
            if (card) {
                transactions.push({
                    memberSysId: memberSysId,
                    cardToken: card.getValue('card_token'),
                    cardLastFour: card.getValue('card_last_four'),
                    holderNo: '01',
                    amount: feeAmount
                });
            }
        }

        if (transactions.length === 0) {
            return { success: true, postingLogSysId: '', count: 0, totalAmount: 0, manualCardMembers: manualCardMembers };
        }

        var merchantCode = gs.getProperty('x_snc_social_club.merchant_subs', '0003');
        var fileDate = postDate.replace(/-/g, '');
        var fileTxns = [];
        for (var i = 0; i < transactions.length; i++) {
            fileTxns.push({ cardToken: transactions[i].cardToken, amount: transactions[i].amount });
        }
        var fileContent = this.bankFileFormatter.buildFile(merchantCode, fileDate, fileTxns);
        var totalAmount = feeAmount * transactions.length;
        var filename = 'SUBS_' + fileDate + '.txt';

        var logGr = new GlideRecord('x_snc_social_club_posting_log');
        logGr.initialize();
        logGr.setValue('post_date', postDate);
        logGr.setValue('post_id', 'subs');
        logGr.setValue('filename', filename);
        logGr.setValue('posted_by', gs.getUserID());
        logGr.setValue('total_count', transactions.length);
        logGr.setValue('total_amount', totalAmount);
        logGr.setValue('status', 'posted');
        var logSysId = logGr.insert();

        for (var j = 0; j < transactions.length; j++) {
            var txn = transactions[j];
            var detailGr = new GlideRecord('x_snc_social_club_charge_detail');
            detailGr.initialize();
            detailGr.setValue('bill_date', postDate);
            detailGr.setValue('charge_type', 'm');
            detailGr.setValue('member', txn.memberSysId);
            detailGr.setValue('holder_no', txn.holderNo);
            detailGr.setValue('card_last_four', txn.cardLastFour);
            detailGr.setValue('card_token', txn.cardToken);
            detailGr.setValue('amount', txn.amount);
            detailGr.setValue('posting_log', logSysId);
            detailGr.insert();

            // Update member's subscription_paid_through to prevent double-posting
            var updateMember = new GlideRecord('x_snc_social_club_member');
            if (updateMember.get(txn.memberSysId)) {
                updateMember.setValue('subscription_paid_through', postDate);
                updateMember.update();
            }
        }

        var attachment = new GlideSysAttachment();
        attachment.write(logGr, filename, 'text/plain', fileContent);

        return { success: true, postingLogSysId: logSysId, count: transactions.length, totalAmount: totalAmount, manualCardMembers: manualCardMembers };
    },

    postGymnasium: function(location, postDate) {
        var feeAmount = this.feeResolver.resolve('gym_member', postDate);
        if (feeAmount === null) {
            return { success: false, postingLogSysId: '', count: 0, totalAmount: 0, manualCardMembers: [] };
        }

        var transactions = [];
        var manualCardMembers = [];
        var memberGr = new GlideRecord('x_snc_social_club_member');
        memberGr.addQuery('current_status', 'normal');
        memberGr.addQuery('gym_member', true);
        memberGr.addQuery('gym_location', location);
        memberGr.query();

        while (memberGr.next()) {
            var memberSysId = memberGr.getUniqueValue();
            var manualCard = memberGr.getValue('manual_card');

            if (manualCard == 'true' || manualCard == '1') {
                manualCardMembers.push({ sys_id: memberSysId, member_id: memberGr.getValue('member_id') });
                continue;
            }

            var memberName = memberGr.getValue('name');
            var card = this._findActiveCard(memberSysId, memberName);
            if (card) {
                transactions.push({
                    memberSysId: memberSysId,
                    cardToken: card.getValue('card_token'),
                    cardLastFour: card.getValue('card_last_four'),
                    holderNo: '01',
                    amount: feeAmount
                });
            }
        }

        if (transactions.length === 0) {
            return { success: true, postingLogSysId: '', count: 0, totalAmount: 0, manualCardMembers: manualCardMembers };
        }

        var merchantCode = gs.getProperty('x_snc_social_club.merchant_gymn', '0047');
        var fileDate = postDate.replace(/-/g, '');
        var fileTxns = [];
        for (var i = 0; i < transactions.length; i++) {
            fileTxns.push({ cardToken: transactions[i].cardToken, amount: transactions[i].amount });
        }
        var fileContent = this.bankFileFormatter.buildFile(merchantCode, fileDate, fileTxns);
        var totalAmount = feeAmount * transactions.length;
        var filename = 'GYMN_' + fileDate + '.txt';

        var logGr = new GlideRecord('x_snc_social_club_posting_log');
        logGr.initialize();
        logGr.setValue('post_date', postDate);
        logGr.setValue('post_id', 'gymn');
        logGr.setValue('filename', filename);
        logGr.setValue('posted_by', gs.getUserID());
        logGr.setValue('total_count', transactions.length);
        logGr.setValue('total_amount', totalAmount);
        logGr.setValue('status', 'posted');
        var logSysId = logGr.insert();

        for (var j = 0; j < transactions.length; j++) {
            var txn = transactions[j];
            var detailGr = new GlideRecord('x_snc_social_club_charge_detail');
            detailGr.initialize();
            detailGr.setValue('bill_date', postDate);
            detailGr.setValue('charge_type', 'g');
            detailGr.setValue('member', txn.memberSysId);
            detailGr.setValue('holder_no', txn.holderNo);
            detailGr.setValue('card_last_four', txn.cardLastFour);
            detailGr.setValue('card_token', txn.cardToken);
            detailGr.setValue('amount', txn.amount);
            detailGr.setValue('posting_log', logSysId);
            detailGr.insert();
        }

        var attachment = new GlideSysAttachment();
        attachment.write(logGr, filename, 'text/plain', fileContent);

        return { success: true, postingLogSysId: logSysId, count: transactions.length, totalAmount: totalAmount, manualCardMembers: manualCardMembers };
    },

    postEventApplication: function(eventSysId, postDate) {
        var transactions = [];
        var manualCardMembers = [];

        var appGr = new GlideRecord('x_snc_social_club_application');
        appGr.addQuery('event', eventSysId);
        appGr.addQuery('status', 'confirm');
        appGr.addQuery('posted', false);
        appGr.query();

        while (appGr.next()) {
            var appSysId = appGr.getUniqueValue();
            var memberRef = appGr.getValue('member');
            var appAmount = parseFloat(appGr.getValue('total_amount')) || 0;

            var memberGr = new GlideRecord('x_snc_social_club_member');
            if (!memberGr.get(memberRef)) {
                continue;
            }

            var manualCard = memberGr.getValue('manual_card');
            if (manualCard == 'true' || manualCard == '1') {
                manualCardMembers.push({ sys_id: memberRef, member_id: memberGr.getValue('member_id'), application_sys_id: appSysId });
                continue;
            }

            var memberName = memberGr.getValue('name');
            var card = this._findActiveCard(memberRef, memberName);
            if (card) {
                transactions.push({
                    applicationSysId: appSysId,
                    memberSysId: memberRef,
                    cardToken: card.getValue('card_token'),
                    cardLastFour: card.getValue('card_last_four'),
                    holderNo: '01',
                    amount: appAmount
                });
            }
        }

        if (transactions.length === 0) {
            return { success: true, postingLogSysId: '', count: 0, totalAmount: 0, manualCardMembers: manualCardMembers };
        }

        var merchantCode = gs.getProperty('x_snc_social_club.merchant_evnt', '0005');
        var fileDate = postDate.replace(/-/g, '');
        var fileTxns = [];
        var totalAmount = 0;
        for (var i = 0; i < transactions.length; i++) {
            fileTxns.push({ cardToken: transactions[i].cardToken, amount: transactions[i].amount });
            totalAmount = totalAmount + transactions[i].amount;
        }
        var fileContent = this.bankFileFormatter.buildFile(merchantCode, fileDate, fileTxns);
        var filename = 'EVNT_' + fileDate + '.txt';

        var logGr = new GlideRecord('x_snc_social_club_posting_log');
        logGr.initialize();
        logGr.setValue('post_date', postDate);
        logGr.setValue('post_id', 'evnt');
        logGr.setValue('filename', filename);
        logGr.setValue('posted_by', gs.getUserID());
        logGr.setValue('total_count', transactions.length);
        logGr.setValue('total_amount', totalAmount);
        logGr.setValue('status', 'posted');
        var logSysId = logGr.insert();

        for (var j = 0; j < transactions.length; j++) {
            var txn = transactions[j];
            var detailGr = new GlideRecord('x_snc_social_club_charge_detail');
            detailGr.initialize();
            detailGr.setValue('bill_date', postDate);
            detailGr.setValue('charge_type', 's');
            detailGr.setValue('member', txn.memberSysId);
            detailGr.setValue('holder_no', txn.holderNo);
            detailGr.setValue('card_last_four', txn.cardLastFour);
            detailGr.setValue('card_token', txn.cardToken);
            detailGr.setValue('amount', txn.amount);
            detailGr.setValue('posting_log', logSysId);
            detailGr.insert();

            var updateApp = new GlideRecord('x_snc_social_club_application');
            if (updateApp.get(txn.applicationSysId)) {
                updateApp.setValue('posted', true);
                updateApp.setValue('post_date', postDate);
                updateApp.update();
            }
        }

        var attachment = new GlideSysAttachment();
        attachment.write(logGr, filename, 'text/plain', fileContent);

        return { success: true, postingLogSysId: logSysId, count: transactions.length, totalAmount: totalAmount, manualCardMembers: manualCardMembers };
    },

    generateManualCollectionReport: function(postDate) {
        var members = [];
        var memberGr = new GlideRecord('x_snc_social_club_member');
        memberGr.addQuery('current_status', 'normal');
        memberGr.addQuery('manual_card', true);
        memberGr.query();

        while (memberGr.next()) {
            var memberSysId = memberGr.getUniqueValue();
            var memberId = memberGr.getValue('member_id');
            var paidThrough = memberGr.getValue('subscription_paid_through');
            var needsSubscription = !paidThrough || paidThrough < postDate;
            var gymMember = memberGr.getValue('gym_member');
            var needsGym = (gymMember == 'true' || gymMember == '1');

            if (needsSubscription || needsGym) {
                members.push({
                    sys_id: memberSysId,
                    member_id: memberId,
                    needs_subscription: needsSubscription,
                    needs_gym: needsGym,
                    subscription_paid_through: paidThrough || ''
                });
            }
        }

        return { members: members, count: members.length };
    },

    type: 'SCISPostingEngine'
};
