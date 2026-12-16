
import { View, Text, StyleSheet, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { Activite } from "../data/activites";

type Props = {
  activite: Activite;
};

export default function CarteActivite({ activite }: Props) {
  const router = useRouter();
  const complet = activite.placesRestantes === 0;

  return (
    <Pressable
      style={styles.carte}
      onPress={() => router.push(("/activites/" + activite.id) as any)}
    >
      <Text style={styles.titre}>{activite.titre}</Text>
      <Text style={styles.categorie}>Catégorie : {activite.categorie}</Text>
      <Text style={styles.places}>Places restantes : {activite.placesRestantes}</Text>
      <Text style={complet ? styles.complet : styles.disponible}>
        {complet ? "Complet" : "Disponible"}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  carte: { backgroundColor: "white", padding: 16, marginBottom: 12, borderRadius: 12, borderWidth: 1, borderColor: "#dddddd" },
  titre: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  categorie: { fontSize: 14, color: "#666666", marginBottom: 6 },
  places: { fontSize: 15, marginBottom: 10 },
  disponible: { color: "green", fontWeight: "bold" },
  complet: { color: "red", fontWeight: "bold" },
});
