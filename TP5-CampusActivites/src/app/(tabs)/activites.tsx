
import { View, Text, FlatList, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { activites } from "../../data/activites";
import CarteActivite from "../../components/CarteActivite";
export default function Activites() {
  const { categorie, disponibles } = useLocalSearchParams();
  let liste = [...activites];
  if (categorie === "atelier") {
    liste = liste.filter(a => a.categorie === "atelier");
  }
  if (disponibles === "1") {
    liste = liste.filter(a => a.placesRestantes > 0);
  }
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Nos activités</Text>
      <Text style={styles.nombre}>{liste.length} activité(s)</Text>
      <FlatList
        data={liste}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CarteActivite activite={item} />}
        ListEmptyComponent={<Text>Aucune activité trouvée.</Text>}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f4f6f8", padding: 16 },
  titre: { fontSize: 25, fontWeight: "bold", marginBottom: 5 },
  nombre: { fontSize: 14, color: "#666666", marginBottom: 18 },
});
