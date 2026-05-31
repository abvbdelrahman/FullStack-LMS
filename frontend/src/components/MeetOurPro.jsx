const mentors = [
  {
    id: 1,
    name: "John Carter",
    role: "Senior UI/UX Designer",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Sarah Wilson",
    role: "Fullstack Developer",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 3,
    name: "Michael Lee",
    role: "Digital Marketing Expert",
    image: "https://randomuser.me/api/portraits/men/65.jpg",
  },
  {
    id: 4,
    name: "Emily Davis",
    role: "Data Scientist",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    id: 5,
    name: "David Smith",
    role: "Mobile App Developer",
    image: "https://randomuser.me/api/portraits/men/12.jpg",
  },
  {
    id: 6,
    name: "Sophia Taylor",
    role: "AI Engineer",
    image: "https://randomuser.me/api/portraits/women/24.jpg",
  },
  {
    id: 7,
    name: "James Brown",
    role: "Backend Developer",
    image: "https://randomuser.me/api/portraits/men/76.jpg",
  },
  {
    id: 8,
    name: "Olivia White",
    role: "Product Designer",
    image: "https://randomuser.me/api/portraits/women/90.jpg",
  },
];

const MeetOurProfessional = ({ color, length = 4 }) => {
  return (
    <section className={`py-20 mt-14 rounded-[40px] ${color}`}>
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#136e61]">
            OUR MENTORS
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-[#063B3B]">
            Meet Our Professionals
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[#5E7A7A] leading-7">
            Learn from industry experts who are passionate about sharing
            knowledge and helping students achieve their goals.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {mentors.slice(0, length).map((mentor) => (
            <div
              key={mentor.id}
              className="group bg-white rounded-[30px] overflow-hidden border border-[#E4ECEA] shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={mentor.image}
                  alt={mentor.name}
                  className="w-full h-80 object-cover transition duration-500 group-hover:scale-105"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-300"></div>
              </div>

              {/* Content */}
              <div className="p-6 text-center">
                <h3 className="text-2xl font-semibold text-[#063B3B]">
                  {mentor.name}
                </h3>

                <p className="mt-2 text-sm text-[#6B7E7E]">
                  {mentor.role}
                </p>

                {/* Decorative dots */}
                <div className="mt-5 flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition duration-300">
                  <span className="w-2 h-2 rounded-full bg-[#136e61]"></span>
                  <span className="w-2 h-2 rounded-full bg-[#136e61]"></span>
                  <span className="w-2 h-2 rounded-full bg-[#136e61]"></span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MeetOurProfessional;