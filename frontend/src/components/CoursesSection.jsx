import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import CategoryTabs from "./Categories";
import Course from "./Course";
import Controllers from "./Controllers";
import { useCourses } from "../hooks/useCourses";
import { searchCoursesPage } from "../api/courses";

const categories = [
  "All Courses",
  "Frontend",
  "Backend",
  "Databases",
  "Security",
  "Testing",
  "Deployment",
];

const filterTerms = {
  frontend: ["react", "frontend", "vite", "interface"],
  backend: ["node", "express", "backend", "rest"],
  databases: ["mongodb", "mongoose", "postgresql", "prisma", "database"],
  security: ["auth", "security", "sessions", "tokens"],
  testing: ["testing", "test", "quality"],
  deployment: ["deployment", "vercel", "devops", "deploying"],
};

const CoursesSection = ({ color }) => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("q") || "";
  const itemsPerPage = 6;
  const [page, setPage] = useState(0);
  const { courses: allCourses, pagination, loading } = useCourses({
    page: page + 1,
    limit: itemsPerPage,
  });
  const [searchResults, setSearchResults] = useState(undefined);
  const [searchPagination, setSearchPagination] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All Courses");

  useEffect(() => {
    if (!searchQuery) {
      return;
    }

    let cancelled = false;
    searchCoursesPage(searchQuery, { page: page + 1, limit: itemsPerPage })
      .then((data) => {
        if (!cancelled) {
          setSearchResults(data.items || data);
          setSearchPagination(data.pagination || null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          const q = searchQuery.toLowerCase();
          setSearchResults(
            allCourses.filter(
              (c) =>
                c.title.toLowerCase().includes(q) ||
                c.description?.toLowerCase().includes(q)
            )
          );
          setSearchPagination(null);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [searchQuery, allCourses, page]);

  const courses = useMemo(() => {
    if (!searchQuery) return allCourses;
    if (searchResults) return searchResults;
    const q = searchQuery.toLowerCase();
    return allCourses.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.description?.toLowerCase().includes(q)
    );
  }, [searchQuery, searchResults, allCourses]);

  const filteredCourses = useMemo(() => {
    if (activeCategory === "All Courses") return courses;

    const terms = filterTerms[activeCategory.toLowerCase()] || [activeCategory.toLowerCase()];

    return courses.filter((course) => {
      const normalizedTitle = course.title.toLowerCase();
      const normalizedDescription = (course.description || "").toLowerCase();
      const normalizedRole = course.instructor?.role?.toLowerCase() || "";
      const normalizedTags = course.tags?.map((tag) => tag.toLowerCase()) || [];

      return terms.some(
        (term) =>
          normalizedTitle.includes(term) ||
          normalizedDescription.includes(term) ||
          normalizedRole.includes(term) ||
          normalizedTags.some((tag) => tag.includes(term))
      );
    });
  }, [activeCategory, courses]);

  const serverPagination = searchQuery ? searchPagination : pagination;
  const visibleCourses = filteredCourses;
  const canGoNext = serverPagination
    ? serverPagination.page < serverPagination.totalPages
    : false;

  const next = () => {
    if (canGoNext) setPage((p) => p + 1);
  };

  const prev = () => {
    if (page > 0) setPage((p) => p - 1);
  };

  return (
    <div className={`mt-16 rounded-2xl p-6 shadow-sm ${color}`}>
      <h1 className="font-bold text-3xl text-[#063B3B]">
        Courses built around real projects
      </h1>

      {searchQuery && (
        <p className="mt-2 text-sm text-gray-600">
          Search results for &quot;{searchQuery}&quot;
        </p>
      )}

      <CategoryTabs
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={(category) => {
          setActiveCategory(category);
          setPage(0);
        }}
        initialActive="All Courses"
      />

      {loading ? (
        <p className="mt-8 text-center text-gray-500">Loading courses...</p>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visibleCourses.length > 0 ? (
            visibleCourses.map((course) => (
              <Course key={course.id} course={course} />
            ))
          ) : (
            <div className="col-span-full rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center text-gray-500">
              No courses found.
            </div>
          )}
        </div>
      )}

      <Controllers prev={prev} next={next} />
      {serverPagination && (
        <p className="mt-4 text-center text-sm text-gray-500">
          Page {serverPagination.page} of {serverPagination.totalPages || 1}
        </p>
      )}
    </div>
  );
};

export default CoursesSection;
