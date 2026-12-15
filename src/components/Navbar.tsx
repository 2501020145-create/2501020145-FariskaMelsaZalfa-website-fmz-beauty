
type NavbarProps = {
  cartCount: number;
};

function Navbar({ cartCount }: NavbarProps) {
  return (
    <nav className="navbar">
      <h2>FMZ<span>.</span></h2>

      <div>
        <a href="#home">Beranda</a>
        <a href="#produk">Produk</a>
        <a href="#tentang">Tentang</a>
      </div>

      <p>🛍️ Keranjang ({cartCount})</p>
    </nav>
  );
}

export default Navbar;
