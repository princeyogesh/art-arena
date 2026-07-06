export const metadata = {
  title: "About the Artist",
  description:
    "Learn about Bhalchandra Mandke, an artist specializing in abstract, acrylic, and oil paintings on canvas.",
  alternates: { canonical: "/about" },
};

const about = () => {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-800">
      <section className="bg-black px-6 py-24 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-gray-400">
            Artist Profile
          </p>
          <h1 className="text-4xl font-bold tracking-wide md:text-6xl">
            About Bhalchandra Mandke | Abstract Artist in Acrylic & Oil
          </h1>
          <p className="mt-4 text-lg text-gray-300">
            An experienced painter creating expressive abstract, acrylic, and oil
            paintings on canvas for collectors, interior design, and commissions.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-10 px-6 py-16 md:grid-cols-2 md:items-center">
        <div className="overflow-hidden rounded-2xl shadow-xl">
          <img
            src="/bhalchandra-mandke.jpg"
            alt="Abstract acrylic painting on canvas by the artist"
            className="h-full w-full object-cover"
          />
        </div>

        <div>
          <h2 className="mb-4 text-3xl font-bold">A Life in Art</h2>
          <p className="leading-relaxed text-gray-600">
            Rooted in colour, texture, and emotion, the work explores the dialogue
            between observation and imagination. Each painting is shaped through
            abstract forms and layered surfaces that invite viewers into a deeper,
            more reflective experience.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-10">
        <div className="rounded-2xl bg-white p-8 shadow-xl md:p-10">
          <h2 className="mb-8 text-center text-2xl font-bold">Journey</h2>

          <div className="space-y-6">
            {[
              { year: "1975", text: "Fine art education completed in Pune" },
              { year: "1976–2006", text: "Professor at Abhinav Kala Mahavidyalaya" },
              { year: "2000s", text: "Active exhibitions across India" },
              { year: "Post 2006", text: "Full-time independent artist" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="mt-2 h-2 w-2 rounded-full bg-black"></div>
                <div>
                  <h3 className="font-semibold">{item.year}</h3>
                  <p className="text-sm text-gray-600">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-4 px-6 pb-16 md:grid-cols-2">
        {[
          {
            title: "Education",
            desc: "G.D. Art from Abhinav Kala Mahavidyalay, Pune (1975)",
          },
          {
            title: "Solo Exhibitions",
            desc: "Jehangir Art Gallery, Art Hut Pune, Malaka Spice & more",
          },
          {
            title: "Awards",
            desc: "Chitari Academy Award (2003), All India Art Exhibition (1995)",
          },
          {
            title: "Collections",
            desc: "NGMA Delhi, Lalit Kala Akademi, and private collectors worldwide",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="rounded-xl border border-gray-100 bg-gray-50 p-6 shadow-sm transition hover:scale-[1.01]"
          >
            <h3 className="mb-2 font-bold">{item.title}</h3>
            <p className="text-sm leading-relaxed text-gray-600">{item.desc}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-20 text-center">
        <p className="text-lg leading-relaxed text-gray-700">
          Each work is an exploration of nature’s rhythm, emotional depth, and the
          invisible connection between thought and form, crafted for modern spaces
          and meaningful storytelling.
        </p>
      </section>

      <section className="bg-black px-6 py-32 text-center text-white">
        <h2 className="mb-4 text-3xl font-bold">Let’s Create Something Meaningful</h2>
        <p className="mb-6 text-gray-300">
          Interested in collaboration, commissions, or artwork inquiries?
        </p>
        <a
          href="/contact"
          className="rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:scale-105"
        >
          Contact the Artist
        </a>
      </section>
    </main>
  );
};

export default about;