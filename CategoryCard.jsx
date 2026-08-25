import { Link } from "react-router-dom";
import * as Icons from "lucide-react";

export default function CategoryCard({ category }) {
  const Icon = Icons[category.icon] || Icons.Smartphone;

  return (
    <Link
      to={`/category/${category.id}`}
      className="group flex flex-col items-center gap-3 bg-white rounded-2xl border border-slate-100 shadow-card hover:shadow-cardHover hover:-translate-y-1 transition-all duration-300 p-5 text-center"
    >
      <span className="flex items-center justify-center w-14 h-14 rounded-full bg-mist group-hover:bg-glow/15 transition-colors">
        <Icon size={26} className="text-ink group-hover:text-glow-deep transition-colors" />
      </span>
      <span className="text-sm font-semibold text-ink">{category.name}</span>
    </Link>
  );
}
