import { useState } from "react";
import { ChevronDown, Search, Filter, X } from "lucide-react";
import { blogData } from "../data/blogData";

interface LabFiltersProps {
  selectedDifficulties: string[];
  selectedCategories: string[];
  selectedOS: string[];
  onDifficultyChange: (difficulties: string[]) => void;
  onCategoryChange: (categories: string[]) => void;
  onOSChange: (os: string[]) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedSkills: string[];
  onSkillsChange: (skills: string[]) => void;
}

const difficulties = Array.from(
  new Set(blogData.blogs.map((blog) => blog.difficulty)),
).filter((diff): diff is string => typeof diff === "string");
const categories = Array.from(
  new Set(blogData.blogs.map((blog) => blog.category)),
).filter((cat): cat is string => typeof cat === "string");
const osOptions = Array.from(
  new Set(blogData.blogs.map((blog) => blog.os)),
).filter((os): os is string => typeof os === "string");
const skills = Array.from(
  new Set(blogData.blogs.flatMap((blog) => blog.skills || [])),
);

const chipClass = (selected: boolean) =>
  `cursor-pointer border px-4 py-2 font-mono text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff41]/60 ${
    selected
      ? "border-[#00ff41]/50 bg-[#00ff41]/10 text-[#00ff41]"
      : "border-[#1a1a1a] bg-black/50 text-gray-500 hover:border-[#00ff41]/30 hover:text-gray-300"
  }`;

export function LabFilters({
  selectedDifficulties,
  selectedCategories,
  selectedOS,
  onDifficultyChange,
  onCategoryChange,
  onOSChange,
  searchQuery,
  onSearchChange,
  selectedSkills,
  onSkillsChange,
}: LabFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const activeCount =
    selectedDifficulties.length +
    selectedCategories.length +
    selectedOS.length +
    selectedSkills.length;

  const toggle = (
    value: string,
    selected: string[],
    onChange: (values: string[]) => void,
  ) =>
    onChange(
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value],
    );

  const clearFilters = () => {
    onDifficultyChange([]);
    onCategoryChange([]);
    onOSChange([]);
    onSearchChange("");
    onSkillsChange([]);
  };

  const hasActiveFilters =
    selectedDifficulties.length > 0 ||
    selectedCategories.length > 0 ||
    selectedOS.length > 0 ||
    searchQuery.length > 0 ||
    selectedSkills.length > 0;

  return (
    <div className="mb-8 space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <label htmlFor="lab-search" className="sr-only">
          Search labs by name, description or tags
        </label>
        <Search
          className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-gray-600"
          aria-hidden="true"
        />
        <input
          id="lab-search"
          type="text"
          placeholder="Search labs by name, description or tags..."
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          className="w-full border border-[#1a1a1a] bg-[#0a0a0a] py-3 pr-11 pl-12 font-mono text-sm text-white placeholder-gray-600 transition-colors focus:border-[#00ff41]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff41]/30"
        />
        {searchQuery.length > 0 && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label="Clear search"
            className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer p-1 text-gray-500 transition-colors hover:text-[#00ff41] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff41]/60"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="border border-[#1a1a1a] bg-[#0a0a0a]">
        <div className="flex items-center gap-2 p-4">
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="lab-filter-panel"
            className="flex flex-1 cursor-pointer items-center gap-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff41]/60"
          >
            <Filter className="h-5 w-5 text-[#00ff41]" aria-hidden="true" />
            <h3 className="font-mono text-sm tracking-wide text-white">
              FILTERS
            </h3>
            {activeCount > 0 && (
              <span className="border border-[#00ff41]/40 bg-[#00ff41]/10 px-1.5 py-0.5 font-mono text-xs text-[#00ff41]">
                {activeCount}
              </span>
            )}
            <ChevronDown
              className={`ml-auto h-4 w-4 text-gray-500 transition-transform ${
                isOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="flex cursor-pointer items-center gap-1 font-mono text-sm text-[#00ff41] transition-colors hover:text-[#00cc33] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff41]/60"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Clear
            </button>
          )}
        </div>

        {isOpen && (
          <div id="lab-filter-panel" className="border-t border-[#1a1a1a] p-6">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <div role="group" aria-labelledby="filter-difficulty">
                <p
                  id="filter-difficulty"
                  className="mb-3 font-mono text-xs tracking-wider text-gray-500 uppercase"
                >
                  Difficulty
                </p>
                <div className="flex flex-wrap gap-2">
                  {difficulties.map((difficulty) => (
                    <button
                      key={difficulty}
                      type="button"
                      aria-pressed={selectedDifficulties.includes(difficulty)}
                      onClick={() =>
                        toggle(
                          difficulty,
                          selectedDifficulties,
                          onDifficultyChange,
                        )
                      }
                      className={chipClass(
                        selectedDifficulties.includes(difficulty),
                      )}
                    >
                      {difficulty}
                    </button>
                  ))}
                </div>
              </div>

              <div role="group" aria-labelledby="filter-category">
                <p
                  id="filter-category"
                  className="mb-3 font-mono text-xs tracking-wider text-gray-500 uppercase"
                >
                  Category
                </p>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={selectedCategories.includes(category)}
                      onClick={() =>
                        toggle(category, selectedCategories, onCategoryChange)
                      }
                      className={chipClass(
                        selectedCategories.includes(category),
                      )}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div role="group" aria-labelledby="filter-os">
                <p
                  id="filter-os"
                  className="mb-3 font-mono text-xs tracking-wider text-gray-500 uppercase"
                >
                  Operating System
                </p>
                <div className="flex flex-wrap gap-2">
                  {osOptions.map((os) => (
                    <button
                      key={os}
                      type="button"
                      aria-pressed={selectedOS.includes(os)}
                      onClick={() => toggle(os, selectedOS, onOSChange)}
                      className={chipClass(selectedOS.includes(os))}
                    >
                      {os}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6" role="group" aria-labelledby="filter-skills">
              <p
                id="filter-skills"
                className="mb-3 font-mono text-xs tracking-wider text-gray-500 uppercase"
              >
                Skills
              </p>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    aria-pressed={selectedSkills.includes(skill)}
                    onClick={() =>
                      toggle(skill, selectedSkills, onSkillsChange)
                    }
                    className={chipClass(selectedSkills.includes(skill))}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
