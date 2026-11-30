import { Link, Outlet } from 'react-router'
import './Layout.css'

export default function Layout() {
  return (
    <div className="site-layout">
      <header className="site-header" lang="uk">
        <div className="logo">Commerce-241</div>

        <div className="search">
          <input type="search" placeholder="Пошук товарів" aria-label="Пошук товарів" />
        </div>

        <nav aria-label="Основна навігація">
          <Link className="nav-link" to="/">
            Головна
          </Link>
          <Link className="nav-link" to="/about">
            Про нас
          </Link>
          <Link className="nav-link" to="/contact">
            Контакти
          </Link>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
      <footer className="site-footer" lang="uk">
        <nav aria-label="Навігація в підвалі">
          <Link to="/">Головна</Link>
          <Link to="/about">Про нас</Link>
          <Link to="/contact">Контакти</Link>
        </nav>
        <div>© ITSTEP 2026</div>
      </footer>
    </div>
  )
}
