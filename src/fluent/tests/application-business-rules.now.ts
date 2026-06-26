import "@servicenow/sdk/global";
import { Test } from "@servicenow/sdk/core";

Test({ $id: "application-business-rules-test", name: "Application Business Rules" }, (atf) => {
    // Step 1: Create user with scis_user role, impersonate
    atf.server.createUser({
        $id: "app_br_user",
        firstName: "ATF",
        lastName: "BRTest",
        fieldValues: {},
        groups: [],
        roles: ["44afcd553c424ccfb17fc25dc0107989"],
        impersonate: true,
    });

    // Step 2: Insert a member record
    atf.server.recordInsert({
        $id: "app_br_member",
        table: "x_snc_social_club_member",
        fieldValues: {
            name: "TEST Member ATF",
            member_id: "T99999",
            current_status: "normal",
        },
        assert: "record_successfully_inserted",
        enforceSecurity: false,
    });

    // Step 3: Insert an event record
    atf.server.recordInsert({
        $id: "app_br_event",
        table: "x_snc_social_club_event",
        fieldValues: {
            event_name: "ATF Test Event",
            status: "published",
            capacity: 100,
            event_date: "2026-12-01",
        },
        assert: "record_successfully_inserted",
        enforceSecurity: false,
    });

    // Step 4: Insert an application with ONLY event and member (business rule should set defaults)
    atf.server.recordInsert({
        $id: "app_br_application",
        table: "x_snc_social_club_application",
        fieldValues: {
            event: "{{app_br_event.record_id}}",
            member: "{{app_br_member.record_id}}",
        },
        assert: "record_successfully_inserted",
        enforceSecurity: false,
    });

    // Step 5: Validate business rule defaults were applied (status=waiting, posted=false)
    atf.server.recordValidation({
        $id: "app_br_validate_defaults",
        table: "x_snc_social_club_application",
        recordId: "{{app_br_application.record_id}}",
        fieldValues: "status=waiting^posted=false",
        assert: "record_validated",
        enforceSecurity: false,
    });

    // Step 6: Update application status to confirm (valid transition)
    atf.server.recordUpdate({
        $id: "app_br_update_confirm",
        table: "x_snc_social_club_application",
        recordId: "{{app_br_application.record_id}}",
        fieldValues: {
            status: "confirm",
        },
        assert: "record_successfully_updated",
        enforceSecurity: false,
    });

    // Step 7: Validate status is now confirm
    atf.server.recordValidation({
        $id: "app_br_validate_confirm",
        table: "x_snc_social_club_application",
        recordId: "{{app_br_application.record_id}}",
        fieldValues: "status=confirm",
        assert: "record_validated",
        enforceSecurity: false,
    });

    // Step 8: Clean up - delete application, event, and member
    atf.server.recordDelete({
        $id: "app_br_delete_application",
        table: "x_snc_social_club_application",
        recordId: "{{app_br_application.record_id}}",
        assert: "record_successfully_deleted",
        enforceSecurity: false,
    });

    atf.server.recordDelete({
        $id: "app_br_delete_event",
        table: "x_snc_social_club_event",
        recordId: "{{app_br_event.record_id}}",
        assert: "record_successfully_deleted",
        enforceSecurity: false,
    });

    atf.server.recordDelete({
        $id: "app_br_delete_member",
        table: "x_snc_social_club_member",
        recordId: "{{app_br_member.record_id}}",
        assert: "record_successfully_deleted",
        enforceSecurity: false,
    });
});
