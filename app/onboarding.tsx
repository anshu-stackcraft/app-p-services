import { useRef, useState } from 'react';
import {
  View, Text, TouchableOpacity, Animated,
  FlatList, Dimensions, ListRenderItemInfo, Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { GirlImages } from '../src/theme/girls';

const { width } = Dimensions.get('window');

interface Slide {
  id: string;
  image: number;
  title: string;
  subtitle: string;
  gradient: [string, string];
  bg: string;
  accent: string;
}

const SLIDES: Slide[] = [
  {
    id: '1', image: GirlImages.main,
    title: 'Find Trusted\nHome Services',
    subtitle: 'Book plumbers, electricians, cleaners & more in seconds. Verified professionals at your doorstep.',
    gradient: ['#D946EF', '#FF8A5B'], bg: '#FFF1EA', accent: '#D946EF',
  },
  {
    id: '2', image: GirlImages.hoodie,
    title: 'Real-Time Chat\nWith Professionals',
    subtitle: 'iMessage-style chat. Send voice notes, photos, and track your service provider live.',
    gradient: ['#34C759', '#30B0C7'], bg: '#F0FFF4', accent: '#34C759',
  },
  {
    id: '3', image: GirlImages.green,
    title: 'Track Your\nBookings Live',
    subtitle: 'Real-time GPS tracking, ETA updates, and instant payment — all in one premium experience.',
    gradient: ['#EC4899', '#FB923C'], bg: '#FFF0F3', accent: '#EC4899',
  },
];

interface SlideItemProps {
  item: Slide;
  index: number;
  scrollX: Animated.Value;
}

function SlideItem({ item, index, scrollX }: SlideItemProps) {
  const inputRange = [(index - 1) * width, index * width, (index + 1) * width];
  const scale   = scrollX.interpolate({ inputRange, outputRange: [0.82, 1, 0.82], extrapolate: 'clamp' });
  const opacity = scrollX.interpolate({ inputRange, outputRange: [0.4, 1, 0.4], extrapolate: 'clamp' });

  return (
    <View style={{ width, backgroundColor: item.bg }} className="pt-20 items-center px-6">
      <Animated.View style={{ width: width - 48, transform: [{ scale }], opacity }} className="mb-8">
        {/* Hero card */}
        <LinearGradient
          colors={item.gradient}
          className="h-64 rounded-[32px] items-center justify-center overflow-hidden"
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        >
          <Image source={item.image} className="w-full h-full" resizeMode="cover" />
          {/* Decorative blobs */}
          <View className="absolute w-28 h-28 rounded-full -top-8 -right-8"
            style={{ backgroundColor: 'rgba(255,255,255,0.18)' }} />
          <View className="absolute w-20 h-20 rounded-full -bottom-5 -left-5"
            style={{ backgroundColor: 'rgba(255,255,255,0.13)' }} />
        </LinearGradient>

        {/* Feature pills for slide 1 */}
        {index === 0 && (
          <View className="flex-row flex-wrap gap-2 mt-4 justify-center">
            {['🔧 Plumbing', '⚡ Electrician', '🧹 Cleaning', '❄️ AC Repair'].map(s => (
              <View key={s} className="px-3 py-1.5 rounded-full border"
                style={{ backgroundColor: item.accent + '18', borderColor: item.accent + '40' }}>
                <Text className="text-xs font-bold" style={{ color: item.accent }}>{s}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Chat preview for slide 2 */}
        {index === 1 && (
          <View className="mt-4 gap-2 px-2">
            <View className="self-start bg-white rounded-[18px] rounded-bl-sm px-4 py-2.5"
              style={{ shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 }}>
              <Text className="text-sm font-medium text-[#241F1B]">Hello! On my way 🚗</Text>
            </View>
            <View className="self-end rounded-[18px] rounded-br-sm px-4 py-2.5"
              style={{ backgroundColor: item.accent }}>
              <Text className="text-sm font-medium text-white">Great! See you soon 👍</Text>
            </View>
          </View>
        )}

        {/* Tracking card for slide 3 */}
        {index === 2 && (
          <View className="bg-white rounded-2xl p-4 mt-4"
            style={{ shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 }}>
            <View className="flex-row items-center mb-2.5">
              <View className="w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: item.accent }} />
              <Text className="flex-1 text-sm font-semibold text-[#241F1B]">Provider en route</Text>
              <Text className="text-sm font-bold" style={{ color: item.accent }}>5 min</Text>
            </View>
            <View className="h-1.5 rounded-full" style={{ backgroundColor: item.accent + '20' }}>
              <View className="h-1.5 rounded-full w-2/3" style={{ backgroundColor: item.accent }} />
            </View>
          </View>
        )}
      </Animated.View>

      <Text className="text-3xl font-extrabold text-[#241F1B] text-center leading-10 mb-3 tracking-tight">
        {item.title}
      </Text>
      <Text className="text-base text-[#7C6F65] text-center leading-6 px-2">
        {item.subtitle}
      </Text>
    </View>
  );
}

export default function OnboardingScreen() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList<Slide>>(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  const goNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
      setCurrentIndex(i => i + 1);
    } else {
      router.replace('/auth/login');
    }
  };

  return (
    <View className="flex-1 bg-[#FFF8F3]">
      <StatusBar style="dark" />

      {/* Skip */}
      <TouchableOpacity
        className="absolute top-14 right-6 z-10 bg-black/[0.06] px-4 py-2 rounded-full"
        onPress={() => router.replace('/auth/login')}
        activeOpacity={0.7}
      >
        <Text className="text-[#A19185] text-sm font-semibold">Skip</Text>
      </TouchableOpacity>

      {/* Slides */}
      <Animated.FlatList<Slide>
        ref={flatListRef}
        data={SLIDES}
        keyExtractor={item => item.id}
        horizontal pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        onMomentumScrollEnd={e =>
          setCurrentIndex(Math.round(e.nativeEvent.contentOffset.x / width))
        }
        renderItem={({ item, index }: ListRenderItemInfo<Slide>) => (
          <SlideItem item={item} index={index} scrollX={scrollX} />
        )}
      />

      {/* Bottom controls */}
      <View className="px-6 pb-12 pt-4">
        {/* Pagination dots */}
        <View className="flex-row justify-center gap-1.5 mb-6">
          {SLIDES.map((_, i) => {
            const dotWidth = scrollX.interpolate({
              inputRange: [(i - 1) * width, i * width, (i + 1) * width],
              outputRange: [8, 24, 8], extrapolate: 'clamp',
            });
            const opacity = scrollX.interpolate({
              inputRange: [(i - 1) * width, i * width, (i + 1) * width],
              outputRange: [0.3, 1, 0.3], extrapolate: 'clamp',
            });
            return (
              <Animated.View key={i}
                className="h-2 rounded-full"
                style={{ width: dotWidth, opacity, backgroundColor: SLIDES[currentIndex].accent }}
              />
            );
          })}
        </View>

        {/* Continue button */}
        <TouchableOpacity onPress={goNext} activeOpacity={0.88}
          style={{ shadowColor: SLIDES[currentIndex].accent, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.35, shadowRadius: 18, elevation: 8 }}
        >
          <LinearGradient
            colors={SLIDES[currentIndex].gradient}
            className="py-[18px] rounded-[18px] items-center"
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
          >
            <Text className="text-white text-lg font-bold tracking-wide">
              {currentIndex === SLIDES.length - 1 ? 'Get Started 🚀' : 'Continue'}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}
