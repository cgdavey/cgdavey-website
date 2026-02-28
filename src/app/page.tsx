import Image from 'next/image'
import PaperCard from '@/components/PaperCard'
import EmailLink from '@/components/EmailLink'
import { papers } from '@/data/papers'

export default function Home() {
  return (
    <>
      {/* ── Header ─────────────────────────────────────────── */}
      <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/90 backdrop-blur-sm">
        <div className="mx-auto max-w-3xl px-6 h-14 flex items-center justify-between">
          <div></div>
          <nav className="flex gap-6">
            <a
              href="#about"
              className="text-sm text-slate-500 hover:text-slate-900 transition-colors"
            >
              About
            </a>
            <a
              href="#publications"
              className="text-sm text-slate-500 hover:text-slate-900 transition-colors"
            >
              Publications
            </a>
          </nav>
        </div>
      </header>

      {/* ── Main ───────────────────────────────────────────── */}
      <main className="mx-auto max-w-3xl px-6">

        {/* ── About ──────────────────────────────────────────── */}
        <section id="about" className="pt-16 pb-20">
          <div className="flex flex-col sm:flex-row gap-8 sm:gap-12 items-start">
            {/* Photo */}
            <div className="shrink-0">
              <Image
                src="/photo.jpg"
                alt="Christopher G. Davey"
                width={160}
                height={160}
                className="rounded-full object-cover w-36 h-36 sm:w-40 sm:h-40 ring-1 ring-slate-200"
                priority
              />
            </div>

            {/* Bio */}
            <div className="flex-1 min-w-0">
              <h1 className="font-serif text-3xl font-semibold text-slate-900 leading-tight mb-1">
                Christopher G. Davey
              </h1>
              <p className="text-slate-500 text-sm mb-5">
                Cato Chair of Psychiatry, The University of Melbourne
              </p>

              <div className="space-y-3 text-slate-600 text-sm leading-relaxed">
                <p>
                  I am a psychiatrist and researcher. My main clinical and research
                  interest is in mood disorders, and especially depression. Depression can affect anyone:
                  while our vulnerabilities differ, we can all experience it given the
                  right (or wrong) circumstances. It seems to be a part of being human.
                </p>
                <p>
                  As a clinical researcher, I have been interested in new treatments
                  and am actively involved in clinical trials. Another part of my work has used
                  brain imaging to explore what depression is and why some people respond
                  to treatments while others don&apos;t. I have also been interested in the
                  processes that seem to underlie depression — particularly those involving
                  the self and emotion.
                </p>
                <p>
                  The papers collected here represent the more conceptual, theoretical
                  side of my work. Bringing them together has helped me see what I have
                  published and how the ideas connect — something that has not always been
                  clear to me at the time of writing. I hope it will also give me
                  motivation to write more.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-4 text-sm">
                <EmailLink />
                <a
                  href="https://orcid.org/0000-0003-1431-3852"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 hover:text-slate-800 transition-colors"
                >
                  ORCID 0000-0003-1431-3852
                </a>
                <a
                  href="https://scholar.google.com/citations?user=o4TeNGQAAAAJ&hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 hover:text-slate-800 transition-colors"
                >
                  Google Scholar
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── Publications ───────────────────────────────────── */}
        <section id="publications" className="pb-24">
          <div className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-slate-900 mb-1">
              Publications
            </h2>
            <p className="text-sm text-slate-400">
              Essays and perspectives &middot; reverse chronological order
            </p>
          </div>

          <div className="space-y-4">
            {papers.map((paper) => (
              <PaperCard key={paper.id} paper={paper} />
            ))}
          </div>
        </section>
      </main>

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer className="border-t border-slate-100">
        <div className="mx-auto max-w-3xl px-6 py-8 flex items-center justify-between text-xs text-slate-400">
          <span>&copy; {new Date().getFullYear()} Christopher G. Davey</span>
        </div>
      </footer>
    </>
  )
}
