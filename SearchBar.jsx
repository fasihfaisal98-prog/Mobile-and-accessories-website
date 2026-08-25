import { useState } from "react";
import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function SearchBar({ className = "", autoFocus = false, onSubmit }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    onSubmit?.();
  };

  return (
    <form onSubmit={handleSubmit} className={`flex items-stretch ${className}`}>
      <div className="relative flex-1">
        <input
          type="text"
          value={query}
          autoFocus={autoFocus}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search phones, brands, accessories..."
          className="w-full h-11 pl-4 pr-3 rounded-l-full border border-slate-200 focus:border-glow-deep focus:outline-none focus:ring-2 focus:ring-glow/40 text-sm text-ink placeholder:text-slate-450 bg-white"
        />
      </div>
      <button
        type="submit"
        aria-label="Search"
        className="h-11 px-5 rounded-r-full bg-ink hover:bg-ink2 text-white flex items-center justify-center transition-colors"
      >
        <Search size={18} />
      </button>
    </form>
  );
}
