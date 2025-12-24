import React from 'react'

const Contacts = () => {
  return (
    <main>
      <article className='max-w-2xl mx-auto p-4'>
        <header className='mb-6'>
          <h1 className='text-4xl font-bold mb-2'>Contact Us</h1>
          <p className='text-gray-600'>We'd love to hear from you! Send us a message and we'll respond as soon as possible.</p>
        </header>
        
        <section className='bg-white p-6 rounded-lg shadow mb-6'>
          <form onSubmit={(e) => { e.preventDefault(); alert('Thank you! We will respond shortly.'); }}>
            <div className='mb-4'>
              <label className='block mb-2 font-semibold text-gray-700' htmlFor="name">Name <span className='text-red-500'>*</span></label>
              <input 
                className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition' 
                type="text" id="name" name="name" placeholder="Your name" required 
              />
            </div>
            <div className='mb-4'>
              <label className='block mb-2 font-semibold text-gray-700' htmlFor="email">Email <span className='text-red-500'>*</span></label>
              <input 
                className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition' 
                type="email" id="email" name="email" placeholder="your.email@example.com" required 
              />
            </div>
            <div className='mb-6'>
              <label className='block mb-2 font-semibold text-gray-700' htmlFor="message">Message <span className='text-red-500'>*</span></label>
              <textarea 
                className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition' 
                id="message" name="message" rows="5" placeholder="Your message..." required
              ></textarea>
            </div>
            <button 
              className='w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold px-4 py-3 rounded-lg shadow transition' 
              type="submit"
            >
              Send Message
            </button>
          </form>
        </section>

        <section className='bg-gray-50 p-6 rounded-lg border border-gray-200'>
          <h2 className='text-xl font-bold mb-4'>Other ways to reach us</h2>
          <div className='space-y-3'>
            <div>
              <h3 className='font-semibold text-gray-800'>Email</h3>
              <p className='text-gray-600'>support@swaraa.com</p>
            </div>
            <div>
              <h3 className='font-semibold text-gray-800'>Response Time</h3>
              <p className='text-gray-600'>We typically respond within 24 hours</p>
            </div>
            <div>
              <h3 className='font-semibold text-gray-800'>Business Hours</h3>
              <p className='text-gray-600'>Monday - Friday, 9 AM - 6 PM UTC</p>
            </div>
          </div>
        </section>
      </article>
    </main>
  )
}

export default Contacts