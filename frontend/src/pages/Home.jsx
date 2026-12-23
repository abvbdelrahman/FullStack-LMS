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
          description='A small learning platform built around real projects. Each course walks through the same steps a working developer takes: read the lesson, build the feature, then ship it. Browse the catalogue, enrol with a demo account, and track your progress as you go.'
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
