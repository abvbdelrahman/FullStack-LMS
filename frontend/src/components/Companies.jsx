
const Companies = ({ color }) => {
  return (
    <div className={`py-8 ${color} rounded-4xl mt-12`}>
      <p className=' text-[#063B3B] text-center text-2xl font-bold'>
        Join the 2000+ companies we are already learn with
      </p>
        <div className='container mx-auto mt-8 flex items-center justify-center gap-12 px-4 flex-wrap'>
            <img src="/assets/companies/airbnb.png" alt="Airbnb" className='h-12 object-contain' />
            <img src="/assets/companies/google.png" alt="Google" className='h-12 object-contain' />
            <img src="/assets/companies/spotify.png" alt="Spotify" className='h-12 object-contain' />
            <img src="/assets/companies/amazon.png" alt="Amazon" className='h-12 object-contain' />
            <img src="/assets/companies/netflix.png" alt="Netflix" className='h-12 object-contain' />
        </div>
    </div>
  )
}

export default Companies
