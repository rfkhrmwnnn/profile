import { experience } from "../lib/portfolio";
export default function Experience() {
  return (
    <>
      <section className="blockSection">
        <h2>Pengalaman</h2>
        {experience.map(([period, role, text]) => (
          <article className="job" key={role}>
            <div className="kicker">{period}</div>
            <div>
              <h3>{role}</h3>
              <p>{text}</p>
            </div>
          </article>
        ))}
      </section>
      <section className="research">
        <div className="kicker">Riset skripsi · STMIK IKMI Cirebon</div>
        <h2>Prediksi risiko akademik mahasiswa</h2>
        <p>
          Faktor apa yang paling berperan dalam prediksi risiko akademik seorang
          mahasiswa? Saya menggunakan ANOVA untuk memilih fitur, Random Forest
          untuk membuat prediksi, dan SHAP untuk menjelaskan kontribusi setiap
          fitur pada hasil prediksi.
        </p>
      </section>
    </>
  );
}
