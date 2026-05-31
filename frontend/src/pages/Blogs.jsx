import { useEffect, useMemo, useState } from "react";
import Title from "../components/Title";
import CategoryTabs from "../components/Categories";
import BlogCard from "../components/BlogCard";
import { fetchBlogs } from "../api/blogs";
import blogsMock from "../data/blogs";
import PageMeta from "../components/PageMeta";

const Blogs = () => {
  const [blogs, setBlogs] = useState(blogsMock);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    fetchBlogs()
      .then(setBlogs)
      .catch(() => setBlogs(blogsMock))
      .finally(() => setLoading(false));
  }, []);

  const filteredBlogs = useMemo(() => {
    if (activeCategory === "All") return blogs;
    return blogs.filter((blog) => blog.category === activeCategory);
  }, [activeCategory, blogs]);

  return (
    <section className="bg-[#DDE7E4] py-20">
      <PageMeta title="Blog" description="Articles and news from KnowledgePulse" />
      <div className="container mx-auto px-4">
        <Title title="Our Blogs" subtitle="Articles & News" />

        <CategoryTabs
          categories={["All", "Technology", "Seo", "Marketing", "SocialMedia"]}
          activeCategory={activeCategory}
          onCategoryChange={(category) => setActiveCategory(category)}
          initialActive="All"
        />

        {loading ? (
          <p className="mt-16 text-center text-gray-500">Loading blogs...</p>
        ) : (
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredBlogs.length > 0 ? (
              filteredBlogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))
            ) : (
              <div className="col-span-full rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center text-gray-500">
                No blog posts found.
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Blogs;
