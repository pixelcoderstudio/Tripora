import { useState } from "react";
import type { ReactNode } from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";

export function FilterSidebar({ children, onReset }: { children: ReactNode; onReset: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <aside className={`filter-sidebar ${open ? "filters-open" : ""}`} aria-label="Filter journeys">
      <div className="filter-heading">
        <h2>
          <SlidersHorizontal size={18} />A journey for you
        </h2>
        <button
          className="filter-toggle icon-button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle tour filters"
          aria-expanded={open}
          aria-controls="tour-filter-content"
        >
          <ChevronDown size={20} />
        </button>
      </div>
      <div className="filter-content" id="tour-filter-content">
        {children}
        <button className="reset-filters" onClick={onReset}>
          Reset all filters
        </button>
      </div>
    </aside>
  );
}
