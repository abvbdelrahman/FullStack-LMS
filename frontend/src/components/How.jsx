
const steps = [
  {
    id: 1,
    image: "/assets/how/1.png",
    title: "Create your profile",
    desc: "Sign up and create your profile to get started on your learning journey.",
  },
  {
    id: 2,
    image: "/assets/how/2.png",
    title: "Search Courses",
    desc: "Browse our extensive course catalog and select the courses that interest you.",
  },
  {
    id: 3,
    image: "/assets/how/3.png",
    title: "Make a Connection",
    desc: "Access course materials, complete assignments, and engage with the learning community.",
  },
];

const How = ({ color }) => {
  return (
    <section
      className={`${color} py-16 mt-16 rounded-[40px] overflow-hidden`}
    >
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="flex justify-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#063B3B] relative">
            How KnowledgePulse works
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-28 h-[4px] bg-[#063B3B] rounded-full"></span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div
              key={step.id}
              className="bg-white border border-[#D8E5E2] rounded-[32px] px-8 py-10 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-all duration-300"
            >
              {/* Image */}
              <div className="w-full h-[260px] flex items-center justify-center mb-6">
                <img
                  src={step.image}
                  alt={step.title}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Title */}
              <h3 className="text-[28px] font-semibold text-[#063B3B] mb-4">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-[#4B6B6B] text-sm leading-7 max-w-[300px]">
                {step.desc}
              </p>

              {/* Button */}
              <button className="mt-8 bg-[#063B3B] hover:bg-[#0b5252] transition-all duration-300 text-white font-medium px-8 py-3 rounded-full">
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default How;
