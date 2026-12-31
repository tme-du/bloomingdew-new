import { REVIEWS } from "@/config/reviews";

export function ProductReviews({ productSlug }: { productSlug: string }) {
  const reviews = REVIEWS.filter((review) => review.productSlug === productSlug || review.productSlug === "all");

  return (
    <section className="mt-16 border-t border-[var(--secondary)] pt-10" aria-labelledby="reviews-heading">
      <p className="mb-2 text-[0.72rem] uppercase tracking-[0.2em] text-[var(--accent)]">From the wardrobe</p>
      <h2 id="reviews-heading" className="mb-4 text-[1.5rem]">
        Reviews
      </h2>
      {reviews.length === 0 ? (
        <div className="border border-dashed border-[var(--secondary)] px-5 py-8">
          <p className="mb-2 text-[0.95rem]">No published reviews yet.</p>
          <p className="text-[0.85rem] leading-[1.7] text-[var(--muted)]">
            This section is ready for notes and photos from past WhatsApp and Instagram buyers. Nothing is invented here.
          </p>
        </div>
      ) : (
        <ul className="grid gap-6 md:grid-cols-2">
          {reviews.map((review) => (
            <li key={review.id} className="border border-[var(--secondary)] p-5">
              <p className="mb-2 text-[0.75rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                {review.author}
                {review.location ? ` · ${review.location}` : ""} · {review.rating}/5
              </p>
              <p className="text-[0.92rem] leading-[1.8] text-[#5C5450]">{review.body}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
