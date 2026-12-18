import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { site } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-10 px-6 py-16 md:flex-row md:items-end md:justify-between md:px-12 md:py-20">
        <div>
          <p className="font-serif text-3xl md:text-4xl">{site.name.toUpperCase()}</p>
          <p className="eyebrow mt-3 !text-neutral-500">{site.tagline}</p>
        </div>

        <div className="flex flex-col gap-3 text-sm text-neutral-400">
          <a
            href={site.instagram}
            target="_blank"
            rel="noreferrer"
            className="link-underline w-fit hover:text-white"
          >
            Instagram — {site.instagramHandle}
          </a>
          <a href={`mailto:${site.email}`} className="link-underline w-fit hover:text-white">
            {site.email}
          </a>
          <p>{site.location}</p>
        </div>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-3 text-[11px] tracking-wide2 text-neutral-400 transition-colors hover:text-white w-fit"
          aria-label="Back to top"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-700">
            <ArrowUp size={16} strokeWidth={1.25} />
          </span>
          BACK TO TOP
        </button>
      </div>

      <div className="border-t border-neutral-800">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-2 px-6 py-6 text-[11px] tracking-wide2 text-neutral-600 md:flex-row md:items-center md:justify-between md:px-12">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <Link to="/contact" className="hover:text-neutral-400">
            COMMISSIONS &amp; ENQUIRIES
          </Link>
        </div>
      </div>
    </footer>
  );
}
