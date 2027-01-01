// Longest value each signup field accepts. Mirrors the backend (utils/contactRules.js).
export const SIGNUP_MAX_LENGTHS: Record<string, number> = {
  firstName: 50,
  lastName: 50,
  email: 100,
  password: 64,
  confirmPassword: 64,
  introVideo: 500,
  iqamaNumber: 10,
};
