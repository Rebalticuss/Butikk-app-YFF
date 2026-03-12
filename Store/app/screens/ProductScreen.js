import React, { useContext } from "react";
import { View, Text, Image, Button, StyleSheet } from "react-native";
import { CartContext } from "../context/CartContext";

export default function ProductScreen({ route }) {
  const { product } = route.params;
  const { addToCart } = useContext(CartContext);

  return (
    <View style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text style={styles.title}>{product.name}</Text>
      <Text style={styles.price}>{product.price} kr</Text>
      <Text style={styles.desc}>Beskrivelse av produktet.</Text>
      <Button title="Legg i handlekurv" onPress={() => addToCart(product)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", padding: 20 },
  image: { width: 200, height: 200, borderRadius: 10, marginBottom: 10 },
  title: { fontSize: 22, fontWeight: "bold" },
  price: { fontSize: 18, marginBottom: 10 },
  desc: { textAlign: "center", marginVertical: 10 },
});
