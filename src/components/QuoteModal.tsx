import { useState } from 'react';
import { X, Check } from 'lucide-react';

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

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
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
            <h3 className="mt-5 font-display text-xl uppercase">Request Received</h3>
            <p className="mt-2 font-body text-sm text-ink/70">
              Our sourcing team will get back to you within 24 hours.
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
                placeholder="Your name"
                className="w-full rounded-xl border border-ink/15 bg-white px-4 py-3 font-body text-sm outline-none focus:border-emerald-600"
              />
              <input
                required
                type="email"
                placeholder="Work email"
                className="w-full rounded-xl border border-ink/15 bg-white px-4 py-3 font-body text-sm outline-none focus:border-emerald-600"
              />
              <select
                defaultValue={defaultCategory ?? ''}
                className="w-full rounded-xl border border-ink/15 bg-white px-4 py-3 font-body text-sm outline-none focus:border-emerald-600"
              >
                <option value="">Select ingredient category</option>
                {['Spices', 'Fruit Powders', 'Natural Colours', 'Vegetable Powders', 'Essential Oils', 'Herbal Extracts'].map(
                  (c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  )
                )}
              </select>
              <textarea
                rows={3}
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
