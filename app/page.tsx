import posts from "@/content/posts.json";

export default function Home() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-2xl px-6 py-16">
      <h1 className="text-3xl font-semibold">{posts.title}</h1>
      <p className="mt-3 text-neutral-600">{posts.description}</p>

      <section className="mt-10 space-y-8">
        {posts.sections.map((section) => (
          <article key={section.title}>
            <h2 className="text-xl font-semibold">{section.title}</h2>
            {"body" in section && (
              <p className="mt-2 text-neutral-700">{section.body}</p>
            )}
            {"links" in section && section.links && (
              <ul className="mt-2 space-y-1">
                {section.links.map((link) => (
                  <li key={link.label}>
                    {link.label}:{" "}
                    <a href={link.url} target="_blank" rel="noreferrer" className="underline">
                      {link.username}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </section>
    </main>
  );
}
