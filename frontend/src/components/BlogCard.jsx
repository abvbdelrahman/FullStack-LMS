
import { Link } from "react-router-dom";

const BlogCard = ({ blog }) => {
  return (
    <Link
      to={`/blogs/${blog.id}`}
      className="group overflow-hidden rounded-[30px] bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
    >
      {/* Image */}
      <div className="overflow-hidden">
        <img
          src={blog.image}
          alt={blog.title}
          className="h-65 w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <span className="inline-block rounded-full bg-[#DDE7E4] px-4 py-1 text-xs font-medium text-[#063B3B]">
          {blog.category}
        </span>

        <h3 className="mt-4 text-2xl font-semibold leading-snug text-[#063B3B] transition duration-300 group-hover:text-[#136e61]">
          {blog.title}
        </h3>

        <p className="mt-3 text-sm text-gray-500">{blog.date}</p>

        <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#063B3B] px-6 py-3 text-sm font-medium text-white transition duration-300 group-hover:bg-[#136e61]">
          Read More
        </div>
      </div>
    </Link>
  );
};

export default BlogCard
