import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';

const PROVIDERS_DATA = [
  {
    id:'1', name:'Amit Sharma', role:'Professional Plumber', rating:4.9, reviews:302,
    experience:'8 years', jobs:1234, gradient:['#D946EF','#FF8A5B'] as [string,string],
    initials:'AS', badge:'⭐ Top Rated',
    about:'Certified plumber with 8+ years of experience. Specializes in pipe repairs, bathroom fittings, and water heater installations.',
    skills:['Pipe Repair','Drain Cleaning','Bathroom Fittings','Water Heater','Leak Detection'],
    portfolio:['🔧','🚿','🪠','💧','🛁'],
  },
  {
    id:'2', name:'Priya Singh',  role:'Professional Cleaner', rating:4.8, reviews:189,
    experience:'5 years', jobs:876, gradient:['#34C759','#30B0C7'] as [string,string],
    initials:'PS', badge:'✅ Verified',
    about:'Deep cleaning specialist using eco-friendly products. Trusted by 876+ households.',
    skills:['Deep Cleaning','Kitchen Deep Clean','Bathroom Sanitization','Carpet Cleaning','Move-in/out'],
    portfolio:['🧹','🧽','🧴','✨','🏠'],
  },
];

export default function ProviderScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const provider = PROVIDERS_DATA.find(p => p.id === id) ?? PROVIDERS_DATA[0];

  const REVIEWS = [
    { name:'Ankit M.', rating:5, comment:'Excellent work! Very professional.', time:'2 days ago' },
    { name:'Ritu S.',  rating:5, comment:'On time and efficient. Highly recommended!', time:'1 week ago' },
    { name:'Deepak V.',rating:4, comment:'Good service. Would book again.', time:'2 weeks ago' },
  ];

  return (
    <View className="flex-1 bg-[#FFF8F3]">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>

        {/* Hero */}
        <LinearGradient colors={provider.gradient} className="h-52 overflow-hidden relative"
          start={{x:0,y:0}} end={{x:1,y:1}}>
          <View className="absolute w-52 h-52 rounded-full -top-16 -right-16"
            style={{ backgroundColor:'rgba(255,255,255,0.1)' }} />
          <View className="absolute w-36 h-36 rounded-full -bottom-10 -left-10"
            style={{ backgroundColor:'rgba(255,255,255,0.08)' }} />
        </LinearGradient>

        {/* Back */}
        <TouchableOpacity onPress={() => router.back()} activeOpacity={0.8}
          className="absolute top-14 left-5 w-10 h-10 rounded-full items-center justify-center"
          style={{ backgroundColor:'rgba(255,255,255,0.9)', shadowColor:'#000', shadowOpacity:0.1, shadowRadius:8, elevation:3 }}>
          <Text className="text-base font-semibold text-[#241F1B]">←</Text>
        </TouchableOpacity>

        {/* Avatar floats over hero */}
        <View className="items-center -mt-12 mb-3">
          <View className="relative">
            <LinearGradient colors={provider.gradient}
              className="w-24 h-24 rounded-full items-center justify-center border-4 border-white"
              style={{ shadowColor:'#000', shadowOffset:{width:0,height:6}, shadowOpacity:0.15, shadowRadius:16, elevation:8 }}>
              <Text className="text-white text-3xl font-extrabold">{provider.initials}</Text>
            </LinearGradient>
            <View className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-[#34C759] border-2 border-white" />
          </View>

          <View className="mt-3 items-center">
            <Text className="text-[22px] font-extrabold text-[#241F1B]">{provider.name}</Text>
            <Text className="text-[14px] text-[#A19185] mt-0.5">{provider.role}</Text>
            <View className="flex-row items-center gap-2 mt-2">
              <View className="px-3 py-1 rounded-full"
                style={{ backgroundColor: provider.gradient[0] + '18' }}>
                <Text className="text-[12px] font-bold" style={{ color: provider.gradient[0] }}>{provider.badge}</Text>
              </View>
              <View className="px-3 py-1 rounded-full bg-[#FFF5E8]">
                <Text className="text-[12px] font-bold text-[#34C759]">{provider.experience} exp</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Stats */}
        <View className="flex-row mx-5 bg-white rounded-[24px] overflow-hidden"
          style={{ shadowColor:'#000', shadowOffset:{width:0,height:4}, shadowOpacity:0.07, shadowRadius:16, elevation:5 }}>
          {[
            { icon:'⭐', value:String(provider.rating), label:'Rating' },
            { icon:'📋', value:String(provider.reviews), label:'Reviews' },
            { icon:'✅', value:String(provider.jobs)+'+', label:'Jobs Done' },
          ].map((s, i) => (
            <View key={s.label} className={`flex-1 py-4 items-center ${i < 2 ? 'border-r border-[#FFF1E8]' : ''}`}>
              <Text className="text-xl mb-1">{s.icon}</Text>
              <Text className="text-[17px] font-extrabold text-[#241F1B]">{s.value}</Text>
              <Text className="text-[11px] text-[#A19185] font-medium">{s.label}</Text>
            </View>
          ))}
        </View>

        {/* About */}
        <View className="mx-5 mt-4 bg-white rounded-[24px] p-5"
          style={{ shadowColor:'#000', shadowOpacity:0.04, shadowRadius:10, elevation:3 }}>
          <Text className="text-[17px] font-bold text-[#241F1B] mb-2">About</Text>
          <Text className="text-[15px] text-[#7C6F65] leading-6">{provider.about}</Text>
        </View>

        {/* Skills */}
        <View className="mx-5 mt-4 bg-white rounded-[24px] p-5"
          style={{ shadowColor:'#000', shadowOpacity:0.04, shadowRadius:10, elevation:3 }}>
          <Text className="text-[17px] font-bold text-[#241F1B] mb-3">Skills</Text>
          <View className="flex-row flex-wrap gap-2">
            {provider.skills.map(skill => (
              <View key={skill} className="px-3 py-1.5 rounded-full border"
                style={{ backgroundColor: provider.gradient[0] + '12', borderColor: provider.gradient[0] + '30' }}>
                <Text className="text-[13px] font-semibold" style={{ color: provider.gradient[0] }}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Portfolio */}
        <View className="mx-5 mt-4">
          <Text className="text-[17px] font-bold text-[#241F1B] mb-3">Portfolio</Text>
          <View className="flex-row gap-3">
            {provider.portfolio.map((emoji, i) => (
              <LinearGradient key={i} colors={provider.gradient}
                className="flex-1 aspect-square rounded-[16px] items-center justify-center"
                style={{ opacity: 0.7 + i * 0.06 }}
                start={{x:0,y:0}} end={{x:1,y:1}}>
                <Text className="text-3xl">{emoji}</Text>
              </LinearGradient>
            ))}
          </View>
        </View>

        {/* Reviews */}
        <View className="mx-5 mt-4">
          <Text className="text-[17px] font-bold text-[#241F1B] mb-3">Reviews</Text>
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
                  <Text>{'⭐'.repeat(r.rating)}</Text>
                </View>
                <Text className="text-[13px] text-[#7C6F65] leading-5">{r.comment}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom action bar */}
      <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-[#FFF1E8]"
        style={{ paddingBottom: insets.bottom + 8 }}>
        <View className="flex-row gap-3 px-5 pt-3">
          <TouchableOpacity onPress={() => router.push('/chat/1')} activeOpacity={0.85}
            className="flex-1 py-3.5 rounded-[16px] bg-[#FDF0FF] border border-[#D946EF]/20 items-center">
            <Text className="text-[15px] font-bold text-[#D946EF]">💬 Message</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/booking/new')} activeOpacity={0.88}
            className="flex-[2] rounded-[16px] overflow-hidden"
            style={{ shadowColor: provider.gradient[0], shadowOffset:{width:0,height:4}, shadowOpacity:0.3, shadowRadius:12, elevation:6 }}>
            <LinearGradient colors={provider.gradient} className="py-3.5 items-center rounded-[16px]"
              start={{x:0,y:0}} end={{x:1,y:0}}>
              <Text className="text-white text-[15px] font-bold">📋 Book Now</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
