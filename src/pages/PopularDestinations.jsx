import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner.jsx";
import Pic from "../components/Pic.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { destinations } from "../data/data.js";

// Grid galeri asimetris memakai kelas .popular-* (terpisah dari .dest-* milik Home)
const layoutClassByName = {
  Switzerland: "popular-large",
  "United Kingdom": "popular-tall",
  Bangladesh: "popular-small",
  "Middle East": "popular-side-tall",
  Thailand: "popular-bottom-first",
  Singapore: "popular-bottom-second",
  "Dubai Desert": "popular-bottom-third",
};

export default function PopularDestinations() {
  return (
    <>
      <PageBanner title="Popular Destinations" />
      <section className="section bg-grey">
        <div className="container">
          <Reveal>
            <SectionTitle script="Places To Go" title="The Perfect Destinations" />
          </Reveal>

          <div className="popular-grid">
            {destinations.map((destination, index) => (
              <Reveal
                key={destination.name}
                delay={index * 80}
                className={`popular-item ${layoutClassByName[destination.name]}`}
              >
                <div className="popular-card">
                  <Pic name={destination.img} alt={destination.name} />
                  <h5>{destination.name}</h5>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="text-center mt-5">
            <Link to="/destinations-details" className="btn-outline-blue">
              All Destinations
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
