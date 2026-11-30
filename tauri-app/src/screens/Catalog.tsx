export default function Catalog({ career }: { career?: string }) {
  return (
    <section aria-labelledby="catalog-title">
      <h2 id="catalog-title">Catálogo</h2>
      {career && <p>{career}</p>}
    </section>
  );
}
