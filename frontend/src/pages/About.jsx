import Title from '../components/Title'
import How from '../components/How'
import MeetOurProfessional from '../components/MeetOurPro'
import Testimonial from '../components/Testimonial'

const About = () => {
  return (
    <section className='bg-[#DDE7E4] py-8'>
      <div className='container mx-auto px-4'>
        <Title props={{
            button:true,
          title: 'Our vision',
          subtitle: 'We aspire to create a global landscape where individuals everywhere have access to high-quality education',
          description: ''
        }} />
        <How color={`bg-white`} />
        <MeetOurProfessional color={`bg-[#DDE7E4]`} />
        <Testimonial color={`bg-white`} />  
      </div>

    </section>
  )
}

export default About
