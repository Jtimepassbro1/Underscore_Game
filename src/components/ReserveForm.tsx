import {useState, type FormEvent} from 'react';
import {CheckCircle2} from 'lucide-react';
import {PAINT_FINISHES, type PaintId} from '../data/vehicleData';

interface ReserveFormProps {
  selectedPaint: PaintId;
  onSelectPaint: (paint: PaintId) => void;
}

interface FormErrors {
  name?: string;
  email?: string;
}

export function ReserveForm({selectedPaint, onSelectPaint}: ReserveFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const activeFinish = PAINT_FINISHES.find((f) => f.id === selectedPaint) ?? PAINT_FINISHES[0];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="border border-[#DCE2EC] bg-white p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#047857]" aria-hidden="true" />
          <div>
            <h3 className="text-lg font-semibold text-[#0C0F14]">Build reservation noted</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475467]">
              Thank you, {name}. We recorded your interest in the{' '}
              <span className="font-medium text-[#0C0F14]">{activeFinish.name}</span> configuration
              and will follow up at <span className="font-medium text-[#0C0F14]">{email}</span> with
              production updates.
            </p>
            <button
              type="button"
              onClick={() => {
                setName('');
                setEmail('');
                setNote('');
                setErrors({});
                setSubmitted(false);
              }}
              className="mt-5 min-h-[40px] border border-[#CFD7E3] bg-white px-4 py-2 text-sm font-medium text-[#344054] transition-colors hover:bg-[#F6F8FB]"
            >
              Submit Another Request
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="border border-[#DCE2EC] bg-white p-6 md:p-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="reserve-name" className="block text-sm font-medium text-[#344054]">
            Full name
          </label>
          <input
            id="reserve-name"
            type="text"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (errors.name) setErrors((prev) => ({...prev, name: undefined}));
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'reserve-name-error' : undefined}
            placeholder="Alex Rivera"
            className={`mt-1.5 block min-h-[44px] w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#0C0F14] placeholder:text-[#98A2B3] transition-colors ${
              errors.name ? 'border-[#B42318]' : 'border-[#CFD7E3] hover:border-[#98A2B3]'
            }`}
          />
          {errors.name && (
            <p id="reserve-name-error" className="mt-1.5 text-xs font-medium text-[#B42318]">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="reserve-email" className="block text-sm font-medium text-[#344054]">
            Email address
          </label>
          <input
            id="reserve-email"
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (errors.email) setErrors((prev) => ({...prev, email: undefined}));
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'reserve-email-error' : undefined}
            placeholder="alex@example.com"
            className={`mt-1.5 block min-h-[44px] w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#0C0F14] placeholder:text-[#98A2B3] transition-colors ${
              errors.email ? 'border-[#B42318]' : 'border-[#CFD7E3] hover:border-[#98A2B3]'
            }`}
          />
          {errors.email && (
            <p id="reserve-email-error" className="mt-1.5 text-xs font-medium text-[#B42318]">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="reserve-paint" className="block text-sm font-medium text-[#344054]">
          Preferred exterior finish
        </label>
        <select
          id="reserve-paint"
          value={selectedPaint}
          onChange={(event) => onSelectPaint(event.target.value as PaintId)}
          className="mt-1.5 block min-h-[44px] w-full rounded-md border border-[#CFD7E3] bg-white px-3.5 py-2.5 text-sm text-[#0C0F14] transition-colors hover:border-[#98A2B3]"
        >
          {PAINT_FINISHES.map((finish) => (
            <option key={finish.id} value={finish.id}>
              {finish.name} ({finish.hex})
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label htmlFor="reserve-note" className="block text-sm font-medium text-[#344054]">
          Notes (optional)
        </label>
        <textarea
          id="reserve-note"
          rows={3}
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="Wheel preference, roof rack gear, or winter test-drive location."
          className="mt-1.5 block w-full rounded-md border border-[#CFD7E3] bg-white px-3.5 py-2.5 text-sm text-[#0C0F14] placeholder:text-[#98A2B3] transition-colors hover:border-[#98A2B3]"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <span className="text-xs text-[#667085]">Concept showcase inquiry · No deposit required.</span>
        <button
          type="submit"
          className="inline-flex min-h-[44px] items-center justify-center rounded-md px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
          style={{backgroundColor: 'var(--vehicle-accent)'}}
        >
          Request Build Updates
        </button>
      </div>
    </form>
  );
}
