export const formatCurrency = (
  amount: number, 
  currency: string = 'EUR', 
  locale: string = 'it-IT'
): string => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
};

export const formatDate = (
  date: string | Date, 
  locale: string = 'it-IT'
): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(dateObj);
};

export const formatTime = (
  date: string | Date, 
  locale: string = 'it-IT'
): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  }).format(dateObj);
};

export const formatNumber = (
  number: number, 
  locale: string = 'it-IT'
): string => {
  return new Intl.NumberFormat(locale).format(number);
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const formatAccountNumber = (accountNumber: string): string => {
  if (!accountNumber) return 'N/A';
  if (accountNumber.length <= 4) return accountNumber;
  return `***${accountNumber.slice(-4)}`;
};