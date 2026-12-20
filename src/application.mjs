// Set only after the studio confirms vacancies. Rebuild and restart the local server.
export const hiring = false;
export const roles = ['Photographer', 'Cinematographer', 'Photo editor', 'Video editor'];
export const limit = 5 * 1024 * 1024;

export function validate(data) {
  const read = key => typeof data.get(key) === 'string' ? data.get(key).trim() : '';
  const name = read('name'), role = read('role'), email = read('email');
  const phone = read('phone'), portfolio = read('portfolio');
  const file = data.get('resume');
  const errors = {};
  if (!roles.includes(role)) errors.role = 'Choose a role.';
  if (!name || name.length > 100) errors.name = 'Enter your full name.';
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address.';
  if (!/^\+?[\d ()-]{7,24}$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, '')))
    errors.phone = 'Enter a mobile number with 7 to 15 digits.';
  if (portfolio || hiring) {
    try {
      if (portfolio.length > 1000 || !['https:', 'http:'].includes(new URL(portfolio).protocol)) throw new Error();
    } catch { errors.portfolio = 'Enter a portfolio link starting with https:// or http://.'; }
  }
  if (!file?.size || file.size > limit || !/\.(pdf|docx?)$/i.test(file.name))
    errors.resume = 'Choose a non-empty PDF, DOC or DOCX up to 5 MB.';
  if (read('consent') !== 'on') errors.consent = 'Please agree to be contacted about relevant openings.';
  return { errors, details: { role, name, email, phone, portfolio, consent: true, hiring }, file };
}
