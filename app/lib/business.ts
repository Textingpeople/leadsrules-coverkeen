// Centralized business identity constants.
// Use these EVERYWHERE business name/address/phone/email/website are displayed
// so the site stays consistent across pages.
//
// TODO (compliance): legalName and address must match the IRS EIN letter and
// the short code brand registration exactly.

export const BUSINESS = {
  /** Exact legal entity name. */
  legalName: 'METRICLINK LABS LLC',
  /** Public-facing / marketing name (DBA). Always "Cover Keen", two words. */
  displayName: 'Cover Keen',
  address: {
    line1: '8 The Green, Ste A',
    line2: 'Dover, DE 19901',
  },
  /** Support phone number (display format). */
  phoneDisplay: '(877) 635-0601',
  /** Support phone number (E.164, used for tel: links). */
  phoneE164: '+18776350601',
  email: 'contact@coverkeen.com',
  website: 'coverkeen.com',
} as const;

export const ENTITY_STATEMENT = `${BUSINESS.displayName} is a service of ${BUSINESS.legalName}.`;
