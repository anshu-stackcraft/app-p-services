import { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

type TabType = 'ongoing' | 'completed' | 'cancelled';

interface Booking {
  id: string;
  service: string;
  provider: string;
  date: string;
  time: string;
  price: string;
  status: TabType | 'upcoming';
  emoji: string;
  gradient: [string, string];
  address: string;
}

const BOOKINGS: Booking[] = [
  { id:'1', service:'Deep Home Cleaning',    provider:'CleanPro Services', date:'Today',         time:'2:00 PM', price:'₹999',   status:'ongoing',   emoji:'🧹', gradient:['#D946EF','#FF8A5B'], address:'42, MG Road, New Delhi' },
  { id:'2', service:'AC Repair & Service',   provider:'CoolBreeze Tech',   date:'Tomorrow',      time:'10:00 AM',price:'₹1,499', status:'upcoming',  emoji:'❄️', gradient:['#34C759','#30B0C7'], address:'15, Park Avenue, Delhi' },
  { id:'3', service:'Electrical Wiring',     provider:'VoltFix Express',   date:'May 20, 2026',  time:'9:00 AM', price:'₹799',   status:'completed', emoji:'⚡', gradient:['#FB923C','#EC4899'], address:'8, Civil Lines, Delhi'  },
  { id:'4', service:'Full House Painting',   provider:'ColorMaster Pro',   date:'May 18, 2026',  time:'8:00 AM', price:'₹5,999', status:'completed', emoji:'🎨', gradient:['#C026D3','#FF8A5B'], address:'22, Connaught Place'    },
  { id:'5', service:'Pipe Leak Repair',      provider:'AquaFix Pro',       date:'May 15, 2026',  time:'11:00 AM',price:'₹649',   status:'cancelled', emoji:'🔧', gradient:['#FF3B30','#FB923C'], address:'7, Lodi Colony, Delhi'  },
];

const STATUS_CONFIG = {
  ongoing:   { label:'In Progress', color:'#FB923C', bg:'#FFF4E8', dot:'#FB923C' },
  upcoming:  { label:'Upcoming',    color:'#D946EF', bg:'#FDF0FF', dot:'#D946EF' },
  completed: { label:'Completed',   color:'#34C759', bg:'#FFF5E8', dot:'#34C759' },
  cancelled: { label:'Cancelled',   color:'#FF3B30', bg:'#FFE8E8', dot:'#FF3B30' },
} as const;

export default function BookingsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabType>('ongoing');

  const tabs: TabType[] = ['ongoing', 'completed', 'cancelled'];

  const filtered = BOOKINGS.filter(b => {
    if (activeTab === 'ongoing') return b.status === 'ongoing' || b.status === 'upcoming';
    return b.status === activeTab;
  });

  return (
    <View className="flex-1 bg-[#FFF8F3]" style={{ paddingTop: insets.top }}>

      {/* Header */}
      <BlurView intensity={90} tint="light" className="px-5 pt-4 pb-4 border-b border-black/[0.06]">
        <View className="flex-row items-center justify-between mb-4">
          <View>
            <Text className="text-[28px] font-extrabold text-[#241F1B]">Bookings</Text>
            <Text className="text-sm text-[#A19185]">Manage your appointments</Text>
          </View>
          <TouchableOpacity
            onPress={() => router.push('/booking/new')}
            activeOpacity={0.85}
            className="rounded-2xl overflow-hidden"
          >
            <LinearGradient colors={['#D946EF', '#FF8A5B']} className="px-4 py-2.5 rounded-2xl" start={{x:0,y:0}} end={{x:1,y:0}}>
              <Text className="text-white text-sm font-bold">+ New</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Tabs */}
        <View className="flex-row bg-[#FFF1E8] rounded-2xl p-1 gap-1">
          {tabs.map(tab => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              activeOpacity={0.8}
              className="flex-1 py-2.5 rounded-xl items-center"
              style={activeTab === tab ? {
                backgroundColor: '#fff',
                shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 8, elevation: 3,
              } : undefined}
            >
              <Text className={`text-sm capitalize ${activeTab === tab ? 'font-bold text-[#241F1B]' : 'font-medium text-[#A19185]'}`}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </BlurView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20, gap: 14, paddingBottom: 110 }}>
        {filtered.length === 0 && (
          <View className="items-center py-16">
            <Text className="text-6xl mb-4">📋</Text>
            <Text className="text-lg font-bold text-[#241F1B] mb-2">No bookings</Text>
            <Text className="text-sm text-[#A19185] text-center">Your {activeTab} bookings will appear here</Text>
          </View>
        )}

        {filtered.map(booking => {
          const cfg = STATUS_CONFIG[booking.status] ?? STATUS_CONFIG.upcoming;
          return (
            <View
              key={booking.id}
              className="bg-white rounded-[24px] overflow-hidden"
              style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.07, shadowRadius: 16, elevation: 5 }}
            >
              {/* Top gradient bar */}
              <LinearGradient colors={booking.gradient} className="h-1.5" start={{x:0,y:0}} end={{x:1,y:0}} />

              <View className="p-4">
                {/* Title row */}
                <View className="flex-row items-start gap-3 mb-3">
                  <LinearGradient colors={booking.gradient} className="w-12 h-12 rounded-2xl items-center justify-center flex-shrink-0">
                    <Text className="text-2xl">{booking.emoji}</Text>
                  </LinearGradient>
                  <View className="flex-1">
                    <Text className="text-[16px] font-bold text-[#241F1B] mb-0.5">{booking.service}</Text>
                    <Text className="text-[13px] text-[#A19185]">{booking.provider}</Text>
                  </View>
                  {/* Status badge */}
                  <View className="flex-row items-center gap-1.5 px-2.5 py-1.5 rounded-full" style={{ backgroundColor: cfg.bg }}>
                    <View className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: cfg.dot }} />
                    <Text className="text-[11px] font-bold" style={{ color: cfg.color }}>{cfg.label}</Text>
                  </View>
                </View>

                {/* Details */}
                <View className="bg-[#FFF8F3] rounded-2xl p-3 mb-3 gap-2">
                  {[
                    { icon:'📅', label: booking.date + ' · ' + booking.time },
                    { icon:'📍', label: booking.address },
                    { icon:'💰', label: booking.price },
                  ].map((d, i) => (
                    <View key={i} className="flex-row items-center gap-2">
                      <Text className="text-sm w-5">{d.icon}</Text>
                      <Text className="text-[13px] text-[#7C6F65] font-medium flex-1">{d.label}</Text>
                    </View>
                  ))}
                </View>

                {/* Actions */}
                <View className="flex-row gap-2">
                  {(booking.status === 'ongoing' || booking.status === 'upcoming') && (
                    <>
                      <TouchableOpacity
                        className="flex-1 py-2.5 rounded-xl border border-[#F1DDD2] items-center"
                        activeOpacity={0.8}
                        onPress={() => router.push(`/chat/1`)}
                      >
                        <Text className="text-[13px] font-semibold text-[#D946EF]">💬 Chat</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        className="flex-1 py-2.5 rounded-xl overflow-hidden items-center"
                        activeOpacity={0.85}
                        onPress={() => router.push('/tracking')}
                      >
                        <LinearGradient colors={booking.gradient} className="absolute inset-0 rounded-xl" start={{x:0,y:0}} end={{x:1,y:0}} />
                        <Text className="text-[13px] font-bold text-white">📍 Track</Text>
                      </TouchableOpacity>
                    </>
                  )}
                  {booking.status === 'completed' && (
                    <>
                      <TouchableOpacity className="flex-1 py-2.5 rounded-xl border border-[#F1DDD2] items-center" activeOpacity={0.8}>
                        <Text className="text-[13px] font-semibold text-[#7C6F65]">⬇️ Invoice</Text>
                      </TouchableOpacity>
                      <TouchableOpacity className="flex-1 py-2.5 rounded-xl overflow-hidden items-center" activeOpacity={0.85}>
                        <LinearGradient colors={['#34C759','#30B0C7']} className="absolute inset-0 rounded-xl" start={{x:0,y:0}} end={{x:1,y:0}} />
                        <Text className="text-[13px] font-bold text-white">⭐ Review</Text>
                      </TouchableOpacity>
                    </>
                  )}
                  {booking.status === 'cancelled' && (
                    <TouchableOpacity className="flex-1 py-2.5 rounded-xl overflow-hidden items-center" activeOpacity={0.85}>
                      <LinearGradient colors={['#D946EF','#FF8A5B']} className="absolute inset-0 rounded-xl" start={{x:0,y:0}} end={{x:1,y:0}} />
                      <Text className="text-[13px] font-bold text-white">🔄 Rebook</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}
