import React from 'react'

const Groups = () => {
  const images = [
    { id: 1, title: 'Mountain Vista', url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop', category: 'Nature' },
    { id: 2, title: 'Ocean Waves', url: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400&h=300&fit=crop', category: 'Nature' },
    { id: 3, title: 'Forest Path', url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop', category: 'Nature' },
    { id: 4, title: 'Sunset', url: 'https://images.unsplash.com/photo-1495567720989-cebdbdd97913?w=400&h=300&fit=crop', category: 'Nature' },
    { id: 5, title: 'City Lights', url: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400&h=300&fit=crop', category: 'Urban' },
    { id: 6, title: 'Street Art', url: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400&h=300&fit=crop', category: 'Urban' },
    { id: 7, title: 'Desert Dunes', url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400&h=300&fit=crop', category: 'Landscape' },
    { id: 8, title: 'Arctic Ice', url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop', category: 'Landscape' },
    { id: 9, title: 'Autumn Colors', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop', category: 'Seasonal' }
  ];


  return (
    <main>
      <article className='max-w-6xl mx-auto p-4'>
        <header className='mb-8'>
          <h1 className='text-4xl font-bold mb-2'>📸 Image Gallery</h1>
          <p className='text-gray-600'>Explore a beautiful collection of images from around the world.</p>
        </header>

        <section>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            {images.map((img) => (
              <article key={img.id} className='bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1'>
                <div className='relative overflow-hidden bg-gray-200 h-48'>
                  <img 
                    src={img.url} 
                    alt={img.title}
                    className='w-full h-full object-cover hover:scale-110 transition-transform duration-300'
                    loading='lazy'
                  />
                </div>
                <div className='p-4'>
                  <div className='flex items-center justify-between mb-2'>
                    <h3 className='text-lg font-bold'>{img.title}</h3>
                    <span className='text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded'>{img.category}</span>
                  </div>
                  <button className='w-full mt-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold px-3 py-2 rounded-lg transition'>
                    View Full Size
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}

export default Groups