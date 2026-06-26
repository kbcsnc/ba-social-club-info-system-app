export function calculateTotalAmount(current, previous) {
  var total = 0;
  for (var i = 1; i <= 8; i++) {
    var qty = parseFloat(current["ticket_qty_" + i]) || 0;
    var amount = parseFloat(current["ticket_amount_" + i]) || 0;
    total += qty * amount;
  }
  current.total_amount = total;
}
