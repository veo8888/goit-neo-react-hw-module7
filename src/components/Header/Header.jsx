import clsx from 'clsx';
import css from './Header.module.css';

export default function Header({ theme }) {
  const scrollToTop = e => {
    e.preventDefault();
    if (window.innerWidth <= 768) {
      // 📱scroll the whole page
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // 🖥 desktop: scroll only the right column
      const list = document.getElementById('contact-list');
      list?.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  return (
    <header
      className={clsx(css.header, theme === 'dark' ? css.dark : css.light)}
    >
      <div className={css.container}>
        <nav>
          <a className={css.titlePhon} href="#" onClick={scrollToTop}>
            Phonebook
          </a>
        </nav>
      </div>
    </header>
  );
}
