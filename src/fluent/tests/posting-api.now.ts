import "@servicenow/sdk/global";
import { Test } from "@servicenow/sdk/core";

Test({ $id: "posting-api-test", name: "Posting REST API" }, (atf) => {
    // Step 1: Create user with admin + poster roles, impersonate
    atf.server.createUser({
        $id: "posting_api_user",
        firstName: "ATF",
        lastName: "PostingTest",
        fieldValues: {},
        groups: [],
        roles: [
            "b489a83eb30c431d953f78c6be6e09df",
            "9ff94a699baa4134ac1c02c335f924e1",
        ],
        impersonate: true,
    });

    // Step 2: Insert a member
    atf.server.recordInsert({
        $id: "posting_api_member",
        table: "x_snc_social_club_member",
        fieldValues: {
            name: "POST Test Member",
            member_id: "P99999",
            current_status: "normal",
            subscription_paid_through: "2025-12-31",
            manual_card: false,
            gym_member: true,
            gym_location: "hv",
        },
        assert: "record_successfully_inserted",
        enforceSecurity: false,
    });

    // Step 3: Insert a member card
    atf.server.recordInsert({
        $id: "posting_api_card",
        table: "x_snc_social_club_member_card",
        fieldValues: {
            member: "{{posting_api_member.record_id}}",
            holder_no: "01",
            issue_no: "01",
            holder_name: "POST Test Member",
            card_last_four: "9999",
            card_token: "tok_test_atf_99999",
            card_status: "active",
            issue_date: "2024-01-01",
        },
        assert: "record_successfully_inserted",
        enforceSecurity: false,
    });

    // Step 4: Insert a fee schedule
    atf.server.recordInsert({
        $id: "posting_api_fee",
        table: "x_snc_social_club_fee_schedule",
        fieldValues: {
            fee_type: "monthly_subscription",
            amount: 60,
            effective_start: "2025-01-01",
        },
        assert: "record_successfully_inserted",
        enforceSecurity: false,
    });

    // Step 5: Send REST POST to posting/subscriptions
    atf.rest.sendRestRequest({
        $id: "posting_api_rest_call",
        path: "/api/x_snc_social_club/posting/subscriptions",
        body: '{"post_date":"2026-01-15"}',
        auth: "basic",
        method: "post",
        queryParameters: {},
        headers: {},
    });

    // Step 6: Assert status code 200
    atf.rest.assertStatusCode({
        $id: "posting_api_assert_status",
        operation: "equals",
        statusCode: 200,
    });

    // Step 7: Assert JSON payload is valid
    atf.rest.assertResponseJSONPayloadIsValid({
        $id: "posting_api_assert_json",
    });

    // Step 8: Assert result.success equals "true"
    atf.rest.assertJsonResponsePayloadElement({
        $id: "posting_api_assert_success",
        elementName: "result.success",
        operation: "equals",
        elementValue: "true",
    });

    // Step 9: Assert result.count is not "0"
    atf.rest.assertJsonResponsePayloadElement({
        $id: "posting_api_assert_count",
        elementName: "result.count",
        operation: "not_equals",
        elementValue: "0",
    });

    // Step 10: Clean up - delete fee schedule, member card, member
    atf.server.recordDelete({
        $id: "posting_api_delete_fee",
        table: "x_snc_social_club_fee_schedule",
        recordId: "{{posting_api_fee.record_id}}",
        assert: "record_successfully_deleted",
        enforceSecurity: false,
    });

    atf.server.recordDelete({
        $id: "posting_api_delete_card",
        table: "x_snc_social_club_member_card",
        recordId: "{{posting_api_card.record_id}}",
        assert: "record_successfully_deleted",
        enforceSecurity: false,
    });

    atf.server.recordDelete({
        $id: "posting_api_delete_member",
        table: "x_snc_social_club_member",
        recordId: "{{posting_api_member.record_id}}",
        assert: "record_successfully_deleted",
        enforceSecurity: false,
    });
});
