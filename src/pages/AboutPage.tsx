export function AboutPage() {
  return (
    <>
      <section className="page-panel">
        <span className="eyebrow">About</span>
        <h2 className="section-title">A quick look at the project setup</h2>
        <p className="section-text">
          This frontend follows the Q2 requirements: two routes, shared context,
          reusable todo components, and a single theme system across the UI.
        </p>
      </section>

      <section className="info-grid">
        <article className="info-card">
          <strong>React Router</strong>
          <p className="muted-text">
            The main list lives on <code>/</code>, the summary page lives on
            <code>/about</code>, and unknown routes fall back to a 404 page.
          </p>
        </article>
        <article className="info-card">
          <strong>Todo Context</strong>
          <p className="muted-text">
            API calls and list updates are handled in one provider so the page
            components stay focused on rendering.
          </p>
        </article>
        <article className="info-card">
          <strong>Theme Context</strong>
          <p className="muted-text">
            The same theme reaches the navigation, forms, task cards, and modal.
          </p>
        </article>
      </section>

      <section className="page-panel">
        <span className="eyebrow">Audit Fixes</span>
        <h2 className="section-title">The required cleanup is already applied</h2>
        <div className="info-grid">
          <article className="info-card">
            <strong>Delete logic</strong>
            <p className="muted-text">
              Items are removed by <code>id</code>, which matches the API and
              avoids deleting the wrong row.
            </p>
          </article>
          <article className="info-card">
            <strong>Update logic</strong>
            <p className="muted-text">
              Updates use <code>map</code> so only the matching task is replaced.
            </p>
          </article>
          <article className="info-card">
            <strong>React keys</strong>
            <p className="muted-text">
              The list uses <code>todo.id</code> as the key instead of the array
              index, which keeps rendering stable.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
