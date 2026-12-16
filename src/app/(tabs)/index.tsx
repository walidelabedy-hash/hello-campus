
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { activites } from "../../data/activites";

export default function Accueil() {
  const router = useRouter();

  const places = activites.reduce((total, a) => total + a.placesRestantes, 0);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titre}>CampusActivités</Text>

      <Text style={styles.statistiques}>
        {activites.length} activités — {places} places
      </Text>

      <Pressable style={styles.bouton} onPress={() => router.push("/(tabs)/activites" as any)}>
        <Text style={styles.texteBouton}>Toutes les activités</Text>
      </Pressable>

      <Pressable
        style={styles.bouton}
        onPress={() => router.push("/(tabs)/activites?categorie=atelier&disponibles=1" as any)}
      >
        <Text style={styles.texteBouton}>Ateliers disponibles</Text>
      </Pressable>

      {activites.map((a) => (
        <Pressable
          key={a.id}
          style={styles.carte}
          onPress={() => router.push(("/activites/" + a.id) as any)}
        >
          <Text style={styles.nom}>{a.titre}</Text>
          <Text style={styles.info}>
            {a.placesRestantes === 0
              ? "Complet"
              : a.placesRestantes + " places restantes"}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f4f7fc", padding: 16 },
  titre: { backgroundColor: "#073b83", color: "white", fontSize: 23, fontWeight: "bold", textAlign: "center", padding: 14, borderRadius: 12, marginBottom: 15 },
  statistiques: { fontSize: 18, fontWeight: "bold", color: "#073b83", textAlign: "center", marginBottom: 15 },
  bouton: { backgroundColor: "#073b83", padding: 14, borderRadius: 10, marginBottom: 12 },
  texteBouton: { color: "white", fontWeight: "bold", textAlign: "center", fontSize: 16 },
  carte: { backgroundColor: "#ffffff", borderWidth: 1, borderColor: "#d5dfed", borderRadius: 14, padding: 18, marginBottom: 12, alignItems: "center" },
  nom: { fontSize: 18, fontWeight: "bold", color: "#073b83", marginBottom: 6 },
  info: { fontSize: 15, color: "#444444" },
});
