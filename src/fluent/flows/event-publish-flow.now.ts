import '@servicenow/sdk/global'
import { Flow, wfa, trigger, action } from '@servicenow/sdk/automation'

Flow(
    {
        $id: Now.ID['x_snc_social_club_event_publish_flow'],
        name: 'SSC Event Publish Approval',
        description:
            'When an event status is changed to published, requests admin approval. If approved, confirms the publish and logs it. If rejected, reverts to draft.',
    },

    wfa.trigger(
        trigger.record.updated,
        { $id: Now.ID['x_snc_social_club_event_publish_trigger'] },
        {
            table: 'x_snc_social_club_event',
            condition: 'status=published',
            run_flow_in: 'background',
            run_when_user_list: [],
            run_when_setting: 'both',
            run_on_extended: 'false',
            run_when_user_setting: 'any',
            trigger_strategy: 'once',
        }
    ),

    (_params) => {
        // Step 1: Request approval from the SCIS Admin
        const approval = wfa.action(
            action.core.askForApproval,
            { $id: Now.ID['x_snc_social_club_event_approval_request'] },
            {
                record: wfa.dataPill(_params.trigger.current, 'reference'),
                table: 'x_snc_social_club_event',
                approval_reason: 'Please approve publishing this event to members.',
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
                                        users: ['e022f55897a2d210fc1cf4ef9153af97'],
                                        groups: [],
                                        manual: false,
                                    },
                                ],
                            ],
                        },
                    ],
                }),
                due_date: wfa.approvalDueDate({
                    action: 'approve',
                    dateType: 'actual',
                    date: '{}',
                    duration: 3,
                    durationType: 'days',
                    daysSchedule: '',
                }),
            }
        )

        // Step 2: If approved — confirm publish and log
        wfa.flowLogic.if(
            {
                $id: Now.ID['x_snc_social_club_event_approval_check'],
                condition: `${wfa.dataPill(approval.approval_state, 'choice')}=approved`,
                annotation: '',
            },
            () => {
                wfa.action(
                    action.core.log,
                    {
                        $id: Now.ID['x_snc_social_club_log_event_approved'],
                    },
                    {
                        log_level: 'info',
                        log_message: `Event approved and published: ${wfa.dataPill(_params.trigger.current.event_name, 'string')}`,
                    }
                )
            }
        )

        // Step 3: If rejected — revert event status to draft
        wfa.flowLogic.elseIf(
            {
                $id: Now.ID['x_snc_social_club_event_rejection_check'],
                condition: `${wfa.dataPill(approval.approval_state, 'choice')}=rejected`,
                annotation: '',
            },
            () => {
                wfa.action(
                    action.core.updateRecord,
                    {
                        $id: Now.ID['x_snc_social_club_revert_event_draft'],
                    },
                    {
                        table_name: 'x_snc_social_club_event',
                        record: wfa.dataPill(_params.trigger.current, 'reference'),
                        values: TemplateValue({
                            status: 'draft',
                        }),
                    }
                )

                wfa.action(
                    action.core.log,
                    {
                        $id: Now.ID['x_snc_social_club_log_event_rejected'],
                    },
                    {
                        log_level: 'warn',
                        log_message: `Event publish rejected, reverted to draft: ${wfa.dataPill(_params.trigger.current.event_name, 'string')}`,
                    }
                )
            }
        )
    }
)
