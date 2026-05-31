import { Link, useParams } from "react-router-dom";
import NotFound from "./NotFound";

const pageTitles = {
  "contact-us": "Contact Us",
  pricing: "Pricing",
  "help-center": "Help Center",
  "terms-of-service": "Terms of Service",
  legal: "Legal",
  "privacy-policy": "Privacy Policy",
  status: "Status",
};

const StaticPage = () => {
  const { slug } = useParams();
  const title = pageTitles[slug];

  if (!title) {
    return <NotFound />;
  }

  return (
    <section className="bg-[#DDE7E4] py-20 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="rounded-3xl bg-white p-12 shadow-lg">
          <h1 className="text-4xl font-bold text-[#063B3B] mb-6">{title}</h1>
          <p className="text-gray-600 leading-8">
            This is the {title} page. Content for this section will be added soon.
          </p>
          <Link
            to="/home"
            className="mt-8 inline-block text-sm font-medium text-[#136e61] hover:text-[#063B3B]"
          >
            &larr; Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
};

export default StaticPage;
