import React from "react";

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 mt-6 bg-yellow-50 rounded-lg shadow-md">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6">Tentang Kopi Nusantara</h1>
      <section className="mb-10">
        <p className="mb-6 text-sm sm:text-base leading-relaxed">
          Kopi Nusantara adalah platform yang menyediakan berbagai jenis kopi dari berbagai daerah di Indonesia.
          Kami berkomitmen untuk menghadirkan kopi berkualitas dan mendukung petani kopi lokal.
        </p>
      </section>

      <section className="bg-yellow-100 p-6 rounded-md shadow-inner">
        <h2 className="text-2xl font-semibold mb-4 text-yellow-700 flex items-center gap-2">
          <span role="img" aria-label="phone">📞</span> Kontak Customer Service
        </h2>
        <p className="text-sm sm:text-base">Email: cs@kopinusantara.com</p>
        <p className="text-sm sm:text-base">Telepon: +62 812 3456 7890</p>
      </section>
    </div>
  );
}
