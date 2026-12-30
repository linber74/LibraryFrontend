import { deleteBook, getBookById } from "../../api/bookApi";
import {
  Href,
  useLocalSearchParams,
  useRouter,
  useFocusEffect,
} from "expo-router";
import { useState, useCallback } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Book } from "../../types/Book";
import { formatSeries } from "@/utils/formatSeries";

export default function ItemDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const rawId = Array.isArray(params.id) ? params.id[0] : params.id;
  const id = rawId === undefined || rawId.trim() === "" ? null : rawId;

  const [item, setItem] = useState<Book | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  function handleDelete() {
    if (id === null) return;
    setDeleting(true);
    deleteBook(id)
      .then(() => router.back())
      .catch(() => {
        setError("Kunde inte radera boken");
        setDeleting(false);
      });
  }

  function handleEdit() {
    if (id === null) return;
    router.push(("/edit-book/" + id) as Href);
  }

  useFocusEffect(
    useCallback(() => {
      if (id === null) {
        setLoading(false);
        return;
      }

      getBookById(id)
        .then((result) => {
          setItem(result);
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
    }, [id]),
  );

  if (id === null) {
    return <Text>Ogiltigt id</Text>;
  } else if (error != null) {
    return <Text>Något gick fel: {error}</Text>;
  } else if (loading) {
    return <Text>Laddar...</Text>;
  } else if (item === null) {
    return <Text>Hittades inte</Text>;
  }
  return renderBookDetails(
    item,
    confirmingDelete,
    setConfirmingDelete,
    handleDelete,
    deleting,
    handleEdit,
  );
}

function renderBookDetails(
  item: Book,
  confirmingDelete: boolean,
  setConfirmingDelete: (value: boolean) => void,
  onDelete: () => void,
  deleting: boolean,
  onEdit: () => void,
) {
  const series = formatSeries(item.seriesName, item.seriesPartNumber);
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ padding: 16 }}
    >
      <Text>{item.title}</Text>
      <Text>Författare: {item.author.join(", ")}</Text>
      <Text>Genre: {item.genre.join(", ")}</Text>
      <Text>Språk: {item.language}</Text>
      <Text>Format: {item.bookFormat}</Text>
      {item.fanficType != null && <Text>Typ: {item.fanficType}</Text>}
      {item.fandom != null && item.fandom.length != 0 && (
        <Text>Fandom: {item.fandom.join(", ")}</Text>
      )}
      {series !== "" && <Text>Serie: {series}</Text>}
      {item.universeName != null && <Text>Universe: {item.universeName}</Text>}
      {item.synopsis != null && <Text>Synopsis: {item.synopsis}</Text>}
      <Pressable onPress={onEdit}>
        <Text>Redigera</Text>
      </Pressable>
      {confirmingDelete ? (
        <View>
          <Text>Radera "{item.title}"? Det går inte att ångra.</Text>
          <Pressable onPress={onDelete} disabled={deleting}>
            <Text>{deleting ? "Raderar.." : "Ja, radera"}</Text>
          </Pressable>
          <Pressable
            onPress={() => setConfirmingDelete(false)}
            disabled={deleting}
          >
            <Text>Avbryt</Text>
          </Pressable>
        </View>
      ) : (
        <Pressable onPress={() => setConfirmingDelete(true)}>
          <Text>Radera bok</Text>
        </Pressable>
      )}
    </ScrollView>
  );
}
