'use client'

export default function EmailLink() {
  const handleClick = () => {
    const user = 'c.davey'
    const domain = 'unimelb.edu.au'
    window.location.href = `mailto:${user}@${domain}`
  }

  return (
    <button
      onClick={handleClick}
      className="text-slate-500 hover:text-slate-800 transition-colors"
    >
      Email
    </button>
  )
}
