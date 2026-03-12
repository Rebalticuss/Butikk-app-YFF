import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

const categories = ["Treningsutstyr", "Turutstyr", "Solbriller"];

export default function StartScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛍️ Velkommen til ShopApp</Text>
      <Text style={styles.subtitle}>Velg en kategori:</Text>

      {categories.map((cat) => (
        <View key={cat} style={{ marginVertical: 8 }}>
          <Button
            title={cat}
            onPress={() => navigation.navigate("Category", { category: cat })}
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 20 },
  subtitle: { fontSize: 18, marginBottom: 15 },
});
