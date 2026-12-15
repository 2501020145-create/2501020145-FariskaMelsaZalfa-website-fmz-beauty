
type ProductProps = {
  name: string;
  price: string;
  image: string;
  onAdd: () => void;
};

function ProductCard({
  name,
  price,
  image,
  onAdd
}: ProductProps) {
  return (
    <div className="kartu">
      <img src={image} alt={name} />

      <h3>{name}</h3>

      <p>{price}</p>

      <button onClick={onAdd}>
        Tambahkan ke Keranjang
      </button>
    </div>
  );
}

export default ProductCard;
