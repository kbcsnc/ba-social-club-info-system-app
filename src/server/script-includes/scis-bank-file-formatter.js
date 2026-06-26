var SCISBankFileFormatter = Class.create();
SCISBankFileFormatter.prototype = {
    initialize: function() {},

    /**
     * Formats the 80-character header line.
     * Layout: "H" + merchant code (4 chars, left-padded spaces) + file date (8 chars YYYYMMDD) + filler to 80 chars
     * @param {string} merchantCode - The 4-character merchant code
     * @param {string} fileDate - The file date in YYYYMMDD format
     * @returns {string} The 80-character header line
     */
    formatHeader: function(merchantCode, fileDate) {
        var line = 'H';
        var mc = this._padRight(merchantCode, 4);
        var fd = fileDate.replace(/-/g, '');
        line = line + mc + fd;
        line = this._padRight(line, 80);
        return line;
    },

    /**
     * Formats an 80-character transaction line.
     * Layout: "T" + card token (40 chars left-aligned, space-padded) + amount in cents (12 chars right-aligned zero-padded) + filler to 80 chars
     * @param {string} cardToken - The card token
     * @param {number} amountDollars - The amount in dollars
     * @returns {string} The 80-character transaction line
     */
    formatTransaction: function(cardToken, amountDollars) {
        var line = 'T';
        var token = this._padRight(cardToken, 40);
        var cents = Math.round(amountDollars * 100);
        var amountStr = this._padLeft('' + cents, 12, '0');
        line = line + token + amountStr;
        line = this._padRight(line, 80);
        return line;
    },

    /**
     * Formats the 80-character trailer line.
     * Layout: "R" + total count (8 chars right-aligned zero-padded) + total amount in cents (15 chars right-aligned zero-padded) + filler to 80 chars
     * @param {number} totalCount - The total number of transactions
     * @param {number} totalAmountDollars - The total amount in dollars
     * @returns {string} The 80-character trailer line
     */
    formatTrailer: function(totalCount, totalAmountDollars) {
        var line = 'R';
        var countStr = this._padLeft('' + totalCount, 8, '0');
        var totalCents = Math.round(totalAmountDollars * 100);
        var amountStr = this._padLeft('' + totalCents, 15, '0');
        line = line + countStr + amountStr;
        line = this._padRight(line, 80);
        return line;
    },

    /**
     * Builds the complete bank file content.
     * @param {string} merchantCode - The merchant code
     * @param {string} fileDate - The file date in YYYYMMDD format
     * @param {array} transactions - Array of {cardToken, amount} objects
     * @returns {string} The complete file content (header + transactions + trailer)
     */
    buildFile: function(merchantCode, fileDate, transactions) {
        var lines = [];
        lines.push(this.formatHeader(merchantCode, fileDate));

        var totalAmount = 0;
        for (var i = 0; i < transactions.length; i++) {
            var txn = transactions[i];
            lines.push(this.formatTransaction(txn.cardToken, txn.amount));
            totalAmount = totalAmount + txn.amount;
        }

        lines.push(this.formatTrailer(transactions.length, totalAmount));
        return lines.join('\n');
    },

    /**
     * Right-pads a string with spaces to the specified length.
     * @param {string} str - The input string
     * @param {number} len - The desired total length
     * @returns {string} The padded string
     */
    _padRight: function(str, len) {
        while (str.length < len) {
            str = str + ' ';
        }
        return str.substring(0, len);
    },

    /**
     * Left-pads a string with a specified character to the desired length.
     * @param {string} str - The input string
     * @param {number} len - The desired total length
     * @param {string} ch - The padding character
     * @returns {string} The padded string
     */
    _padLeft: function(str, len, ch) {
        while (str.length < len) {
            str = ch + str;
        }
        return str.substring(str.length - len);
    },

    type: 'SCISBankFileFormatter'
};
