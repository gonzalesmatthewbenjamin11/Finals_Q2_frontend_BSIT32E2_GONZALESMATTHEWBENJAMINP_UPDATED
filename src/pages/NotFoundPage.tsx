import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <section className="page-panel not-found">
      <span className="eyebrow">404</span>
      <h2 className="section-title">That page does not exist.</h2>
      <p className="section-text">
        Use the navigation above or head back to the main task list.
      </p>
      <Link to="/" className="button button-primary">
        Back to Home
      </Link>
    </section>
  );
}
