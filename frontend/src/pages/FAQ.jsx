import { useState } from "react";
import { Plus } from "lucide-react";
import Title from "../components/Title";
import faqData from "../data/faq";

const FAQ = () => {
  const [activeQuestion, setActiveQuestion] = useState(null);

  const toggleQuestion = (index) => {
    setActiveQuestion(activeQuestion === index ? null : index);
  };

  return (
    <section className="bg-[#DDE7E4] py-20">
      <div className="container mx-auto px-4">
        <Title
          title="faq"
          subtitle="FAQ Page"
          description="Find answers to the most common questions about our courses, enrollment, and student support."
        />

        <div className="mx-auto mt-12 max-w-4xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-[#136e61]">
              Frequently Asked Questions
            </p>

            <h2 className="mt-4 text-3xl font-bold text-[#063B3B] md:text-4xl">
              Have Questions? We Have Answers
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              Browse through our most frequently asked questions to learn more
              about courses, enrollment, certifications, and support.
            </p>
          </div>

          <div className="space-y-4">
            {faqData.map((item, index) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-[28px] border border-[#E5F1EF] bg-white shadow-sm transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => toggleQuestion(index)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-all duration-300 hover:bg-[#F7FBFA] hover:pl-8"                >
                  <span className="text-base font-semibold text-[#063B3B] md:text-lg">
                    {item.question}
                  </span>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF6F2] text-[#136e61]">
                    <Plus
                      size={18}
                      className={`transition-transform duration-300 ${
                        activeQuestion === index ? "rotate-45" : ""
                      }`}
                    />
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    activeQuestion === index
                      ? "max-h-96 border-t border-[#E5F1EF]"
                      : "max-h-0"
                  }`}
                >
                  <div className="px-6 py-5 text-sm leading-7 text-gray-600">
                    {item.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-[28px] bg-white p-8 text-center shadow-sm">
            <h3 className="text-2xl font-bold text-[#063B3B]">
              Still Have Questions?
            </h3>

            <p className="mt-3 text-gray-600">
              Can't find the answer you're looking for? Our support team is
              here to help.
            </p>

            <button className="mt-6 rounded-full bg-[#136e61] px-8 py-3 text-white transition hover:bg-[#0F5B50]">
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;