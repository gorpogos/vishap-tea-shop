import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { teas, teaTypes } from '../data/teas';
import { useCartStore } from '../store/cartStore';
import './Shop.css';

export default function Shop() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const addItem = useCartStore((s) => s.addItem);
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = activeFilter === 'all' ? teas : teas.filter((t) => t.type === activeFilter);

  return (
    <div className="shop">
      <div className="container">
        <div className="shop__header">
          <h1 className="shop__title">{t('shop.title')}</h1>

          <div className="shop__filters">
            <button
              className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              {t('shop.filter_all')}
            </button>
            {teaTypes.map((type) => (
              <button
                key={type}
                className={`filter-btn ${activeFilter === type ? 'active' : ''}`}
                onClick={() => setActiveFilter(type)}
              >
                {t(`shop.filter_${type}`)}
              </button>
            ))}
          </div>
        </div>

        <div className="shop__grid">
          {filtered.map((tea) => (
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
      </div>
    </div>
  );
}
