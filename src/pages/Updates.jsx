import React from 'react'

const Updates = () => {
  const games = [
    { id: 1, name: 'Chess.com', emoji: '♟️', description: 'Play chess online with players worldwide', url: 'https://chess.com', players: '45M+', rating: 4.8 },
    { id: 2, name: 'Wordle', emoji: '🎮', description: 'Guess the word in 6 tries', url: 'https://wordle.com', players: '10M+', rating: 4.9 },
    { id: 3, name: 'Skribbl.io', emoji: '🎨', description: 'Draw and guess with friends', url: 'https://skribbl.io', players: '5M+', rating: 4.7 },
    { id: 4, name: 'Agar.io', emoji: '🔵', description: 'Grow your cell and dominate the board', url: 'https://agar.io', players: '20M+', rating: 4.6 },
    { id: 5, name: 'Slither.io', emoji: '🐍', description: 'Control a snake and become the longest', url: 'https://slither.io', players: '15M+', rating: 4.5 },
    { id: 6, name: 'Two Player Games', emoji: '👥', description: 'Multiplayer games and challenges', url: 'https://twoplayergames.org', players: '8M+', rating: 4.4 },
    { id: 7, name: 'Gartic Phone', emoji: '📞', description: 'A game of telephone with drawings', url: 'https://garticphone.com', players: '3M+', rating: 4.8 },
    { id: 8, name: 'Codenames', emoji: '🕵️', description: 'Give clues to find secret words', url: 'https://horsepaste.com', players: '2M+', rating: 4.7 },
    { id: 9, name: 'Lichess', emoji: '♞', description: 'Free online chess platform', url: 'https://lichess.org', players: '30M+', rating: 4.9 }
  ];

  return (
    <main>
      <article className='max-w-6xl mx-auto p-4'>
        <header className='mb-8'>
          <h1 className='text-4xl font-bold mb-2'>🎮 Online Games</h1>
          <p className='text-gray-600'>Play fun and entertaining games with friends online.</p>
        </header>

        <section>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            {games.map((game) => (
              <article key={game.id} className='bg-white p-6 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200'>
                <div className='flex items-start justify-between mb-3'>
                  <span className='text-5xl'>{game.emoji}</span>
                  <div className='flex items-center gap-1'>
                    <span className='text-yellow-400'>⭐</span>
                    <span className='font-bold text-gray-800'>{game.rating}</span>
                  </div>
                </div>
                <h3 className='text-xl font-bold mb-2'>{game.name}</h3>
                <p className='text-sm text-gray-600 mb-3'>{game.description}</p>
                <div className='text-xs text-gray-500 mb-4 flex items-center gap-1'>
                  <span>👥 {game.players} players</span>
                </div>
                <a 
                  href={game.url}
                  target='_blank'
                  rel='noreferrer'
                  className='w-full inline-block text-center bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold px-3 py-2 rounded-lg transition'
                >
                  Play Now
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className='mt-12 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 p-8 rounded-lg'>
          <h2 className='text-2xl font-bold mb-4 text-center'>🏆 Most Popular</h2>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
            {[{rank: 1, name: 'Chess.com', badge: '👑'}, {rank: 2, name: 'Wordle', badge: '🎯'}, {rank: 3, name: 'Lichess', badge: '🥉'}].map((item) => (
              <div key={item.rank} className='bg-white p-4 rounded-lg text-center shadow'>
                <div className='text-3xl mb-2'>{item.badge}</div>
                <p className='font-bold text-gray-800'>#{item.rank}</p>
                <p className='text-gray-600'>{item.name}</p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </main>
  )
}

export default Updates