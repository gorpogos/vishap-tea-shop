import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { teas } from '../data/teas';
import { useCartStore } from '../store/cartStore';
import './Product.css';

export default function Product() {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const addItem = useCartStore((s) => s.addItem);

  const tea = teas.find((t) => t.id === id);

  if (!tea) {
    return (
      <div className="product-notfound container">
        <p>Tea not found.</p>
        <Link to="/shop" className="btn btn-primary">{t('product.back')}</Link>
      </div>
    );
  }

  return (
    <div className="product">
      <div className="container">
        <Link to="/shop" className="product__back">← {t('product.back')}</Link>

        <div className="product__inner">
          <div className="product__img-wrap">
            <img src={tea.image} alt={tea.name[lang]} className="product__img" />
          </div>

          <div className="product__info">
            <span className="product__type">{t(`shop.filter_${tea.type}`)}</span>
            <h1 className="product__name">{tea.name[lang]}</h1>
            <p className="product__price">{tea.price.toLocaleString()} AMD</p>
            <p className="product__description">{tea.description[lang]}</p>

            <div className="product__meta">
              <div className="product__meta-row">
                <span className="product__meta-label">{t('product.origin')}</span>
                <span className="product__meta-value">{tea.origin[lang]}</span>
              </div>
              <div className="product__meta-row">
                <span className="product__meta-label">{t('product.weight')}</span>
                <span className="product__meta-value">{tea.weight}</span>
              </div>
              <div className="product__meta-row">
                <span className="product__meta-label">{t('product.type')}</span>
                <span className="product__meta-value">{t(`shop.filter_${tea.type}`)}</span>
              </div>
            </div>

            <button className="btn btn-primary product__cta" onClick={() => addItem(tea)}>
              {t('product.add_to_cart')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
