import {
  Sparkles,
  BookOpen,
  Globe,
  Code2,
  Brain,
  Landmark,
  SlidersHorizontal,
} from 'lucide-react';
import { CATEGORIES, SORT_OPTIONS } from '../../data/categoriesData';
import './CategoryFilter.css';

const ICON_MAP = {
  Sparkles,
  BookOpen,
  Globe,
  Code2,
  Brain,
  Landmark,
};

export function CategoryFilter({
  activeCategory,
  onSelectCategory,
  sortBy,
  onSortChange,
  resultCount,
}) {
  return (
    <div className="filter-bar">
      <div className="filter-bar__pills" role="tablist" aria-label="Kitob kategoriyalari">
        {CATEGORIES.map((cat) => {
          const IconComponent = ICON_MAP[cat.icon] || Sparkles;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`filter-pill ios-glass-pill ${isActive ? 'is-active' : ''}`}
              onClick={() => onSelectCategory(cat.id)}
            >
              <IconComponent size={15} />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      <div className="filter-bar__controls">
        <span className="filter-bar__count">{resultCount} ta kitob</span>
        <label className="filter-sort ios-glass-pill">
          <SlidersHorizontal size={14} />
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label="Saralash turi"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
