export default function PageStub({ title }: { title: string }) {
  return (
    <section className="py-20">
      <div className="container text-center">
        <h1 className="mb-4">{title}</h1>
        <p className="text-muted">This page is ported from the Clinic template and is a placeholder. Add your content here.</p>
      </div>
    </section>
  );
}
