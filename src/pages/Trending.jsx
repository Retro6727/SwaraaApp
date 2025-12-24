import React, { useEffect, useState } from 'react';

const NewsCards = ({ category }) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const apiKey = import.meta.env.VITE_NEWS_API_KEY || "b09445a07140466ca71e2bb153b818fb";

    const sampleFallback = [
      {
        title: `${category}: Sample headline (fallback)`,
        description: `Fallback ${category} news — set VITE_NEWS_API_KEY to get live data.`,
        url: 'https://newsapi.org/',
        urlToImage: 'https://via.placeholder.com/400x240?text=No+Image',
      },
    ];

    const fetchNews = async () => {
      try {
        const res = await fetch(
          `https://newsapi.org/v2/top-headlines?category=${category}&country=us&pageSize=6&apiKey=${apiKey}`
        );
        const data = await res.json();
        if (data && data.articles && data.articles.length) {
          setArticles(data.articles);
        } else {
          setArticles(sampleFallback);
        }
      } catch (e) {
        console.error('news fetch failed', e);
        setArticles(sampleFallback);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [category]);

  if (loading) return <div className="text-center py-8">Loading {category} news...</div>;
  if (!articles.length) return <div className="text-center py-8">No {category} news available.</div>;

  return (
    <div className="flex flex-row flex-wrap gap-6 justify-start">
      {articles.map((a, i) => {
        const img = a.urlToImage || 'https://via.placeholder.com/400x240?text=No+Image';
        const title = a.title || 'Untitled';
        const desc = a.description || '';
        const link = a.url || '#';

        return (
          <article
            key={link + i}
            className="flex flex-col bg-gray-100 p-4 rounded-lg shadow w-72 transform transition-all hover:scale-[1.02]"
            style={{ minHeight: 220 }}
          >
            <img src={img} alt={title} className="rounded mb-3 w-full h-40 object-cover" />
            <h3 className="font-semibold text-sm mb-1">{title}</h3>
            <p className="text-xs text-gray-600 mb-3 line-clamp-3">{desc}</p>
            <a href={link} target="_blank" rel="noreferrer" className="mt-auto text-blue-500 underline">
              Read
            </a>
          </article>
        );
      })}
    </div>
  );
};

const Trending = () => {
  return (
    <main>
      <article className="max-w-6xl mx-auto p-4">
        <header className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Trending Topics</h1>
          <p className="text-gray-600">
            Stay updated with the latest news across multiple categories.
          </p>
        </header>

        {/* Multiple Categories */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">📰 Business News</h2>
          <NewsCards category="business" />
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">💻 Technology News</h2>
          <NewsCards category="technology" />
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">⚽ Sports News</h2>
          <NewsCards category="sports" />
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">🎬 Entertainment News</h2>
          <NewsCards category="entertainment" />
        </section>

        {/* Subscription Box */}
        <section className="bg-blue-50 border-2 border-blue-200 p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">🔔 Subscribe to Trends</h2>
          <p className="text-gray-700 mb-4">
            Get the latest trending topics delivered to your inbox daily.
          </p>
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              alert('Thanks for subscribing!');
            }}
          >
            <div className="relative">
              <input
                type="email"
                id="email"
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                placeholder="Enter your email"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold px-4 py-3 rounded-lg shadow transition"
            >
              Subscribe
            </button>
          </form>
        </section>
      </article>
    </main>
  );
};

export default Trending;