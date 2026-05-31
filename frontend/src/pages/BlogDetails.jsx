import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchBlogById } from "../api/blogs";
import blogsMock from "../data/blogs";
import PageMeta from "../components/PageMeta";

const BlogDetails = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    fetchBlogById(id)
      .then((data) => {
        if (!cancelled) setBlog(data);
      })
      .catch(() => {
        const mock = blogsMock.find((item) => String(item.id) === String(id));
        if (!cancelled) setBlog(mock || null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <section className="bg-[#DDE7E4] py-20 min-h-screen text-center text-gray-500">
        Loading article...
      </section>
    );
  }

  if (!blog) {
    return (
      <section className="bg-[#DDE7E4] py-20 min-h-screen">
        <div className="container mx-auto px-4">
          <div className="rounded-3xl bg-white p-12 shadow-lg text-center">
            <h1 className="text-3xl font-bold text-[#063B3B] mb-4">Article not found</h1>
            <Link
              to="/blogs"
              className="inline-block rounded-full bg-[#063B3B] px-6 py-3 text-sm font-medium text-white"
            >
              Back to Blogs
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#DDE7E4] py-20 min-h-screen">
      <PageMeta title={blog.title} description={blog.summary} />
      <div className="container mx-auto px-4">
        <div className="rounded-3xl bg-white p-10 shadow-lg">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#136e61]">{blog.category}</p>
              <h1 className="mt-3 text-4xl font-bold text-[#063B3B]">{blog.title}</h1>
              <p className="mt-4 text-sm text-gray-500">{blog.date}</p>
            </div>
            <Link
              to="/blogs"
              className="inline-block rounded-full bg-[#063B3B] px-6 py-3 text-sm font-medium text-white"
            >
              Back to Blogs
            </Link>
          </div>

          <div className="overflow-hidden rounded-3xl bg-slate-900">
            <img src={blog.image} alt={blog.title} className="w-full object-cover brightness-90" />
          </div>

          <div className="mt-10 space-y-8 text-gray-700">
            {(blog.content || []).map((paragraph, index) => (
              <p key={index} className="leading-8">{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogDetails;
