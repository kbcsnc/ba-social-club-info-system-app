import { RESTAPIRequest, RESTAPIResponse } from "@servicenow/glide/sn_ws_int";
import { SCISPostingEngine } from "@servicenow/glide/x_snc_social_club";
import { GlideRecord, gs } from "@servicenow/glide";

export function postSubscriptions(request, response) {
  try {
    var body = request.body ? request.body.data : {};
    var postDate = body.post_date || gs.nowDateTime().substring(0, 10);
    var engine = new SCISPostingEngine();
    var result = engine.postSubscription(postDate);
    response.setStatus(200);
    response.setBody(result);
  } catch (e) {
    gs.error("SCIS PostingHandler.postSubscriptions error: " + e.message);
    response.setStatus(500);
    response.setBody({ success: false, error: String(e.message || e), count: 0, totalAmount: 0 });
  }
}

export function postGymnasium(request, response) {
  try {
    var body = request.body ? request.body.data : {};
    var postDate = body.post_date || gs.nowDateTime().substring(0, 10);
    var location = body.location || "hv";
    var engine = new SCISPostingEngine();
    var result = engine.postGymnasium(location, postDate);
    response.setStatus(200);
    response.setBody(result);
  } catch (e) {
    gs.error("SCIS PostingHandler.postGymnasium error: " + e.message);
    response.setStatus(500);
    response.setBody({ success: false, error: String(e.message || e), count: 0, totalAmount: 0 });
  }
}

export function postEvent(request, response) {
  try {
    var body = request.body ? request.body.data : {};
    var postDate = body.post_date || gs.nowDateTime().substring(0, 10);
    var eventSysId = body.event_sys_id || "";
    if (!eventSysId) {
      response.setStatus(400);
      response.setBody({ success: false, error: "event_sys_id is required" });
      return;
    }
    var engine = new SCISPostingEngine();
    var result = engine.postEventApplication(eventSysId, postDate);
    response.setStatus(200);
    response.setBody(result);
  } catch (e) {
    gs.error("SCIS PostingHandler.postEvent error: " + e.message);
    response.setStatus(500);
    response.setBody({ success: false, error: String(e.message || e), count: 0, totalAmount: 0 });
  }
}

export function getPostingHistory(request, response) {
  try {
    var gr = new GlideRecord("x_snc_social_club_posting_log");
    gr.orderByDesc("post_date");
    gr.setLimit(20);
    gr.query();
    var records = [];
    while (gr.next()) {
      records.push({
        sys_id: gr.getUniqueValue(),
        number: gr.getValue("number") || "",
        post_date: gr.getValue("post_date") || "",
        post_id: gr.getValue("post_id") || "",
        filename: gr.getValue("filename") || "",
        total_count: parseInt(gr.getValue("total_count")) || 0,
        total_amount: parseFloat(gr.getValue("total_amount")) || 0,
        status: gr.getValue("status") || "",
        posted_by: gr.getDisplayValue("posted_by") || ""
      });
    }
    response.setStatus(200);
    response.setBody(records);
  } catch (e) {
    gs.error("SCIS PostingHandler.getPostingHistory error: " + e.message);
    response.setStatus(500);
    response.setBody([]);
  }
}
