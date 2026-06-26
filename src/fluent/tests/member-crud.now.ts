import "@servicenow/sdk/global";
import { Test } from "@servicenow/sdk/core";

Test({ $id: "member-crud-test", name: "Member CRUD Operations" }, (atf) => {
    // Step 1: Create user with scis_user role, impersonate
    atf.server.createUser({
        $id: "member_crud_user",
        firstName: "ATF",
        lastName: "CRUDTest",
        fieldValues: {},
        groups: [],
        roles: ["44afcd553c424ccfb17fc25dc0107989"],
        impersonate: true,
    });

    // Step 2: Insert a member
    atf.server.recordInsert({
        $id: "member_crud_insert",
        table: "x_snc_social_club_member",
        fieldValues: {
            name: "CRUD Test Member",
            member_id: "X99999",
            current_status: "normal",
            department: "Test Dept",
            working_location: "Happy Valley",
            employee_no: "E99999",
        },
        assert: "record_successfully_inserted",
        enforceSecurity: false,
    });

    // Step 3: Record validation - verify correct field values
    atf.server.recordValidation({
        $id: "member_crud_validate_insert",
        table: "x_snc_social_club_member",
        recordId: "{{member_crud_insert.record_id}}",
        fieldValues: "name=CRUD Test Member^member_id=X99999^current_status=normal^department=Test Dept^working_location=Happy Valley^employee_no=E99999",
        assert: "record_validated",
        enforceSecurity: false,
    });

    // Step 4: Update member - change current_status to absent
    atf.server.recordUpdate({
        $id: "member_crud_update",
        table: "x_snc_social_club_member",
        recordId: "{{member_crud_insert.record_id}}",
        fieldValues: {
            current_status: "absent",
        },
        assert: "record_successfully_updated",
        enforceSecurity: false,
    });

    // Step 5: Record validation - verify current_status = absent
    atf.server.recordValidation({
        $id: "member_crud_validate_update",
        table: "x_snc_social_club_member",
        recordId: "{{member_crud_insert.record_id}}",
        fieldValues: "current_status=absent",
        assert: "record_validated",
        enforceSecurity: false,
    });

    // Step 6: Query members with current_status=absent to confirm it appears
    atf.server.recordQuery({
        $id: "member_crud_query_absent",
        table: "x_snc_social_club_member",
        fieldValues: "current_status=absent^member_id=X99999",
        assert: "records_match_query",
        enforceSecurity: false,
    });

    // Step 7: Delete the member
    atf.server.recordDelete({
        $id: "member_crud_delete",
        table: "x_snc_social_club_member",
        recordId: "{{member_crud_insert.record_id}}",
        assert: "record_successfully_deleted",
        enforceSecurity: false,
    });

    // Step 8: Query by sys_id to verify deletion
    atf.server.recordQuery({
        $id: "member_crud_verify_deleted",
        table: "x_snc_social_club_member",
        fieldValues: "sys_id={{member_crud_insert.record_id}}",
        assert: "no_records_match_query",
        enforceSecurity: false,
    });
});
