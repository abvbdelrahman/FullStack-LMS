const QuarCircle = ({ variant }) => {
  if (variant === 'hero') {
    return (
      <>
        <div className="absolute left-6 top-6 h-20 w-20 rounded-br-full bg-[#A8C7C1] opacity-80" />
        <div className="absolute bottom-6 right-6 h-20 w-20 rounded-tl-full bg-[#D6FF3E] opacity-90" />
      </>
    )
  }

  return (
    <>
      <div className="absolute right-6 top-6 h-20 w-20 rounded-bl-full bg-[#A8C7C1] opacity-80" />
      <div className="absolute bottom-6 left-6 h-20 w-20 rounded-tr-full bg-[#A8C7C1] opacity-80" />
    </>
  )
}

export default QuarCircle