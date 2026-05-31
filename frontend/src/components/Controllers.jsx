
const Controllers = ({ next, prev, className = 'justify-center' }) => {
  return (
        <div className={`mt-12 flex items-center gap-4 ${className}`}>
          <button type="button" onClick={prev} aria-label="Previous" className='flex h-12 w-12 items-center justify-center rounded-full bg-[#063B3B] text-white transition hover:bg-[#0A5C52]'>
            ←
          </button>

          <button type="button" onClick={next} aria-label="Next" className='flex h-12 w-12 items-center justify-center rounded-full bg-[#063B3B] text-white transition hover:bg-[#0A5C52]'>
            →
          </button>
        </div>
  )
}

export default Controllers
