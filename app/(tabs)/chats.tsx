import { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  TextInput, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

interface Chat {
  id: string;
  name: string;
  role: string;
  lastMsg: string;
  time: string;
  unread: number;
  online: boolean;
  gradient: [string, string];
  initials: string;
}

const CHATS: Chat[] = [
  { id:'1', name:'Amit Sharma',   role:'Plumber',       lastMsg:'I am 5 minutes away! 🚗',       time:'2m',  unread:2, online:true,  gradient:['#D946EF','#FF8A5B'], initials:'AS' },
  { id:'2', name:'Priya Singh',   role:'Cleaner',        lastMsg:'Job completed! Please review ✅', time:'15m', unread:1, online:true,  gradient:['#34C759','#30B0C7'], initials:'PS' },
  { id:'3', name:'Raj Kumar',     role:'Electrician',    lastMsg:'Typing…',                        time:'1h',  unread:0, online:false, gradient:['#FB923C','#EC4899'], initials:'RK' },
  { id:'4', name:'Sunita Devi',   role:'Beauty Expert',  lastMsg:'Your appointment is confirmed 💅',time:'2h',  unread:3, online:true,  gradient:['#C026D3','#FF8A5B'], initials:'SD' },
  { id:'5', name:'Mohan Lal',     role:'Carpenter',      lastMsg:'Sent a photo 📸',                 time:'3h',  unread:0, online:false, gradient:['#EC4899','#FB923C'], initials:'ML' },
  { id:'6', name:'Kavita Verma',  role:'AC Technician',  lastMsg:'Parts ordered, will arrive tmrw', time:'1d',  unread:0, online:false, gradient:['#30B0C7','#D946EF'], initials:'KV' },
];

export default function ChatsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [search, setSearch] = useState('');

  const filtered = CHATS.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View className="flex-1 bg-[#FFF8F3]" style={{ paddingTop: insets.top }}>

      {/* Header */}
      <BlurView intensity={90} tint="light" className="px-5 pt-4 pb-3 border-b border-black/[0.06]">
        <View className="flex-row items-center justify-between mb-3">
          <View>
            <Text className="text-[28px] font-extrabold text-[#241F1B]">Messages</Text>
            <Text className="text-sm text-[#A19185]">6 active conversations</Text>
          </View>
          <TouchableOpacity
            className="w-10 h-10 rounded-full items-center justify-center"
            style={{ backgroundColor: '#D946EF18' }}
            activeOpacity={0.7}
          >
            <Text className="text-lg">✏️</Text>
          </TouchableOpacity>
        </View>
        {/* Search */}
        <View className="flex-row items-center bg-[#FFF1E8] rounded-2xl px-4 h-11">
          <Text className="text-base mr-2">🔍</Text>
          <TextInput
            className="flex-1 text-base text-[#241F1B]"
            placeholder="Search messages..."
            placeholderTextColor="#A19185"
            value={search}
            onChangeText={setSearch}
            style={{ backgroundColor: 'transparent' }}
          />
        </View>
      </BlurView>

      {/* Online strip */}
      <ScrollView
        horizontal showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingVertical: 14, gap: 14 }}
      >
        {CHATS.filter(c => c.online).map(c => (
          <TouchableOpacity key={c.id} className="items-center" activeOpacity={0.8}
            onPress={() => router.push(`/chat/${c.id}`)}>
            <View className="relative">
              <LinearGradient colors={c.gradient} className="w-14 h-14 rounded-full items-center justify-center">
                <Text className="text-white text-base font-bold">{c.initials}</Text>
              </LinearGradient>
              <View className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-[#34C759] border-2 border-[#FFF8F3]" />
            </View>
            <Text className="text-[11px] text-[#4D433C] font-medium mt-1.5 text-center" numberOfLines={1}
              style={{ maxWidth: 56 }}>
              {c.name.split(' ')[0]}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Chat list */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 110 }}>
        {filtered.map((chat, idx) => (
          <TouchableOpacity
            key={chat.id}
            activeOpacity={0.85}
            onPress={() => router.push(`/chat/${chat.id}`)}
            className="flex-row items-center px-5 py-3.5 mx-4 mb-2 bg-white rounded-2xl"
            style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 }}
          >
            {/* Avatar */}
            <View className="relative mr-3">
              <LinearGradient colors={chat.gradient} className="w-14 h-14 rounded-full items-center justify-center">
                <Text className="text-white text-base font-bold">{chat.initials}</Text>
              </LinearGradient>
              {chat.online && (
                <View className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-[#34C759] border-2 border-white" />
              )}
            </View>

            {/* Content */}
            <View className="flex-1 min-w-0">
              <View className="flex-row justify-between items-center mb-0.5">
                <Text className="text-[15px] font-bold text-[#241F1B]">{chat.name}</Text>
                <Text className="text-[12px] text-[#A19185]">{chat.time}</Text>
              </View>
              <Text className="text-[12px] text-[#A19185] mb-1">{chat.role}</Text>
              <View className="flex-row justify-between items-center">
                <Text className="text-[13px] text-[#7C6F65] flex-1 mr-2" numberOfLines={1}>
                  {chat.lastMsg}
                </Text>
                {chat.unread > 0 && (
                  <View className="bg-[#D946EF] rounded-full min-w-[20px] h-5 items-center justify-center px-1.5">
                    <Text className="text-white text-[11px] font-bold">{chat.unread}</Text>
                  </View>
                )}
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}
