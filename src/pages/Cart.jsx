import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCartStore } from '../store/cartStore';
import './Cart.css';

export default function Cart() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const navigate = useNavigate();
  const { items, removeItem, updateQty } = useCartStore();
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  if (items.length === 0) {
    return (
      <div className="cart cart--empty">
        <div className="container">
          <h1 className="cart__title">{t('cart.title')}</h1>
          <p className="cart__empty-text">{t('cart.empty')}</p>
          <Link to="/shop" className="btn btn-primary">{t('cart.browse')}</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="container">
        <h1 className="cart__title">{t('cart.title')}</h1>

        <div className="cart__inner">
          <div className="cart__items">
            {items.map((item) => (
              <div key={item.id} className="cart-item">
                <Link to={`/shop/${item.id}`} className="cart-item__img-wrap">
                  <img src={item.image} alt={item.name[lang]} className="cart-item__img" />
                </Link>
                <div className="cart-item__info">
                  <Link to={`/shop/${item.id}`} className="cart-item__name">{item.name[lang]}</Link>
                  <span className="cart-item__price">{item.price.toLocaleString()} AMD</span>
                </div>
                <div className="cart-item__controls">
                  <button className="qty-btn" onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                  <span className="qty-value">{item.qty}</span>
                  <button className="qty-btn" onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                </div>
                <span className="cart-item__subtotal">{(item.price * item.qty).toLocaleString()} AMD</span>
                <button className="cart-item__remove" onClick={() => removeItem(item.id)} title={t('cart.remove')}>
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="cart__summary">
            <div className="cart__summary-row">
              <span>{t('cart.total')}</span>
              <span className="cart__total">{total.toLocaleString()} AMD</span>
            </div>
            <button className="btn btn-primary cart__checkout" onClick={() => navigate('/checkout')}>
              {t('cart.checkout')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
