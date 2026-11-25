import { getComments } from "@/lib/comments";
import { CommentForm } from "@/app/components/comment-form";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export async function CommentSection({ postSlug }: { postSlug: string }) {
  const comments = await getComments(postSlug);

  return (
    <section className="mt-8">
      <h3 className="text-sm font-semibold text-neutral-900">
        Comments{comments && comments.length > 0 ? ` (${comments.length})` : ""}
      </h3>

      {comments === null ? (
        <p className="mt-2 text-sm text-neutral-500">
          Comments aren&apos;t configured yet.
        </p>
      ) : (
        <>
          {comments.length === 0 ? (
            <p className="mt-2 text-sm text-neutral-500">
              No comments yet. Be the first!
            </p>
          ) : (
            <ul className="mt-3 space-y-4">
              {comments.map((c) => (
                <li key={c.id}>
                  <p className="text-sm">
                    <span className="font-medium text-neutral-900">
                      {c.author_name}
                    </span>{" "}
                    <time dateTime={c.created_at} className="text-neutral-500">
                      · {dateFormat.format(new Date(c.created_at))}
                    </time>
                  </p>
                  <p className="mt-1 whitespace-pre-wrap text-neutral-700">
                    {c.body}
                  </p>
                </li>
              ))}
            </ul>
          )}
          <CommentForm postSlug={postSlug} />
        </>
      )}
    </section>
  );
}
