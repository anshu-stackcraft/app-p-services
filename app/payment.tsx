import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

type PaymentMethod = 'upi' | 'card' | 'wallet' | 'cod';

interface PaymentOption {
  id: PaymentMethod;
  icon: string;
  label: string;
  sublabel: string;
  gradient: [string, string];
}

const PAYMENT_OPTIONS: PaymentOption[] = [
  { id:'upi',    icon:'📱', label:'UPI Payment',    sublabel:'GPay, PhonePe, Paytm',    gradient:['#D946EF','#FF8A5B'] },
  { id:'card',   icon:'💳', label:'Credit / Debit', sublabel:'Visa, Mastercard, Rupay',  gradient:['#FB923C','#EC4899'] },
  { id:'wallet', icon:'👛', label:'Wallet',         sublabel:'Balance: ₹250.00',         gradient:['#34C759','#30B0C7'] },
  { id:'cod',    icon:'💵', label:'Cash on Delivery',sublabel:'Pay after service',        gradient:['#C026D3','#FF8A5B'] },
];

export default function PaymentScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [selected, setSelected] = useState<PaymentMethod>('upi');
  const [processing, setProcessing] = useState(false);

  const handlePay = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      router.replace('/(tabs)/bookings');
    }, 2000);
  };

  const ORDER = [
    { label:'Service Fee',    value:'₹999' },
    { label:'Convenience Fee',value:'₹49'  },
    { label:'Discount',       value:'-₹100' },
  ];

  return (
    <View className="flex-1 bg-[#FFF8F3]" style={{ paddingTop: insets.top }}>

      {/* Header */}
      <BlurView intensity={90} tint="light" className="px-5 py-3 border-b border-black/[0.06]">
        <View className="flex-row items-center gap-3">
          <TouchableOpacity onPress={() => router.back()} activeOpacity={0.7}
            className="w-9 h-9 rounded-full bg-[#FFF1E8] items-center justify-center">
            <Text className="text-base font-semibold text-[#241F1B]">✕</Text>
          </TouchableOpacity>
          <Text className="text-[18px] font-bold text-[#241F1B] flex-1 text-center">Secure Payment</Text>
          <View className="w-9" />
        </View>
      </BlurView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: 120 }}>

        {/* Order summary */}
        <View className="bg-white rounded-[24px] p-5"
          style={{ shadowColor:'#000', shadowOffset:{width:0,height:4}, shadowOpacity:0.07, shadowRadius:16, elevation:5 }}>
          <Text className="text-[17px] font-bold text-[#241F1B] mb-4">Order Summary</Text>
          {ORDER.map(item => (
            <View key={item.label} className="flex-row justify-between items-center mb-3">
              <Text className="text-[15px] text-[#7C6F65] font-medium">{item.label}</Text>
              <Text className={`text-[15px] font-bold ${item.value.startsWith('-') ? 'text-[#34C759]' : 'text-[#241F1B]'}`}>
                {item.value}
              </Text>
            </View>
          ))}
          <View className="h-px bg-[#FFF1E8] my-2" />
          <View className="flex-row justify-between items-center mt-2">
            <Text className="text-[17px] font-bold text-[#241F1B]">Total</Text>
            <Text className="text-[22px] font-extrabold text-[#D946EF]">₹948</Text>
          </View>
        </View>

        {/* Payment methods */}
        <Text className="text-[17px] font-bold text-[#241F1B]">Payment Method</Text>
        <View className="gap-3">
          {PAYMENT_OPTIONS.map(option => (
            <TouchableOpacity
              key={option.id}
              onPress={() => setSelected(option.id)}
              activeOpacity={0.88}
              className={`bg-white rounded-[20px] p-4 flex-row items-center gap-3 border-2 ${selected === option.id ? 'border-[#D946EF]' : 'border-transparent'}`}
              style={[
                { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
                selected === option.id ? { shadowColor:'#D946EF', shadowOpacity:0.1, shadowRadius:12 } : undefined,
              ]}
            >
              <LinearGradient colors={option.gradient} className="w-12 h-12 rounded-2xl items-center justify-center"
                start={{x:0,y:0}} end={{x:1,y:1}}>
                <Text className="text-2xl">{option.icon}</Text>
              </LinearGradient>
              <View className="flex-1">
                <Text className="text-[15px] font-bold text-[#241F1B]">{option.label}</Text>
                <Text className="text-[12px] text-[#A19185] mt-0.5">{option.sublabel}</Text>
              </View>
              <View
                className="w-6 h-6 rounded-full border-2 items-center justify-center"
                style={{ borderColor: selected === option.id ? '#D946EF' : '#F1DDD2' }}
              >
                {selected === option.id && (
                  <View className="w-3 h-3 rounded-full bg-[#D946EF]" />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Security badges */}
        <View className="flex-row gap-3 justify-center flex-wrap">
          {['🔒 256-bit SSL', '🛡️ Secure', '✅ RBI Approved'].map(b => (
            <View key={b} className="flex-row items-center gap-1.5 bg-white px-3 py-2 rounded-full"
              style={{ shadowColor:'#000', shadowOpacity:0.04, shadowRadius:6, elevation:1 }}>
              <Text className="text-[12px] text-[#7C6F65] font-medium">{b}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Pay button */}
      <BlurView intensity={90} tint="light"
        className="absolute bottom-0 left-0 right-0 border-t border-black/[0.06]"
        style={{ paddingBottom: insets.bottom + 8 }}>
        <View className="px-5 pt-3">
          <TouchableOpacity onPress={handlePay} activeOpacity={0.88} disabled={processing}
            className="rounded-[18px] overflow-hidden"
            style={{ shadowColor:'#D946EF', shadowOffset:{width:0,height:6}, shadowOpacity:0.35, shadowRadius:16, elevation:8 }}>
            <LinearGradient
              colors={processing ? ['#A19185','#7C6F65'] : ['#D946EF','#FF8A5B']}
              className="py-[18px] items-center rounded-[18px] flex-row justify-center gap-2"
              start={{x:0,y:0}} end={{x:1,y:0}}>
              <Text className="text-white text-[17px] font-bold">
                {processing ? '⏳ Processing...' : '💳 Pay ₹948 Securely'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </BlurView>
    </View>
  );
}
