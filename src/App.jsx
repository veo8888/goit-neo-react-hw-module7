import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Header from './components/Header/Header';
import Loader from './components/Loader/Loader';
import ErrorBanner from './components/ErrorBanner/ErrorBanner';
import { selectLoading, selectError } from './redux/contactsSlice';
import { fetchContacts } from './redux/contactsOps';
import ContactForm from './components/ContactForm/ContactForm';
import SearchBox from './components/SearchBox/SearchBox';
import ContactList from './components/ContactList/ContactList';
import css from './App.module.css';

export default function App() {
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <>
      <Header />
      {loading && <Loader />}
      {error && <ErrorBanner message={`Error: ${error}`} />}

      <div className={css.layout}>
        <div className={css.sidebar}>
          <ContactForm />
          <hr />
          <SearchBox />
        </div>

        <div className={css.main} id="contact-list">
          <ContactList />
        </div>
      </div>
    </>
  );
}
