import { useState, type FormEvent } from 'react';
import { X, Check } from 'lucide-react';
import { createWhatsAppUrl } from '@/lib/contact';

export default function QuoteModal({
  open,
  onClose,
  defaultCategory,
}: {
  open: boolean;
  onClose: () => void;
  defaultCategory?: string;
}) {
  const [sent, setSent] = useState(false);

  if (!open) return null;

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const message = [
      'Hello Arundhiya Foods & Naturals,',
      'I would like to make an enquiry.',
      `Name: ${String(formData.get('name') ?? '')}`,
      `Work email: ${String(formData.get('email') ?? '')}`,
      `Category: ${String(formData.get('category') ?? 'Not specified')}`,
      `Details: ${String(formData.get('details') ?? 'Not specified')}`,
    ].join('\\n');
    window.open(createWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <button
        aria-label="Close quote form"
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />
      <div className="relative w-full max-w-md rounded-3xl bg-cream p-8 shadow-2xl">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 text-ink/50 transition hover:text-ink"
        >
          <X className="h-5 w-5" />
        </button>

        {sent ? (
          <div className="py-10 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-100">
              <Check className="h-7 w-7 text-emerald-700" />
            </span>
            <h3 className="mt-5 font-display text-xl uppercase">WhatsApp Enquiry Ready</h3>
            <p className="mt-2 font-body text-sm text-ink/70">
              Your enquiry has been opened in WhatsApp. Send the message there to contact our team.
            </p>
            <button
              onClick={onClose}
              className="mt-6 rounded-full bg-ink px-6 py-2.5 font-condensed text-xs uppercase tracking-[0.2em] text-white"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <h3 className="font-display text-xl uppercase">Request a Quote</h3>
            <p className="mt-1 font-body text-xs text-ink/60">
              Tell us what you need — we respond within 24 hours.
            </p>
            <form onSubmit={submit} className="mt-6 space-y-4">
              <input
                required
                name="name"
                placeholder="Your name"
                className="w-full rounded-xl border border-ink/15 bg-white px-4 py-3 font-body text-sm outline-none focus:border-emerald-600"
              />
              <input
                required
                name="email"
                type="email"
                placeholder="Work email"
                className="w-full rounded-xl border border-ink/15 bg-white px-4 py-3 font-body text-sm outline-none focus:border-emerald-600"
              />
              <select
                name="category"
                defaultValue={defaultCategory ?? ''}
                className="w-full rounded-xl border border-ink/15 bg-white px-4 py-3 font-body text-sm outline-none focus:border-emerald-600"
              >
                <option value="">Select ingredient category</option>
                {[
                  'Essential & Aromatic Oils',
                  'Oleoresins',
                  'Herbal Powders & Extracts',
                  'Fruit Powders',
                  'Vegetable Powders',
                  'Natural Food Colours',
                  'Spices & Masala Powders',
                ].map(
                  (c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  )
                )}
              </select>
              <textarea
                rows={3}
                name="details"
                placeholder="Quantity, spec or application details"
                className="w-full resize-none rounded-xl border border-ink/15 bg-white px-4 py-3 font-body text-sm outline-none focus:border-emerald-600"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-ink py-3 font-condensed text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-black"
              >
                Send Request
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
