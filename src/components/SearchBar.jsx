import React, { useState } from 'react'

export default function SearchBar({ onSearch, disabled }) {
  const [q, setQ] = useState('')
  function submit(e) {
    e.preventDefault()
    onSearch(q.trim() || '')
  }

  return (
    <form className="w-full max-w-2xl mx-auto flex gap-2" onSubmit={submit}>
      <input
        className="flex-1 p-3 rounded-lg border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
        placeholder="Search recipes (e.g. Arrabiata, Chicken, Brownie)"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        disabled={disabled}
      />
      <button
        type="submit"
        className="px-4 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 disabled:opacity-60"
        disabled={disabled}
      >
        Search
      </button>
    </form>
  )
}
