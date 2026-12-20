import React from 'react'

function FutureUsersSection() {
  return (
    <section className='bg-brown-muted px-16 py-28 mx-4 rounded-4xl'>
        <div className='text-center'>
            <h3 className='font-jakarta font-bold text-sm pb-2.5 text-blue-dark'>FROM OUR FUTURE USERS</h3>
            <h1 className='font-clash font-bold text-5xl text-blue-dark max-w-[789px] mx-auto'>We asked before we built.</h1>
        </div>

        <div className='grid grid-cols-3 gap-40 pt-20 text-center max-w-5xl mx-auto'>
            <div>
                <h2 className='font-clash font-bold text-7xl text-blue-dark'>86%</h2>
                <p className='font-jakarta font-semibold text-lg text-dark-description max-w-[300px] mx-auto pt-2'>want an automatic total budget estimate</p>
            </div>
            <div>
                <h2 className='font-clash font-bold text-7xl text-blue-dark'>57%</h2>
                <p className='font-jakarta font-semibold text-lg text-dark-description max-w-[300px] mx-auto pt-2'>want recommendations that match the mood and vibe</p>
            </div>
            <div>
                <h2 className='font-clash font-bold text-7xl text-blue-dark'>52%</h2>
                <p className='font-jakarta font-semibold text-lg text-dark-description max-w-[300px] mx-auto pt-2'>want routes that are ordered automatically</p>
            </div>
        </div>
    </section>
  )
}

export default FutureUsersSection