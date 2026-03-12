import React, { useState, useContext } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, Modal, StyleSheet } from "react-native";
import { Card, Button } from "react-native-paper";
import { CartContext } from "../context/CartContext";

const products = {
  Treningsutstyr: [
    { id: "t1", name: "Manual 10kg", price: 299, image: "https://productimages.biltema.com/v1/image/imagebyfilename/14-7002_xl_1.jpg" },
    { id: "t2", name: "Yogamatte", price: 199, image: "https://03.cdn37.se/Ww/images/2.2069930/kraftmark-yogamatte-lillarosa-yoga-matte.jpeg" },
    { id: "t3", name: "Hoppetau", price: 99, image: "https://productimages.biltema.com/v1/Image/product/xlarge/2000049784/2" },
  ],
  Turutstyr: [
    { id: "u1", name: "Tursekk 40L", price: 499, image: "https://rab.equipment/media/catalog/product/m/u/muon_40_pewter_graphene_qap_49_peg-_2_.jpg?optimize=medium&fit=bounds&height=&width=" },
    { id: "u2", name: "Termos", price: 249, image: "https://www.jollyroom.no/storage/2755932A3C2D8C34A2DA6F7DBD255ECB53D8FE68DFFE1E7F5DE95F54D86F89A7/41b78ae5abb94a8ea6834d9fd4cd0b95/487-650-0-jpg.Jpeg/media/b31899597e1243ebb7b6c2936eefa4d7/6522-1252_1.jpeg" },
  ],
  Solbriller: [
    { id: "s1", name: "Sportbriller", price: 799, image: "https://fanwear.no/cdn/shop/products/sportsbriller_grande.jpg?v=1630597321" },
    { id: "s2", name: "Casual-briller", price: 599, image: "https://hannepalandet.no/wp-content/uploads/2024/02/CasualSun-L_clear_jade_1_e54c6ac8-d01f-4bd3-a51f-590b0fedc8aa.webp" },
  ],
};

export default function CategoryScreen({ route, navigation }) {
  const { category } = route.params;
  const items = products[category];
  const { addToCart } = useContext(CartContext);
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <Text style={styles.title}>{category}</Text>

      <FlatList
        data={items}
        numColumns={2}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={{ justifyContent: "space-between", marginBottom: 10 }}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <TouchableOpacity onPress={() => setSelectedImage(item.image)}>
              <Image source={{ uri: item.image }} style={styles.image} />
            </TouchableOpacity>
            <Card.Content>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>{item.price} kr</Text>
            </Card.Content>
            <Card.Actions>
              <Button mode="contained" onPress={() => addToCart(item)}>
                Legg i handlekurv
              </Button>
            </Card.Actions>
          </Card>
        )}
      />

      <Modal visible={!!selectedImage} transparent animationType="fade">
        <TouchableOpacity
          style={styles.modal}
          onPress={() => setSelectedImage(null)}
          activeOpacity={1}
        >
          <Image source={{ uri: selectedImage }} style={styles.largeImage} />
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: "bold", marginVertical: 10 },
  card: { width: "48%", borderRadius: 10, elevation: 3 },
  image: { width: "100%", height: 120, borderTopLeftRadius: 10, borderTopRightRadius: 10 },
  name: { fontSize: 16, fontWeight: "bold", marginTop: 5 },
  price: { fontSize: 14, color: "#555", marginBottom: 5 },
  modal: { flex: 1, backgroundColor: "rgba(0,0,0,0.8)", justifyContent: "center", alignItems: "center" },
  largeImage: { width: 300, height: 300, borderRadius: 10 },
});
