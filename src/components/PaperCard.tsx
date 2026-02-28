'use client'

import { useState } from 'react'
import type { Paper } from '@/data/papers'

function formatAuthors(authors: string[]): string {
  if (authors.length === 1) return authors[0]
  if (authors.length === 2) return authors.join(' & ')
  return authors.slice(0, -1).join(', ') + ' & ' + authors[authors.length - 1]
}

function CitationLine({ paper }: { paper: Paper }) {
  const parts = [paper.journal]
  if (paper.volume) {
    parts.push(
      paper.issue ? `${paper.volume}(${paper.issue})` : paper.volume
    )
  }
  if (paper.pages) parts.push(paper.pages)
  return (
    <p className="text-sm text-slate-500 mt-0.5">
      {formatAuthors(paper.authors)} &middot; <em>{paper.journal}</em>
      {paper.volume && (
        <>
          {' '}
          <span className="not-italic">
            {paper.volume}
            {paper.issue && `(${paper.issue})`}
            {paper.pages && `, ${paper.pages}`}
          </span>
        </>
      )}
    </p>
  )
}

export default function PaperCard({ paper }: { paper: Paper }) {
  const [showAbstract, setShowAbstract] = useState(false)
  const [showBibtex, setShowBibtex] = useState(false)
  const [copied, setCopied] = useState(false)

  const toggleAbstract = () => {
    setShowAbstract((v) => !v)
    setShowBibtex(false)
  }
  const toggleBibtex = () => {
    setShowBibtex((v) => !v)
    setShowAbstract(false)
  }

  const copyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(paper.bibtex)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback for older browsers
      const el = document.createElement('textarea')
      el.value = paper.bibtex
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <article className="border border-slate-200 rounded-xl p-6 bg-white hover:border-slate-300 transition-colors">
      {/* Title + year */}
      <div className="flex items-start justify-between gap-4 mb-1">
        <h3 className="font-serif text-lg font-semibold text-slate-900 leading-snug">
          {paper.title}
        </h3>
        <span className="text-sm text-slate-400 tabular-nums shrink-0 mt-0.5">{paper.year}</span>
      </div>

      {/* Authors & citation */}
      <CitationLine paper={paper} />

      {/* Action buttons */}
      <div className="flex flex-wrap gap-2 mt-4">
        {paper.abstract && (
          <button
            onClick={toggleAbstract}
            className="text-xs text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300 bg-white px-3 py-1.5 rounded-lg transition-colors"
          >
            {showAbstract ? 'Hide abstract' : 'Abstract'}
          </button>
        )}
        <button
          onClick={toggleBibtex}
          className="text-xs text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300 bg-white px-3 py-1.5 rounded-lg transition-colors"
        >
          {showBibtex ? 'Hide BibTeX' : 'Cite'}
        </button>
        <a
          href={`/papers/${paper.pdfFile}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-slate-300 bg-slate-50 px-3 py-1.5 rounded-lg transition-colors font-medium"
        >
          PDF
        </a>
        <a
          href={`https://doi.org/${paper.doi}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-slate-300 bg-slate-50 px-3 py-1.5 rounded-lg transition-colors font-medium"
        >
          Website &rarr;
        </a>
      </div>

      {/* Overview */}
      {paper.overview && (
        <div className="mt-4 pt-4 border-t border-slate-100">
          <p className="text-sm text-slate-600 leading-relaxed">{paper.overview}</p>
        </div>
      )}

      {/* Abstract */}
      {showAbstract && (
        <div className="mt-5 pt-5 border-t border-slate-100">
          <p className="text-sm text-slate-600 leading-relaxed italic">{paper.abstract}</p>
        </div>
      )}

      {/* BibTeX */}
      {showBibtex && (
        <div className="mt-5 pt-5 border-t border-slate-100">
          <div className="relative">
            <pre className="text-xs font-mono bg-slate-50 border border-slate-200 rounded-lg p-4 overflow-x-auto text-slate-600 leading-relaxed whitespace-pre">
              {paper.bibtex}
            </pre>
            <button
              onClick={copyBibtex}
              className="absolute top-3 right-3 text-xs bg-white border border-slate-200 hover:border-slate-300 px-2.5 py-1 rounded-md text-slate-600 hover:text-slate-900 transition-colors shadow-sm"
            >
              {copied ? 'Copied ✓' : 'Copy'}
            </button>
          </div>
        </div>
      )}
    </article>
  )
}
