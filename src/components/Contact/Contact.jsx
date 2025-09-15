import { FaUser, FaPhone, FaTrash } from 'react-icons/fa';
import { useDispatch } from 'react-redux';
import { deleteContact } from '../../redux/contactsOps';
import css from './Contact.module.css';

export default function Contact({ contact }) {
  const dispatch = useDispatch();
  const { id, name, number } = contact;

  return (
    <div className={css.contact}>
      <p className={css.userInfo}>
        <FaUser /> {name}
      </p>
      <p className={css.userInfo}>
        <FaPhone /> {number}
      </p>
      <button
        className={css.button}
        onClick={() => dispatch(deleteContact(id))}
      >
        <FaTrash /> Delete
      </button>
    </div>
  );
}
