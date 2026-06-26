import '@servicenow/sdk/global'
import { Flow, wfa, trigger, action } from '@servicenow/sdk/automation'
import { membershipApplication } from '../catalog/membership-application.now'

Flow(
    {
        $id: Now.ID['x_snc_social_club_membership_approval_flow'],
        name: 'SSC Membership Approval',
        description: 'Handles approval workflow for new membership applications',
    },

    wfa.trigger(
        trigger.application.serviceCatalog,
        { $id: Now.ID['x_snc_social_club_membership_trigger'] },
        { run_flow_in: 'background' }
    ),

    (_params) => {
        // Get catalog variables from the membership application
        const vars = wfa.action(
            action.core.getCatalogVariables,
            {
                $id: Now.ID['x_snc_social_club_get_membership_vars'],
                annotation: 'Get membership application variables',
            },
            {
                requested_item: wfa.dataPill(_params.trigger.request_item, 'reference'),
                template_catalog_item: `${membershipApplication}`,
                catalog_variables: [
                    membershipApplication.variables.employee_no,
                    membershipApplication.variables.full_name,
                    membershipApplication.variables.department,
                ],
            }
        )

        // Look up requester's manager
        const manager = wfa.action(
            action.core.lookUpRecord,
            {
                $id: Now.ID['x_snc_social_club_find_manager'],
                annotation: "Find requester's manager",
            },
            {
                table: 'sys_user',
                conditions: `sys_id=${wfa.dataPill(_params.trigger.request_item.opened_by.manager, 'reference')}`,
                sort_type: 'sort_asc',
                if_multiple_records_are_found_action: 'use_first_record',
                dont_fail_flow_on_error: false,
            }
        )

        // Request manager approval
        const approval = wfa.action(
            action.core.askForApproval,
            {
                $id: Now.ID['x_snc_social_club_request_membership_approval'],
                annotation: 'Request manager approval',
            },
            {
                record: wfa.dataPill(_params.trigger.request_item, 'reference'),
                table: 'sc_req_item',
                approval_reason: 'Manager approval required for Staff Social Club membership',
                approval_conditions: wfa.approvalRules({
                    conditionType: 'OR',
                    ruleSets: [
                        {
                            action: 'ApprovesRejects',
                            conditionType: 'AND',
                            rules: [
                                [
                                    {
                                        ruleType: 'Any',
                                        users: [wfa.dataPill(manager.Record, 'reference')],
                                        groups: [],
                                        manual: false,
                                    },
                                ],
                            ],
                        },
                    ],
                }),
            }
        )

        // Handle approved
        wfa.flowLogic.if(
            {
                $id: Now.ID['x_snc_social_club_check_membership_approved'],
                condition: `${wfa.dataPill(approval.approval_state, 'string')}=approved`,
                annotation: '',
            },
            () => {
                wfa.action(
                    action.core.createCatalogTask,
                    {
                        $id: Now.ID['x_snc_social_club_create_membership_task'],
                        annotation: 'Create fulfillment task',
                    },
                    {
                        ah_wait: false,
                        ah_fields: TemplateValue({
                            work_notes: 'Membership approved. Please create member record and issue card.',
                        }),
                        ah_short_description: `Process new membership: ${wfa.dataPill(vars.full_name, 'string')}`,
                        ah_table_name: 'sc_task',
                        ah_requested_item: wfa.dataPill(_params.trigger.request_item, 'reference'),
                    }
                )

                wfa.action(
                    action.core.updateRecord,
                    {
                        $id: Now.ID['x_snc_social_club_update_ritm_approved'],
                    },
                    {
                        table_name: 'sc_req_item',
                        record: wfa.dataPill(_params.trigger.request_item, 'reference'),
                        values: TemplateValue({
                            state: '2',
                            work_notes: 'Membership application approved by manager. Fulfillment task created.',
                        }),
                    }
                )
            }
        )

        // Handle rejected
        wfa.flowLogic.elseIf(
            {
                $id: Now.ID['x_snc_social_club_check_membership_rejected'],
                condition: `${wfa.dataPill(approval.approval_state, 'string')}=rejected`,
                annotation: '',
            },
            () => {
                wfa.action(
                    action.core.updateRecord,
                    {
                        $id: Now.ID['x_snc_social_club_reject_membership'],
                    },
                    {
                        table_name: 'sc_req_item',
                        record: wfa.dataPill(_params.trigger.request_item, 'reference'),
                        values: TemplateValue({
                            state: '4',
                            work_notes: 'Membership application rejected by manager.',
                            active: 'false',
                        }),
                    }
                )
            }
        )
    }
)
