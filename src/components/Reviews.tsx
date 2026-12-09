import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  CheckCircle2,
  ImagePlus,
  Loader2,
  Star,
  ThumbsDown,
  ThumbsUp,
  Trash2,
  TriangleAlert,
} from "lucide-react";
import { useLanguage } from "../lib/i18n";
import { useSiteData } from "../lib/site-data";
import { api } from "../lib/api";
import { cn } from "../lib/cn";
import type { Review } from "../types";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./Reveal";

const VISITOR_KEY = "drameur-visitor";
const REACTIONS_KEY = "drameur-reactions";
const MAX_PHOTO = 2 * 1024 * 1024;

function visitorId(): string {
  try {
    const existing = window.localStorage.getItem(VISITOR_KEY);
    if (existing) return existing;
    const created =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(VISITOR_KEY, created);
    return created;
  } catch {
    return "anonymous";
  }
}

function readReactions(): Record<number, "like" | "dislike"> {
  try {
    const raw = window.localStorage.getItem(REACTIONS_KEY);
    return raw ? (JSON.parse(raw) as Record<number, "like" | "dislike">) : {};
  } catch {
    return {};
  }
}

function toBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
    reader.onerror = () => reject(new Error("read error"));
    reader.readAsDataURL(file);
  });
}

export default function Reviews() {
  const { t, lang } = useLanguage();
  const { reviews, loading, refreshReviews } = useSiteData();

  const [items, setItems] = useState<Review[]>(reviews);
  const [mine, setMine] = useState<Record<number, "like" | "dislike">>({});
  const [reactionBusy, setReactionBusy] = useState<number | null>(null);

  const [author, setAuthor] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);
  const [photoUrl, setPhotoUrl] = useState("");
  const [photoError, setPhotoError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [errors, setErrors] = useState<{ author?: string; text?: string }>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setItems((prev) => {
      if (reviews.length === 0) return [];
      const ids = new Set(reviews.map((item) => item.id));
      const localOnly = prev.filter((item) => !ids.has(item.id));
      return [...localOnly, ...reviews].sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    });
  }, [reviews]);

  useEffect(() => {
    setMine(readReactions());
  }, []);

  const average = items.length
    ? Math.round((items.reduce((sum, item) => sum + (item.rating || 0), 0) / items.length) * 10) / 10
    : 0;

  const onFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setPhotoError("");
    if (file.size > MAX_PHOTO) {
      setPhotoError(t.reviews.photoError);
      return;
    }
    setUploading(true);
    try {
      const fileBase64 = await toBase64(file);
      const { url } = await api.uploadReviewPhoto({
        fileName: file.name,
        fileBase64,
        contentType: file.type,
      });
      setPhotoUrl(url);
    } catch {
      setPhotoError(t.reviews.photoError);
    } finally {
      setUploading(false);
    }
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const next: { author?: string; text?: string } = {};
    if (author.trim().length < 2) next.author = t.reviews.requiredName;
    if (text.trim().length < 5) next.text = t.reviews.requiredText;
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("sending");
    setErrorMessage("");
    try {
      const created = await api.createReview({
        author: author.trim(),
        text: text.trim(),
        rating,
        photo_url: photoUrl || undefined,
      });
      setItems((prev) => [created, ...prev.filter((item) => item.id !== created.id)]);
      setAuthor("");
      setText("");
      setRating(5);
      setPhotoUrl("");
      setStatus("success");
      refreshReviews();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "");
    }
  };

  const react = async (review: Review, reaction: "like" | "dislike") => {
    if (reactionBusy) return;
    setReactionBusy(review.id);
    try {
      const result = await api.reactToReview({
        review_id: review.id,
        visitor_id: visitorId(),
        reaction,
      });
      setItems((prev) =>
        prev.map((item) =>
          item.id === review.id ? { ...item, likes: result.likes, dislikes: result.dislikes } : item
        )
      );
      setMine((prev) => {
        const updated = { ...prev };
        if (prev[review.id] === reaction) delete updated[review.id];
        else updated[review.id] = reaction;
        try {
          window.localStorage.setItem(REACTIONS_KEY, JSON.stringify(updated));
        } catch {
          /* storage unavailable */
        }
        return updated;
      });
    } catch {
      /* keep previous counts */
    } finally {
      setReactionBusy(null);
    }
  };

  const postedOn = (value: string) => {
    try {
      return new Intl.DateTimeFormat(lang === "ar" ? "ar-DZ" : "fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(new Date(value));
    } catch {
      return "";
    }
  };

  return (
    <section id="avis" className="section relative overflow-hidden bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-32 top-16 size-[30rem] rounded-full bg-aqua/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={t.reviews.eyebrow}
          title={t.reviews.title}
          subtitle={t.reviews.subtitle}
          align="center"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <Reveal className="lg:col-span-1">
            <div className="card h-full !rounded-[2rem] !p-6 sm:!p-7">
              <h3 className="text-xl font-semibold text-navy">{t.reviews.formTitle}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t.reviews.formText}</p>

              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-8 flex flex-col items-center text-center"
                  >
                    <span className="grid size-14 place-items-center rounded-full bg-aqua-soft text-brand">
                      <CheckCircle2 className="size-7" aria-hidden="true" />
                    </span>
                    <p className="mt-4 text-lg font-semibold text-navy">{t.reviews.successTitle}</p>
                    <p className="mt-1.5 text-sm text-muted">{t.reviews.successText}</p>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="btn btn-outline mt-6 !px-5 !py-2.5 text-sm"
                    >
                      {t.reviews.another}
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={false}
                    onSubmit={onSubmit}
                    noValidate
                    className="mt-6 space-y-4"
                  >
                    <div>
                      <span className="mb-2 flex items-center justify-between gap-3">
                        <span className="block text-sm font-semibold text-navy">{t.reviews.ratingLabel}</span>
                        <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand" dir="ltr">
                          {rating} / 5
                        </span>
                      </span>
                      <div className="flex gap-1.5" role="group" aria-label={t.reviews.ratingLabel}>
                        {[1, 2, 3, 4, 5].map((value) => (
                          <button
                            key={value}
                            type="button"
                            onClick={() => setRating(value)}
                            aria-pressed={rating === value}
                            aria-label={`${value} / 5`}
                            className={cn(
                              "grid size-11 place-items-center rounded-xl border transition-all duration-200 hover:scale-105 sm:size-12",
                              value <= rating
                                ? "border-brand/40 bg-brand-50 shadow-sm"
                                : "border-transparent bg-surface hover:border-brand/25"
                            )}
                          >
                            <Star
                              className={cn(
                                "size-6 sm:size-7",
                                value <= rating ? "fill-brand text-brand" : "text-navy/20"
                              )}
                              aria-hidden="true"
                            />
                          </button>
                        ))}
                      </div>
                      <p className="mt-2 text-xs text-muted">{t.reviews.ratingHint}</p>
                    </div>

                    <div>
                      <label htmlFor="review-author" className="mb-1.5 block text-sm font-semibold text-navy">
                        {t.reviews.nameLabel} <span className="text-brand">*</span>
                      </label>
                      <input
                        id="review-author"
                        type="text"
                        autoComplete="name"
                        value={author}
                        onChange={(event) => setAuthor(event.target.value)}
                        placeholder={t.reviews.namePlaceholder}
                        aria-invalid={Boolean(errors.author)}
                        className={cn("field", errors.author && "field-error")}
                      />
                      {errors.author && (
                        <p className="mt-1.5 text-xs font-medium text-[#c9463f]">{errors.author}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="review-text" className="mb-1.5 block text-sm font-semibold text-navy">
                        {t.reviews.reviewLabel} <span className="text-brand">*</span>
                      </label>
                      <textarea
                        id="review-text"
                        rows={4}
                        value={text}
                        onChange={(event) => setText(event.target.value)}
                        placeholder={t.reviews.reviewPlaceholder}
                        aria-invalid={Boolean(errors.text)}
                        className={cn("field resize-none", errors.text && "field-error")}
                      />
                      {errors.text && (
                        <p className="mt-1.5 text-xs font-medium text-[#c9463f]">{errors.text}</p>
                      )}
                    </div>

                    <div>
                      <span className="mb-1.5 block text-sm font-semibold text-navy">{t.reviews.photoLabel}</span>
                      <input
                        ref={fileInput}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={onFile}
                        className="sr-only"
                        id="review-photo"
                      />
                      {photoUrl ? (
                        <div className="relative overflow-hidden rounded-2xl border border-line">
                          <img src={photoUrl} alt="" className="h-36 w-full object-cover" />
                          <button
                            type="button"
                            onClick={() => setPhotoUrl("")}
                            className="absolute end-2 top-2 inline-flex items-center gap-1.5 rounded-full bg-navy/80 px-3 py-1.5 text-[0.7rem] font-semibold text-white backdrop-blur transition-colors hover:bg-navy"
                          >
                            <Trash2 className="size-3" aria-hidden="true" />
                            {t.reviews.removePhoto}
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => fileInput.current?.click()}
                          disabled={uploading}
                          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-brand/35 bg-aqua-soft/40 px-4 py-4 text-sm font-semibold text-brand transition-colors hover:bg-aqua-soft disabled:opacity-60"
                        >
                          {uploading ? (
                            <>
                              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                              {t.reviews.sending}
                            </>
                          ) : (
                            <>
                              <ImagePlus className="size-4" aria-hidden="true" />
                              <Camera className="size-4" aria-hidden="true" />
                              {t.reviews.photoLabel}
                            </>
                          )}
                        </button>
                      )}
                      <p className="mt-1.5 text-xs text-muted">{t.reviews.photoHint}</p>
                      {photoError && <p className="mt-1.5 text-xs font-medium text-[#c9463f]">{photoError}</p>}
                    </div>

                    {status === "error" && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-2xl border border-[#f3c9c6] bg-[#fdf3f2] p-3.5 text-xs text-[#8f332d]"
                      >
                        <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                        {errorMessage || t.reviews.errorText}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === "sending" || uploading}
                      className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {status === "sending" ? (
                        <>
                          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                          {t.reviews.sending}
                        </>
                      ) : (
                        t.reviews.submit
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          <div className="lg:col-span-2">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-navy shadow-sm">
                {items.length} {t.reviews.publishedLabel}
              </span>
              {items.length > 0 && (
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm text-navy shadow-sm">
                  <span className="font-semibold" dir="ltr">
                    {average.toFixed(1)}
                  </span>
                  <span className="text-muted">/ 5 · {t.reviews.averageLabel}</span>
                </span>
              )}
            </div>

            {loading ? (
              <div className="grid gap-5 sm:grid-cols-2">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div key={index} className="card h-56 animate-pulse !rounded-3xl bg-surface p-6" />
                ))}
              </div>
            ) : items.length === 0 ? (
              <div className="card !rounded-3xl !p-10 text-center">
                <p className="text-sm leading-relaxed text-muted">{t.reviews.empty}</p>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2">
                {items.map((review, index) => (
                  <Reveal key={review.id} delay={(index % 2) * 0.06}>
                    <article className="group flex h-full flex-col rounded-[1.75rem] border border-line bg-surface p-6 transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-card">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex gap-1" aria-label={`${review.rating} / 5`}>
                          {Array.from({ length: 5 }).map((_, star) => (
                            <Star
                              key={star}
                              className={cn(
                                "size-4",
                                star < review.rating ? "fill-brand text-brand" : "text-navy/15"
                              )}
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                        <span className="text-[0.7rem] text-muted">{postedOn(review.created_at)}</span>
                      </div>

                      <p className="mt-4 flex-1 text-sm leading-relaxed text-navy/85">{review.text}</p>

                      {review.photo_url && (
                        <img
                          src={review.photo_url}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="mt-4 h-36 w-full rounded-2xl object-cover"
                        />
                      )}

                      <footer className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
                        <span className="flex min-w-0 items-center gap-2.5">
                          <span
                            className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-50 text-sm font-semibold text-brand"
                            aria-hidden="true"
                          >
                            {review.author.slice(0, 1).toUpperCase()}
                          </span>
                          <span className="truncate text-sm font-semibold text-navy">{review.author}</span>
                        </span>

                        <span className="flex shrink-0 gap-1.5">
                          <button
                            type="button"
                            onClick={() => react(review, "like")}
                            disabled={reactionBusy === review.id}
                            aria-pressed={mine[review.id] === "like"}
                            aria-label={t.reviews.like}
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-300",
                              mine[review.id] === "like"
                                ? "border-brand bg-brand text-white"
                                : "border-line bg-white text-navy/70 hover:border-brand/40 hover:text-brand"
                            )}
                          >
                            <ThumbsUp className="size-3.5" aria-hidden="true" />
                            {review.likes > 0 && <span>{review.likes}</span>}
                          </button>
                          <button
                            type="button"
                            onClick={() => react(review, "dislike")}
                            disabled={reactionBusy === review.id}
                            aria-pressed={mine[review.id] === "dislike"}
                            aria-label={t.reviews.dislike}
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-300",
                              mine[review.id] === "dislike"
                                ? "border-navy bg-navy text-white"
                                : "border-line bg-white text-navy/70 hover:border-navy/40 hover:text-navy"
                            )}
                          >
                            <ThumbsDown className="size-3.5" aria-hidden="true" />
                            {review.dislikes > 0 && <span>{review.dislikes}</span>}
                          </button>
                        </span>
                      </footer>
                    </article>
                  </Reveal>
                ))}
              </div>
            )}

            <p className="mt-5 text-xs text-muted">{t.reviews.disclaimer}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
