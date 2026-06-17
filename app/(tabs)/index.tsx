import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import { useProducts } from "@/context/products-context";

export default function HomeScreen() {
  const { items, deleteProduct } = useProducts();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [maxPrice, setMaxPrice] = useState("10000");
  const [sort, setSort] = useState("nearest");
  const [activeFilter, setActiveFilter] = useState<
    "category" | "price" | "sort" | null
  >(null);

  const categories = ["All", ...new Set(items.map((item) => item.category))];

  const filtered = items.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory = category ? item.category === category : true;
    const priceLimit = Number(maxPrice) || Number.POSITIVE_INFINITY;

    return matchesSearch && matchesCategory && item.price <= priceLimit;
  });

  const sortedProducts = [...filtered];

  if (sort === "priceLow") {
    sortedProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "priceHigh") {
    sortedProducts.sort((a, b) => b.price - a.price);
  }

  if (sort === "nearest") {
    sortedProducts.sort((a, b) => a.distance - b.distance);
  }

  const handleDelete = (id: string) => {
    Alert.alert("Delete product", "Do you want to remove this product?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => deleteProduct(id),
      },
    ]);
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#f8f9fe",
      }}
      edges={["top", "left", "right", "bottom"]}
    >
      <View
        style={{
          flex: 1,
          backgroundColor: "#f8f9fe",
          paddingHorizontal: 16,
          paddingTop: 8,
          paddingBottom: 8,
        }}
      >
        <View style={{ marginBottom: 14 }}>
          <Text
            style={{
              fontSize: 24,
              fontWeight: "700",
              color: "#191c1f",
              letterSpacing: -0.3,
            }}
          >
            E-Joutiya
          </Text>
          <Text
            style={{
              color: "#414754",
              marginTop: 4,
              fontSize: 13,
              lineHeight: 18,
            }}
          >
            Fresh finds, local deals, and simple management.
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => router.push("/product-form")}
          style={{
            backgroundColor: "#0058bc",
            borderRadius: 12,
            paddingVertical: 12,
            paddingHorizontal: 14,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 14,
            shadowColor: "#0058bc",
            shadowOpacity: 0.12,
            shadowRadius: 8,
            elevation: 2,
          }}
        >
          <Text style={{ color: "white", fontWeight: "700", fontSize: 15 }}>
            + Add product
          </Text>
        </TouchableOpacity>

        <View
          style={{
            backgroundColor: "#ffffff",
            borderRadius: 14,
            padding: 10,
            marginBottom: 12,
            borderWidth: 1,
            borderColor: "#e1e2e7",
            shadowColor: "#000",
            shadowOpacity: 0.03,
            shadowRadius: 6,
            elevation: 1,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <View
              style={{
                flex: 1,
                flexDirection: "row",
                alignItems: "center",
                borderWidth: 1,
                borderColor: "#d8dbe5",
                borderRadius: 10,
                backgroundColor: "#f3f3f8",
                paddingHorizontal: 10,
                paddingVertical: 8,
              }}
            >
              <Text style={{ color: "#5b6472", marginRight: 8 }}>🔎</Text>
              <TextInput
                placeholder="Search products..."
                value={search}
                onChangeText={setSearch}
                style={{ flex: 1, color: "#191c1f", fontSize: 14, paddingVertical: 0 }}
              />
            </View>

            {[
              { key: "category", label: "Category" },
              { key: "price", label: "Price" },
              { key: "sort", label: "Sort" },
            ].map((chip) => (
              <TouchableOpacity
                key={chip.key}
                onPress={() =>
                  setActiveFilter(
                    activeFilter === chip.key ? null : (chip.key as any),
                  )
                }
                style={{
                  borderWidth: 1,
                  borderColor:
                    activeFilter === chip.key ? "#0058bc" : "#d8dbe5",
                  backgroundColor:
                    activeFilter === chip.key ? "#0058bc" : "#ffffff",
                  borderRadius: 10,
                  paddingHorizontal: 10,
                  paddingVertical: 8,
                }}
              >
                <Text
                  style={{
                    color: activeFilter === chip.key ? "#ffffff" : "#191c1f",
                    fontWeight: "700",
                    fontSize: 12,
                  }}
                >
                  {chip.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {activeFilter && (
            <View
              style={{
                marginTop: 10,
                borderTopWidth: 1,
                borderTopColor: "#edf0f5",
                paddingTop: 10,
              }}
            >
              {activeFilter === "category" && (
                <View>
                  <Text
                    style={{
                      color: "#414754",
                      fontSize: 12,
                      fontWeight: "700",
                      marginBottom: 8,
                    }}
                  >
                    Category
                  </Text>
                  <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                    {categories.map((item) => {
                      const selected =
                        category === item ||
                        (item === "All" && category === "");
                      return (
                        <TouchableOpacity
                          key={item}
                          onPress={() =>
                            setCategory(item === "All" ? "" : item)
                          }
                          style={{
                            paddingHorizontal: 10,
                            paddingVertical: 8,
                            borderRadius: 999,
                            marginRight: 8,
                            marginBottom: 8,
                            backgroundColor: selected ? "#0058bc" : "#f3f3f8",
                            borderWidth: 1,
                            borderColor: selected ? "#0058bc" : "#e1e2e7",
                          }}
                        >
                          <Text
                            style={{
                              color: selected ? "#ffffff" : "#191c1f",
                              fontWeight: selected ? "700" : "500",
                              fontSize: 12,
                            }}
                          >
                            {item}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>
              )}

              {activeFilter === "price" && (
                <View>
                  <Text
                    style={{
                      color: "#414754",
                      fontSize: 12,
                      fontWeight: "700",
                      marginBottom: 8,
                    }}
                  >
                    Max price (DH)
                  </Text>
                  <TextInput
                    value={maxPrice}
                    onChangeText={setMaxPrice}
                    keyboardType="numeric"
                    placeholder="10000"
                    style={{
                      borderWidth: 1,
                      borderColor: "#d8dbe5",
                      borderRadius: 10,
                      backgroundColor: "#f3f3f8",
                      paddingHorizontal: 10,
                      paddingVertical: 8,
                    }}
                  />
                </View>
              )}

              {activeFilter === "sort" && (
                <View>
                  <Text
                    style={{
                      color: "#414754",
                      fontSize: 12,
                      fontWeight: "700",
                      marginBottom: 8,
                    }}
                  >
                    Sort by
                  </Text>
                  <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                    {[
                      { label: "Nearest", value: "nearest" },
                      { label: "Price: Low", value: "priceLow" },
                      { label: "Price: High", value: "priceHigh" },
                    ].map((option) => {
                      const selected = sort === option.value;
                      return (
                        <TouchableOpacity
                          key={option.value}
                          onPress={() => setSort(option.value)}
                          style={{
                            paddingHorizontal: 10,
                            paddingVertical: 8,
                            borderRadius: 999,
                            marginRight: 8,
                            marginBottom: 8,
                            backgroundColor: selected ? "#0058bc" : "#f3f3f8",
                            borderWidth: 1,
                            borderColor: selected ? "#0058bc" : "#e1e2e7",
                          }}
                        >
                          <Text
                            style={{
                              color: selected ? "#ffffff" : "#191c1f",
                              fontWeight: selected ? "700" : "500",
                              fontSize: 12,
                            }}
                          >
                            {option.label}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>
              )}
            </View>
          )}
        </View>

        <Text
          style={{
            marginBottom: 10,
            color: "#414754",
            fontWeight: "600",
            fontSize: 12,
          }}
        >
          Showing {filtered.length} product{filtered.length === 1 ? "" : "s"}
        </Text>

        <FlatList
          data={sortedProducts}
          numColumns={2}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 28 }}
          columnWrapperStyle={{ justifyContent: "space-between" }}
          renderItem={({ item }) => (
            <View
              style={{
                flex: 1,
                maxWidth: "48%",
                backgroundColor: "#ffffff",
                borderRadius: 16,
                padding: 8,
                margin: 4,
                marginBottom: 10,
                borderWidth: 1,
                borderColor: "#e1e2e7",
                shadowColor: "#000",
                shadowOpacity: 0.04,
                shadowRadius: 8,
                elevation: 1,
              }}
            >
              <TouchableOpacity>
                <View
                  style={{
                    borderRadius: 12,
                    overflow: "hidden",
                    backgroundColor: "#f3f3f8",
                    aspectRatio: 1.1,
                  }}
                >
                  <Image
                    source={{
                      uri: item.image,
                      cache: "force-cache",
                    }}
                    defaultSource={require("@/assets/images/react-logo.png")}
                    resizeMode="cover"
                    style={{ width: "100%", height: "100%" }}
                  />
                </View>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "700",
                    color: "#191c1f",
                    marginTop: 8,
                    lineHeight: 18,
                  }}
                >
                  {item.title}
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginTop: 6,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: "700",
                      color: "#191c1f",
                      flexShrink: 1,
                    }}
                  >
                    {item.price} DH
                  </Text>
                  <Text
                    style={{ fontSize: 11, color: "#414754", marginLeft: 4 }}
                  >
                    {item.distance} km
                  </Text>
                </View>
              </TouchableOpacity>

              <View style={{ flexDirection: "row", marginTop: 10, gap: 8 }}>
                <TouchableOpacity
                  onPress={() =>
                    router.push({
                      pathname: "/product-form",
                      params: { id: item.id },
                    })
                  }
                  style={{
                    flex: 1,
                    borderRadius: 10,
                    paddingVertical: 8,
                    alignItems: "center",
                    backgroundColor: "#f3f3f8",
                  }}
                >
                  <Text style={{ color: "#0058bc", fontWeight: "700" }}>
                    Edit
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => handleDelete(item.id)}
                  style={{
                    flex: 1,
                    borderRadius: 10,
                    paddingVertical: 8,
                    alignItems: "center",
                    backgroundColor: "#fff7ed",
                  }}
                >
                  <Text style={{ color: "#9a4100", fontWeight: "700" }}>
                    Delete
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}
