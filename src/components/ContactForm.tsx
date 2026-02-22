'use client';

import { useState, FormEvent } from 'react';
import { Send, Loader2, CheckCircle } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  guests: string;
  message: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    guests: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', eventType: '', guests: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="glass-card rounded-2xl p-12 text-center">
        <CheckCircle size={48} className="text-deep-green mx-auto mb-4" />
        <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-deep-green mb-2">
          Thank You!
        </h3>
        <p className="text-charcoal-light">
          We&apos;ve received your enquiry and will get back to you within 24 hours.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-6 text-muted-gold hover:text-deep-green transition-colors font-medium text-sm"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  const inputClasses =
    'w-full px-4 py-3.5 rounded-xl border border-soft-border bg-white/60 text-charcoal placeholder:text-charcoal-light/60 focus:outline-none focus:ring-2 focus:ring-muted-gold/30 focus:border-muted-gold transition-all text-sm';

  return (
    <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 md:p-10 space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-xs uppercase tracking-[2px] text-charcoal-light font-medium mb-2">
            Full Name *
          </label>
          <input
            id="name"
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Your full name"
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-xs uppercase tracking-[2px] text-charcoal-light font-medium mb-2">
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="you@email.com"
            className={inputClasses}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="phone" className="block text-xs uppercase tracking-[2px] text-charcoal-light font-medium mb-2">
            Phone Number *
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+91 XXXXX XXXXX"
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="guests" className="block text-xs uppercase tracking-[2px] text-charcoal-light font-medium mb-2">
            Number of Guests
          </label>
          <input
            id="guests"
            type="text"
            value={formData.guests}
            onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
            placeholder="e.g. 200"
            className={inputClasses}
          />
        </div>
      </div>

      <div>
        <label htmlFor="eventType" className="block text-xs uppercase tracking-[2px] text-charcoal-light font-medium mb-2">
          Event Type
        </label>
        <select
          id="eventType"
          value={formData.eventType}
          onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
          className={inputClasses}
        >
          <option value="">Select event type</option>
          <option value="wedding">Wedding</option>
          <option value="corporate">Corporate Event</option>
          <option value="private">Private Party</option>
          <option value="birthday">Birthday Celebration</option>
          <option value="engagement">Engagement</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs uppercase tracking-[2px] text-charcoal-light font-medium mb-2">
          Your Message *
        </label>
        <textarea
          id="message"
          required
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Tell us about your event, preferred cuisine, and any special requirements..."
          className={`${inputClasses} resize-none`}
        />
      </div>

      {status === 'error' && (
        <p className="text-red-500 text-sm">Something went wrong. Please try again or call us directly.</p>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full flex items-center justify-center gap-2 bg-deep-green hover:bg-deep-green-light text-white py-4 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send size={18} />
            Send Enquiry
          </>
        )}
      </button>
    </form>
  );
}
