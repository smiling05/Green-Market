import "./global.css";
import { Text, View, ScrollView, Alert, SafeAreaView, StatusBar } from "react-native";
import ProductCard from "./components/ProductCard";
import products from "./data"; 

export default function App() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* ส่วนหัวที่ดูสะอาดตา */}
      <View className="p-5 border-b border-gray-200 bg-white shadow-sm"> 
        <Text className="text-4xl font-extrabold text-center text-green-800 tracking-wider">
          Green Market 🥬
        </Text>
        <Text className="text-base text-center text-green-600 mt-1 font-medium">
          คัดผักสด พรีเมียม ส่งตรงถึงหน้าบ้าน!
        </Text>
      </View>

      <ScrollView className="flex-1 p-4 pt-6 bg-gray-50">
        {products.map((p) => (
          <ProductCard
            key={p.id} 
            product={p} 
            onPress={() => Alert.alert(
              p.name, 
              `💰 ราคา: ฿${p.price.toFixed(2)} บาท/กก.\n\n📝 รายละเอียด: ${p.description}`,
              [{ text: "สั่งซื้อ / ดูข้อมูล" }] 
            )}
          />
        ))}
        {/* ช่องว่างท้ายรายการ */}
        <View className="h-20"/> 
      </ScrollView>
    </SafeAreaView>
  );
}