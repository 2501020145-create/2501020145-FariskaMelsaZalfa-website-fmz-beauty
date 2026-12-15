
import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [keranjang, setKeranjang] = useState(0);

  const produk = [
    {
      nama: "Lipstik Matte",
      harga: "Rp85.000",
      gambar:
        "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500"
    },
    {
      nama: "Bedak Wajah",
      harga: "Rp120.000",
      gambar:
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500"
    },
    {
      nama: "Kuas Makeup",
      harga: "Rp65.000",
      gambar:
        "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500"
    }
  ];

  return (
    <>
      <Navbar cartCount={keranjang} />

      <Hero
        title="Cantik, Anggun, dan Percaya Diri."
        subtitle="Temukan koleksi makeup favoritmu dengan harga terjangkau hanya di FMZ BEAUTY."
      />

      <section className="produk" id="produk">
        <p className="tagline">KOLEKSI KAMI</p>
        <h2>Produk Pilihan</h2>

        <div className="daftar-produk">
          {produk.map((item, index) => (
            <ProductCard
              key={index}
              name={item.nama}
              price={item.harga}
              image={item.gambar}
              onAdd={() => setKeranjang(keranjang + 1)}
            />
          ))}
        </div>
      </section>

      <Footer storeName="FMZ BEAUTY" />
    </>
  );
}

export default App;
