import { useState } from "react";

const CategoryTabs = ({
  categories = [],
  activeCategory,
  onCategoryChange,
  initialActive,
}) => {
  const [internalActive, setInternalActive] = useState(
    initialActive ?? categories[0] ?? "All Courses"
  );
  const active = activeCategory ?? internalActive;

  const handleCategoryClick = (category) => {
    onCategoryChange?.(category);
    if (activeCategory === undefined) {
      setInternalActive(category);
    }
  };

  return (
    <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => handleCategoryClick(category)}
          className={`
            relative overflow-hidden rounded-full px-7 py-3 text-sm md:text-base font-medium transition-all duration-300
            ${
              active === category
                ? "bg-[#063B3B] text-white shadow-lg scale-105"
                : "bg-white text-[#063B3B] border border-[#DDE7E4] hover:bg-[#063B3B] hover:text-white hover:shadow-md"
            }
          `}
        >
          <span className="relative z-10">{category}</span>

          {/* Active Glow */}
          {active === category && (
            <span className="absolute inset-0 rounded-full border border-white/20"></span>
          )}
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;