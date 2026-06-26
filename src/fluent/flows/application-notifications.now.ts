import '@servicenow/sdk/global'
import { Flow, wfa, trigger, action } from '@servicenow/sdk/automation'

// Flow 1: Application Submitted Notification
Flow(
    {
        $id: Now.ID['x_snc_social_club_app_submitted_notification'],
        name: 'SSC Application Submitted Notification',
        description: 'Sends email notification when a new application is submitted with status waiting',
    },

    wfa.trigger(
        trigger.record.created,
        { $id: Now.ID['x_snc_social_club_app_submitted_trigger'] },
        {
            table: 'x_snc_social_club_application',
            condition: 'status=waiting',
            run_flow_in: 'background',
            run_on_extended: 'false',
            run_when_setting: 'both',
            run_when_user_setting: 'any',
            run_when_user_list: [],
        }
    ),

    (_params) => {
        wfa.action(
            action.core.sendEmail,
            {
                $id: Now.ID['x_snc_social_club_send_submitted_email'],
            },
            {
                table_name: 'x_snc_social_club_application',
                watermark_email: true,
                ah_subject: `SSC Application Received - ${wfa.dataPill(_params.trigger.current.number, 'string')}`,
                ah_body:
                    '<h2>Application Received</h2><p>Dear Member,</p><p>Your event application has been successfully submitted and is currently awaiting processing.</p><p>We will notify you once your application has been confirmed or if any further action is required.</p><p>Thank you,<br/>Staff Social Club</p>',
                record: wfa.dataPill(_params.trigger.current, 'reference'),
                ah_to: wfa.dataPill(_params.trigger.current.member.private_email, 'string'),
            }
        )

        wfa.action(
            action.core.updateRecord,
            {
                $id: Now.ID['x_snc_social_club_update_submitted_email_sent'],
            },
            {
                table_name: 'x_snc_social_club_application',
                record: wfa.dataPill(_params.trigger.current, 'reference'),
                values: TemplateValue({
                    email_sent: 'true',
                    last_email_sent_at: 'javascript:gs.nowDateTime()',
                }),
            }
        )
    }
)

// Flow 2: Application Confirmed Notification
Flow(
    {
        $id: Now.ID['x_snc_social_club_app_confirmed_notification'],
        name: 'SSC Application Confirmed Notification',
        description: 'Sends email notification when an application status is changed to confirm',
    },

    wfa.trigger(
        trigger.record.updated,
        { $id: Now.ID['x_snc_social_club_app_confirmed_trigger'] },
        {
            table: 'x_snc_social_club_application',
            condition: 'status=confirm',
            run_flow_in: 'background',
            trigger_strategy: 'unique_changes',
            run_when_user_list: [],
            run_when_setting: 'both',
            run_on_extended: 'false',
            run_when_user_setting: 'any',
        }
    ),

    (_params) => {
        wfa.action(
            action.core.sendEmail,
            {
                $id: Now.ID['x_snc_social_club_send_confirmed_email'],
            },
            {
                table_name: 'x_snc_social_club_application',
                watermark_email: true,
                ah_subject: `SSC Application Confirmed - ${wfa.dataPill(_params.trigger.current.number, 'string')}`,
                ah_body:
                    '<h2>Application Confirmed</h2><p>Dear Member,</p><p>Your event application has been confirmed. The ticket charges will be posted to your registered credit card in due course.</p><p>We look forward to seeing you at the event!</p><p>Thank you,<br/>Staff Social Club</p>',
                record: wfa.dataPill(_params.trigger.current, 'reference'),
                ah_to: wfa.dataPill(_params.trigger.current.member.private_email, 'string'),
            }
        )

        wfa.action(
            action.core.updateRecord,
            {
                $id: Now.ID['x_snc_social_club_update_confirmed_email_sent'],
            },
            {
                table_name: 'x_snc_social_club_application',
                record: wfa.dataPill(_params.trigger.current, 'reference'),
                values: TemplateValue({
                    email_sent: 'true',
                    last_email_sent_at: 'javascript:gs.nowDateTime()',
                }),
            }
        )
    }
)

