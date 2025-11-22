import { Text, View, TouchableOpacity, Image, Alert } from 'react-native';
import React, { useState } from 'react';

const ProductCard = ({ product, onPress }) => { 
    // quantity แทนจำนวน กิโลกรัม (kg.)
    const [quantity, setQuantity] = useState(1);
    
    const incrementQuantity = () => {
        setQuantity(prevQuantity => prevQuantity + 1);
    };

    const decrementQuantity = () => {
        // จำกัดปริมาณไม่ให้ต่ำกว่า 0.5 กก. (หรือ 1 กก. ถ้าต้องการเลขเต็ม) ในที่นี้ให้ไม่ต่ำกว่า 1
        setQuantity(prevQuantity => (prevQuantity > 1 ? prevQuantity - 1 : 1)); 
    };

    // คำนวณราคารวม (ราคาต่อหน่วย x จำนวน กก.)
    const totalPrice = product.price * quantity;

    const handleBuyNow = () => {
        Alert.alert(
            "🛒 ยืนยันการสั่งซื้อ", 
            `คุณต้องการซื้อ ${product.name} จำนวน ${quantity} กก. \nรวมเป็นเงิน: ฿${totalPrice.toFixed(2)} ใช่หรือไม่?`,
            // เพิ่มปุ่มยืนยัน
            [
                { text: "ยกเลิก", style: "cancel" },
                { text: "ยืนยัน", onPress: () => Alert.alert("สำเร็จ", `สั่งซื้อ ${product.name} จำนวน ${quantity} กก. แล้ว!`) }
            ]
        );
    };
    
    return (
        <TouchableOpacity 
            // ธีมผักสด: ใช้ Lime/Green 
            className='bg-lime-50 shadow-lg rounded-xl p-3 mb-5 border-l-4 border-green-600 active:opacity-80'
            onPress={onPress} 
        >
            <View className='flex-row items-center'>
                
                {/* รูปภาพสินค้า */}
                <View className='w-24 h-32 rounded-lg overflow-hidden shadow-xl border border-green-800/50'> 
                    <Image 
                        className="w-full h-full object-cover" 
                        source={{ uri: product.image }}
                    />
                </View>
                
                <View className='flex-1 ml-4 justify-between self-stretch'>
                    
                    {/* ชื่อและคำบรรยาย */}
                    <View>
                        <Text className='text-lg font-extrabold text-green-900 leading-snug' numberOfLines={2}>
                            {product.name}
                        </Text>
                        <Text className='text-xs text-gray-700 mt-1' numberOfLines={3}>
                            {product.description}
                        </Text>
                    </View>
                    
                    {/* ส่วนควบคุมจำนวนและสั่งซื้อ */}
                    <View className='mt-2'>
                        
                        {/* ควบคุมจำนวน */}
                        <View className='flex-row items-center justify-start mb-2'>
                            <Text className='text-sm text-gray-700 font-bold mr-2'>จำนวน (กก.):</Text>
                            
                            <TouchableOpacity 
                                // ปุ่มลบ (-)
                                className='px-2 py-1 bg-lime-300 rounded-full active:bg-lime-400'
                                onPress={decrementQuantity}
                            >
                                <Text className='text-base font-extrabold text-green-900'>-</Text>
                            </TouchableOpacity>
                            
                            <Text className='text-lg font-bold text-green-900 mx-3'>{quantity}</Text>
                            
                            <TouchableOpacity 
                                // ปุ่มบวก (+)
                                className='px-2 py-1 bg-green-600 rounded-full active:bg-green-700'
                                onPress={incrementQuantity}
                            >
                                <Text className='text-base font-extrabold text-white'>+</Text>
                            </TouchableOpacity>
                        </View>

                        {/* ราคารวมและปุ่มสั่งซื้อ */}
                        <View className='flex-row justify-between items-center'> 
                            <View>
                                <Text className='text-xs text-gray-500'>ราคารวม:</Text>
                                <Text className='text-2xl font-black text-red-700'>
                                    ฿{totalPrice.toFixed(2)} 
                                </Text>
                            </View>
                            
                            <TouchableOpacity 
                                // ปุ่มสั่งซื้อ
                                className='px-4 py-2 bg-red-600 rounded-full shadow-md active:bg-red-700'
                                onPress={handleBuyNow}
                            >
                                <Text className='text-sm font-bold text-white'>
                                    สั่งซื้อทันที 🛒
                                </Text>
                            </TouchableOpacity>
                        </View>
                        
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );
}
 
export default ProductCard;