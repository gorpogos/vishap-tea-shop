import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCartStore } from '../store/cartStore';
import './Checkout.css';

// Replace these with your real bank details
const PAYMENT_INFO = {
  bank: 'Ameriabank',
  account: '1570033926910100',
  recipient: 'Vishap Tea Shop',
};

export default function Checkout() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const { items, clearCart } = useCartStore();
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', address: '', note: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    clearCart();
  };

  if (submitted) {
    return (
      <div className="checkout checkout--success">
        <div className="container">
          <div className="success-card">
            <div className="success-icon">✓</div>
            <h1 className="success-title">{t('checkout.success_title')}</h1>
            <p className="success-text">{t('checkout.success_text')}</p>

            <div className="payment-box">
              <h3 className="payment-box__title">{t('checkout.payment_details')}</h3>
              <div className="payment-box__rows">
                <div className="payment-row">
                  <span className="payment-row__label">{t('checkout.bank')}</span>
                  <span className="payment-row__value">{PAYMENT_INFO.bank}</span>
                </div>
                <div className="payment-row">
                  <span className="payment-row__label">{t('checkout.account')}</span>
                  <span className="payment-row__value payment-row__value--mono">{PAYMENT_INFO.account}</span>
                </div>
                <div className="payment-row">
                  <span className="payment-row__label">{t('checkout.recipient')}</span>
                  <span className="payment-row__value">{PAYMENT_INFO.recipient}</span>
                </div>
                <div className="payment-row">
                  <span className="payment-row__label">{t('checkout.reference')}</span>
                  <span className="payment-row__value">{form.name}</span>
                </div>
                <div className="payment-row payment-row--total">
                  <span className="payment-row__label">{t('cart.total')}</span>
                  <span className="payment-row__value">{total.toLocaleString()} AMD</span>
                </div>
              </div>
            </div>

            <Link to="/" className="btn btn-primary success-home">← Vishap</Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="checkout container" style={{ paddingTop: 60 }}>
        <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>{t('cart.empty')}</p>
        <Link to="/shop" className="btn btn-primary">{t('cart.browse')}</Link>
      </div>
    );
  }

  return (
    <div className="checkout">
      <div className="container">
        <h1 className="checkout__title">{t('checkout.title')}</h1>

        <div className="checkout__inner">
          <form className="checkout__form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">{t('checkout.name')}</label>
              <input
                className="form-input"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">{t('checkout.phone')}</label>
              <input
                className="form-input"
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">{t('checkout.address')}</label>
              <input
                className="form-input"
                type="text"
                name="address"
                value={form.address}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">{t('checkout.note')}</label>
              <textarea
                className="form-input form-textarea"
                name="note"
                value={form.note}
                onChange={handleChange}
                rows={3}
              />
            </div>
            <button type="submit" className="btn btn-primary checkout__submit">
              {t('checkout.submit')}
            </button>
          </form>

          <div className="checkout__order-summary">
            {items.map((item) => (
              <div key={item.id} className="order-line">
                <span className="order-line__name">{item.name[lang]} × {item.qty}</span>
                <span className="order-line__price">{(item.price * item.qty).toLocaleString()} AMD</span>
              </div>
            ))}
            <div className="order-total">
              <span>{t('cart.total')}</span>
              <span>{total.toLocaleString()} AMD</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
