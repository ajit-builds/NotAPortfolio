export function Container({ children, className = "", id }) {
  return (
    <section id={id} className={`relative px-5 py-24 sm:px-6 lg:px-8 ${className}`}>
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}
