import { GlideDate } from "@servicenow/glide";

export function setPostDateOnConfirm(current, previous) {
  if (!current.post_date || current.post_date.nil()) {
    current.post_date = new GlideDate().getDisplayValue();
  }
}
