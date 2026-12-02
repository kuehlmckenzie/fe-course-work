import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="widget-page">
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist or may have been moved.</p>
      <Link to="/" className="not-found__link">
        Back to Home
      </Link>
    </section>
  );
}
