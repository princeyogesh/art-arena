import { FaInstagram, FaFacebookF, FaTwitter, FaEnvelope } from "react-icons/fa";

export const metadata = {
  title: "Contact the Artist",
  description:
    "Contact Bhalchandra Mandke for commissions, exhibitions, and collaborations in abstract, acrylic, and oil painting.",
  alternates: { canonical: "/contact" },
};

const contact = () => {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-800">
      <section className="bg-black px-6 py-20 text-center text-white">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-gray-400">
          Contact the Artist
        </p>
        <h1 className="text-4xl font-bold md:text-6xl">
          Commission an abstract acrylic or oil painting on canvas.
        </h1>
        <p className="mt-4 text-lg text-gray-300">
          Reach out for exhibitions, private commissions, collaborations, or artwork inquiries.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2">
        <div className="flex flex-col justify-center rounded-2xl bg-white p-8 shadow-xl">
          <h2 className="mb-4 text-2xl font-bold">Let’s Connect</h2>
          <p className="mb-6 text-gray-600">
            Each conversation begins with a simple inquiry. I usually respond within 24 hours.
          </p>

          <div className="space-y-4">
            <a
              href="mailto:madke802@gmail.com"
              className="flex w-full items-center gap-3 rounded-lg border border-gray-200 px-4 py-3 transition hover:bg-gray-50"
            >
              <FaEnvelope /> Send an Email
            </a>

            <a
              href="#"
              className="block w-full rounded-lg bg-black px-4 py-3 text-center text-white transition hover:bg-gray-800"
            >
              Request a Collaboration / Booking
            </a>
          </div>

          <p className="mt-6 text-xs text-gray-400">
            No spam, no unnecessary calls — just meaningful conversations about art.
          </p>
        </div>

        <div className="space-y-8">
          <div className="rounded-2xl bg-gray-900 p-8 text-white shadow-xl">
            <h2 className="mb-4 text-2xl font-bold">Get in Touch</h2>
            <div className="space-y-4 text-gray-300">
              <p className="flex items-center gap-3">
                <FaEnvelope /> madke802@gmail.com
              </p>
              <p>Pune, Maharashtra, India</p>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-xl">
            <h3 className="mb-4 text-xl font-bold">Follow Me</h3>
            <div className="flex gap-4 text-xl">
              <a
                href="https://www.instagram.com/mandkeartarena"
                className="rounded-full bg-pink-500 p-3 text-white transition hover:scale-110"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.facebook.com/mandkeartarena"
                className="rounded-full bg-blue-600 p-3 text-white transition hover:scale-110"
              >
                <FaFacebookF />
              </a>
              <a
                href="#"
                className="rounded-full bg-sky-500 p-3 text-white transition hover:scale-110"
              >
                <FaTwitter />
              </a>
            </div>

            <p className="mt-4 text-sm text-gray-500">
              Open for collaborations, exhibitions, commissions, and creative projects.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-black px-6 py-14 text-center text-white">
        <h2 className="mb-3 text-3xl font-bold">Let’s Build Something Beautiful</h2>
        <p className="text-gray-300">
          Art is best when shared and experienced together.
        </p>
      </section>
    </main>
  );
};

export default contact;