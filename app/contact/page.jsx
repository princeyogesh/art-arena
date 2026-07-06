"use client";

import React from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaEnvelope
} from "react-icons/fa";

const contact = () => {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-800">

      {/* Hero Section */}
      <section className="bg-black text-white py-20 text-center px-6">
        <h1 className="text-4xl md:text-6xl font-bold">Contact Us</h1>
        <p className="text-gray-300 mt-4 text-lg">
          Let’s connect, collaborate, or talk about art.
        </p>
      </section>

      {/* contact Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">

        {/* LEFT: contact CTA */}
        <div className="bg-white shadow-xl rounded-2xl p-8 flex flex-col justify-center">

          <h2 className="text-2xl font-bold mb-4">Let’s Connect</h2>

          <p className="text-gray-600 mb-6">
            Choose the best way to reach out. I usually respond within 24 hours.
          </p>

          <div className="space-y-4">

            {/* Email */}
            <a
              href="mailto:madke802@gmail.com"
              className="flex items-center gap-3 w-full border border-gray-200 px-4 py-3 rounded-lg hover:bg-gray-50 transition"
            >
              <FaEnvelope /> Send an Email
            </a>

            {/* Booking / Inquiry */}
            <a
              href="#"
              className="w-full bg-black text-white px-4 py-3 rounded-lg text-center hover:bg-gray-800 transition"
            >
              Request a Collaboration / Booking
            </a>

          </div>

          <p className="text-xs text-gray-400 mt-6">
            No spam, no unnecessary calls — just meaningful conversations.
          </p>
        </div>

        {/* RIGHT: Info + Social */}
        <div className="space-y-8">

          {/* Info Card */}
          <div className="bg-gray-900 text-white p-8 rounded-2xl shadow-xl">
            <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>

            <div className="space-y-4 text-gray-300">

              <p className="flex items-center gap-3">
                <FaEnvelope /> madke802@gmail.com
              </p>

              <p>
                Pune, Maharashtra, India
              </p>

            </div>
          </div>

          {/* Social Links */}
          <div className="bg-white shadow-xl p-8 rounded-2xl">
            <h3 className="text-xl font-bold mb-4">Follow Me</h3>

            <div className="flex gap-4 text-xl">

              <a
                href="https://www.instagram.com/mandkeartarena"
                className="p-3 bg-pink-500 text-white rounded-full hover:scale-110 transition"
              >
                <FaInstagram />
              </a>

              <a
                href="https://www.facebook.com/mandkeartarena"
                className="p-3 bg-blue-600 text-white rounded-full hover:scale-110 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="p-3 bg-sky-500 text-white rounded-full hover:scale-110 transition"
              >
                <FaTwitter />
              </a>

            </div>

            <p className="text-gray-500 mt-4 text-sm">
              Open for collaborations, exhibitions, commissions, and creative projects.
            </p>
          </div>

        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-black text-white text-center py-14 px-6">
        <h2 className="text-3xl font-bold mb-3">Let’s Build Something Beautiful</h2>
        <p className="text-gray-300">
          Art is best when shared and experienced together.
        </p>
      </section>

    </main>
  );
};

export default contact;