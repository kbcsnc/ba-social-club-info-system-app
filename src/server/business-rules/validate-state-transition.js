import { gs } from "@servicenow/glide";

export function validateStateTransition(current, previous) {
  var oldStatus = previous.status + "";
  var newStatus = current.status + "";
  if (oldStatus === newStatus) return;
  var valid = (oldStatus === "waiting" && (newStatus === "confirm" || newStatus === "cancel"));
  if (!valid) {
    gs.addErrorMessage("Invalid status transition: " + oldStatus + " \u2192 " + newStatus + ". Only Waiting \u2192 Confirm or Waiting \u2192 Cancel is allowed.");
    current.setAbortAction(true);
  }
}
