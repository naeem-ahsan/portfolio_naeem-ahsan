export const enquiryCTA = 'Discuss Your Project';

export const serviceOptions = [
  { id: 'business-websites', title: 'New business website' },
  { id: 'website-redesign', title: 'Website redesign' },
  { id: 'wordpress', title: 'WordPress development' },
  { id: 'ecommerce-development', title: 'Shopify or e-commerce development' },
  { id: 'custom-development', title: 'Custom web development' },
  { id: 'website-performance', title: 'Website troubleshooting' },
  { id: 'maintenance-support', title: 'Maintenance and ongoing support' },
  { id: 'other', title: 'Other' },
];

export const budgets = [
  'Below RM1,000',
  'RM1,000–RM3,000',
  'RM3,000–RM5,000',
  'RM5,000–RM10,000',
  'Above RM10,000',
  'International currency or hourly engagement',
  'Not sure yet',
];

export const fields = {
  fullName: { label: 'Full name', max: 100, required: true },
  email: { label: 'Email address', max: 254, required: true },
  company: { label: 'Company or business name', max: 150, required: false },
  website: { label: 'Existing website URL', max: 500, required: false },
  service: { label: 'Service required', max: 50, required: true },
  budget: { label: 'Estimated project budget', max: 60, required: false },
  timeline: { label: 'Preferred project timeline', max: 150, required: false },
  description: { label: 'Project description', max: 4000, required: true },
};

export type Field = keyof typeof fields;
type Enquiry = Record<Field, string>;
export type FieldErrors = Partial<Enquiry>;
export const fieldNames = Object.keys(fields) as Field[];

function validWebsite(value: string) {
  try {
    const url = new URL(value);
    return /^https?:\/\//i.test(value) && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function validateEnquiry(input: Record<string, unknown>) {
  const values = {} as Enquiry;
  const errors: FieldErrors = {};
  for (const name of fieldNames) {
    const { max, required, label } = fields[name];
    const raw = input[name] === undefined ? '' : input[name];
    const value = typeof raw === 'string' ? raw.trim() : '';
    values[name] = value;
    if (typeof raw !== 'string' || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(raw)
      || (name !== 'description' && /[\r\n\t]/.test(raw))) {
      errors[name] = 'Please check this entry.';
    } else if (!value && required) {
      errors[name] = name === 'service' ? 'Choose a service or select Other.' : `Enter your ${label.toLowerCase()}.`;
    } else if (value.length > max) {
      errors[name] = `Use no more than ${max} characters.`;
    } else if (name === 'email' && !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(value)) {
      errors[name] = 'Enter a valid email address, like name@example.com.';
    } else if (name === 'service' && !serviceOptions.some(option => option.id === value)) {
      errors[name] = 'Choose a service from the list.';
    } else if (name === 'budget' && value && !budgets.includes(value)) {
      errors[name] = 'Choose a budget from the list or leave it blank.';
    } else if (name === 'website' && value && !validWebsite(value)) {
      errors[name] = 'Use a full website address, like https://example.com.';
    }
  }
  return { values, errors };
}
