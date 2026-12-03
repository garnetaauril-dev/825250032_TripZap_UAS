import PageBanner from "../components/PageBanner.jsx";
import Reveal from "../components/Reveal.jsx";
import YachtCard from "../components/pages/YachtCard.jsx";
import { yachtListings } from "../data/data.js";

export default function OurYachts() {
  return (
    <>
      <PageBanner title="Our Yachts" />
      <section className="section bg-blue-soft">
        <div className="container">
          <div className="row gy-4">
            {yachtListings.map((yacht, index) => (
              <Reveal key={yacht.name} delay={(index % 3) * 100} className="col-lg-4 col-md-6">
                <YachtCard yacht={yacht} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
