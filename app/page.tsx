import posts from "@/content/posts.json";
import { CommentSection } from "@/app/components/comment-section";
import { slugify } from "@/lib/comments";

export default function Home() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-2xl px-6 py-16 sm:py-24">
      <header className="border-b border-neutral-200 pb-10">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
          {posts.title}
        </h1>
        <p className="mt-3 leading-7 text-neutral-600">{posts.description}</p>
      </header>

      {posts.sections.map((section) => (
        <article
          key={section.title}
          className="border-b border-neutral-200 py-10"
        >
          <h2 className="text-xl font-semibold text-neutral-900">
            {section.title}
          </h2>
          {"body" in section && (
            <p className="mt-3 leading-7 text-neutral-700">{section.body}</p>
          )}
          {"links" in section && section.links && (
            <ul className="mt-4 space-y-3">
              {section.links.map((link) => (
                <li
                  key={link.label}
                  className="flex flex-col gap-1 sm:flex-row sm:justify-between"
                >
                  <span className="text-neutral-900">{link.label}</span>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-neutral-600 underline underline-offset-4 hover:text-neutral-900"
                  >
                    {link.username}
                  </a>
                </li>
              ))}
            </ul>
          )}
          {"body" in section && (
            <CommentSection postSlug={slugify(section.title)} />
          )}
        </article>
      ))}
    </main>
  );
}
