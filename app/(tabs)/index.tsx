import { useState, useRef } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, TextInput,
  Dimensions, Animated, Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { GirlImages, ServiceGirlById } from '../../src/theme/girls';

const { width } = Dimensions.get('window');

interface Category { id: string; icon: string; name: string; color: string; bg: string; }
interface Service  { id: string; title: string; provider: string; rating: number; reviews: number; price: string; time: string; badge: string; badgeColor: string; }
interface Provider { name: string; role: string; rating: number; jobs: number; online: boolean; badge: string; badgeColor: string; }
interface Banner   { id: string; title: string; subtitle: string; gradient: [string, string]; emoji: string; }

const CATEGORIES: Category[] = [
  { id:'1', icon:'🔧', name:'Plumbing',    color:'#D946EF', bg:'#FDF0FF' },
  { id:'2', icon:'⚡', name:'Electric',    color:'#FB923C', bg:'#FFF4E8' },
  { id:'3', icon:'❄️', name:'AC Repair',   color:'#30B0C7', bg:'#FFF3E0' },
  { id:'4', icon:'🧹', name:'Cleaning',    color:'#34C759', bg:'#FFF5E8' },
  { id:'5', icon:'🎨', name:'Painter',     color:'#EC4899', bg:'#FFF0F5' },
  { id:'6', icon:'🪚', name:'Carpenter',   color:'#C026D3', bg:'#FDF0FF' },
  { id:'7', icon:'💄', name:'Beauty',      color:'#EC4899', bg:'#FFF0F5' },
  { id:'8', icon:'👕', name:'Laundry',     color:'#FF8A5B', bg:'#FFF1EA' },
];

const SERVICES: Service[] = [
  { id:'1', title:'Deep Home Cleaning',     provider:'CleanPro Services',  rating:4.9, reviews:234, price:'₹999',   time:'2hrs',   badge:'Popular',   badgeColor:'#D946EF' },
  { id:'2', title:'AC Installation & Repair',provider:'CoolBreeze Tech',   rating:4.8, reviews:189, price:'₹1,499', time:'3hrs',   badge:'Top Rated', badgeColor:'#34C759' },
  { id:'3', title:'Full House Painting',    provider:'ColorMaster Pro',    rating:4.7, reviews:156, price:'₹5,999', time:'2 days', badge:'Premium',   badgeColor:'#C026D3' },
  { id:'4', title:'Electrical Wiring Fix',  provider:'VoltFix Express',    rating:4.9, reviews:302, price:'₹799',   time:'1hr',    badge:'Express',   badgeColor:'#FB923C' },
  { id:'5', title:'Pipe Leak Repair',       provider:'AquaFix Pro',        rating:4.8, reviews:178, price:'₹649',   time:'1hr',    badge:'Nearby',    badgeColor:'#EC4899' },
  { id:'6', title:'Furniture Repair',       provider:'WoodCraft Studio',   rating:4.6, reviews:94,  price:'₹1,299', time:'2hrs',   badge:'New',       badgeColor:'#FF8A5B' },
];

const BANNERS: Banner[] = [
  { id:'1', title:'50% OFF First Booking', subtitle:'Use code PREMIUM50',             gradient:['#D946EF','#FF8A5B'], emoji:'🎉' },
  { id:'2', title:'Free Home Inspection',  subtitle:'Book any service today',          gradient:['#34C759','#30B0C7'], emoji:'🏠' },
  { id:'3', title:'Premium Membership',    subtitle:'Unlimited bookings & priority',   gradient:['#EC4899','#C026D3'], emoji:'👑' },
];

const PROVIDERS: Provider[] = [
  { name:'Amit Sharma', role:'Plumber',      rating:4.9, jobs:234, online:true,  badge:'⭐ Top',       badgeColor:'#FB923C' },
  { name:'Priya Singh', role:'Cleaner',      rating:4.8, jobs:189, online:true,  badge:'✅ Verified',  badgeColor:'#34C759' },
  { name:'Raj Kumar',   role:'Electrician',  rating:4.7, jobs:156, online:false, badge:'🔥 Hot',       badgeColor:'#FF3B30' },
  { name:'Sunita Devi', role:'Beauty Expert',rating:4.9, jobs:312, online:true,  badge:'👑 Premium',   badgeColor:'#C026D3' },
];

