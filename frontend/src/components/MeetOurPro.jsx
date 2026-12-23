const mentors = [
  {
    id: 1,
    name: "Youssef Kamal",
    role: "Frontend Engineer",
    image: "data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Crect width=%27100%27 height=%27100%27 fill=%27%230A5C52%27/%3E%3Ctext x=%2750%27 y=%2750%27 font-family=%27Arial,Helvetica,sans-serif%27 font-size=%2740%27 fill=%27%23ffffff%27 text-anchor=%27middle%27 dominant-baseline=%27central%27%3EYK%3C/text%3E%3C/svg%3E",
  },
  {
    id: 2,
    name: "Mariam Adel",
    role: "Backend Engineer",
    image: "data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Crect width=%27100%27 height=%27100%27 fill=%27%230A3D3D%27/%3E%3Ctext x=%2750%27 y=%2750%27 font-family=%27Arial,Helvetica,sans-serif%27 font-size=%2740%27 fill=%27%23ffffff%27 text-anchor=%27middle%27 dominant-baseline=%27central%27%3EMA%3C/text%3E%3C/svg%3E",
  },
  {
    id: 3,
    name: "Omar Hassan",
    role: "Software Engineer",
    image: "data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Crect width=%27100%27 height=%27100%27 fill=%27%23063B3B%27/%3E%3Ctext x=%2750%27 y=%2750%27 font-family=%27Arial,Helvetica,sans-serif%27 font-size=%2740%27 fill=%27%23ffffff%27 text-anchor=%27middle%27 dominant-baseline=%27central%27%3EOH%3C/text%3E%3C/svg%3E",
  },
  {
    id: 4,
    name: "Nour Ibrahim",
    role: "Database Engineer",
    image: "data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Crect width=%27100%27 height=%27100%27 fill=%27%230A5C52%27/%3E%3Ctext x=%2750%27 y=%2750%27 font-family=%27Arial,Helvetica,sans-serif%27 font-size=%2740%27 fill=%27%23ffffff%27 text-anchor=%27middle%27 dominant-baseline=%27central%27%3ENI%3C/text%3E%3C/svg%3E",
  },
  {
    id: 5,
    name: "Karim Fathy",
    role: "Backend Engineer",
    image: "data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Crect width=%27100%27 height=%27100%27 fill=%27%230A3D3D%27/%3E%3Ctext x=%2750%27 y=%2750%27 font-family=%27Arial,Helvetica,sans-serif%27 font-size=%2740%27 fill=%27%23ffffff%27 text-anchor=%27middle%27 dominant-baseline=%27central%27%3EKF%3C/text%3E%3C/svg%3E",
  },
  {
    id: 6,
    name: "Salma Nabil",
    role: "Security Engineer",
    image: "data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Crect width=%27100%27 height=%27100%27 fill=%27%23063B3B%27/%3E%3Ctext x=%2750%27 y=%2750%27 font-family=%27Arial,Helvetica,sans-serif%27 font-size=%2740%27 fill=%27%23ffffff%27 text-anchor=%27middle%27 dominant-baseline=%27central%27%3ESN%3C/text%3E%3C/svg%3E",
  },
  {
    id: 7,
    name: "Tarek Mansour",
    role: "QA Engineer",
    image: "data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Crect width=%27100%27 height=%27100%27 fill=%27%230A5C52%27/%3E%3Ctext x=%2750%27 y=%2750%27 font-family=%27Arial,Helvetica,sans-serif%27 font-size=%2740%27 fill=%27%23ffffff%27 text-anchor=%27middle%27 dominant-baseline=%27central%27%3ETM%3C/text%3E%3C/svg%3E",
  },
  {
    id: 8,
    name: "Hana Youssef",
    role: "Platform Engineer",
    image: "data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Crect width=%27100%27 height=%27100%27 fill=%27%230A3D3D%27/%3E%3Ctext x=%2750%27 y=%2750%27 font-family=%27Arial,Helvetica,sans-serif%27 font-size=%2740%27 fill=%27%23ffffff%27 text-anchor=%27middle%27 dominant-baseline=%27central%27%3EHY%3C/text%3E%3C/svg%3E",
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