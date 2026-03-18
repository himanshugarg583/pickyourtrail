import React, { useState, useEffect } from 'react';

const BlogPage = () => {
  const featuredPosts = [
    {
      title: 'Unveiling Paradise: Maldives Travel Guide 2025',
      excerpt: 'Your ultimate guide to exploring the crystal-clear waters, stunning beaches, and luxury resorts of the Maldives.',
      image: './images/featured.jpg',
      date: 'January 15, 2025',
      link: '/blog/maldives-travel-guide',
    },
    {
      title: 'Explore the Wonders of Bali: A Complete Travel Guide 2025',
      excerpt: 'From serene beaches to cultural gems, discover Bali like never before.',
      image: './images/featured2.jpg',
      date: 'January 18, 2025',
      link: '/blog/bali-travel-guide',
    },
    {
      title: 'A Journey Through Italy’s Best Cities: 2025 Travel Tips',
      excerpt: 'Explore the best of Italy, from Rome’s iconic landmarks to Venice’s romantic canals.',
      image: './images/featured3.jpg',
      date: 'January 20, 2025',
      link: '/blog/italy-best-cities',
    },
  ];

  const blogPosts = [
    {
      title: 'Top 10 Exotic Destinations for 2025',
      excerpt: 'Explore the most breathtaking and exotic travel destinations for the year 2025.',
      image: './images/top.jpg',
      date: 'January 10, 2025',
      link: '/',
    },
    {
      title: 'How to Travel Smart on a Budget',
      excerpt: 'Learn the best travel tips and tricks to explore the world without breaking the bank.',
      image: './images/smart.jpg',
      date: 'January 5, 2025',
      link: '/',
    },
    {
      title: 'Adventure Awaits: The Best Hiking Trails Worldwide',
      excerpt: 'Discover the world’s most challenging and beautiful hiking trails for adventurous souls.',
      image: './images/hike.jpg',
      date: 'December 30, 2024',
      link: '/',
    },
  ];

  const [currentFeatured, setCurrentFeatured] = useState(0);

  // Auto sliding feature
  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentFeatured((prevIndex) => (prevIndex + 1) % featuredPosts.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(intervalId); // Clean up interval on unmount
  }, []);

  // Functions for manual control of carousel
  const nextPost = () => {
    setCurrentFeatured((prevIndex) => (prevIndex + 1) % featuredPosts.length);
  };


  const prevPost = () => {
    setCurrentFeatured((prevIndex) =>
      prevIndex === 0 ? featuredPosts.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="bg-gradient-to-b from-blue-50 via-white to-blue-100 py-1">
      {/* Hero Section with Featured Post Carousel */}
      <section
        className="relative bg-cover bg-center rounded-xl shadow-xl mb-16"
        style={{ backgroundImage: `url(${featuredPosts[currentFeatured].image})`, height: '500px' }}
      >
        <div className="absolute inset-0 "></div>
        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center text-white p-6 space-y-4">
          <h2 className="text-5xl font-extrabold leading-tight">{featuredPosts[currentFeatured].title}</h2>
          <p className="text-lg max-w-3xl mx-auto">{featuredPosts[currentFeatured].excerpt}</p>
          <div className="mt-6 flex justify-center space-x-4">
            <span className="text-sm italic">{featuredPosts[currentFeatured].date}</span>
            <a
              href={featuredPosts[currentFeatured].link}
              className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-full font-medium shadow-lg transition duration-300"
            >
              Read More
            </a>
          </div>
        </div>

        {/* Carousel Navigation Buttons */}
        <button
          onClick={prevPost}
          className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-black text-white p-3 rounded-full opacity-70 hover:opacity-100 z-20"
        >
          &lt;
        </button>
        <button
          onClick={nextPost}
          className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-black text-white p-3 rounded-full opacity-70 hover:opacity-100 z-20"
        >
          &gt;
        </button>
      </section>

      {/* Blog Post List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogPosts.map((post, index) => (
            <div
              key={index}
              className="bg-white shadow-xl rounded-xl overflow-hidden transform transition-transform hover:scale-105 hover:shadow-2xl"
            >
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-56 object-cover rounded-t-xl"
                onError={(e) => {
                  e.target.src = './images/placeholder.jpg';
                }}
              />
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-gray-800">{post.title}</h3>
                <p className="text-gray-600 mt-4">{post.excerpt}</p>
                <div className="mt-6 flex justify-between items-center">
                  <span className="text-sm text-gray-500 italic">{post.date}</span>
                  <a
                    href={post.link}
                    className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-full font-medium shadow-lg transition duration-300"
                  >
                    Read More
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
