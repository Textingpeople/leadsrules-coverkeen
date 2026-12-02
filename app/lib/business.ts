// Centralized business identity constants.
// Use these EVERYWHERE business name/address/phone/email/website are displayed
// so the site stays consistent across pages.
//
// TODO (legal/compliance): The legalName below must match the exact entity
// name registered in the SMS/TCR brand registration.

export const BUSINESS = {
  /** Exact legal entity name — TODO: confirm against TCR brand registration. */
  legalName: 'GH Trial LLC',
  /** Public-facing / marketing name. */
  displayName: 'GH Trial',
  address: {
    line1: '838 Walker Rd Ste 21-2',
    line2: 'Dover, DE 19904-2751',
  },
  /** Support phone number (display format). */
  phoneDisplay: '(302) 600-2347',
  /** Support phone number (E.164, used for tel: links). */
  phoneE164: '+13026002347',
  email: 'support@ghtrial.com',
  website: 'ghtrial.com',
} as const;
