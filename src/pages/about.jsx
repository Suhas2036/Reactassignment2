export default function About() {
  return (
    <div className="about-section"><section className="about">
      <h1>About ShopSmart</h1>

      <p>
        ShopSmart is a modern e-commerce platform designed to provide customers
        with a seamless and enjoyable online shopping experience.
      </p>
      <p>
        Our mission is to offer high-quality products, affordable pricing,
        and reliable customer service.
      </p>
      <hr className="about-divider" />
      <div className="about-highlights">
  <span>🚚 Fast Delivery</span>
  <span>⭐ Quality Products</span>
  <span>🔒 Secure Payments</span>
  <span>📞 24/7 Support</span>
</div>
<p style={{ marginTop: "20px", color: "#666" }}>
  At ShopSmart, customer satisfaction is our top priority. We continuously
  improve our platform to ensure a smooth, secure, and enjoyable shopping
  experience.
</p>
    </section></div>
  );
}