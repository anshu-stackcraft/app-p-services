import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Linking, Platform, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

interface Step {
  label: string;
  done: boolean;
  time: string;
  icon: string;
}

const STEPS: Step[] = [
  { label:'Booking Confirmed',   done:true,  time:'1:30 PM', icon:'✅' },
  { label:'Provider Assigned',   done:true,  time:'1:32 PM', icon:'👤' },
  { label:'Provider En Route',   done:true,  time:'1:58 PM', icon:'🚗' },
  { label:'Service In Progress', done:false, time:'ETA 5 min', icon:'🔧' },
  { label:'Job Completed',       done:false, time:'—',       icon:'🏁' },
];

export default function TrackingScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [callPressed, setCallPressed] = useState(false);

  const handleCall = () => {
    Linking.openURL('tel:+919876543210');
  };

  return (
    <View className="flex-1 bg-[#FFF8F3]" style={{ paddingTop: insets.top }}>

      {/* Header */}
      <BlurView intensity={90} tint="light" className="px-5 py-3 border-b border-black/[0.06]">
        <View className="flex-row items-center gap-3">
          <TouchableOpacity onPress={() => router.back()} activeOpacity={0.7}
            className="w-9 h-9 rounded-full bg-[#FFF1E8] items-center justify-center">
            <Text className="text-base font-semibold">←</Text>
          </TouchableOpacity>
          <View className="flex-1">
            <Text className="text-[18px] font-bold text-[#241F1B]">Live Tracking</Text>
            <Text className="text-[12px] text-[#34C759] font-semibold">● Provider en route</Text>
          </View>
          <View className="bg-[#FB923C] px-3 py-1 rounded-full">
            <Text className="text-white text-xs font-bold">LIVE</Text>
          </View>
        </View>
      </BlurView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 110 }}>

        {/* Map placeholder */}
        <View className="mx-5 mt-4 rounded-[24px] overflow-hidden"
          style={{ height: 220, shadowColor:'#000', shadowOffset:{width:0,height:4}, shadowOpacity:0.1, shadowRadius:20, elevation:8 }}>
          <LinearGradient colors={['#FFF1EA', '#FFF3E0', '#FDF0FF']} className="flex-1 items-center justify-center relative">
            {/* Fake map grid */}
            {[0,1,2,3,4].map(i => (
              <View key={`h${i}`} className="absolute left-0 right-0 h-px bg-[#D946EF]/10"
                style={{ top: (i + 1) * 36 }} />
            ))}
            {[0,1,2,3].map(i => (
              <View key={`v${i}`} className="absolute top-0 bottom-0 w-px bg-[#D946EF]/10"
                style={{ left: (i + 1) * 80 }} />
            ))}

            {/* Route line */}
            <View className="absolute left-16 top-12 right-16 h-0.5 rounded-full bg-[#D946EF]/40" style={{ transform:[{rotate:'25deg'}] }} />

            {/* Destination */}
            <View className="absolute right-12 top-10 items-center">
              <View className="w-8 h-8 rounded-full bg-[#34C759] items-center justify-center"
                style={{ shadowColor:'#34C759', shadowOffset:{width:0,height:4}, shadowOpacity:0.4, shadowRadius:8, elevation:4 }}>
                <Text className="text-sm">🏠</Text>
              </View>
              <View className="w-1 h-3 bg-[#34C759] rounded-full" />
            </View>

            {/* Provider marker */}
            <View className="items-center" style={{ position:'absolute', left:80, top:80 }}>
              <LinearGradient colors={['#D946EF','#FF8A5B']}
                className="w-10 h-10 rounded-full items-center justify-center border-2 border-white"
                style={{ shadowColor:'#D946EF', shadowOffset:{width:0,height:4}, shadowOpacity:0.4, shadowRadius:8, elevation:6 }}>
                <Text className="text-lg">🚗</Text>
              </LinearGradient>
            </View>

            {/* ETA badge */}
            <View className="absolute bottom-4 left-4 right-4 bg-white/90 rounded-2xl px-4 py-3 flex-row items-center gap-3"
              style={{ shadowColor:'#000', shadowOpacity:0.08, shadowRadius:10, elevation:4 }}>
              <LinearGradient colors={['#D946EF','#FF8A5B']} className="w-10 h-10 rounded-xl items-center justify-center">
                <Text className="text-lg">🚗</Text>
              </LinearGradient>
              <View className="flex-1">
                <Text className="text-[13px] text-[#A19185] font-medium">Estimated Arrival</Text>
                <Text className="text-[18px] font-extrabold text-[#241F1B]">5 minutes</Text>
              </View>
              <View>
                <Text className="text-[11px] text-[#A19185]">Distance</Text>
                <Text className="text-[15px] font-bold text-[#D946EF]">1.2 km</Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Provider card */}
        <View className="mx-5 mt-4 bg-white rounded-[24px] p-4 flex-row items-center gap-3"
          style={{ shadowColor:'#000', shadowOffset:{width:0,height:2}, shadowOpacity:0.06, shadowRadius:12, elevation:4 }}>
          <LinearGradient colors={['#D946EF','#FF8A5B']} className="w-14 h-14 rounded-full items-center justify-center">
            <Text className="text-white font-bold text-base">AS</Text>
          </LinearGradient>
          <View className="flex-1">
            <Text className="text-[16px] font-bold text-[#241F1B]">Amit Sharma</Text>
            <Text className="text-[13px] text-[#A19185]">Professional Plumber · ⭐ 4.9</Text>
            <View className="flex-row items-center gap-1 mt-0.5">
              <View className="w-2 h-2 rounded-full bg-[#34C759]" />
              <Text className="text-[12px] text-[#34C759] font-semibold">En Route to you</Text>
            </View>
          </View>
          {/* Call & Chat */}
          <View className="gap-2">
            <TouchableOpacity onPress={handleCall} activeOpacity={0.85}
              className="w-10 h-10 rounded-full items-center justify-center"
              style={{ backgroundColor:'#FFF5E8', shadowColor:'#34C759', shadowOffset:{width:0,height:2}, shadowOpacity:0.2, shadowRadius:6, elevation:2 }}>
              <Text className="text-lg">📞</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push('/chat/1')} activeOpacity={0.8}
              className="w-10 h-10 rounded-full bg-[#FDF0FF] items-center justify-center">
              <Text className="text-lg">💬</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Progress steps */}
        <View className="mx-5 mt-4 bg-white rounded-[24px] p-5"
          style={{ shadowColor:'#000', shadowOffset:{width:0,height:2}, shadowOpacity:0.06, shadowRadius:12, elevation:4 }}>
          <Text className="text-[17px] font-bold text-[#241F1B] mb-4">Service Progress</Text>
          {STEPS.map((step, i) => (
            <View key={step.label} className="flex-row gap-3">
              {/* Timeline */}
              <View className="items-center" style={{ width: 32 }}>
                <View
                  className="w-8 h-8 rounded-full items-center justify-center"
                  style={{ backgroundColor: step.done ? '#34C759' : i === STEPS.findIndex(s => !s.done) ? '#FB923C' : '#FFF1E8' }}
                >
                  <Text className={`text-sm ${step.done ? '' : 'opacity-50'}`}>{step.icon}</Text>
                </View>
                {i < STEPS.length - 1 && (
                  <View className="w-0.5 flex-1 min-h-[20px] mt-1"
                    style={{ backgroundColor: step.done ? '#34C759' : '#F1DDD2' }} />
                )}
              </View>
              {/* Content */}
              <View className="flex-1 pb-4">
                <Text className={`text-[15px] font-semibold ${step.done ? 'text-[#241F1B]' : 'text-[#A19185]'}`}>
                  {step.label}
                </Text>
                <Text className="text-[12px] text-[#A19185] mt-0.5">{step.time}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Booking details */}
        <View className="mx-5 mt-4 bg-white rounded-[24px] p-4"
          style={{ shadowColor:'#000', shadowOpacity:0.05, shadowRadius:8, elevation:2 }}>
          <Text className="text-[15px] font-bold text-[#241F1B] mb-3">Booking Details</Text>
          {[
            { icon:'🔧', label:'Service',  value:'Deep Home Cleaning' },
            { icon:'📅', label:'Date',     value:'Today, May 23 · 2:00 PM' },
            { icon:'📍', label:'Address',  value:'42, MG Road, New Delhi' },
            { icon:'💰', label:'Amount',   value:'₹999' },
          ].map(d => (
            <View key={d.label} className="flex-row items-center gap-3 mb-2.5">
              <Text className="text-base w-6 text-center">{d.icon}</Text>
              <Text className="text-[13px] text-[#A19185] font-medium w-20">{d.label}</Text>
              <Text className="text-[13px] text-[#241F1B] font-semibold flex-1">{d.value}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Bottom bar with call */}
      <BlurView intensity={90} tint="light" className="absolute bottom-0 left-0 right-0 border-t border-black/[0.06]"
        style={{ paddingBottom: insets.bottom + 8 }}>
        <View className="flex-row gap-3 px-5 pt-3">
          <TouchableOpacity onPress={() => router.push('/chat/1')} activeOpacity={0.85}
            className="flex-1 py-3.5 rounded-[16px] bg-[#FDF0FF] border border-[#D946EF]/20 items-center">
            <Text className="text-[15px] font-bold text-[#D946EF]">💬 Chat</Text>
          </TouchableOpacity>

          {/* Drag-to-call button */}
          <TouchableOpacity onPress={handleCall} activeOpacity={0.88}
            className="flex-1 rounded-[16px] overflow-hidden items-center"
            style={{ shadowColor:'#34C759', shadowOffset:{width:0,height:4}, shadowOpacity:0.3, shadowRadius:12, elevation:6 }}>
            <LinearGradient colors={['#34C759','#30B0C7']} className="flex-1 w-full py-3.5 items-center rounded-[16px]"
              start={{x:0,y:0}} end={{x:1,y:0}}>
              <Text className="text-white text-[15px] font-bold">📞 Call Provider</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </BlurView>
    </View>
  );
}
