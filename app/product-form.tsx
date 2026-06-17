import { useEffect, useState } from "react";
import {
  Alert,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import { useProducts } from "@/context/products-context";

export default function ProductFormScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { items, addProduct, updateProduct } = useProducts();

  const existingProduct = items.find((item) => item.id === id);
  const isEditing = Boolean(existingProduct);

  const [form, setForm] = useState({
    title: "",
    category: "",
    price: "",
    distance: "",
  });

  useEffect(() => {
    if (existingProduct) {
      setForm({
        title: existingProduct.title,
        category: existingProduct.category,
        price: String(existingProduct.price),
        distance: String(existingProduct.distance),
      });
    }
  }, [existingProduct]);

  const handleSave = () => {
    if (!form.title.trim() || !form.category.trim()) {
      Alert.alert("Missing info", "Title and category are required.");
      return;
    }

    const price = Number(form.price);
    const distance = Number(form.distance);

    if (!Number.isFinite(price) || price < 0) {
      Alert.alert("Invalid price", "Please enter a valid price.");
      return;
    }

    if (!Number.isFinite(distance) || distance < 0) {
      Alert.alert("Invalid distance", "Please enter a valid distance in km.");
      return;
    }

    if (existingProduct) {
      updateProduct(existingProduct.id, {
        title: form.title.trim(),
        category: form.category.trim(),
        price,
        distance,
      });
    } else {
      addProduct({
        title: form.title.trim(),
        category: form.category.trim(),
        price,
        distance,
      });
    }

    router.back();
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: "#f8f9fe" }}
      edges={["top", "left", "right", "bottom"]}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          backgroundColor: "#f8f9fe",
          padding: 20,
        }}
      >
        <View style={{ marginBottom: 18 }}>
          <Text style={{ fontSize: 24, fontWeight: "800", color: "#191c1f" }}>
            {isEditing ? "Update product" : "Add a product"}
          </Text>
          <Text style={{ color: "#414754", marginTop: 4, fontSize: 13 }}>
            Fill in the details and publish your listing in a few taps.
          </Text>
        </View>

        <View
          style={{
            backgroundColor: "white",
            borderRadius: 18,
            padding: 14,
            marginBottom: 14,
            shadowColor: "#000",
            shadowOpacity: 0.05,
            shadowRadius: 10,
            elevation: 2,
          }}
        >
          <Text
            style={{ color: "#111827", fontWeight: "700", marginBottom: 6 }}
          >
            Title
          </Text>
          <TextInput
            placeholder="e.g. iPhone 14"
            value={form.title}
            onChangeText={(text) =>
              setForm((prev) => ({ ...prev, title: text }))
            }
            style={{
              borderWidth: 1,
              borderColor: "#e5e7eb",
              borderRadius: 12,
              paddingHorizontal: 12,
              paddingVertical: 10,
              backgroundColor: "#f9fafb",
              marginBottom: 10,
            }}
          />

          <Text
            style={{ color: "#111827", fontWeight: "700", marginBottom: 6 }}
          >
            Category
          </Text>
          <TextInput
            placeholder="e.g. Electronics"
            value={form.category}
            onChangeText={(text) =>
              setForm((prev) => ({ ...prev, category: text }))
            }
            style={{
              borderWidth: 1,
              borderColor: "#e5e7eb",
              borderRadius: 12,
              paddingHorizontal: 12,
              paddingVertical: 10,
              backgroundColor: "#f9fafb",
              marginBottom: 10,
            }}
          />

          <Text
            style={{ color: "#111827", fontWeight: "700", marginBottom: 6 }}
          >
            Price (DH)
          </Text>
          <TextInput
            placeholder="7000"
            value={form.price}
            onChangeText={(text) =>
              setForm((prev) => ({ ...prev, price: text }))
            }
            keyboardType="numeric"
            style={{
              borderWidth: 1,
              borderColor: "#e5e7eb",
              borderRadius: 12,
              paddingHorizontal: 12,
              paddingVertical: 10,
              backgroundColor: "#f9fafb",
              marginBottom: 10,
            }}
          />

          <Text
            style={{ color: "#111827", fontWeight: "700", marginBottom: 6 }}
          >
            Distance (km)
          </Text>
          <TextInput
            placeholder="5"
            value={form.distance}
            onChangeText={(text) =>
              setForm((prev) => ({ ...prev, distance: text }))
            }
            keyboardType="numeric"
            style={{
              borderWidth: 1,
              borderColor: "#e5e7eb",
              borderRadius: 12,
              paddingHorizontal: 12,
              paddingVertical: 10,
              backgroundColor: "#f9fafb",
            }}
          />
        </View>

        <TouchableOpacity
          onPress={handleSave}
          style={{
            backgroundColor: "#0058bc",
            borderRadius: 14,
            paddingVertical: 12,
            alignItems: "center",
            marginBottom: 10,
            shadowColor: "#0058bc",
            shadowOpacity: 0.18,
            shadowRadius: 10,
            elevation: 3,
          }}
        >
          <Text style={{ color: "white", fontWeight: "800" }}>
            {isEditing ? "Save changes" : "Create product"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            borderWidth: 1,
            borderColor: "#d1d5db",
            borderRadius: 14,
            paddingVertical: 12,
            alignItems: "center",
            backgroundColor: "white",
          }}
        >
          <Text style={{ color: "#191c1f", fontWeight: "700" }}>Cancel</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
