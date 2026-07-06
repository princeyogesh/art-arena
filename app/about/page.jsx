import React from "react";

const about = () => {
  return (
    <main className="bg-gradient-to-b from-gray-50 to-white min-h-screen text-gray-800">

      {/* Hero Section */}
      <section className="relative flex items-center justify-center text-center py-24 px-6 bg-black text-white">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold tracking-wide">
            About the Artist
          </h1>
          <p className="mt-4 text-gray-300 text-lg">
            A journey of imagination, emotion, and creative expression through art.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">

        {/* Image */}
        <div className="rounded-2xl overflow-hidden shadow-xl">
          <img
            src="/artist.jpg"
            alt="Artist Portrait"
            className="w-full h-full object-cover hover:scale-105 transition duration-500"
          />
        </div>

        {/* Text */}
        <div>
          <h2 className="text-3xl font-bold mb-4">
            Welcome to My Art World
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            I am a passionate visual artist dedicated to capturing emotions,
            stories, and moments through colors and textures. My work blends
            contemporary imagination with traditional techniques.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Each piece in my gallery reflects a part of my journey—exploring
            identity, culture, nature, and human connection.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 text-center gap-8">

          <div>
            <h3 className="text-4xl font-bold">10+</h3>
            <p className="text-gray-300 mt-2">Years Experience</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold">200+</h3>
            <p className="text-gray-300 mt-2">Artworks Created</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold">50+</h3>
            <p className="text-gray-300 mt-2">Exhibitions</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold">100+</h3>
            <p className="text-gray-300 mt-2">Happy Collectors</p>
          </div>

        </div>
      </section>

      {/* Vision Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold mb-6">My Vision</h2>
        <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
          My vision is to create art that speaks beyond words—evoking emotion,
          inspiring thought, and connecting people across cultures. Every brushstroke
          is a dialogue between imagination and reality.
        </p>
      </section>

      {/* Call to Action */}
      <section className="bg-black text-white py-40 text-center px-6">
        <h2 className="text-3xl font-bold mb-4">
          Let’s Create Something Meaningful
        </h2>
        <p className="text-gray-300 mb-6">
          Interested in collaboration or purchasing artwork?
        </p>
        <a
          href="/contact"
          className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition"
        >
          Contact Me
        </a>
        <a>



        </a>
      </section>

    </main>
  );
};

export default about;