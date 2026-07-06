import React from "react";
import Gallery from "./_componenets/Gallery";
import myimages from "@/data/gallery.json";
import Link from "next/link";

const page = () => {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <section className="bg-black text-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid gap-10 md:grid-cols-[1.2fr_0.8fr] items-center">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-gray-400">
              Abstract Artist
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              Original abstract, acrylic, and oil paintings on canvas.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-gray-300">
              Bhalchandra Mandke creates contemporary fine art rooted in emotion,
              colour, and movement, offering collectors and interior spaces bold
              original works with depth and character.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:scale-105"
              >
                About the Artist
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Book a Commission
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur">
            <h2 className="mb-4 text-xl font-semibold">Specializing in</h2>
            <ul className="space-y-3 text-gray-200">
              <li>• Abstract paintings with bold texture and structure</li>
              <li>• Acrylic paintings on canvas for modern interiors</li>
              <li>• Oil paintings that balance depth, mood, and movement</li>
              <li>• Custom commissions and exhibition-ready artwork</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
              Featured Work
            </p>
            <h2 className="text-3xl font-bold">
              A curated collection of canvas paintings
            </h2>
          </div>
          <a href="/contact" className="text-sm font-semibold text-black underline-offset-4 hover:underline">
            Inquire about availability
          </a>
        </div>

        <Gallery images={myimages} />
      </section>
    </main>
  );
};

export default page;
