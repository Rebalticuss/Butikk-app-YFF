import React, { useContext } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { Button, Card } from "react-native-paper";
import { CartContext } from "../context/CartContext";

export default function CartScreen() {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛒 Handlekurv</Text>

      {cart.length === 0 ? (
        <Text>Handlekurven er tom</Text>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Card style={styles.card}>
                <Card.Content style={styles.cardContent}>
                  <Text>{item.name} (x{item.qty})</Text>
                  <Text>{item.price * item.qty} kr</Text>
                </Card.Content>
                <Card.Actions>
                  <Button mode="contained" color="#c00" onPress={() => removeFromCart(item.id)}>
                    Fjern
                  </Button>
                </Card.Actions>
              </Card>
            )}
          />
          <Text style={styles.total}>Totalt: {total} kr</Text>
          <Button mode="contained" color="#444" onPress={clearCart}>
            Tøm handlekurv
          </Button>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  card: { marginVertical: 6 },
  cardContent: { flexDirection: "row", justifyContent: "space-between" },
  total: { fontSize: 18, fontWeight: "bold", marginVertical: 10 },
});
