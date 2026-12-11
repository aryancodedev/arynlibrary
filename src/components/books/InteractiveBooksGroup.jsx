import { BOOKS_DATA } from '../../data/booksData';
import { InteractiveBook } from './InteractiveBook';

export function InteractiveBooksGroup() {
  return (
    <group>
      {BOOKS_DATA.map((book) => (
        <InteractiveBook key={book.id} book={book} />
      ))}
    </group>
  );
}
