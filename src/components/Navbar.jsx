import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCartStore } from '../store/cartStore';
import './Navbar.css';

const LANGUAGES = [
  { code: 'en', label: 'EN' },
  { code: 'ru', label: 'RU' },
  { code: 'am', label: 'ԱՄ' },
];

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const items = useCartStore((s) => s.items);
  const count = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo">
          <img src="/logo.png" alt="Vishap Tea Shop" className="navbar__logo-img" />
          <span className="navbar__logo-text">Vishap</span>
        </Link>

        <nav className="navbar__links">
          <Link to="/shop" className="navbar__link">{t('nav.shop')}</Link>
        </nav>

        <div className="navbar__actions">
          <div className="navbar__lang">
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                className={`navbar__lang-btn ${i18n.language === l.code ? 'active' : ''}`}
                onClick={() => i18n.changeLanguage(l.code)}
              >
                {l.label}
              </button>
            ))}
          </div>

          <button className="navbar__cart" onClick={() => navigate('/cart')}>
            <CartIcon />
            {count > 0 && <span className="navbar__cart-count">{count}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}

function CartIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
      <line x1="3" y1="6" x2="21" y2="6"/>
      <path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>
  );
}
