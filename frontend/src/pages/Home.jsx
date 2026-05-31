import Title from '../components/Title'
import CoursesSection from '../components/CoursesSection'
import MeetOurProfessional from '../components/MeetOurPro'
import Testimonial from '../components/Testimonial'
import Companies from '../components/Companies'
import How from '../components/How'

const Home = () => {
  return (
    <section className='bg-[#DDE7E4] py-8'>
      <div className='container mx-auto px-4'>

        {/* Hero */}
        <Title 
          search={true}
          title='knowledgepulse'
          subtitle='knowledge meets innovation'
          description='This platform simplicity belies its powerful capabilities. It offers a user-friendly interface, making it easy for learners to navigate and access a wide range of courses. Whether you are a beginner or an experienced professional, this platform provides the tools and resources you need to succeed in your learning journey.'
        />
        <Companies color={`bg-white`} />
        <CoursesSection color={`bg-[#DDE7E4]`} />
        <How color={`bg-white`} />
        <MeetOurProfessional color={`bg-[#DDE7E4]`} />
        <Testimonial color={`bg-white`} />

      </div>
      </section>
  )
}

export default Home
