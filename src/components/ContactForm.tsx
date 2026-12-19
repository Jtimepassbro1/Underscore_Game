import {useState, type FormEvent} from 'react';
import {CheckCircle2} from 'lucide-react';

interface FormValues {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  projectType: 'Marketing website',
  message: '',
};

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (input: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (input.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(input.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (input.message.trim().length < 15) {
      nextErrors.message = 'Share a short note about your site (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="border border-[#E4E7EC] bg-white p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0F766E]" aria-hidden="true" />
          <div>
            <h3 className="text-lg font-semibold text-[#101828]">Inquiry received</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475467]">
              Thanks, {values.name}. We noted your {values.projectType.toLowerCase()} request and
              will reply to <span className="font-medium text-[#101828]">{values.email}</span>{' '}
              within one business day.
            </p>
            <button
              type="button"
              onClick={() => {
                setValues(INITIAL_VALUES);
                setErrors({});
                setSubmitted(false);
              }}
              className="mt-5 min-h-[40px] border border-[#D0D5DD] bg-white px-4 py-2 text-sm font-medium text-[#344054] transition-colors hover:bg-[#F8F9FB]"
            >
              Send Another Message
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="border border-[#E4E7EC] bg-white p-6 md:p-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-[#344054]">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            value={values.name}
            onChange={(event) => {
              setValues((prev) => ({...prev, name: event.target.value}));
              if (errors.name) setErrors((prev) => ({...prev, name: undefined}));
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            placeholder="Hannah Sato"
            className={`mt-1.5 block min-h-[44px] w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] transition-colors ${
              errors.name
                ? 'border-[#B42318] focus-visible:outline-[#B42318]'
                : 'border-[#D0D5DD] hover:border-[#98A2B3]'
            }`}
          />
          {errors.name && (
            <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-[#B42318]">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-[#344054]">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={values.email}
            onChange={(event) => {
              setValues((prev) => ({...prev, email: event.target.value}));
              if (errors.email) setErrors((prev) => ({...prev, email: undefined}));
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            placeholder="hannah@example.com"
            className={`mt-1.5 block min-h-[44px] w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] transition-colors ${
              errors.email
                ? 'border-[#B42318] focus-visible:outline-[#B42318]'
                : 'border-[#D0D5DD] hover:border-[#98A2B3]'
            }`}
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-[#B42318]">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-type" className="block text-sm font-medium text-[#344054]">
          Project scope
        </label>
        <select
          id="contact-type"
          name="projectType"
          value={values.projectType}
          onChange={(event) => setValues((prev) => ({...prev, projectType: event.target.value}))}
          className="mt-1.5 block min-h-[44px] w-full rounded-md border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#101828] transition-colors hover:border-[#98A2B3]"
        >
          <option>Marketing website</option>
          <option>Product showcase</option>
          <option>Editorial archive</option>
          <option>Speed & accessibility audit</option>
        </select>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className="block text-sm font-medium text-[#344054]">
          Project details
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={values.message}
          onChange={(event) => {
            setValues((prev) => ({...prev, message: event.target.value}));
            if (errors.message) setErrors((prev) => ({...prev, message: undefined}));
          }}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          placeholder="Outline the pages you need, target launch date, or current site URL."
          className={`mt-1.5 block w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] transition-colors ${
            errors.message
              ? 'border-[#B42318] focus-visible:outline-[#B42318]'
              : 'border-[#D0D5DD] hover:border-[#98A2B3]'
          }`}
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-[#B42318]">
            {errors.message}
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <span className="text-xs text-[#667085]">Replies within one business day.</span>
        <button
          type="submit"
          className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#1D4ED8] px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1E40AF]"
        >
          Send Inquiry
        </button>
      </div>
    </form>
  );
}
