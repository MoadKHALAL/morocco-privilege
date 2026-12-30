import data from "@/data/legal.json";

export function Legal({ doc, title }: { doc: keyof typeof data; title: string }) {
  const { updated, blocks } = data[doc];
  return (
    <article className="wrap section max-w-3xl!">
      <h1 className="text-4xl!">{title}</h1>
      <p className="mt-3 text-muted">Last updated {updated}</p>
      {blocks.map((b, i) =>
        b.t === "h2" ? <h2 key={i} className="mt-12 text-2xl!">{b.x}</h2>
        : b.t === "h3" ? <h3 key={i} className="mt-8">{b.x}</h3>
        : <p key={i} className={`mt-3 ${b.t === "li" ? "border-l-2 border-line pl-4" : ""}`}>{b.x}</p>,
      )}
    </article>
  );
}
