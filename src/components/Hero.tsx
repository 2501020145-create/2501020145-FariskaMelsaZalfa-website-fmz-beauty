
type HeroProps = {
  title: string;
  subtitle: string;
};

function Hero({ title, subtitle }: HeroProps) {
  return (
    <section className="hero" id="home">
      <div>
        <p className="tagline">
          SELAMAT DATANG DI FMZ BEAUTY
        </p>

        <h1>{title}</h1>

        <p>{subtitle}</p>

        <a href="#produk" className="tombol">
          Belanja Sekarang
        </a>
      </div>

      <img
        src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=700"
        alt="Koleksi Makeup"
      />
    </section>
  );
}

export default Hero;
