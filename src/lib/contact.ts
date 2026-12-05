import { serviceInterests } from "./site";

/** Shared between the browser (instant feedback) and the server (source of truth). */

export const contactFields = ["name", "business", "email", "website", "interest", "message"] as const;
export type ContactField = (typeof contactFields)[number];
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const emptyContactValues: ContactValues = {
  name: "",
  business: "",
  email: "",
  website: "",
  interest: "",
  message: "",
};

export const limits = {
  name: 100,
  business: 120,
  email: 254,
  website: 200,
  message: 2000,
  messageMin: 20,
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function readContactForm(formData: FormData): ContactValues {
  const get = (k: ContactField) => {
    const v = formData.get(k);
    return typeof v === "string" ? v.trim() : "";
  };
  return {
    name: get("name"),
    business: get("business"),
    email: get("email"),
    website: get("website"),
    interest: get("interest"),
    message: get("message"),
  };
}

export function validateContact(v: ContactValues): ContactErrors {
  const errors: ContactErrors = {};

  if (!v.name) errors.name = "Please enter your name.";
  else if (v.name.length > limits.name) errors.name = `Please keep your name under ${limits.name} characters.`;

  if (!v.business) errors.business = "Please enter your business name.";
  else if (v.business.length > limits.business)
    errors.business = `Please keep the business name under ${limits.business} characters.`;

  if (!v.email) errors.email = "Please enter your email address.";
  else if (v.email.length > limits.email || !EMAIL_RE.test(v.email))
    errors.email = "Please enter a valid email address, like name@example.com.";

  if (v.website.length > limits.website)
    errors.website = `Please keep this under ${limits.website} characters.`;

  if (!v.interest) errors.interest = "Please choose the service you're interested in.";
  else if (!serviceInterests.some((s) => s.value === v.interest))
    errors.interest = "Please choose an option from the list.";

  if (!v.message) errors.message = "Please tell us a little about your project.";
  else if (v.message.length < limits.messageMin)
    errors.message = `Please add a bit more detail (at least ${limits.messageMin} characters).`;
  else if (v.message.length > limits.message)
    errors.message = `Please keep your description under ${limits.message} characters.`;

  return errors;
}

export function interestLabel(value: string) {
  return serviceInterests.find((s) => s.value === value)?.label ?? value;
}

export type ContactState =
  | { status: "idle" }
  | { status: "invalid"; errors: ContactErrors; values: ContactValues }
  | { status: "success"; name: string }
  /** Validated on the server; the browser should now send it via FormSubmit. */
  | { status: "deliver_in_browser"; values: ContactValues; to: string[] }
  /** Delivery failed. */
  | { status: "error"; values: ContactValues };