interface SectionHeaderProps { title: string; subtitle?: string; onSeeAll?: () => void; }
function SectionHeader({ title, subtitle, onSeeAll }: SectionHeaderProps) {
  return (
    <View className="flex-row justify-between items-end px-5 mb-3.5">
      <View>
        <Text className="text-xl font-extrabold text-[#241F1B]">{title}</Text>
        {subtitle && <Text className="text-xs text-[#A19185] mt-0.5">{subtitle}</Text>}
      </View>
      {onSeeAll && (
        <TouchableOpacity onPress={onSeeAll} activeOpacity={0.7}>
          <Text className="text-sm font-semibold text-[#D946EF]">See All →</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

interface ServiceCardProps { service: Service; onPress: () => void; }
function ServiceCard({ service, onPress }: ServiceCardProps) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  return (
    <Animated.View
      className="bg-white rounded-[20px] overflow-hidden"
      style={[
        { transform: [{ scale: scaleAnim }] },
        { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.07, shadowRadius: 16, elevation: 5 },
      ]}
    >
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={1}
        onPressIn={() => Animated.spring(scaleAnim, { toValue: 0.97, useNativeDriver: true, tension: 200, friction: 10 }).start()}
        onPressOut={() => Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, tension: 200, friction: 10 }).start()}
      >
        {/* Hero */}
        <Image
          source={ServiceGirlById[service.id] ?? GirlImages.main}
          className="h-36 w-full"
          resizeMode="cover"
        />
        <View
          className="absolute top-3 left-3 px-2.5 py-1 rounded-full"
          style={{ backgroundColor: service.badgeColor }}
        >
          <Text className="text-white text-[11px] font-bold">{service.badge}</Text>
        </View>

        {/* Info */}
        <View className="p-3.5">
          <Text className="text-base font-bold text-[#241F1B] mb-1" numberOfLines={1}>{service.title}</Text>
          <Text className="text-[13px] text-[#A19185] mb-2" numberOfLines={1}>{service.provider}</Text>
          <View className="flex-row items-center gap-1 mb-2.5">
            <Text className="text-xs font-semibold text-[#241F1B]">⭐ {service.rating}</Text>
            <Text className="text-[#E3CEC2] text-xs">·</Text>
            <Text className="text-xs text-[#A19185]">{service.reviews} reviews</Text>
            <Text className="text-[#E3CEC2] text-xs">·</Text>
            <Text className="text-xs text-[#A19185]">⏱ {service.time}</Text>
          </View>
          <View className="flex-row items-center justify-between">
            <Text className="text-xl font-extrabold text-[#241F1B]">{service.price}</Text>
            <TouchableOpacity onPress={onPress} activeOpacity={0.85} className="rounded-xl overflow-hidden">
              <LinearGradient colors={['#D946EF', '#FF8A5B']} className="px-5 py-2 rounded-xl" start={{ x:0,y:0 }} end={{ x:1,y:0 }}>
                <Text className="text-white text-sm font-bold">Book</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

interface ProviderCardProps { provider: Provider; onPress: () => void; }
function ProviderCard({ provider, onPress }: ProviderCardProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.88}
      className="w-36 bg-white rounded-[20px] p-3.5 items-center"
      style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.06, shadowRadius: 12, elevation: 4 }}
    >
      <View className="relative mb-2">
        <Image source={GirlImages.avatar} className="w-14 h-14 rounded-full" resizeMode="cover" />
        {provider.online && (
          <View className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-[#34C759] border-2 border-white" />
        )}
      </View>
      <View
        className="rounded-xl px-2 py-0.5 mb-1.5 border"
        style={{ backgroundColor: provider.badgeColor + '20', borderColor: provider.badgeColor + '40' }}
      >
        <Text className="text-[10px] font-bold" style={{ color: provider.badgeColor }}>{provider.badge}</Text>
      </View>
      <Text className="text-[13px] font-bold text-[#241F1B] text-center mb-0.5" numberOfLines={1}>{provider.name}</Text>
      <Text className="text-[11px] text-[#A19185] text-center mb-2">{provider.role}</Text>
      <View className="flex-row gap-2">
        <Text className="text-[11px] font-semibold text-[#241F1B]">⭐ {provider.rating}</Text>
        <Text className="text-[11px] text-[#A19185]">{provider.jobs} jobs</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [search, setSearch]             = useState('');
  const [selectedCat, setSelectedCat]   = useState<string | null>(null);
  const scrollY = useRef(new Animated.Value(0)).current;

  const headerOpacity = scrollY.interpolate({ inputRange: [0, 80], outputRange: [0, 1], extrapolate: 'clamp' });

  return (
    <View className="flex-1 bg-[#FFF8F3]" style={{ paddingTop: insets.top }}>

      {/* Sticky blur header on scroll */}
      <Animated.View
        className="absolute top-0 left-0 right-0 z-50"
        style={{ opacity: headerOpacity }}
      >
        <BlurView intensity={90} tint="light" className="border-b border-black/10">
          <Text className="text-[18px] font-bold text-[#241F1B] text-center py-3 pt-12">
            Premium Services
          </Text>
        </BlurView>
      </Animated.View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 110 }}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: false })}
        scrollEventThrottle={16}
      >
        {/* Greeting */}
        <View className="flex-row justify-between items-start px-5 pt-4 pb-5">
          <View className="flex-1">
            <Text className="text-sm text-[#A19185] mb-0.5">Good Morning! 👋</Text>
            <Text className="text-[26px] font-extrabold text-[#241F1B] mb-1">Rahul Kumar</Text>
            <View className="flex-row items-center gap-1">
              <Text className="text-[13px]">📍</Text>
              <Text className="text-[13px] text-[#7C6F65] font-medium">New Delhi, India</Text>
            </View>
          </View>
          <TouchableOpacity activeOpacity={0.8} className="relative">
            <LinearGradient colors={['#D946EF', '#FF8A5B']} className="w-12 h-12 rounded-full items-center justify-center">
              <Text className="text-white text-base font-bold">RK</Text>
            </LinearGradient>
            <View className="absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full bg-[#34C759] border-2 border-[#FFF8F3]" />
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View className="px-5 mb-6">
          <BlurView
            intensity={60} tint="light"
            className="flex-row items-center rounded-[18px] overflow-hidden border border-black/[0.06] px-4"
            style={{ shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 12, elevation: 3 }}
          >
            <Text className="text-lg mr-2.5">🔍</Text>
            <TextInput
              className="flex-1 text-base text-[#241F1B] py-3"
              placeholder="Search services, providers..."
              placeholderTextColor="#A19185"
              value={search}
              onChangeText={setSearch}
              style={{ backgroundColor: 'transparent' }}
            />
            <TouchableOpacity activeOpacity={0.7}>
              <LinearGradient colors={['#D946EF', '#FF8A5B']} className="w-9 h-9 rounded-xl items-center justify-center">
                <Text className="text-base">⚙️</Text>
              </LinearGradient>
            </TouchableOpacity>
          </BlurView>
        </View>

        {/* Promo banners */}
        <ScrollView
          horizontal showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, gap: 14 }}
          className="mb-7"
        >
          {BANNERS.map(b => (
            <TouchableOpacity key={b.id} activeOpacity={0.9}>
              <LinearGradient
                colors={b.gradient}
                className="rounded-3xl p-5 overflow-hidden relative"
                style={{ width: width - 80, minHeight: 120 }}
                start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
              >
                <View className="absolute w-28 h-28 rounded-full -top-8 -right-8"
                  style={{ backgroundColor: 'rgba(255,255,255,0.12)' }} />
                <View className="absolute w-20 h-20 rounded-full -bottom-5 -left-5"
                  style={{ backgroundColor: 'rgba(255,255,255,0.08)' }} />
                <View className="flex-row items-center gap-3 mb-3">
                  <Text className="text-4xl">{b.emoji}</Text>
                  <View className="flex-1">
                    <Text className="text-[18px] font-extrabold text-white mb-1">{b.title}</Text>
                    <Text className="text-[13px] text-white/80">{b.subtitle}</Text>
                  </View>
                  <Image source={GirlImages.green} className="w-16 h-16 rounded-2xl" resizeMode="cover" />
                </View>
                <View className="self-start px-4 py-2 rounded-xl border border-white/30"
                  style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}>
                  <Text className="text-white text-sm font-bold">Book Now →</Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Categories */}
        <SectionHeader title="Categories" subtitle="What do you need?" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, gap: 12, paddingBottom: 8 }}
          className="mb-7">
          {CATEGORIES.map(cat => (
            <TouchableOpacity
              key={cat.id}
              activeOpacity={0.8}
              className="items-center w-[70px]"
              onPress={() => setSelectedCat(selectedCat === cat.id ? null : cat.id)}
            >
              <View
                className="w-14 h-14 rounded-[18px] items-center justify-center mb-1.5"
                style={{
                  backgroundColor: selectedCat === cat.id ? cat.color : cat.bg,
                  shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
                }}
              >
                <Text className="text-2xl">{cat.icon}</Text>
              </View>
              <Text
                className="text-[11px] text-center"
                style={{ color: selectedCat === cat.id ? cat.color : '#7C6F65', fontWeight: selectedCat === cat.id ? '700' : '500' }}
              >{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Stats */}
        <View className="flex-row gap-2.5 px-5 mb-7">
          {[
            { icon:'✅', label:'Verified',   value:'500+', color:'#34C759' },
            { icon:'⭐', label:'Avg Rating', value:'4.8',  color:'#FB923C' },
            { icon:'🏠', label:'Jobs Done',  value:'12K+', color:'#D946EF' },
            { icon:'🏙️', label:'Cities',    value:'25+',  color:'#C026D3' },
          ].map(s => (
            <View
              key={s.label}
              className="flex-1 bg-white rounded-2xl p-3 items-center"
              style={{ shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 8, elevation: 2 }}
            >
              <Text className="text-xl mb-1">{s.icon}</Text>
              <Text className="text-[15px] font-extrabold mb-0.5" style={{ color: s.color }}>{s.value}</Text>
              <Text className="text-[10px] text-[#A19185] font-medium">{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Services */}
        <SectionHeader title="Popular Services" subtitle="Trending near you" onSeeAll={() => {}} />
        <View className="px-5 gap-3.5 mb-7">
          {SERVICES.map(s => (
            <ServiceCard key={s.id} service={s} onPress={() => router.push(`/service/${s.id}`)} />
          ))}
        </View>

        {/* Nearby providers */}
        <SectionHeader title="Nearby Providers" subtitle="Within 5km" onSeeAll={() => {}} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}
          className="mb-2">
          {PROVIDERS.map((p, i) => (
            <ProviderCard key={i} provider={p} onPress={() => router.push(`/provider/${i + 1}`)} />
          ))}
        </ScrollView>
      </Animated.ScrollView>
    </View>
  );
}
