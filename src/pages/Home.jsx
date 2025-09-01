import React from "react";

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <section className="text-center py-16 sm:py-20 bg-stone-200 rounded-lg mb-8 sm:mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4">Selamat Datang di Kopi Nusantara</h1>
        <p className="text-base sm:text-lg max-w-xl mx-auto">
          Kami menyediakan kopi asli dari berbagai daerah Indonesia dengan kualitas terbaik.
          Jelajahi produk kami dan rasakan cita rasa kopi nusantara yang autentik.
        </p>
        <a
          href="/products"
          className="inline-block bg-yellow-600 hover:bg-yellow-700 text-white font-semibold py-3 px-8 rounded-lg shadow-md transition mt-5">
          Jelajahi Produk Kami
        </a>
      </section>

      <section className="bg-stone-100 p-8 rounded-lg shadow-md">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">Rangkuman Web App</h2>
        <p className="text-sm sm:text-base">
          Web app ini menampilkan produk kopi yang dapat kamu tambah, edit, dan hapus dengan mudah.
          Selain itu, tersedia informasi lengkap tentang Kopi Nusantara dan kontak customer service.
        </p>
      </section>
    </div>
  );
}
