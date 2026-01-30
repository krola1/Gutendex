import styles from "./BookList.module.css";
import BookItem from "./BookItem.jsx";

export default function BookList({ books }) {
  if (!books) return <h1>venter....</h1>;
  return (
    <ul>
      {books.map((book) => {
        return <BookItem className={styles.booklist} key={book.id} {...book} />;
      })}
    </ul>
  );
}