// Flow 3: Application Cancelled Notification
Flow(
    {
        $id: Now.ID['x_snc_social_club_app_cancelled_notification'],
        name: 'SSC Application Cancelled Notification',
        description: 'Sends email notification when an application status is changed to cancel',
    },

    wfa.trigger(
        trigger.record.updated,
        { $id: Now.ID['x_snc_social_club_app_cancelled_trigger'] },
        {
            table: 'x_snc_social_club_application',
            condition: 'status=cancel',
            run_flow_in: 'background',
            trigger_strategy: 'unique_changes',
            run_when_user_list: [],
            run_when_setting: 'both',
            run_on_extended: 'false',
            run_when_user_setting: 'any',
        }
    ),

    (_params) => {
        wfa.action(
            action.core.sendEmail,
            {
                $id: Now.ID['x_snc_social_club_send_cancelled_email'],
            },
            {
                table_name: 'x_snc_social_club_application',
                watermark_email: true,
                ah_subject: `SSC Application Cancelled - ${wfa.dataPill(_params.trigger.current.number, 'string')}`,
                ah_body:
                    '<h2>Application Cancelled</h2><p>Dear Member,</p><p>Your event application has been cancelled as requested. No charges will be applied.</p><p>If you believe this was done in error, please contact the Social Club office.</p><p>Thank you,<br/>Staff Social Club</p>',
                record: wfa.dataPill(_params.trigger.current, 'reference'),
                ah_to: wfa.dataPill(_params.trigger.current.member.private_email, 'string'),
            }
        )

        wfa.action(
            action.core.updateRecord,
            {
                $id: Now.ID['x_snc_social_club_update_cancelled_email_sent'],
            },
            {
                table_name: 'x_snc_social_club_application',
                record: wfa.dataPill(_params.trigger.current, 'reference'),
                values: TemplateValue({
                    email_sent: 'true',
                    last_email_sent_at: 'javascript:gs.nowDateTime()',
                }),
            }
        )
    }
)

// Flow 4: Penalty Imposed Notification
Flow(
    {
        $id: Now.ID['x_snc_social_club_penalty_notification'],
        name: 'SSC Penalty Imposed Notification',
        description: 'Sends email notification when a penalty amount is imposed on an application',
    },

    wfa.trigger(
        trigger.record.updated,
        { $id: Now.ID['x_snc_social_club_penalty_trigger'] },
        {
            table: 'x_snc_social_club_application',
            condition: 'penalty_amountGREATER THAN0',
            run_flow_in: 'background',
            trigger_strategy: 'unique_changes',
            run_when_user_list: [],
            run_when_setting: 'both',
            run_on_extended: 'false',
            run_when_user_setting: 'any',
        }
    ),

    (_params) => {
        wfa.action(
            action.core.sendEmail,
            {
                $id: Now.ID['x_snc_social_club_send_penalty_email'],
            },
            {
                table_name: 'x_snc_social_club_application',
                watermark_email: true,
                ah_subject: `SSC Penalty Notice - ${wfa.dataPill(_params.trigger.current.number, 'string')}`,
                ah_body:
                    '<h2>Penalty Notice</h2><p>Dear Member,</p><p>A penalty charge has been imposed on your event application due to a late cancellation or no-show.</p><p>The penalty amount will be posted to your registered credit card. Please refer to the Social Club rules for penalty policies.</p><p>If you have any questions, please contact the Social Club office.</p><p>Thank you,<br/>Staff Social Club</p>',
                record: wfa.dataPill(_params.trigger.current, 'reference'),
                ah_to: wfa.dataPill(_params.trigger.current.member.private_email, 'string'),
            }
        )
    }
)
