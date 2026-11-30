import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import {
  PRACTICE_INFO,
  buildWhatsAppBookingUrl,
  type ServiceOptionValue,
} from '../data/practiceData';

const SERVICE_OPTIONS: ServiceOptionValue[] = [
  'Free 15-Min Intro Call',
  'Individual Therapy: Online via Zoom',
  'Individual Therapy: In-Person (Nairobi)',
  'Couples Counselling (1 to 1.5 Hrs)',
  'Corporate / EAP Consultancy',
];

interface BookingSectionProps {
  selectedService: ServiceOptionValue;
  onServiceChange: (service: ServiceOptionValue) => void;
}

export function BookingSection({
  selectedService,
  onServiceChange,
}: BookingSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<ServiceOptionValue>(selectedService);
  const [note, setNote] = useState('');
  const [botcheck, setBotcheck] = useState(false);

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState('');

  useEffect(() => {
    setService(selectedService);
  }, [selectedService]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (botcheck) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPhone) {
      setStatus('error');
      setErrorMessage('Please enter your preferred name, email address, and WhatsApp/phone number.');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailValid) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address so we can reply.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    const messageSummary = [
      `Hello Glory, I would like to request a consultation via glorytothemind.com.`,
      `Name: ${trimmedName}`,
      `Service: ${service}`,
      `Phone: ${trimmedPhone}`,
      `Email: ${trimmedEmail}`,
      note.trim() ? `Note: ${note.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = buildWhatsAppBookingUrl(messageSummary);
    setPreparedWhatsAppUrl(waUrl);

    const web3FormsKey =
      (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined) ||
      PRACTICE_INFO.web3FormsAccessKey;

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: `New Confidential Inquiry (${service}) | Glory to the Mind`,
          from_name: trimmedName,
          email: trimmedEmail,
          replyto: trimmedEmail,
          phone: trimmedPhone,
          service,
          message: note.trim() || 'No additional note provided.',
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error('Submission could not be delivered via email relay.');
      }
    } catch {
      setStatus('error');
      setErrorMessage(
        'Your network could not reach the form relay right now. Please tap the WhatsApp button below to send your request directly to Glory.'
      );
      return;
    }

    setStatus('success');
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setNote('');
    setStatus('idle');
    setErrorMessage('');
  };

  return (
    <section
      id="booking"
      className="section-pad bg-[#F8F7F4]"
      aria-labelledby="booking-heading"
    >
      <div className="container-sanctuary">
        <div className="mb-12 max-w-[660px]">
          <p className="mb-3 text-[0.8125rem] font-semibold tracking-[0.06em] text-[#1F473E]">
            Private Intake &amp; Direct Booking
          </p>
          <h2 id="booking-heading" className="heading-section mb-3 text-[#1A2421]">
            Take the first quiet step at your own pace.
          </h2>
          <p className="max-w-[58ch] text-[1rem] leading-[1.68] text-[#3D4A45]">
            Complete the brief confidential intake form below or message Glory Odhiera directly on
            WhatsApp to schedule your 15-minute intro call or full therapy session.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left 7 columns: 5-Field Elevated Intake Form Card */}
          <div className="rounded-xl border border-[#DCD7CD] bg-[#FFFFFF] p-6 shadow-[0_2px_12px_rgba(26,36,33,0.04)] sm:p-8 lg:col-span-7">
            {status === 'success' ? (
              <div
                className="rounded-xl border border-[#1F473E]/25 bg-[#E6F2EC] p-6 text-[#164A33]"
                role="status"
                aria-live="polite"
              >
                <div className="mb-3 flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <h3 className="font-serif-display text-[1.35rem] font-medium text-[#1A2421]">
                    Confidential inquiry sent
                  </h3>
                </div>
                <p className="mb-5 text-[0.96875rem] leading-[1.65] text-[#1A2421]">
                  Thank you, <span className="font-semibold">{name}</span>. Your{' '}
                  <span className="font-semibold">{service}</span> request has been sent to{' '}
                  <span className="font-medium">{PRACTICE_INFO.email}</span>. For the quickest
                  scheduling response, you can also send your pre-filled details directly via
                  WhatsApp.
                </p>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={preparedWhatsAppUrl || PRACTICE_INFO.whatsappDefaultUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#1E5E43] px-5 py-3 text-[0.95rem] font-semibold text-white transition-colors hover:bg-[#154531]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Also Send on WhatsApp (Fastest)</span>
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-[#DCD7CD] bg-[#FFFFFF] px-5 py-3 text-[0.95rem] font-medium text-[#1A2421] transition-colors hover:bg-[#F8F7F4] cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honeypot */}
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                  className="hidden"
                  tabIndex={-1}
                  aria-hidden="true"
                />

                <div>
                  <label
                    htmlFor="intake-name"
                    className="mb-1.5 block text-[0.9375rem] font-semibold text-[#1A2421]"
                  >
                    Full Name or Preferred Name
                  </label>
                  <input
                    id="intake-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="A first name or initials is fine for initial inquiry"
                    className="min-h-[48px] w-full rounded-lg border border-[#BFB7A9] bg-[#FFFFFF] px-4 py-2.5 text-[1rem] text-[#1A2421] placeholder:text-[#46544E]/75 transition-colors focus:border-[#1F473E]"
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="intake-email"
                      className="mb-1.5 block text-[0.9375rem] font-semibold text-[#1A2421]"
                    >
                      Email Address
                    </label>
                    <input
                      id="intake-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="min-h-[48px] w-full rounded-lg border border-[#BFB7A9] bg-[#FFFFFF] px-4 py-2.5 text-[1rem] text-[#1A2421] placeholder:text-[#46544E]/75 transition-colors focus:border-[#1F473E]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="intake-phone"
                      className="mb-1.5 block text-[0.9375rem] font-semibold text-[#1A2421]"
                    >
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="intake-phone"
                      name="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+254 7XX XXX XXX"
                      className="tabular-nums min-h-[48px] w-full rounded-lg border border-[#BFB7A9] bg-[#FFFFFF] px-4 py-2.5 text-[1rem] text-[#1A2421] placeholder:text-[#46544E]/75 transition-colors focus:border-[#1F473E]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="intake-service"
                    className="mb-1.5 block text-[0.9375rem] font-semibold text-[#1A2421]"
                  >
                    Service Type
                  </label>
                  <select
                    id="intake-service"
                    name="service"
                    value={service}
                    onChange={(e) => {
                      const val = e.target.value as ServiceOptionValue;
                      setService(val);
                      onServiceChange(val);
                    }}
                    className="min-h-[48px] w-full rounded-lg border border-[#BFB7A9] bg-[#FFFFFF] px-4 py-2.5 text-[1rem] text-[#1A2421] transition-colors focus:border-[#1F473E]"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="intake-note"
                    className="mb-1.5 block text-[0.9375rem] font-semibold text-[#1A2421]"
                  >
                    How can I support you? <span className="font-normal text-[#46544E]">(Optional &amp; Brief)</span>
                  </label>
                  <textarea
                    id="intake-note"
                    name="message"
                    rows={4}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Share only what feels comfortable; no need for full details yet. You can also mention preferred days or times, or student sliding-scale interest."
                    className="w-full rounded-lg border border-[#BFB7A9] bg-[#FFFFFF] px-4 py-3 text-[1rem] leading-[1.6] text-[#1A2421] placeholder:text-[#46544E]/75 transition-colors focus:border-[#1F473E]"
                  />
                </div>

                {status === 'error' && (
                  <div
                    role="alert"
                    aria-live="polite"
                    className="rounded-lg bg-[#FBECE8] px-4 py-3 text-[0.9375rem] text-[#8A2B17]"
                  >
                    <p>{errorMessage}</p>
                    {preparedWhatsAppUrl && (
                      <a
                        href={preparedWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 font-semibold underline"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Continue via WhatsApp instead</span>
                      </a>
                    )}
                  </div>
                )}

                {/* Kenya Data Protection Act (2019) confidentiality notice */}
                <div className="flex items-start gap-2.5 rounded-lg border border-[var(--accent-slate-blue)]/20 bg-[var(--surface-blue-wash)]/65 px-4 py-3 text-[0.875rem] leading-[1.55] text-[#3D4A45]">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-slate-blue)]" aria-hidden="true" />
                  <p>
                    Protected under clinical ethics &amp; the Kenya Data Protection Act (2019). Your
                    inquiry goes privately to Glory Odhiera and is never shared with employers,
                    insurers, or third parties.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-[#943E27] px-6 py-3 text-[1rem] font-semibold text-white transition-colors duration-150 hover:bg-[#7A311E] disabled:opacity-65 cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {status === 'submitting'
                      ? 'Preparing Confidential Request...'
                      : 'Send Confidential Inquiry'}
                  </span>
                </button>
              </form>
            )}
          </div>

          {/* Right 5 columns: Direct WhatsApp & Clinic Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-[#1E5E43]/35 bg-[#FFFFFF] p-7 shadow-[0_2px_12px_rgba(26,36,33,0.04)]">
              <p className="mb-2 text-[0.8125rem] font-semibold tracking-[0.06em] text-[#1E5E43]">
                Preferred Booking Channel · Fastest Response
              </p>
              <h3 className="heading-card mb-2.5 text-[#1A2421]">
                Message directly on WhatsApp
              </h3>
              <p className="mb-5 text-[0.95rem] leading-[1.65] text-[#3D4A45]">
                WhatsApp is the quickest way to reach Glory Odhiera for availability checks,
                15-minute intro calls, Zoom links, or corporate inquiries.
              </p>

              <a
                href={PRACTICE_INFO.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#1E5E43] px-5 py-3 text-[0.96875rem] font-semibold text-white transition-colors hover:bg-[#164A33]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span className="tabular-nums">WhatsApp {PRACTICE_INFO.whatsappNumberDisplay}</span>
              </a>
            </div>

            <div className="rounded-xl border border-[#DCD7CD] bg-[#FFFFFF] p-7 shadow-[0_2px_12px_rgba(26,36,33,0.04)]">
              <h3 className="heading-card mb-5 text-[#1A2421]">Practice Details</h3>

              <dl className="space-y-4 text-[0.9375rem] text-[#3D4A45]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-slate-blue)]" strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#1A2421]">Location &amp; Format</dt>
                    <dd>
                      Private in-person arrangements tailored in Nairobi to suit each client at the
                      psychologist’s discretion, and secure online Zoom sessions across Kenya and
                      the diaspora.
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-slate-blue)]" strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#1A2421]">Consultation Hours</dt>
                    <dd className="tabular-nums">{PRACTICE_INFO.hoursWeekday}</dd>
                    <dd className="tabular-nums">{PRACTICE_INFO.hoursSaturday}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-slate-blue)]" strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#1A2421]">Booking Email</dt>
                    <dd>
                      <a
                        href={`mailto:${PRACTICE_INFO.email}`}
                        className="font-medium text-[#1F473E] underline-offset-2 hover:underline"
                      >
                        {PRACTICE_INFO.email}
                      </a>
                      <span className="block text-[0.875rem] text-[#46544E]">
                        Form submissions arrive here, though WhatsApp is preferred for quickest
                        replies.
                      </span>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
