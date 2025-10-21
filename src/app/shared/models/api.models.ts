export interface Crypto {
  id?: number;
  name: string;
  symbol: string;
}

export interface User {
  id?: number;
  document: string;
  username: string;
  email?: string;
  phone?: string;
  password?: string;
}

export interface AuthToken {
  tokenJWT: string;
  refreshToken: string;
}

export interface EmailCredentials {
    email: string;
    password?: string;
}

export interface DocumentCredentials {
    document: string;
    password?: string;
}

export type LoginPayload = EmailCredentials | DocumentCredentials;

export interface NotificationData {
  channel: 'email' | 'sms' | 'whatsapp';
  destination: string;
}

export interface NotificationData {
  channel: 'email' | 'sms' | 'whatsapp';
  destination: string;
}

export interface OtpLogin {
  otpCode: string;
}