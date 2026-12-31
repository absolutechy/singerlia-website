// Arabic month and day names on the Gregorian calendar with Western digits (e.g. "1 ديسمبر 2026").
const ARABIC_GREGORIAN = "ar-SA-u-ca-gregory-nu-latn";

export const formatArabicDate = (date: Date, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(ARABIC_GREGORIAN, options).format(date);
