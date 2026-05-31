import Title from '../components/Title'
import MeetOurProfessional from '../components/MeetOurPro'

const MeetOurTeachers = () => {
  return (
    <section className='py-12 bg-[#DDE7E4]'>
      <div className='container mx-auto px-4'>
        <Title
            search={false}
          title= {'teachers'}
          subtitle= {'Meet our teachers'}
          description= {''}
         />
        <MeetOurProfessional color={`bg-[#DDE7E4]`} length={8} />
      </div>
    </section>
  )
}

export default MeetOurTeachers
