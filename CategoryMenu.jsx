import { Link } from "react-router-dom";
import * as Icons from "lucide-react";
import { categories } from "../data/products";

export default function CategoryMenu() {
  return (
    <div className="border-b border-slate-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center gap-6 overflow-x-auto py-3 no-scrollbar">
          {categories.map((cat) => {
            const Icon = Icons[cat.icon] || Icons.Smartphone;
            return (
              <Link
                key={cat.id}
                to={`/category/${cat.id}`}
                className="flex items-center gap-2 shrink-0 text-sm text-slate-450 hover:text-glow-deep transition-colors whitespace-nowrap"
              >
                <Icon size={16} />
                {cat.name}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
