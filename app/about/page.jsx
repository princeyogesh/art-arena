"use client";

import React from "react";
import { motion } from "framer-motion";

const about = () => {
  return (
    <main className="bg-gradient-to-b from-gray-50 to-white min-h-screen text-gray-800">

      {/* HERO */}
      <section className="flex items-center justify-center text-center py-24 px-6 bg-black text-white">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold tracking-wide">
            About the Artist
          </h1>
          <p className="mt-4 text-gray-300 text-lg">
            A journey of imagination, emotion, and artistic exploration.
          </p>
        </div>
      </section>

      {/* INTRO */}
      <section className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">

        <div className="rounded-2xl overflow-hidden shadow-xl">
          <img
            src="/bhalchandra-mandke.jpg"
            alt="Artist"
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-4">
            A Life in Art
          </h2>

          <p className="text-gray-600 leading-relaxed">
            Rooted in nature and human emotion, my work explores the dialogue
            between observation and imagination through color and form.
          </p>
        </div>
      </section>

      {/* PREMIUM TIMELINE (MINIMAL) */}
      <section className="max-w-4xl mx-auto px-6 pb-10">

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">

          <h2 className="text-2xl font-bold mb-8 text-center">
            Journey
          </h2>

          <div className="space-y-6">

            {[
              { year: "1975", text: "Fine Art education completed in Pune" },
              { year: "1976–2006", text: "Professor at Abhinav Kala Mahavidyalaya" },
              { year: "2000s", text: "Active exhibitions across India" },
              { year: "Post 2006", text: "Full-time independent artist" }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex items-start gap-4"
              >
                <div className="w-2 h-2 mt-2 rounded-full bg-black"></div>
                <div>
                  <h3 className="font-semibold">{item.year}</h3>
                  <p className="text-gray-600 text-sm">{item.text}</p>
                </div>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* PREMIUM PROFILE CARDS */}
      <section className="max-w-5xl mx-auto px-6 pb-16 grid md:grid-cols-2 gap-4">

        {[
          {
            title: "Education",
            desc: "G.D. Art from Abhinav Kala Mahavidyalay, Pune (1975)"
          },
          {
            title: "Solo Exhibitions",
            desc: "Jehangir Art Gallery, Art Hut Pune, Malaka Spice & more"
          },
          {
            title: "Awards",
            desc: "Chitari Academy Award (2003), All India Art Exhibition (1995)"
          },
          {
            title: "Collections",
            desc: "NGMA Delhi, Lalit Kala Akademi, private collectors worldwide"
          }
        ].map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.02 }}
            className="bg-gray-50 border border-gray-100 rounded-xl p-6 shadow-sm"
          >
            <h3 className="font-bold mb-2">{item.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {item.desc}
            </p>
          </motion.div>
        ))}

      </section>

      {/* ARTIST STATEMENT */}
      <section className="max-w-3xl mx-auto px-6 pb-20 text-center">

        <p className="text-gray-700 leading-relaxed text-lg">
          My paintings are an exploration of nature’s rhythm, emotional depth,
          and the invisible connection between thought and form.
        </p>

      </section>

      {/* CTA */}
      <section className="bg-black text-white py-32 text-center px-6">
        <h2 className="text-3xl font-bold mb-4">
          Let’s Create Something Meaningful
        </h2>
        <p className="text-gray-300 mb-6">
          Interested in collaboration or artwork inquiries?
        </p>
        <a
          href="/contact"
          className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:scale-105 transition"
        >
          Contact Me
        </a>
      </section>

    </main>
  );
};

export default about;