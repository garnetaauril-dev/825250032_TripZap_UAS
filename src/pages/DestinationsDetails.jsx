import PageBanner from "../components/PageBanner.jsx";
import Pic from "../components/Pic.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { seasons, yachtSpecification } from "../data/data.js";

export default function DestinationsDetails() {
  return (
    <>
      <PageBanner title="Destinations Details" />
      <section className="section bg-blue-soft">
        <div className="container">
          <Reveal>
            <SectionTitle script="Book Today" title="Yacht & Boats For All Seasons" />
          </Reveal>

          <div className="row gy-4">
            {seasons.map((season, index) => (
              <Reveal key={season.name} delay={(index % 2) * 120} className="col-lg-6">
                <article className="detail-card">
                  <div className="detail-card-image">
                    <Pic name={season.img} alt={season.name} />
                  </div>
                  <div className="detail-card-body">
                    <div className="detail-card-meta">
                      <small>{season.place}</small>
                      <span>
                        <i className="fa-solid fa-star" /> 4.5/5
                      </span>
                    </div>
                    <h5>{season.name}</h5>
                    <p>{yachtSpecification}</p>
                    <strong>${season.price} / week</strong>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
