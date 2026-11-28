'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Loader2, MessageCircle, XCircle } from 'lucide-react';
import Button from '@/components/shared/Button';
import ServiceCombobox from '@/components/shared/ServiceCombobox';
import { productChoices } from '@/data/contactData';
import { findProduct } from '@/data/productCatalog';
import { buildWhatsAppLink } from '@/data/siteConfig';

interface ContactFormValues {
  service: string;
  name: string;
  phone: string;
  email: string;
  message: string;
}

type ContactFormErrors = Partial<Record<'name' | 'phone' | 'email', string>>;

interface ToastState {
  type: 'success' | 'error';
  text: string;
}

/** Every service we print (plus "Something else"), by name — the combobox lists these and lets people type their own. */
const serviceOptions = productChoices.map((choice) => choice.label);

const emptyValues: ContactFormValues = { service: '', name: '', phone: '', email: '', message: '' };

const fieldClasses =
  'w-full rounded-xl bg-white px-4 py-3 text-base text-ink ring-1 ring-ink/10 transition placeholder:text-ink/50 focus:outline-none focus:ring-2 focus:ring-brand-blue aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-brand-red sm:text-sm';

const labelClasses = 'mb-1.5 block text-sm font-semibold text-ink';

function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (values.phone.replace(/\D/g, '').length < 10) errors.phone = 'Enter a valid 10-digit phone number.';
  if (values.email && !/^\S+@\S+\.\S+$/.test(values.email)) errors.email = 'That email looks incomplete.';
  return errors;
}

/**
 * Minimal enquiry form: pick a service, leave your details, send. There is no backend —
 * "Send enquiry" opens WhatsApp with the message ready, and nothing is stored on this site.
 */
export default function ContactForm() {
  const searchParams = useSearchParams();
  const [values, setValues] = useState<ContactFormValues>(() => {
    const presetProduct = searchParams.get('product');
    const presetSubject = searchParams.get('subject');
    return {
      ...emptyValues,
      service: (presetProduct && findProduct(presetProduct)?.name) || '',
      message: presetSubject ? `Looking for: ${presetSubject}` : '',
    };
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSending, setIsSending] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 5000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleFieldChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleContactSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      window.setTimeout(() => document.querySelector<HTMLElement>('#contact-form [aria-invalid="true"]')?.focus(), 0);
      return;
    }

    setIsSending(true);
    try {
      const message = [
        'Hi Design N Print, I would like a quote.',
        values.service.trim() && `Service: ${values.service.trim()}`,
        `Name: ${values.name.trim()}`,
        `Phone: ${values.phone.trim()}`,
        values.email.trim() && `Email: ${values.email.trim()}`,
        values.message.trim() && `Message: ${values.message.trim()}`,
      ]
        .filter(Boolean)
        .join('\n');

      const openedWindow = window.open(buildWhatsAppLink(message), '_blank');
      if (!openedWindow) throw new Error('Popup blocked');
      openedWindow.opener = null;

      setToast({ type: 'success', text: 'WhatsApp opened with your enquiry — just press send.' });
      setValues(emptyValues);
    } catch (error) {
      console.error('Enquiry could not be opened in WhatsApp', error);
      setToast({ type: 'error', text: 'Could not open WhatsApp. Please allow pop-ups or call us directly.' });
    } finally {
      setIsSending(false);
    }
  };

  const renderError = (field: keyof ContactFormErrors) =>
    errors[field] ? (
      <span id={`${field}-error`} role="alert" className="mt-1.5 block text-xs font-medium text-brand-red-text">
        {errors[field]}
      </span>
    ) : null;

  return (
    <>
      <form
        id="contact-form"
        onSubmit={handleContactSubmit}
        noValidate
        className="mx-auto max-w-2xl space-y-5 rounded-3xl bg-paper p-5 shadow-xl ring-1 ring-ink/5 sm:p-9"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className={labelClasses}>Name *</span>
            <input
              name="name"
              value={values.name}
              onChange={handleFieldChange}
              placeholder="Your full name"
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
              className={fieldClasses}
            />
            {renderError('name')}
          </label>
          <label className="block">
            <span className={labelClasses}>Phone *</span>
            <input
              name="phone"
              type="tel"
              value={values.phone}
              onChange={handleFieldChange}
              placeholder="10-digit mobile number"
              autoComplete="tel"
              inputMode="tel"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
              className={fieldClasses}
            />
            {renderError('phone')}
          </label>
        </div>

        <div>
          <label htmlFor="contact-service" className={labelClasses}>
            Service
          </label>
          <ServiceCombobox
            id="contact-service"
            name="service"
            value={values.service}
            options={serviceOptions}
            onChange={(nextService) => setValues((current) => ({ ...current, service: nextService }))}
          />
        </div>

        <label className="block">
          <span className={labelClasses}>Email (optional)</span>
          <input
            name="email"
            type="email"
            value={values.email}
            onChange={handleFieldChange}
            placeholder="you@company.com"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={fieldClasses}
          />
          {renderError('email')}
        </label>

        <label className="block">
          <span className={labelClasses}>Message (optional)</span>
          <textarea
            name="message"
            value={values.message}
            onChange={handleFieldChange}
            rows={4}
            placeholder="Quantity, size, finish, deadline — anything that helps us quote faster."
            className={`${fieldClasses} resize-y`}
          />
        </label>

        <Button type="submit" variant="whatsapp" disabled={isSending} className="w-full">
          {isSending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Opening WhatsApp…
            </>
          ) : (
            <>
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> Send enquiry
            </>
          )}
        </Button>
        <p className="text-center text-xs leading-relaxed text-muted">Opens in WhatsApp, ready to send. Nothing is stored on this website.</p>
      </form>

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4">
        {toast && (
          <div
            role="status"
            className={`pointer-events-auto flex max-w-md items-center gap-3 rounded-2xl px-5 py-3.5 text-sm font-medium text-white shadow-2xl ${
              toast.type === 'success' ? 'bg-brand-green' : 'bg-brand-red'
            }`}
          >
            {toast.type === 'success' ? <CheckCircle2 className="h-5 w-5 shrink-0" /> : <XCircle className="h-5 w-5 shrink-0" />}
            {toast.text}
          </div>
        )}
      </div>
    </>
  );
}
