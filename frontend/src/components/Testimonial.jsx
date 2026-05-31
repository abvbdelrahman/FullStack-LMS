import { useState } from 'react'
import { FaStar } from 'react-icons/fa'
import Controllers from './Controllers'

const testimonials = [
  {
    id: 1,
    name: 'Ahmed Ali',
    role: 'Frontend Developer',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    text: 'This platform helped me improve my skills a lot. The courses are very clear and practical.',
  },
  {
    id: 2,
    name: 'Sara Mohamed',
    role: 'UI/UX Designer',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    text: 'Amazing experience! I learned real-world design principles and improved my portfolio.',
  },
  {
    id: 3,
    name: 'Omar Khaled',
    role: 'Fullstack Developer',
    image: 'https://randomuser.me/api/portraits/men/65.jpg',
    text: 'The best learning platform I have ever used. Highly recommended for beginners.',
  },
]

const Testimonial = ({ color }) => {
  const [index, setIndex] = useState(0)

  const next = () => {
    setIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const t = testimonials[index]

  return (
    <section className={`py-24 text-white ${color}`}>
      <div className='container mx-auto px-4 text-center'>

        {/* Header */}
        <p className='text-sm uppercase tracking-[0.3em] text-[#063B3B]'>
          Testimonials
        </p>

        <h2 className='mt-3 text-3xl font-bold md:text-5xl'>
          What Our Students Say
        </h2>

        {/* Card */}
        <div className='mx-auto mt-12 max-w-3xl rounded-2xl bg-white p-8 text-[#063B3B] shadow-lg'>

          {/* Stars */}
          <div className='mb-4 flex justify-center gap-1'>
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} />
            ))}
          </div>

          {/* Text */}
          <p className='text-lg leading-7 text-gray-600'>
            "{t.text}"
          </p>

          {/* User */}
          <div className='mt-6 flex items-center justify-center gap-4'>
            <img
              src={t.image}
              alt={t.name}
              className='h-12 w-12 rounded-full object-cover'
            />

            <div className='text-left'>
              <h4 className='font-semibold text-[#063B3B]'>
                {t.name}
              </h4>
              <p className='text-sm text-gray-500'>
                {t.role}
              </p>
            </div>
          </div>
        </div>

        {/* Controls */}
      <Controllers next={next} prev={prev}/>
      </div>
    </section>
  )
}

export default Testimonial