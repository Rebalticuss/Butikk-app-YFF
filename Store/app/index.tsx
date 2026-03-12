import React, { useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Animated } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { CartProvider, CartContext } from "./context/CartContext";
import { Ionicons } from "@expo/vector-icons";
import LinearGradient from "react-native-linear-gradient";

import StartScreen from "./screens/StartScreen";
import CategoryScreen from "./screens/CategoryScreen";
import ProductScreen from "./screens/ProductScreen";
import CartScreen from "./screens/CartScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <LinearGradient
          colors={["#6a11cb", "#2575fc"]} // Purple to blue gradient
          style={{ flex: 1 }}
        >
          <Stack.Navigator
            screenOptions={({ navigation }) => ({
              headerRight: () => <CartButton navigation={navigation} />,
              headerStyle: { backgroundColor: "transparent" }, // Transparent header
              headerTintColor: "#fff", // White text/icons for contrast
              headerTitleStyle: { fontWeight: "bold" },
            })}
          >
            <Stack.Screen name="Home" component={StartScreen} options={{ title: "ShopApp" }} />
            <Stack.Screen name="Category" component={CategoryScreen} options={{ title: "Kategori" }} />
            <Stack.Screen name="Product" component={ProductScreen} options={{ title: "Produkt" }} />
            <Stack.Screen name="Cart" component={CartScreen} options={{ title: "Handlekurv" }} />
          </Stack.Navigator>
        </LinearGradient>
      </NavigationContainer>
    </CartProvider>
  );
}

// 🔹 Animated Cart Button with updated icon color for contrast
function CartButton({ navigation }: { navigation: any }) {
  const { cart } = React.useContext(CartContext);
  const count = cart.reduce((sum: number, item: { qty: number }) => sum + item.qty, 0);

  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (count > 0) {
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 1.4,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.spring(scale, {
          toValue: 1,
          friction: 3,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [count]);

  return (
    <TouchableOpacity style={{ marginRight: 15 }} onPress={() => navigation.navigate("Cart")}>
      <Animated.View style={{ transform: [{ scale }] }}>
        <Ionicons name="cart" size={28} color="#fff" />
        {count > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{count}</Text>
          </View>
        )}
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: "absolute",
    right: -6,
    top: -4,
    backgroundColor: "#ff3b30",
    borderRadius: 8,
    width: 16,
    height: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: { color: "#fff", fontSize: 10, fontWeight: "bold" },
});
