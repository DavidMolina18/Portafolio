import { useTranslation } from "react-i18next";
import "../styles/hero.css";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="hero">
      <div className="hero_content">

        <h1 className="hero_title">
          {t("hero.name")}
        </h1>

        <h2 className="hero_subtitle">
          {t("hero.role")}
        </h2>

        <p className="hero_description">
          {t("hero.description")}
        </p>

     

      </div>
    </section>
  );
}
