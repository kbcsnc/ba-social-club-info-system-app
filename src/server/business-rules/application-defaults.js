import { gs, GlideDateTime } from "@servicenow/glide";

export function setApplicationDefaults(current, previous) {
  if (!current.application_date) {
    current.application_date = new GlideDateTime();
  }
  if (!current.status) {
    current.status = "waiting";
  }
  if (!current.submitted_by) {
    current.submitted_by = "self_service";
  }
}
