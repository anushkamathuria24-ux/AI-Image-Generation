
import React, { useEffect, useMemo, useState } from 'react';

import { Card, FormField, Loader } from '../components';

const RenderCards = ({ data, title }) => {
  if (data.length > 0) {
    return data.map((post) => (
      <Card key={post._id} {...post} />
    ));
  }

  return (
    <div className="col-span-full text-center py-16">
      <div className="text-5xl mb-4">🎨</div>
      <h2 className="text-xl font-bold text-gray-700">
        {title}
      </h2>
      <p className="text-gray-400 mt-2">
        Be the first to share something creative!
      </p>
    </div>
  );
};

const Home = () => {
  const [loading, setLoading] = useState(false);
  const [allPosts, setAllPosts] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [error, setError] = useState('');

  const fetchPosts = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        'https://dalle-arbb.onrender.com/api/v1/post',
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        throw new Error('Unable to load community posts.');
      }

      const result = await response.json();

      setAllPosts(
        Array.isArray(result.data)
          ? [...result.data].reverse()
          : []
      );

    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const filteredPosts = useMemo(() => {
    const query = searchText.trim().toLowerCase();

    if (!query) return allPosts;

    return allPosts.filter((item) =>
      item.name?.toLowerCase().includes(query) ||
      item.prompt?.toLowerCase().includes(query)
    );
  }, [allPosts, searchText]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#17152A] via-[#30245C] to-[#6846A5] px-6 sm:px-12 py-14 sm:py-20 mb-12">

        <div className="absolute w-64 h-64 bg-purple-400 opacity-20 rounded-full blur-3xl -top-20 -right-10" />

        <div className="relative z-10 max-w-2xl">

          <span className="inline-block bg-white/10 text-purple-200 px-4 py-2 rounded-full text-xs font-semibold tracking-widest mb-6">
            ANUSHKA AI • IMAGE GENERATION
          </span>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-white leading-tight">
            Imagine it.
            <br />
            <span className="text-purple-300">
              Create it.
            </span>
          </h1>

          <p className="text-purple-100 mt-6 text-base sm:text-lg leading-relaxed max-w-lg">
            Turn your imagination into beautiful AI-generated
            artwork. Explore creative ideas and discover
            inspiring creations from the community.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">

            <a
              href="/create-post"
              className="bg-white text-purple-700 px-7 py-3 rounded-xl font-bold hover:bg-purple-100 transition-all shadow-lg"
            >
              Create Your Image →
            </a>

            <a
              href="#community"
              className="border border-white/40 text-white px-7 py-3 rounded-xl font-semibold hover:bg-white/10 transition-all"
            >
              Explore Gallery
            </a>

          </div>
        </div>
      </div>

      {/* Community Heading */}
      <div id="community" className="mb-8">

        <span className="text-purple-600 font-bold text-sm tracking-widest uppercase">
          Discover Creativity
        </span>

        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#222328] mt-2">
          Community Showcase
        </h2>

        <p className="text-gray-500 mt-3 max-w-xl">
          Explore amazing AI-generated artwork shared by
          creative minds. Find inspiration in every image.
        </p>

      </div>

      {/* Search Section */}
      <div className="bg-white p-5 sm:p-7 rounded-2xl shadow-sm border border-purple-100 mb-10">

        <h3 className="font-bold text-gray-800 text-lg mb-4">
          Find Your Inspiration
        </h3>

        <FormField
          labelName="Search community images"
          type="text"
          name="text"
          placeholder="Search by creator name or image description..."
          value={searchText}
          handleChange={(e) => setSearchText(e.target.value)}
        />

      </div>

      {/* Gallery */}
      <div>

        {searchText.trim() && (
          <p className="text-gray-500 mb-5">
            Showing results for:
            <span className="text-purple-700 font-bold ml-2">
              {searchText}
            </span>
          </p>
        )}

        {loading ? (

          <div className="flex justify-center items-center py-20">
            <Loader />
          </div>

        ) : error ? (

          <div className="text-center py-16">
            <p className="text-red-500 font-semibold">
              {error}
            </p>
            <button
              onClick={fetchPosts}
              className="mt-4 bg-purple-600 text-white px-6 py-2 rounded-lg"
            >
              Try Again
            </button>
          </div>

        ) : (

          <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-5">

            <RenderCards
              data={filteredPosts}
              title={
                searchText.trim()
                  ? 'No Search Results Found'
                  : 'No Posts Yet'
              }
            />

          </div>

        )}

      </div>

      {/* Footer */}
      <div className="mt-20 border-t border-gray-200 pt-8 pb-5 text-center">

        <h3 className="text-xl font-extrabold text-purple-700">
          Anushka AI
        </h3>

        <p className="text-gray-500 text-sm mt-2">
          Turning imagination into digital art.
        </p>

        <p className="text-gray-400 text-xs mt-5">
          Developed by Anushka Mathuria
        </p>

      </div>

    </section>
  );
};

export default Home;
