import QuarCircle from './QuarCircle'
import Search from './Search'


const Title = (props) => {
  
  return (
    <div className='relative overflow-hidden rounded-4xl bg-[#063B3B] px-6 py-16 text-center md:px-12'>
          <QuarCircle variant={props.hero ? 'hero' : undefined} />

          <div className='relative z-10 mx-auto max-w-3xl'>
            <p className='mb-3 text-sm font-medium uppercase tracking-[0.3em] text-[#D6FF3E]'>
              {props.title}
            </p>

            <h2 className='text-4xl font-bold leading-tight text-white md:text-6xl'>
                {props.subtitle}
            </h2>

            {props.description && (
              <p className='mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-300 md:text-base'>
                {props.description}
              </p>
            )}

              {props.button && (
                <button className='bg-[#136e61] text-white px-4 py-2 rounded hover:bg-[#0A4B4B] transition duration-300 text-sm hidden md:inline-block'>
                  Get Started
                </button>
              ) }
              {props.search && (<div className="mx-auto mt-8 max-w-2xl hidden md:block">
  <Search />
</div>)}

            {/* Tabs placeholder */}
          </div>
        </div>
  )
}

export default Title
