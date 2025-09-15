import css from './ErrorBanner.module.css';

export default function ErrorBanner({ message }) {
  return <div className={css.banner}>{message}</div>;
}
