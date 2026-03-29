import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { teas } from '../data/teas';
import { useCartStore } from '../store/cartStore';
import './Home.css';

export default function Home() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const addItem = useCartStore((s) => s.addItem);
  const featured = teas.filter((tea) => tea.featured);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__content">
            <p className="hero__eyebrow">Vishap Tea Shop</p>
            <h1 className="hero__title">{t('home.hero_title')}</h1>
            <p className="hero__subtitle">{t('home.hero_subtitle')}</p>
            <Link to="/shop" className="btn btn-primary hero__cta">{t('home.hero_cta')}</Link>
          </div>
          <div className="hero__visual">
            <img src="/logo.png" alt="Vishap" className="hero__logo" />
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="featured">
        <div className="container">
          <h2 className="featured__title">{t('home.featured_title')}</h2>
          <div className="featured__grid">
            {featured.map((tea) => (
              <div key={tea.id} className="tea-card">
                <Link to={`/shop/${tea.id}`} className="tea-card__img-wrap">
                  <img src={tea.image} alt={tea.name[lang]} className="tea-card__img" />
                </Link>
                <div className="tea-card__body">
                  <span className="tea-card__type">{t(`shop.filter_${tea.type}`)}</span>
                  <Link to={`/shop/${tea.id}`}>
                    <h3 className="tea-card__name">{tea.name[lang]}</h3>
                  </Link>
                  <p className="tea-card__desc">{tea.shortDesc[lang]}</p>
                  <div className="tea-card__footer">
                    <span className="tea-card__price">{tea.price.toLocaleString()} AMD</span>
                    <button className="btn btn-outline tea-card__btn" onClick={() => addItem(tea)}>
                      {t('shop.add_to_cart')}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="featured__more">
            <Link to="/shop" className="btn btn-ghost">{t('home.hero_cta')} →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
