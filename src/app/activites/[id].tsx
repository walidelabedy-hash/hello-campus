
import { View, Text, Button, StyleSheet } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { activites } from "../../data/activites";

export default function DetailActivite() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const activite = activites.find(a => a.id === id);

  if (!activite) {
    return (
      <View style={styles.container}>
        <Text style={styles.titre}>Activité introuvable</Text>
        <Button title="Retour" onPress={() => router.replace("/(tabs)/activites" as any)} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>{activite.titre}</Text>
      <Text>Catégorie : {activite.categorie}</Text>
      <Text>Lieu : {activite.lieu}</Text>
      <Text>Description : {activite.description}</Text>
      <Text>Capacité : {activite.capacite}</Text>
      <Text>Inscrits : {activite.inscrits}</Text>
      <Text>Places restantes : {activite.placesRestantes}</Text>

      <Button
        title="Retour"
        onPress={() => {
          if (router.canGoBack()) {
            router.back();
          } else {
            router.replace("/(tabs)/activites" as any);
          }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "white", gap: 12 },
  titre: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
});
