import '@servicenow/sdk/global'
import { Flow, wfa, trigger, action } from '@servicenow/sdk/automation'

// Daily scheduled flow to process deferred member status changes
Flow(
    {
        $id: Now.ID['x_snc_social_club_member_status_watcher'],
        name: 'SSC Member Status Watcher',
        description:
            'Daily scheduled flow that processes deferred member status changes when the effective date arrives',
    },

    wfa.trigger(
        trigger.scheduled.daily,
        { $id: Now.ID['x_snc_social_club_status_watcher_trigger'] },
        {
            time: Time({ hours: 1, minutes: 0, seconds: 0 }, 'UTC'),
        }
    ),

    (_params) => {
        // Look up members with a future_status that has reached its effective date
        const members = wfa.action(
            action.core.lookUpRecords,
            {
                $id: Now.ID['x_snc_social_club_lookup_pending_status'],
                annotation: 'Find members with future status changes due today or earlier',
            },
            {
                table: 'x_snc_social_club_member',
                conditions: 'future_statusISNOTEMPTY^status_effective_date<=javascript:gs.daysAgoStart(0)',
                max_results: 500,
                sort_type: 'sort_asc',
            }
        )

        // Process each matching member
        wfa.flowLogic.forEach(
            wfa.dataPill(members.Records, 'records'),
            { $id: Now.ID['x_snc_social_club_status_update_loop'], annotation: '' },
            (member) => {
                // Log the status change
                wfa.action(
                    action.core.log,
                    {
                        $id: Now.ID['x_snc_social_club_log_status_change'],
                    },
                    {
                        log_level: 'info',
                        log_message: `Member status updated: ${wfa.dataPill(member.member_id, 'string')} changed to ${wfa.dataPill(member.future_status, 'string')}`,
                    }
                )

                // Update member: set current_status to future_status, clear future fields
                wfa.action(
                    action.core.updateRecord,
                    {
                        $id: Now.ID['x_snc_social_club_apply_status_change'],
                    },
                    {
                        table_name: 'x_snc_social_club_member',
                        record: wfa.dataPill(member.Record, 'reference'),
                        values: TemplateValue({
                            current_status: wfa.dataPill(member.future_status, 'string'),
                        }),
                    }
                )
            }
        )
    }
)
