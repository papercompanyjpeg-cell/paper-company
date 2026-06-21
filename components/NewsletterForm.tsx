"use client";

export default function NewsletterForm() {
  return (
    <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
      <input
        type="email"
        placeholder="your@email.com"
        className="flex-1 border border-gray-200 px-4 py-2 text-xs font-mono focus:outline-none focus:border-black"
      />
      <button
        type="submit"
        className="bg-black text-white text-xs font-mono uppercase tracking-widest px-4 py-2 hover:bg-gray-900 transition-colors whitespace-nowrap"
      >
        File Application
      </button>
    </form>
  );
}
