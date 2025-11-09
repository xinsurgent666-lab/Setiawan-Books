import React from 'react';

export default function Home(){
  return (
    <div className="min-h-screen bg-cream text-brown font-serif p-8">
      <header className="max-w-4xl mx-auto flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Setiawan Store Book</h1>
          <p className="text-sm">Toko Buku — Elegan & Klasik</p>
        </div>
        <div>
          <input placeholder="Cari judul, pengarang, ISBN..." className="border rounded-full py-2 px-4"/>
        </div>
      </header>

      <main className="max-w-4xl mx-auto mt-8">
        <section className="bg-white rounded-xl p-6 shadow">
          <h2 className="text-2xl font-semibold">Featured</h2>
          <p className="mt-2 text-sm text-gray-600">Koleksi pilihan untuk pembaca klasik.</p>
        </section>

        <section className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <article className="bg-white p-4 rounded-lg shadow">
            <div className="h-40 bg-gray-100 flex items-center justify-center">Cover</div>
            <h3 className="mt-3 font-semibold">Seni Berpikir Jernih</h3>
            <p className="text-sm text-gray-600">R. Profeta — Rp 120.000</p>
          </article>
          <article className="bg-white p-4 rounded-lg shadow">
            <div className="h-40 bg-gray-100 flex items-center justify-center">Cover</div>
            <h3 className="mt-3 font-semibold">Sejarah Dunia Ringkas</h3>
            <p className="text-sm text-gray-600">A. Historia — Rp 90.000</p>
          </article>
        </section>
      </main>

      <footer className="max-w-4xl mx-auto mt-12 text-sm text-gray-600">
        <p>Alamat: Yogyakarta · Metode Pembayaran: QRIS · PayLetter</p>
      </footer>
    </div>
  );
}
