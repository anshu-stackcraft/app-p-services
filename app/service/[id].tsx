import { View, Text, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

const SERVICES_DATA = [
  { id:'1', title:'Deep Home Cleaning',    provider:'CleanPro Services', rating:4.9, reviews:234, price:'₹999',   emoji:'🧹', gradient:['#D946EF','#FF8A5B'] as [string,string], description:'Professional deep cleaning service for your entire home. We use eco-friendly products and advanced equipment to make your home spotless.', features:['All rooms covered','Eco-friendly products','2-3 hour service','Free re-clean guarantee'], providerInitials:'CP' },
  { id:'2', title:'AC Installation & Repair', provider:'CoolBreeze Tech', rating:4.8, reviews:189, price:'₹1,499', emoji:'❄️', gradient:['#34C759','#30B0C7'] as [string,string], description:'Expert AC installation, repair and maintenance service. Covers all brands and models.', features:['All AC brands','Gas refilling','Warranty on work','Emergency 24/7'], providerInitials:'CB' },
];

export default function ServiceDetailScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const service = SERVICES_DATA.find(s => s.id === id) ?? SERVICES_DATA[0];

  const REVIEWS = [
    { name:'Ankit M.',   rating:5, comment:'Excellent service! Very professional and thorough.',    time:'2 days ago' },
    { name:'Sneha P.',   rating:5, comment:'Best cleaning service I have used. Highly recommend!', time:'1 week ago' },
    { name:'Vikram S.',  rating:4, comment:'Good job overall. On time and efficient.',              time:'2 weeks ago' },
  ];

  return (
    <View className="flex-1 bg-[#FFF8F3]">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>

        {/* Hero */}
        <View className="relative">
          <LinearGradient
            colors={service.gradient}
            className="h-64 items-center justify-center overflow-hidden"
            start={{x:0,y:0}} end={{x:1,y:1}}
          >
            <View className="absolute w-48 h-48 rounded-full -top-12 -right-12"
              style={{ backgroundColor:'rgba(255,255,255,0.1)' }} />
            <View className="absolute w-32 h-32 rounded-full -bottom-8 -left-8"
              style={{ backgroundColor:'rgba(255,255,255,0.08)' }} />
            <Text className="text-8xl">{service.emoji}</Text>
          </LinearGradient>

          {/* Back button */}
          <TouchableOpacity onPress={() => router.back()} activeOpacity={0.8}
            className="absolute top-14 left-5 w-10 h-10 rounded-full items-center justify-center"
            style={{ backgroundColor:'rgba(255,255,255,0.9)', shadowColor:'#000', shadowOpacity:0.1, shadowRadius:8, elevation:3 }}>
            <Text className="text-base font-semibold text-[#241F1B]">←</Text>
          </TouchableOpacity>

          {/* Share */}
          <TouchableOpacity activeOpacity={0.8}
            className="absolute top-14 right-5 w-10 h-10 rounded-full items-center justify-center"
            style={{ backgroundColor:'rgba(255,255,255,0.9)', shadowColor:'#000', shadowOpacity:0.1, shadowRadius:8, elevation:3 }}>
            <Text className="text-base">❤️</Text>
          </TouchableOpacity>
        </View>

        {/* Content card */}
        <View className="mx-5 -mt-8 bg-white rounded-[28px] p-5"
          style={{ shadowColor:'#000', shadowOffset:{width:0,height:4}, shadowOpacity:0.08, shadowRadius:20, elevation:8 }}>

          {/* Badge */}
          <View className="flex-row items-center gap-2 mb-3">
            <View className="px-2.5 py-1 rounded-full" style={{ backgroundColor: service.gradient[0] + '18' }}>
              <Text className="text-[11px] font-bold" style={{ color: service.gradient[0] }}>⭐ Popular</Text>
            </View>
            <View className="px-2.5 py-1 rounded-full bg-[#FFF5E8]">
              <Text className="text-[11px] font-bold text-[#34C759]">✅ Verified</Text>
            </View>
          </View>

          <Text className="text-[22px] font-extrabold text-[#241F1B] mb-1">{service.title}</Text>

          {/* Ratings */}
          <View className="flex-row items-center gap-3 mb-4">
            <View className="flex-row items-center gap-1 bg-[#FFF4E8] px-3 py-1.5 rounded-full">
              <Text className="text-sm">⭐</Text>
              <Text className="text-sm font-bold text-[#FB923C]">{service.rating}</Text>
            </View>
            <Text className="text-sm text-[#A19185]">{service.reviews} reviews</Text>
            <View className="w-1 h-1 rounded-full bg-[#E3CEC2]" />
            <Text className="text-sm text-[#A19185]">⏱ 2-3 hrs</Text>
          </View>

          <Text className="text-[15px] text-[#7C6F65] leading-6 mb-5">{service.description}</Text>

          {/* Features */}
          <Text className="text-[17px] font-bold text-[#241F1B] mb-3">What's Included</Text>
          <View className="gap-2.5 mb-5">
            {service.features.map(f => (
              <View key={f} className="flex-row items-center gap-2.5">
                <View className="w-6 h-6 rounded-full items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: service.gradient[0] + '18' }}>
                  <Text className="text-xs" style={{ color: service.gradient[0] }}>✓</Text>
                </View>
                <Text className="text-[15px] text-[#4D433C] font-medium">{f}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Provider */}
        <TouchableOpacity activeOpacity={0.88}
          onPress={() => router.push(`/provider/1`)}
          className="mx-5 mt-4 bg-white rounded-[24px] p-4 flex-row items-center gap-3"
          style={{ shadowColor:'#000', shadowOffset:{width:0,height:2}, shadowOpacity:0.06, shadowRadius:12, elevation:4 }}>
          <LinearGradient colors={service.gradient} className="w-14 h-14 rounded-full items-center justify-center">
            <Text className="text-white font-bold text-base">{service.providerInitials}</Text>
          </LinearGradient>
          <View className="flex-1">
            <Text className="text-[16px] font-bold text-[#241F1B]">{service.provider}</Text>
            <View className="flex-row items-center gap-2 mt-0.5">
              <Text className="text-[13px] text-[#A19185]">⭐ {service.rating} · 234 jobs</Text>
            </View>
          </View>
          <View className="gap-2">
            <TouchableOpacity onPress={() => router.push('/chat/1')} activeOpacity={0.8}
              className="bg-[#FDF0FF] w-9 h-9 rounded-full items-center justify-center">
              <Text className="text-base">💬</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>

        {/* Reviews */}
        <View className="mx-5 mt-4">
          <Text className="text-[18px] font-bold text-[#241F1B] mb-3">Reviews</Text>
          <View className="gap-3">
            {REVIEWS.map(r => (
              <View key={r.name} className="bg-white rounded-[20px] p-4"
                style={{ shadowColor:'#000', shadowOpacity:0.04, shadowRadius:8, elevation:2 }}>
                <View className="flex-row items-center gap-2 mb-2">
                  <LinearGradient colors={['#D946EF','#FF8A5B']} className="w-8 h-8 rounded-full items-center justify-center">
                    <Text className="text-white text-[11px] font-bold">{r.name[0]}</Text>
                  </LinearGradient>
                  <View className="flex-1">
                    <Text className="text-[14px] font-bold text-[#241F1B]">{r.name}</Text>
                    <Text className="text-[11px] text-[#A19185]">{r.time}</Text>
                  </View>
                  <Text className="text-sm">{'⭐'.repeat(r.rating)}</Text>
                </View>
                <Text className="text-[13px] text-[#7C6F65] leading-5">{r.comment}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Sticky bottom bar */}
      <BlurView intensity={90} tint="light"
        className="absolute bottom-0 left-0 right-0 border-t border-black/[0.06]"
        style={{ paddingBottom: insets.bottom + 8 }}>
        <View className="flex-row items-center justify-between px-5 pt-3 pb-1">
          <View>
            <Text className="text-[13px] text-[#A19185] font-medium">Starting from</Text>
            <Text className="text-[28px] font-extrabold text-[#241F1B]">{service.price}</Text>
          </View>
          <TouchableOpacity
            onPress={() => router.push('/booking/new')}
            activeOpacity={0.88}
            className="rounded-[18px] overflow-hidden"
            style={{ shadowColor: service.gradient[0], shadowOffset:{width:0,height:6}, shadowOpacity:0.35, shadowRadius:16, elevation:8 }}
          >
            <LinearGradient colors={service.gradient} className="px-8 py-4 rounded-[18px]" start={{x:0,y:0}} end={{x:1,y:0}}>
              <Text className="text-white text-[17px] font-bold">Book Now →</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </BlurView>
    </View>
  );
}
