import CoursesSection from '../components/CoursesSection'
import MeetOurProfessional from '../components/MeetOurPro'
import Testimonial from '../components/Testimonial'
import Title from '../components/Title'

const Courses = () => {
  return (
    <section className='bg-[#DDE7E4] py-8'>
      <div className='container mx-auto px-4'>

        {/* Hero */}
        <Title 
          search={true}
          title='LMS Platform'
          subtitle='Find The Best Online Courses'
          description='Explore thousands of courses taught by industry experts and improve your skills from anywhere in the world.' />

        <CoursesSection color={'bg-white'} />
        <MeetOurProfessional color={'bg-white'} />
        <Testimonial color={'bg-white'} />

      </div>
    </section>
  )
}

export default Courses