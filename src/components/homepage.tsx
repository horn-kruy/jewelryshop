import React from 'react';
import Link from "next/link";

const Homepage: React.FC = () => {
    return (
        <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* 🔹 HERO SECTION */}
      <section className="relative h-[85vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('/hero-banner.jpg')" }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/30"></div>
        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-wide">
            Jewelry That Defines Elegance
          </h1>
          <p className="text-lg md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto">
            Discover our exclusive collection of handcrafted rings, necklaces, bracelets, and earrings.
          </p>
          <Link href="/shopAll">
            <button className="px-8 py-3 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold rounded-full shadow-lg hover:from-yellow-500 hover:to-yellow-700 transition">
              Shop Now
            </button>
          </Link>
        </div>
      </section>

      {/* 🔹 CATEGORY SHOWCASE */}
      <section className="py-20 px-6 md:px-16 bg-gray-50">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">
          Shop by Category
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { href: "/ring", name: "Rings", img: "/ring1.jpg" },
            { href: "/bracelet", name: "Bracelets", img: "/bracelet1.jpg" },
            { href: "/necklace", name: "Necklaces", img: "/necklace1.jpg" },
            { href: "/earring", name: "Earrings", img: "/earring1.jpg" },
          ].map((cat, i) => (
            <Link key={i} href={cat.href}>
              <div className="relative group cursor-pointer rounded-xl overflow-hidden shadow-lg">
                <img src={cat.img} alt={cat.name}
                  className="w-full h-72 object-cover group-hover:scale-110 transition duration-500" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/60 transition">
                  <span className="text-white text-2xl font-semibold uppercase tracking-wide">
                    {cat.name}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 🔹 FEATURED PRODUCTS */}
      <section className="py-20 px-6 md:px-16 bg-white">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">
          Featured Collection
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
          {[
            { name: "Diamond Ring", price: "$120", img: "/ring1.jpg" },
            { name: "Gold Necklace", price: "$180", img: "/necklace1.jpg" },
            { name: "Silver Bracelet", price: "$90", img: "/bracelet1.jpg" },
          ].map((item, i) => (
            <div key={i} className="group border rounded-xl overflow-hidden shadow hover:shadow-2xl transition bg-white">
              <img src={item.img} alt={item.name}
                className="w-full h-80 object-cover group-hover:scale-105 transition duration-500" />
              <div className="p-6 text-center">
                <h3 className="font-semibold text-xl mb-2">{item.name}</h3>
                <p className="text-gray-600 mb-4">{item.price}</p>
                <button className="px-6 py-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black rounded-full font-medium hover:from-yellow-500 hover:to-yellow-700 transition">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 🔹 PROMO / CTA */}
      <section className="relative py-20 bg-gradient-to-r from-yellow-100 to-yellow-200 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Our Exclusive Club</h2>
        <p className="text-lg text-gray-700 mb-8">
          Be the first to know about new arrivals, special offers, and more.
        </p>
        <button className="px-8 py-3 bg-black text-white font-semibold rounded-full shadow hover:bg-gray-800 transition">
          Sign Up Now
        </button>
      </section>
    </div>
    );
};

export default Homepage;
