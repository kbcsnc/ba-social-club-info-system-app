import "@servicenow/sdk/global";
import { RestApi } from "@servicenow/sdk/core";
import { postSubscriptions, postGymnasium, postEvent, getPostingHistory } from "../../server/rest-handlers/posting-handler.js";

RestApi({
  $id: Now.ID["scis_posting_api"],
  name: "SCIS Posting API",
  serviceId: "scis_posting",
  consumes: "application/json",
  enforceAcl: [],
  routes: [
    {
      $id: Now.ID["route_post_subs"],
      path: "/post/subscriptions",
      method: "POST",
      name: "Post Subscriptions",
      shortDescription: "Trigger monthly subscription posting run",
      script: postSubscriptions
    },
    {
      $id: Now.ID["route_post_gym"],
      path: "/post/gymnasium",
      method: "POST",
      name: "Post Gymnasium",
      shortDescription: "Trigger gymnasium fee posting run",
      script: postGymnasium
    },
    {
      $id: Now.ID["route_post_event"],
      path: "/post/event",
      method: "POST",
      name: "Post Event",
      shortDescription: "Trigger event application posting run",
      script: postEvent
    },
    {
      $id: Now.ID["route_get_history"],
      path: "/history",
      method: "GET",
      name: "Get Posting History",
      shortDescription: "Retrieve recent posting log records",
      script: getPostingHistory
    }
  ]
});
