// Single source of truth for the Cover Keen SMS program.
// Import these everywhere SMS program details are displayed (enroll consent,
// /sms-terms, Terms §SMS, Privacy §SMS) so the wording stays identical.

export const SMS_PROGRAM_NAME = 'Cover Keen Account Notifications';

/** Exact opt-in checkbox wording (CTA disclosure). */
export const SMS_CTA_TEXT =
  'Cover Keen Account Notifications: By checking this box, I agree to receive automated text messages from Cover Keen at the mobile number provided with enrollment confirmations, appointment reminders and policy renewal reminders. Message frequency varies. Message and data rates may apply. Reply HELP for help, STOP to cancel. Consent is not a condition of enrollment or employment. Mobile information will not be shared with third parties or affiliates for marketing or promotional purposes.';

/** Exact message type list — word for word everywhere. */
export const SMS_MESSAGE_TYPES = [
  'Enrollment confirmations',
  'Concierge appointment reminders',
  'Policy renewal reminders for the policy you add to your account',
] as const;

export const SMS_NOT_INCLUDED =
  'Not included: marketing or promotional messages, insurance offers or quotes.';

/** Exact disclosure list — word for word everywhere. */
export const SMS_DISCLOSURES = [
  'Message frequency varies',
  'Message and data rates may apply',
  'Reply STOP to opt out',
  'Reply START to resubscribe',
  'Reply HELP for help',
  'Opting in is optional and not a condition of enrollment or employment.',
  'Messages are sent only to employees of participating employers who enroll at coverkeen.com/enroll.',
  'No mobile information will be shared with or sold to third parties or affiliates for marketing or promotional purposes',
  'Text messaging originator opt-in data and consent will not be shared with any third parties',
] as const;

/** Exact sample messages — word for word everywhere. */
export const SMS_SAMPLE_MESSAGES = [
  'Cover Keen: You have been successfully subscribed to messages. Message & data rates may apply. Msg frequency varies. Reply HELP for help, STOP to cancel',
  "Cover Keen: You're enrolled in your employer's auto insurance concierge benefit. Manage your account: coverkeen.com/account Msg & data rates may apply. Reply HELP for help, STOP to cancel.",
  'Cover Keen: Reminder: your policy review with your concierge is tomorrow at 2:00 PM ET. Details: coverkeen.com/account Msg & data rates may apply. Reply HELP for help, STOP to cancel.',
  'Cover Keen: Your auto policy renews in 30 days. Review your coverage summary before then: coverkeen.com/account Msg & data rates may apply. Reply HELP for help, STOP to cancel.',
] as const;

/** Exact keyword auto-replies — word for word everywhere. */
export const SMS_KEYWORD_RESPONSES = {
  START: 'Cover Keen: You have been successfully subscribed to messages. Message & data rates may apply. Msg frequency varies. Reply HELP for help, STOP to cancel',
  HELP: 'Cover Keen: support@coverkeen.com for help. Message & data rates may apply. Msg frequency varies. Reply HELP for help, STOP to cancel.',
  STOP: 'Cover Keen: You have successfully been unsubscribed & will not receive any more messages from this number. Reply START to resubscribe',
} as const;

/** Positioning statement — same wording on every page that describes the service. */
export const POSITIONING =
  "Cover Keen is a workplace auto insurance concierge. Employers offer it as a free benefit. Employees get one-on-one help understanding and managing their own car insurance: reviewing their policy, preparing for renewal, and knowing what to do after an accident. Cover Keen doesn't sell insurance, compare quotes or refer anyone to insurers. It works only with the policy the employee already has.";
