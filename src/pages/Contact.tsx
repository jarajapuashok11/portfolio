import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, AlertCircle } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { supabase } from '@/lib/supabase';
import { enquiries, site } from '@/lib/site';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const inputClass =
  'w-full border-b border-line bg-transparent py-3 text-sm outline-none transition-colors duration-300 placeholder:text-smoke/60 focus:border-ink';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const enquiry_type = String(data.get('enquiry_type') ?? '').trim();
    const project_details = String(data.get('project_details') ?? '').trim();

    if (!name || !email || !enquiry_type || !project_details) {
      setStatus('error');
      return;
    }

    setStatus('submitting');
    const { error } = await supabase
      .from('contact_enquiries')
      .insert({ name, email, enquiry_type, project_details });

    if (error) {
      setStatus('error');
      return;
    }

    setStatus('success');
  };

  return (
    <main className="mx-auto max-w-[1600px] px-6 pb-28 pt-32 md:px-12 md:pt-44">
      <header className="max-w-3xl">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-5xl leading-[1.05] md:text-7xl"
        >
          Let&rsquo;s work together.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 leading-relaxed text-smoke"
        >
          Tell me about your project — a campaign, an editorial commission, a portrait sitting or
          something entirely new. I reply to every genuine enquiry within two working days.
        </motion.p>
      </header>

      <div className="mt-16 grid grid-cols-1 gap-16 md:mt-24 md:grid-cols-12">
        {/* Form */}
        <div className="md:col-span-7">
          {status === 'success' ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex h-full flex-col items-start justify-center gap-6 border border-line bg-wash p-10"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white">
                <Check size={20} strokeWidth={1.5} />
              </span>
              <h2 className="font-serif text-3xl">Thank you — your message is on its way.</h2>
              <p className="max-w-md leading-relaxed text-smoke">
                Your enquiry has been received. I will get back to you at the address you provided
                within two working days.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="link-underline text-[11px] tracking-wide2"
              >
                SEND ANOTHER MESSAGE
              </button>
            </motion.div>
          ) : (
            <form onSubmit={onSubmit} className="flex flex-col gap-10" noValidate={false}>
              <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
                <div>
                  <label htmlFor="name" className="eyebrow">
                    NAME
                  </label>
                  <input id="name" name="name" type="text" required placeholder="Your full name" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="email" className="eyebrow">
                    EMAIL
                  </label>
                  <input id="email" name="email" type="email" required placeholder="you@example.com" className={inputClass} />
                </div>
              </div>

              <div>
                <label htmlFor="enquiry_type" className="eyebrow">
                  TYPE OF ENQUIRY
                </label>
                <select id="enquiry_type" name="enquiry_type" required defaultValue="" className={`${inputClass} cursor-pointer`}>
                  <option value="" disabled>
                    Select an enquiry type
                  </option>
                  {enquiries.map((enq) => (
                    <option key={enq} value={enq}>
                      {enq}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="project_details" className="eyebrow">
                  PROJECT DETAILS
                </label>
                <textarea
                  id="project_details"
                  name="project_details"
                  required
                  rows={5}
                  placeholder="Tell me about your project — dates, location, mood, anything that matters."
                  className={`${inputClass} resize-none`}
                />
              </div>

              {status === 'error' && (
                <p className="flex items-center gap-2 text-sm text-red-700" role="alert">
                  <AlertCircle size={16} strokeWidth={1.5} />
                  Something went wrong — please check your details and try again, or email me directly.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="group flex w-fit items-center gap-3 bg-ink px-10 py-4 text-[11px] tracking-wide2 text-white transition-opacity duration-300 hover:opacity-85 disabled:opacity-50"
              >
                {status === 'submitting' ? 'SENDING…' : 'SEND ENQUIRY'}
                <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </form>
          )}
        </div>

        {/* Details */}
        <aside className="md:col-span-4 md:col-start-9">
          <Reveal>
            <div className="border border-line p-8">
              <p className="eyebrow">DIRECT</p>
              <a href={`mailto:${site.email}`} className="link-underline mt-4 block text-sm text-ink">
                {site.email}
              </a>

              <p className="eyebrow mt-8">INSTAGRAM</p>
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                className="link-underline mt-4 block text-sm text-ink"
              >
                {site.instagramHandle}
              </a>

              <p className="eyebrow mt-8">STUDIO</p>
              <p className="mt-4 text-sm leading-relaxed text-smoke">{site.location}</p>
            </div>
          </Reveal>
        </aside>
      </div>
    </main>
  );
}
