import React from "react";
import { FaInstagram, FaFacebookF, FaTwitter, FaWhatsapp, FaEnvelope, FaPhone } from "react-icons/fa";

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

      {/* Contact Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">

        {/* Contact Form */}
        <div className="bg-white shadow-xl rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-6">Send a Message</h2>

          <form className="space-y-4">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
            />

            <input
              type="text"
              placeholder="Subject"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="space-y-8">

          {/* Info Card */}
          <div className="bg-gray-900 text-white p-8 rounded-2xl shadow-xl">
            <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>

            <div className="space-y-4 text-gray-300">

              <p className="flex items-center gap-3">
                <FaEnvelope /> madke802@gmail.com
              </p>

              <p className="flex items-center gap-3">
                <FaPhone /> +91 98765 43210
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

              <a
                href="https://wa.me/911234567890"
                className="p-3 bg-green-500 text-white rounded-full hover:scale-110 transition"
              >
                <FaWhatsapp />
              </a>

            </div>

            <p className="text-gray-500 mt-4 text-sm">
              Feel free to reach out for collaborations, exhibitions, or artwork inquiries.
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