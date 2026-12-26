import { addBook } from "@/api/bookApi";
import { BookForm } from "@/components/BookForm";

export default function AddBookScreen() {
  return <BookForm onSave={addBook} />;
}
