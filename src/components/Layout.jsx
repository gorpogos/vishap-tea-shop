import { Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from './Navbar';
import './Layout.css';

export default function Layout() {
  const { t } = useTranslation();
  return (
    <div className="layout">
      <Navbar />
      <main className="layout__main">
        <Outlet />
      </main>
      <footer className="footer">
        <div className="container footer__inner">
          <span className="footer__brand">Vishap Tea Shop</span>
          <span className="footer__copy">© {new Date().getFullYear()} {t('footer.rights')}</span>
        </div>
      </footer>
    </div>
  );
}
