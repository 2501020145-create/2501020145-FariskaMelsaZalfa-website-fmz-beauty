
type FooterProps = {
  storeName: string;
};

function Footer({ storeName }: FooterProps) {
  return (
    <footer id="tentang">
      <h2>{storeName}</h2>

      <p>
        Kecantikan dimulai dari dirimu.
      </p>

      <p>© 2026 {storeName}</p>
    </footer>
  );
}

export default Footer;
