export default function PageHero({ eyebrow, title, text, children }) {
  return (
    <section className="pagehero">
      <div className="hero__bg" aria-hidden="true" />
      <div className="container pagehero__inner">
        {eyebrow && <span className="eyebrow eyebrow--light">{eyebrow}</span>}
        <h1>{title}</h1>
        {text && <p>{text}</p>}
        {children}
      </div>
    </section>
  );
}
