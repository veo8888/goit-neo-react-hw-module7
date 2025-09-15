import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { addContact } from '../../redux/contactsOps';
import { selectContacts, selectError } from '../../redux/contactsSlice';
import ErrorBanner from '../ErrorBanner/ErrorBanner';
import css from './ContactForm.module.css';

const ContactSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, 'Must be at least 3 characters')
    .max(50, 'Must be at most 50 characters')
    .required('Required'),
  number: Yup.string()
    .min(3, 'Must be at least 3 characters')
    .max(50, 'Must be at most 50 characters')
    .required('Required'),
});

const normalizeName = str => str.trim().replace(/\s+/g, ' ').toLowerCase();

export default function ContactForm() {
  const error = useSelector(selectError);
  const dispatch = useDispatch();
  const existingContacts = useSelector(selectContacts);

  const handleSubmit = (values, { resetForm, setStatus }) => {
    const { name, number } = values;

    const isDuplicate = existingContacts.some(
      c => normalizeName(c.name) === normalizeName(name)
    );

    if (isDuplicate) {
      setStatus('This name already exists');
      return;
    }

    dispatch(
      addContact({
        name: name.trim().replace(/\s+/g, ' '),
        number: number.trim(),
      })
    );

    resetForm();
    setStatus(null);
  };

  return (
    <Formik
      initialValues={{ name: '', number: '' }}
      validationSchema={ContactSchema}
      onSubmit={handleSubmit}
    >
      {({ status }) => (
        <Form className={css.form}>
          <label className={css.label}>
            Name
            <Field className={css.input} type="text" name="name" />
            <ErrorMessage className={css.error} component="div" name="name" />
          </label>

          <label className={css.label}>
            Number
            <Field className={css.input} type="text" name="number" />
            <ErrorMessage className={css.error} component="div" name="number" />
          </label>

          {status && <div className={css.error}>{status}</div>}

          <button type="submit" className={css.button}>
            Add contact
          </button>
          {error && <ErrorBanner message={`Ошибка при добавлении: ${error}`} />}
        </Form>
      )}
    </Formik>
  );
}
