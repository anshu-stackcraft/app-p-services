import { useEffect, useRef } from 'react';
import { View, Text, Animated, Dimensions, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { GirlImages } from '../src/theme/girls';

const { width } = Dimensions.get('window');

function LoadingDot({ delay }: { delay: number }) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = () => {
      Animated.sequence([
        Animated.timing(anim, { toValue: 1, duration: 400, delay, useNativeDriver: true }),
        Animated.timing(anim, { toValue: 0, duration: 400, useNativeDriver: true }),
      ]).start(loop);
    };
    loop();
  }, []);
  const scale   = anim.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] });
  const opacity = anim.interpolate({ inputRange: [0, 1], outputRange: [0.3, 1] });
  return (
    <Animated.View
      className="w-2 h-2 rounded-full bg-primary"
      style={{ transform: [{ scale }], opacity }}
    />
  );
}

export default function SplashScreen() {
  const router      = useRouter();
  const fadeAnim    = useRef(new Animated.Value(0)).current;
  const scaleAnim   = useRef(new Animated.Value(0.7)).current;
  const slideAnim   = useRef(new Animated.Value(30)).current;
  const ring1Anim   = useRef(new Animated.Value(0)).current;
  const ring2Anim   = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, { toValue: 1, tension: 60, friction: 8, useNativeDriver: true }),
      Animated.timing(fadeAnim,  { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start();

    const pulse = () => {
      Animated.sequence([
        Animated.parallel([
          Animated.timing(ring1Anim, { toValue: 1, duration: 1200, useNativeDriver: true }),
          Animated.timing(ring2Anim, { toValue: 1, duration: 1600, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(ring1Anim, { toValue: 0, duration: 0, useNativeDriver: true }),
          Animated.timing(ring2Anim, { toValue: 0, duration: 0, useNativeDriver: true }),
        ]),
      ]).start(pulse);
    };
    setTimeout(pulse, 400);

    const timer = setTimeout(() => router.replace('/onboarding'), 3200);
    return () => clearTimeout(timer);
  }, []);

  const ring1Scale   = ring1Anim.interpolate({ inputRange: [0, 1], outputRange: [1, 2.6] });
  const ring1Opacity = ring1Anim.interpolate({ inputRange: [0, 1], outputRange: [0.5, 0] });
  const ring2Scale   = ring2Anim.interpolate({ inputRange: [0, 1], outputRange: [1, 3.4] });
  const ring2Opacity = ring2Anim.interpolate({ inputRange: [0, 1], outputRange: [0.3, 0] });

  return (
    <LinearGradient
      colors={['#FFF8F3', '#FFF1EA', '#FFF4EE']}
      className="flex-1 items-center justify-center"
    >
      <StatusBar style="dark" />

      {/* Background decorative orbs */}
      <View className="absolute w-72 h-72 rounded-full top-[-80px] right-[-60px]"
        style={{ backgroundColor: 'rgba(217,70,239,0.06)' }} />
      <View className="absolute w-48 h-48 rounded-full bottom-24 left-[-50px]"
        style={{ backgroundColor: 'rgba(255,138,91,0.06)' }} />
      <View className="absolute w-36 h-36 rounded-full bottom-[-30px] right-10"
        style={{ backgroundColor: 'rgba(251,146,60,0.08)' }} />

      {/* Animated logo group */}
      <Animated.View
        className="items-center"
        style={{ opacity: fadeAnim, transform: [{ scale: scaleAnim }, { translateY: slideAnim }] }}
      >
        {/* Pulse rings */}
        <Animated.View
          className="absolute w-24 h-24 rounded-full"
          style={{ backgroundColor: 'rgba(217,70,239,0.15)', transform: [{ scale: ring1Scale }], opacity: ring1Opacity }}
        />
        <Animated.View
          className="absolute w-24 h-24 rounded-full"
          style={{ backgroundColor: 'rgba(217,70,239,0.08)', transform: [{ scale: ring2Scale }], opacity: ring2Opacity }}
        />

        {/* Logo box */}
        <LinearGradient
          colors={['#D946EF', '#FF8A5B']}
          className="w-24 h-24 rounded-3xl items-center justify-center mb-5"
          style={{ shadowColor: '#D946EF', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.35, shadowRadius: 20, elevation: 12 }}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        >
          <Image source={GirlImages.avatar} className="w-[82px] h-[82px] rounded-[20px]" resizeMode="cover" />
        </LinearGradient>

        <Text className="text-4xl font-extrabold text-[#241F1B] tracking-tight mb-1">
          Premium Services
        </Text>
        <Text className="text-base text-[#A19185] mb-8">Your Home, Our Priority</Text>

        {/* Loading dots */}
        <View className="flex-row gap-2">
          {[0, 1, 2].map(i => <LoadingDot key={i} delay={i * 150} />)}
        </View>
      </Animated.View>

      <Text className="absolute bottom-10 text-xs text-[#A19185]">
        v1.0.0 • Premium Edition
      </Text>
    </LinearGradient>
  );
}
