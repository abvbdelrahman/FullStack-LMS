const stack = ['React', 'Node.js', 'Express', 'TypeScript', 'MongoDB', 'PostgreSQL', 'Prisma', 'Stripe']

const Companies = ({ color }) => {
  return (
    <div className={`py-8 ${color} rounded-4xl mt-12`}>
      <p className=' text-[#063B3B] text-center text-2xl font-bold'>
        Built with the stack these courses teach
      </p>
        <div className='container mx-auto mt-8 flex items-center justify-center gap-3 px-4 flex-wrap'>
          {stack.map((name) => (
            <span
              key={name}
              className='rounded-full border border-[#0A5C52]/25 px-4 py-2 text-sm font-medium text-[#063B3B]'
            >
              {name}
            </span>
          ))}
        </div>
    </div>
  )
}

export default Companies
