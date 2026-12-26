import React, { useState } from 'react'
import ImageStep1 from '../../../assets/images/how-it-works/imagestep1.png'
import ImageStep2 from '../../../assets/images/how-it-works/imagestep3.webp'

const steps = [
  {
    number: '01',
    title: 'Enter the basics',
    description: "Destination, dates, and budget. That's all we need to get started.",
    maxW: '',
  },
  {
    number: '02',
    title: 'Get your itinerary',
    description: 'Setapak plans each day for you, complete with cost estimates.',
    maxW: '',
  },
  {
    number: '03',
    title: 'Make it yours',
    description:
      'The plan is just a starting point. Edit anything, save it, then share it with everyone coming along.',
    maxW: 'max-w-[484px]',
  },
]

function HowItWorksSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className='bg-[#FFF8F4] px-16 py-28 flex items-center justify-between gap-12 rounded-t-4xl max-lg:px-8 max-lg:py-16 max-lg:gap-6'>
      <div className='min-w-0 flex-1'>
        <h3 className='font-jakarta font-bold text-sm pb-2.5 text-red-muted'>HOW IT WORKS</h3>
        <h1 className='font-clash font-bold text-5xl text-blue-dark max-w-[451px] max-lg:text-[42px] max-lg:leading-[1.05]'>Three steps to your trip</h1>

        <div className='pt-10 max-lg:pt-7'>
          {steps.map((step, index) => {
            const isActive = index === activeIndex

            return (
              <div
                key={step.number}
                onClick={() => setActiveIndex(index)}
                className={`flex items-start mb-8 rounded-3xl cursor-pointer border-2 transition-all duration-300 ease-out max-lg:mb-5 ${
                  isActive
                    ? 'border-red-muted p-6 gap-0 max-lg:p-4 max-lg:rounded-2xl'
                    : 'border-transparent p-0 gap-6 max-lg:gap-4'
                }`}
              >
                <h3
                  className={`rounded-full bg-red-muted text-white font-jakarta font-bold text-xl flex items-center justify-center shrink-0 overflow-hidden transition-all duration-300 ease-out max-lg:text-base ${
                    isActive
                      ? 'w-0 h-0 opacity-0 scale-75'
                      : 'w-12 h-12 opacity-100 scale-100 max-lg:w-10 max-lg:h-10'
                  }`}
                >
                  {step.number}
                </h3>
                <div className='min-w-0 transition-all duration-300 ease-out'>
                  <h2 className='font-jakarta font-bold text-xl text-black max-lg:text-lg'>{step.title}</h2>
                  <p className={`font-jakarta text-base text-dark-description font-normal max-lg:text-sm ${step.maxW}`}>
                    {step.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* image */}
      <div className='relative w-[520px] h-[440px] shrink-0 max-lg:w-[410px] max-lg:h-[365px]'>
        <img
          src={ImageStep1}
          alt="Step 1"
          className='absolute top-0 left-4 w-64 h-96 object-cover rounded-3xl shadow-xl -rotate-12 z-10 max-lg:left-2 max-lg:w-52 max-lg:h-80 max-lg:rounded-2xl'
        />
        <img
          src={ImageStep2}
          alt="Step 2"
          className='absolute bottom-2 right-12 w-56 h-80 object-cover rounded-3xl shadow-2xl rotate-6 z-20 max-lg:bottom-1 max-lg:right-3 max-lg:w-48 max-lg:h-68 max-lg:rounded-2xl'
        />
      </div>
    </section>
  )
}

export default HowItWorksSection