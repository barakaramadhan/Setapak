import React from 'react'
import ImageStep1 from '../../../assets/images/how-it-works/imagestep1.png'
import ImageStep2 from '../../../assets/images/how-it-works/imagestep3.webp'


function HowItWorksSection() {
  return (
    <section className='bg-[#FFF8F4] px-16 py-28 flex items-center justify-between gap-12'>
        <div>
            <h3 className='font-jakarta font-bold text-sm pb-2.5 text-red-muted'>HOW IT WORKS</h3>
            <h1 className='font-clash font-bold text-5xl text-blue-dark max-w-[451px]'>Three steps to your trip</h1>


            <div className='pt-10'>
                {/* Step 1 */}
                <div className='flex items-start gap-6 mb-8'>
                    <h3 className='w-12 h-12 shrink-0 rounded-full bg-red-muted text-white font-jakarta font-bold text-xl flex items-center justify-center'>01</h3>
                    <div>
                        <h2 className='font-jakarta font-bold text-xl text-black'>Enter the basics</h2>
                        <p className='font-jakarta text-base text-dark-description font-normal'>Destination, dates, and budget. That's all we need to get started.</p>
                    </div>
                </div>
                {/* Step 2 */}
                <div className='flex items-start gap-6 mb-8'>
                    <h3 className='w-12 h-12 shrink-0 rounded-full bg-red-muted text-white font-jakarta font-bold text-xl flex items-center justify-center'>02</h3>
                    <div>
                        <h2 className='font-jakarta font-bold text-xl text-black'>Get your itinerary</h2>
                        <p className='font-jakarta text-base text-dark-description font-normal'>Setapak plans each day for you, complete with cost estimates.</p>
                    </div>
                </div>
                {/* Step 3 */}
                <div className='flex items-start gap-6 mb-8'>
                    <h3 className='w-12 h-12 shrink-0 rounded-full bg-red-muted text-white font-jakarta font-bold text-xl flex items-center justify-center'>03</h3>
                    <div>
                        <h2 className='font-jakarta font-bold text-xl text-black'>Make it yours</h2>
                        <p className='font-jakarta text-base text-dark-description font-normal max-w-[484px]'>The plan is just a starting point. Edit anything, save it, then share it with everyone coming along.</p>
                    </div>
                </div>
            </div>
        </div>

        {/* image */}
        <div className='relative w-[520px] h-[440px] shrink-0'>
            <img
              src={ImageStep1}
              alt="Step 1"
              className='absolute top-0 left-4 w-64 h-96 object-cover rounded-3xl shadow-xl -rotate-12 z-10'
            />
            <img
              src={ImageStep2}
              alt="Step 2"
              className='absolute bottom-2 right-12 w-56 h-80 object-cover rounded-3xl shadow-2xl rotate-6 z-20'
            />
        </div>
    </section>
  )
}

export default HowItWorksSection