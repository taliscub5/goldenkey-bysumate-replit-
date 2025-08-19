// Utility functions for referral code generation and management

export const generateReferralCode = (userId: string): string => {
  const hash = userId.split('').reduce((a, b) => {
    a = ((a << 5) - a) + b.charCodeAt(0);
    return a & a;
  }, 0);
  return Math.abs(hash).toString(36).toUpperCase().substring(0, 8);
};

export const generateReferralLink = (referralCode: string): string => {
  return `https://goldenkey.app/register?ref=${referralCode}`;
};

export const validateReferralCode = (code: string): boolean => {
  return /^[A-Z0-9]{8}$/.test(code);
};