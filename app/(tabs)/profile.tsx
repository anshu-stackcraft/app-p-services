import { View, Text, ScrollView, TouchableOpacity, Switch, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { GirlImages } from '../../src/theme/girls';

interface MenuRow {
  icon: string;
  label: string;
  sublabel?: string;
  color: string;
  bg: string;
  onPress: () => void;
  rightSlot?: React.ReactNode;
  danger?: boolean;
}

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [notificationsOn, setNotificationsOn] = useState(true);

  const MENU_SECTIONS: { title: string; items: MenuRow[] }[] = [
    {
      title: 'Account',
      items: [
        { icon:'EP', label:'Edit Profile',     sublabel:'Update your info',         color:'#D946EF', bg:'#FDF0FF', onPress:() => {} },
        { icon:'PW', label:'Change Password',  sublabel:'Keep your account secure', color:'#FF8A5B', bg:'#FFF1EA', onPress:() => {} },
        { icon:'CD', label:'Saved Cards',      sublabel:'2 cards linked',           color:'#34C759', bg:'#FFF5E8', onPress:() => {} },
        { icon:'AD', label:'Saved Addresses',  sublabel:'3 locations saved',        color:'#FB923C', bg:'#FFF4E8', onPress:() => {} },
      ],
    },
    {
      title: 'Preferences',
      items: [
        {
          icon:'NT', label:'Push Notifications', sublabel:'Booking & chat alerts', color:'#EC4899', bg:'#FFF0F5',
          onPress:() => {},
          rightSlot: (
            <Switch
              value={notificationsOn}
              onValueChange={setNotificationsOn}
              trackColor={{ false:'#F1DDD2', true:'#34C759' }}
              thumbColor="#fff"
            />
          ),
        },
        { icon:'LN', label:'Language',      sublabel:'English',    color:'#30B0C7', bg:'#FFF3E0', onPress:() => {} },
        { icon:'TH', label:'Theme',         sublabel:'Light Mode', color:'#C026D3', bg:'#FDF0FF', onPress:() => {} },
      ],
    },
    {
      title: 'Support',
      items: [
        { icon:'HS', label:'Help & Support',   sublabel:'Get help anytime', color:'#D946EF', bg:'#FDF0FF', onPress:() => {} },
        { icon:'RT', label:'Rate the App',     sublabel:'Love us? Tell others!', color:'#FACC15', bg:'#FFFBE5', onPress:() => {} },
        { icon:'PP', label:'Privacy Policy',   sublabel:'How we use your data', color:'#A19185', bg:'#FFF1E8', onPress:() => {} },
        { icon:'TS', label:'Terms of Service', sublabel:'Our agreements',        color:'#A19185', bg:'#FFF1E8', onPress:() => {} },
      ],
    },
    {
      title: 'Danger Zone',
      items: [
        { icon:'LO', label:'Logout',          color:'#FF3B30', bg:'#FFE8E8', onPress:() => router.replace('/auth/login'), danger:true },
        { icon:'DA', label:'Delete Account', color:'#FF3B30', bg:'#FFE8E8', onPress:() => {},                           danger:true },
      ],
    },
  ];

  const STATS = [
    { icon:'BK', value:'24',  label:'Bookings',  color:'#D946EF' },
    { icon:'RT', value:'4.9', label:'Rating',    color:'#FB923C' },
    { icon:'SV', value:'15K', label:'Saved',     color:'#34C759' },
    { icon:'FV', value:'12',  label:'Favourites', color:'#EC4899' },
  ];

  return (
    <View className="flex-1 bg-[#FFF8F3]" style={{ paddingTop: insets.top }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 110 }}>

        {/* Profile hero */}
        <LinearGradient colors={['#D946EF', '#FF8A5B']} className="mx-5 mt-4 rounded-[28px] p-5 overflow-hidden"
          start={{x:0,y:0}} end={{x:1,y:1}}
          style={{ shadowColor:'#D946EF', shadowOffset:{width:0,height:8}, shadowOpacity:0.3, shadowRadius:20, elevation:10 }}>
          {/* Decorative blobs */}
          <View className="absolute w-36 h-36 rounded-full -top-8 -right-8"
            style={{ backgroundColor:'rgba(255,255,255,0.1)' }} />
          <View className="absolute w-24 h-24 rounded-full -bottom-6 -left-6"
            style={{ backgroundColor:'rgba(255,255,255,0.08)' }} />

          <View className="flex-row items-center gap-4 mb-5">
            <View className="relative">
              <View className="w-20 h-20 rounded-full bg-white/20 items-center justify-center border-3 border-white/30">
                <Image source={GirlImages.avatar} className="w-[78px] h-[78px] rounded-full" resizeMode="cover" />
              </View>
              <TouchableOpacity
                className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-white items-center justify-center"
                style={{ shadowColor:'#000', shadowOpacity:0.15, shadowRadius:4, elevation:3 }}
                activeOpacity={0.8}
              >
                <Text className="text-sm">ED</Text>
              </TouchableOpacity>
            </View>
            <View className="flex-1">
              <Text className="text-2xl font-extrabold text-white mb-0.5">Rahul Kumar</Text>
              <Text className="text-white/80 text-sm mb-1.5">rahul.kumar@email.com</Text>
              <View className="flex-row items-center gap-1.5">
                <View className="w-2 h-2 rounded-full bg-[#34C759]" />
                <Text className="text-white/90 text-xs font-semibold">Premium Member</Text>
              </View>
            </View>
          </View>

          {/* Stats row */}
          <View className="flex-row">
            {STATS.map((s, i) => (
              <View key={s.label} className={`flex-1 items-center ${i < STATS.length - 1 ? 'border-r border-white/20' : ''}`}>
                <Text className="text-xl mb-0.5">{s.icon}</Text>
                <Text className="text-white font-extrabold text-base">{s.value}</Text>
                <Text className="text-white/70 text-[10px]">{s.label}</Text>
              </View>
            ))}
          </View>
        </LinearGradient>

        {/* Booking CTA */}
        <TouchableOpacity activeOpacity={0.88} onPress={() => router.push('/booking/new')}
          className="mx-5 mt-4 flex-row items-center gap-3 bg-white rounded-[20px] p-4 border border-[#D946EF]/20"
          style={{ shadowColor:'#D946EF', shadowOffset:{width:0,height:4}, shadowOpacity:0.1, shadowRadius:12, elevation:4 }}>
          <LinearGradient colors={['#FB923C','#EC4899']} className="w-12 h-12 rounded-2xl items-center justify-center">
            <Text className="text-2xl">BK</Text>
          </LinearGradient>
          <View className="flex-1">
            <Text className="text-base font-bold text-[#241F1B]">Booking History</Text>
            <Text className="text-[13px] text-[#A19185]">View all past & upcoming bookings</Text>
          </View>
          <Text className="text-[#A19185] text-lg">{">"}</Text>
        </TouchableOpacity>

        {/* Menu sections */}
        {MENU_SECTIONS.map(section => (
          <View key={section.title} className="mt-5 mx-5">
            <Text className="text-[13px] font-bold text-[#A19185] uppercase tracking-widest mb-2 ml-1">
              {section.title}
            </Text>
            <View className="bg-white rounded-[20px] overflow-hidden"
              style={{ shadowColor:'#000', shadowOffset:{width:0,height:2}, shadowOpacity:0.05, shadowRadius:8, elevation:2 }}>
              {section.items.map((item, idx) => (
                <TouchableOpacity
                  key={item.label}
                  onPress={item.onPress}
                  activeOpacity={0.8}
                  className={`flex-row items-center p-4 gap-3 ${idx < section.items.length - 1 ? 'border-b border-[#FFF1E8]' : ''}`}
                >
                  <View className="w-10 h-10 rounded-[12px] items-center justify-center"
                    style={{ backgroundColor: item.bg }}>
                    <Text className="text-[18px]">{item.icon}</Text>
                  </View>
                  <View className="flex-1">
                    <Text className={`text-[15px] font-semibold ${item.danger ? 'text-[#FF3B30]' : 'text-[#241F1B]'}`}>
                      {item.label}
                    </Text>
                    {item.sublabel && (
                      <Text className="text-[12px] text-[#A19185] mt-0.5">{item.sublabel}</Text>
                    )}
                  </View>
                  {item.rightSlot ?? (
                    <Text className="text-[#C7C7CC] text-lg">{">"}</Text>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        <Text className="text-center text-[12px] text-[#A19185] mt-6">
          Premium Services v1.0.0 | Made with care
        </Text>
      </ScrollView>
    </View>
  );
}