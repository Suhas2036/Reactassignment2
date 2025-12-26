const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 2999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 4999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: 1999,
    image: "https://media.istockphoto.com/photos/portable-bluetooth-speaker-with-silicone-handle-isolated-on-white-picture-id1199491696?b=1&k=20&m=1199491696&s=170667a&w=0&h=nXYlglOpaYWGTP0D5oeBcTb5Pbv6oOBbVOJK0YVNeJU="
  },
  {
    id: 4,
    name: "Laptop Stand",
    price: 999,
    image: "https://images.unsplash.com/photo-1623251606108-512c7c4a3507?q=80&w=1674&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 5,
    name: "USB-C Hub",
    price: 1499,
    image: "https://topesdegama.com/app/uploads-topesdegama.com/2019/12/Hotott-Hub-USB-C.jpg"
  },
  {
    id: 6,
    name: "Wireless Mouse",
    price: 799,
    image: "https://images.unsplash.com/photo-1707592691247-5c3a1c7ba0e3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }
];

export default function Home({ addToCart }) {
  return (
    <>
      <h1>Products</h1>

      <div className="product-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
            />

            <h3>{product.name}</h3>
            <p>₹ {product.price}</p>

            <button onClick={addToCart}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </>
  );
}