import { useEffect, useState } from "react";
import BlogCard from "./BlogCard.jsx";
import { blogArticles } from "../../data/data.js";

const AUTO_SLIDE_INTERVAL_MS = 5000;

// Jumlah kartu yang terlihat mengikuti lebar layar: 3 (desktop), 2 (tablet), 1 (mobile)
function getCardsPerView() {
  if (window.innerWidth >= 992) return 3;
  if (window.innerWidth >= 768) return 2;
  return 1;
}

// Carousel kartu blog: 3 kartu per tampilan (1 di mobile), tombol prev/next,
// titik indikator, dan geser otomatis (berhenti saat kursor di atasnya).
export default function BlogCarousel() {
  const [startIndex, setStartIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [cardsPerView, setCardsPerView] = useState(getCardsPerView);
  const lastStartIndex = blogArticles.length - cardsPerView;

  const goToNext = () => setStartIndex((current) => (current >= lastStartIndex ? 0 : current + 1));
  const goToPrevious = () => setStartIndex((current) => (current <= 0 ? lastStartIndex : current - 1));

  useEffect(() => {
    const onResize = () => {
      setCardsPerView(getCardsPerView());
      setStartIndex(0);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(goToNext, AUTO_SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPaused, lastStartIndex]);

  return (
    <div
      className="blog-carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <button className="carousel-arrow carousel-arrow-left" onClick={goToPrevious} aria-label="Artikel sebelumnya">
        <i className="fa-solid fa-angle-left" />
      </button>

      <div className="blog-carousel-window">
        <div
          className="blog-carousel-track"
          style={{
            "--cards-per-view": cardsPerView,
            transform: `translateX(calc(-${startIndex} * (100% + var(--card-gap)) / ${cardsPerView}))`,
          }}
        >
          {blogArticles.map((article) => (
            <div className="blog-carousel-slide" key={article.title}>
              <BlogCard article={article} />
            </div>
          ))}
        </div>
      </div>

      <button className="carousel-arrow carousel-arrow-right" onClick={goToNext} aria-label="Artikel berikutnya">
        <i className="fa-solid fa-angle-right" />
      </button>

      <div className="dots dark">
        {Array.from({ length: lastStartIndex + 1 }).map((_, index) => (
          <button
            key={index}
            className={index === startIndex ? "on" : ""}
            onClick={() => setStartIndex(index)}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
