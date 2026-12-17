import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="eyebrow">Welcome to</span>
        <h1>Coffee R Us</h1>
        <p>The go-to store for your<br />coffee needs.</p>
        <Link className="button hero-button" to="/shop">Explore our coffee</Link>
      </div>
    </section>
  );
}
