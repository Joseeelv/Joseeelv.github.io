"use client";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, Terminal } from "lucide-react";
import Divider from "../../components/divider";
import { blogData } from "../../data/blogData";
import { LabFilters } from "../../components/filter";
import { difficultyClass, platformClass } from "../../components/blogMeta";

export default function Blog() {
  const [selectedDifficulties, setSelectedDifficulties] = useState<string[]>(
    [],
  );
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedOS, setSelectedOS] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [page, setPage] = useState(1);

  const PAGE_SIZE = 6;

  const filteredBlogs = blogData.blogs.filter((blog) => {
    const searchMatch =
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.description.toLowerCase().includes(searchQuery.toLowerCase());

    const difficultyMatch =
      selectedDifficulties.length === 0 ||
      selectedDifficulties.includes(blog.difficulty);

    const categoryMatch =
      selectedCategories.length === 0 ||
      selectedCategories.includes(blog.category);

    const osMatch = selectedOS.length === 0 || selectedOS.includes(blog.os);

    const skillsMatch =
      selectedSkills.length === 0 ||
      selectedSkills.some((skill) => blog.skills.includes(skill));

    return (
      searchMatch && difficultyMatch && categoryMatch && osMatch && skillsMatch
    );
  });

  const totalPages = Math.max(1, Math.ceil(filteredBlogs.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visibleBlogs = filteredBlogs.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const resetFilters = () => {
    setSelectedDifficulties([]);
    setSelectedCategories([]);
    setSelectedOS([]);
    setSelectedSkills([]);
    setSearchQuery("");
    setPage(1);
  };

  return (
    <section
      className="relative flex min-h-screen w-full flex-col items-center bg-[#020617] pt-24 pb-20 text-gray-200"
      id="blog"
    >
      <div className="pointer-events-none absolute top-0 left-0 h-full w-full overflow-hidden">
        <div className="absolute top-[20%] right-[10%] h-96 w-96 rounded-full bg-[#00ff41]/5 blur-3xl" />
        <div className="absolute bottom-[10%] left-[5%] h-72 w-72 rounded-full bg-green-600/5 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <h1 className="matrix-title mb-12 text-center font-mono text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
          {blogData.sectionTitle}
          <div className="mt-3 flex justify-center">
            <div className="w-24">
              <Divider />
            </div>
          </div>
        </h1>

        <LabFilters
          selectedDifficulties={selectedDifficulties}
          selectedCategories={selectedCategories}
          selectedOS={selectedOS}
          onDifficultyChange={(value) => {
            setSelectedDifficulties(value);
            setPage(1);
          }}
          onCategoryChange={(value) => {
            setSelectedCategories(value);
            setPage(1);
          }}
          onOSChange={(value) => {
            setSelectedOS(value);
            setPage(1);
          }}
          searchQuery={searchQuery}
          onSearchChange={(value) => {
            setSearchQuery(value);
            setPage(1);
          }}
          selectedSkills={selectedSkills}
          onSkillsChange={(value) => {
            setSelectedSkills(value);
            setPage(1);
          }}
        />

        <div className="mb-4 flex items-center justify-between font-mono text-xs text-gray-500">
          <span>
            <span className="text-[#00ff41]">{filteredBlogs.length}</span> /{" "}
            {blogData.blogs.length} writeups
          </span>
          <span className="hidden sm:inline">
            // hack the box &amp; tryhackme
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleBlogs.map((blog) => (
            <Link
              key={blog.title}
              to={`/blog/${blog.title}`}
              className="group flex flex-col overflow-hidden border border-[#1a1a1a] bg-[#0a0a0a] transition-all duration-300 hover:-translate-y-1 hover:border-[#00ff41]/40 hover:shadow-[0_0_30px_rgba(0,255,65,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff41]/60"
            >
              <div className="relative h-48 overflow-hidden bg-slate-900">
                <img
                  src={blog.image}
                  alt={`${blog.title} cover`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-transparent to-transparent" />
                {blog.platform && (
                  <span
                    className={`absolute top-3 left-3 border px-2 py-1 font-mono text-xs ${platformClass(blog.platform)}`}
                  >
                    {blog.platform}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="mb-2 font-mono text-lg font-semibold text-white transition-colors group-hover:text-[#00ff41]">
                  {blog.title}
                </h3>
                <p className="mb-4 line-clamp-3 font-sans text-sm leading-6 text-gray-400">
                  {blog.description}
                </p>

                <div className="mb-4 flex flex-wrap gap-2 font-mono text-xs">
                  {blog.difficulty && (
                    <span
                      className={`border px-2 py-1 ${difficultyClass(blog.difficulty)}`}
                    >
                      {blog.difficulty}
                    </span>
                  )}
                  {blog.category && (
                    <span className="border border-blue-500/30 bg-blue-500/10 px-2 py-1 text-blue-300">
                      {blog.category}
                    </span>
                  )}
                  {blog.os && (
                    <span className="border border-[#00ff41]/30 bg-[#00ff41]/10 px-2 py-1 text-[#00ff41]">
                      {blog.os}
                    </span>
                  )}
                </div>

                {blog.skills.length > 0 && (
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {blog.skills.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="border border-[#1a1a1a] bg-black/40 px-2 py-1 font-mono text-xs text-gray-500"
                      >
                        {skill}
                      </span>
                    ))}
                    {blog.skills.length > 3 && (
                      <span className="border border-[#1a1a1a] bg-black/40 px-2 py-1 font-mono text-xs text-gray-500">
                        +{blog.skills.length - 3}
                      </span>
                    )}
                  </div>
                )}

                <div className="mt-auto flex items-center justify-between border-t border-[#1a1a1a] pt-3 font-mono text-xs">
                  <span className="text-[#00ff41]">$ cat readme.md</span>
                  <ArrowRight
                    className="h-4 w-4 text-[#00ff41] transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </Link>
          ))}

          {filteredBlogs.length === 0 && (
            <div className="col-span-full flex flex-col items-center border border-dashed border-[#1a1a1a] bg-[#0a0a0a] px-6 py-16 text-center">
              <Terminal
                className="mb-4 h-10 w-10 text-[#00ff41]/60"
                aria-hidden="true"
              />
              <p className="font-mono text-gray-400">
                No labs match your filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 cursor-pointer border border-[#00ff41]/40 px-4 py-2 font-mono text-sm text-[#00ff41] transition-colors hover:bg-[#00ff41]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff41]/60"
              >
                reset filters
              </button>
            </div>
          )}
        </div>

        {totalPages > 1 && (
          <nav
            aria-label="Pagination"
            className="mt-10 flex items-center justify-center gap-2 font-mono text-sm"
          >
            <button
              type="button"
              onClick={() => setPage(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="flex cursor-pointer items-center gap-1 border border-[#1a1a1a] px-3 py-2 text-gray-400 transition-colors hover:border-[#00ff41]/40 hover:text-[#00ff41] disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff41]/60"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              prev
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (number) => (
                <button
                  key={number}
                  type="button"
                  onClick={() => setPage(number)}
                  aria-label={`Page ${number}`}
                  aria-current={number === currentPage ? "page" : undefined}
                  className={`h-9 w-9 cursor-pointer border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff41]/60 ${
                    number === currentPage
                      ? "border-[#00ff41]/60 bg-[#00ff41]/10 text-[#00ff41]"
                      : "border-[#1a1a1a] text-gray-500 hover:border-[#00ff41]/40 hover:text-[#00ff41]"
                  }`}
                >
                  {number}
                </button>
              ),
            )}

            <button
              type="button"
              onClick={() => setPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="flex cursor-pointer items-center gap-1 border border-[#1a1a1a] px-3 py-2 text-gray-400 transition-colors hover:border-[#00ff41]/40 hover:text-[#00ff41] disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff41]/60"
            >
              next
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
