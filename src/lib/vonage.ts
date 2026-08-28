// ============================================
// Vonage Telephony — Phone Number Provider
// ============================================
// Provides the inbound phone number that
// routes calls through Dograh to Sara.
//
// Flow: Caller → Vonage Number → Dograh SIP → Sara AI
// ============================================

export interface VonageConfig {
  apiKey: string;
  apiSecret: string;
  applicationId: string;
  privateKeyPath: string;
  phoneNumber: string;
  webhookBaseUrl: string;
}

export const VONAGE_CONFIG: VonageConfig = {
  apiKey: process.env.VONAGE_API_KEY || '',
  apiSecret: process.env.VONAGE_API_SECRET || '',
  applicationId: process.env.VONAGE_APPLICATION_ID || '',
  privateKeyPath: process.env.VONAGE_PRIVATE_KEY_PATH || './private.key',
  phoneNumber: process.env.VONAGE_PHONE_NUMBER || '+13125550100',
  webhookBaseUrl: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
};

// Vonage NCCO (Nexmo Call Control Object) for connecting to Dograh
export function buildInboundNcco(dograhSipUri: string) {
  return [
    {
      action: 'talk',
      text: 'Connecting you to Apex Law Firm. One moment please.',
      language: 'en-US',
      style: 0,
    },
    {
      action: 'connect',
      endpoint: [
        {
          type: 'sip',
          uri: dograhSipUri,
          headers: {
            'X-Agent-Name': 'sara',
            'X-Firm': 'apex-law',
          },
        },
      ],
    },
  ];
}

// Vonage webhook handlers
export function buildVonageWebhooks(baseUrl: string) {
  return {
    answerUrl: `${baseUrl}/api/vonage/answer`,
    eventUrl: `${baseUrl}/api/vonage/events`,
    statusUrl: `${baseUrl}/api/vonage/status`,
  };
}

// Format phone number for display
export function formatPhoneDisplay(phone: string): string {
  // Strip to digits
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 11 && digits[0] === '1') {
    return `+1 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return phone;
}
