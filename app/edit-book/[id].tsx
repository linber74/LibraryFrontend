import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Book } from "../../types/Book";
import { getBookById, updateBook } from "@/api/bookApi";
import { ScrollView, Text } from "react-native";
import { BookForm } from "@/components/BookForm";

export default function EditBookScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (!id) {
      setError("ID saknas");
      setLoading(false);
      return;
    }
    getBookById(id)
      .then((data) => {
        setBook(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.response) {
          if (err.response.status === 404) {
            setError("Hittades inte");
          } else {
            setError("Något gick fel (" + err.response.status + ")");
          }
        } else {
          setError("Kunde inte nå servern - kontrollera din anslutning");
        }
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <Text>Laddar...</Text>;
  }

  if (!id || error !== "" || book === null) {
    return <Text>{error}</Text>;
  }

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic">
      <BookForm
        initialData={book}
        onSave={(bookRequest, allowDuplicate) =>
          updateBook(id, bookRequest, allowDuplicate)
        }
        onSaved={() => router.back()}
      />
    </ScrollView>
  );
}
