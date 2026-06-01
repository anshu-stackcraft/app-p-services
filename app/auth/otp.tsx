import { useState, useRef, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, TextInput,
  Animated, Dimensions, NativeSyntheticEvent, TextInputKeyPressEventData, Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { GirlImages } from '../../src/theme/girls';

const { width } = Dimensions.get('window');
const OTP_LENGTH = 6;

interface OtpBoxProps {
  value: string;
  onChangeText: (t: string) => void;
  onKeyPress: (e: NativeSyntheticEvent<TextInputKeyPressEventData>) => void;
  isFilled: boolean;
  isComplete: boolean;
  inputRef: React.RefObject<TextInput | null>;
}

function OtpBox({ value, onChangeText, onKeyPress, isFilled, isComplete, inputRef }: OtpBoxProps) {
  const [focused, setFocused] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (isFilled) {
      Animated.sequence([
        Animated.spring(scaleAnim, { toValue: 1.15, tension: 200, friction: 8, useNativeDriver: true }),
        Animated.spring(scaleAnim, { toValue: 1,    tension: 200, friction: 8, useNativeDriver: true }),
      ]).start();
    }
  }, [isFilled]);

  const borderColor = isComplete
    ? '#34C759'
    : isFilled
    ? '#34C759'
    : focused
    ? '#D946EF'
    : '#F1DDD2';

  const bg = isComplete
    ? '#F0FFF4'
    : isFilled
    ? '#F0FFF4'
    : '#FFFFFF';

  return (
    <Animated.View
      className="w-12 h-14 rounded-[14px] items-center justify-center"
      style={{
        transform: [{ scale: scaleAnim }],
        borderWidth: 1.5,
        borderColor,
        backgroundColor: bg,
        shadowColor: focused ? '#D946EF' : '#000',
        shadowOpacity: focused ? 0.15 : 0.04,
        shadowRadius: 6,
        elevation: 2,
      }}
    >
      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={onChangeText}
        onKeyPress={onKeyPress}
        maxLength={1}
        keyboardType="number-pad"
        textAlign="center"
        className="text-2xl font-bold text-[#241F1B] w-full"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
    </Animated.View>
  );
}

export default function OTPScreen() {
  const router = useRouter();
  const [otp, setOtp]       = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [timer, setTimer]   = useState(30);
  const [canResend, setCanResend] = useState(false);
  const inputs = useRef<React.RefObject<TextInput | null>[]>(
    Array(OTP_LENGTH).fill(null).map(() => useRef<TextInput>(null))
  );
  const shakeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(t => {
        if (t <= 1) { setCanResend(true); clearInterval(interval); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);
    if (text && index < OTP_LENGTH - 1) inputs.current[index + 1]?.current?.focus();
    if (newOtp.every(d => d !== '')) {
      setTimeout(() => router.replace('/(tabs)'), 600);
    }
  };

  const handleKeyPress = (e: NativeSyntheticEvent<TextInputKeyPressEventData>, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputs.current[index - 1]?.current?.focus();
    }
  };

  const shake = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 8,   duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0,   duration: 50, useNativeDriver: true }),
    ]).start();
  };

  const resend = () => {
    setOtp(Array(OTP_LENGTH).fill(''));
    setTimer(30); setCanResend(false);
    inputs.current[0]?.current?.focus();
  };

  const isComplete = otp.every(d => d !== '');

  return (
    <View className="flex-1 bg-[#FFF8F3] px-6">
      <StatusBar style="dark" />
      <View className="absolute w-56 h-56 rounded-full -top-14 -right-12"
        style={{ backgroundColor: 'rgba(236,72,153,0.07)' }} />
      <View className="absolute w-44 h-44 rounded-full bottom-20 -left-12"
        style={{ backgroundColor: 'rgba(217,70,239,0.07)' }} />

      {/* Back */}
      <TouchableOpacity
        onPress={() => router.back()}
        className="mt-16 w-10 h-10 rounded-full bg-white items-center justify-center"
        style={{ shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, elevation: 3 }}
        activeOpacity={0.7}
      >
        <Text className="text-xl font-semibold text-[#241F1B]">←</Text>
      </TouchableOpacity>

      {/* Content */}
      <View className="flex-1 items-center pt-8">
        <LinearGradient
          colors={['#EC4899', '#C026D3']}
          className="w-20 h-20 rounded-[22px] items-center justify-center mb-5"
          style={{ shadowColor: '#EC4899', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 20, elevation: 10 }}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        >
          <Image source={GirlImages.otp} className="w-[74px] h-[74px] rounded-[18px]" resizeMode="cover" />
        </LinearGradient>

        <Text className="text-[30px] font-extrabold text-[#241F1B] mb-2.5">Verify OTP</Text>
        <Text className="text-base text-[#A19185] text-center leading-6 mb-9">
          Enter the 6-digit code sent to{'\n'}
          <Text className="font-bold text-[#241F1B]">+91 98765 43210</Text>
        </Text>

        {/* OTP Boxes */}
        <Animated.View className="flex-row gap-2.5 mb-7"
          style={{ transform: [{ translateX: shakeAnim }] }}>
          {otp.map((digit, i) => (
            <OtpBox
              key={i}
              inputRef={inputs.current[i]}
              value={digit}
              onChangeText={t => handleChange(t, i)}
              onKeyPress={e => handleKeyPress(e, i)}
              isFilled={!!digit}
              isComplete={isComplete}
            />
          ))}
        </Animated.View>

        {/* Resend / Timer */}
        <View className="mb-8">
          {canResend ? (
            <TouchableOpacity onPress={resend} activeOpacity={0.7}>
              <Text className="text-[15px] font-bold text-[#D946EF]">Resend OTP</Text>
            </TouchableOpacity>
          ) : (
            <Text className="text-sm text-[#A19185]">
              Resend in <Text className="text-[#D946EF] font-bold">00:{String(timer).padStart(2, '0')}</Text>
            </Text>
          )}
        </View>

        {/* Verify button */}
        <TouchableOpacity
          onPress={() => isComplete ? router.replace('/(tabs)') : shake()}
          activeOpacity={0.88}
          className="w-full rounded-[16px] overflow-hidden mb-7"
          style={{
            shadowColor: isComplete ? '#EC4899' : '#000',
            shadowOffset: { width: 0, height: 6 }, shadowOpacity: isComplete ? 0.3 : 0,
            shadowRadius: 16, elevation: isComplete ? 8 : 0,
          }}
        >
          <LinearGradient
            colors={isComplete ? ['#EC4899', '#C026D3'] : ['#F1DDD2', '#E3CEC2']}
            className="py-[17px] items-center rounded-[16px]"
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
          >
            <Text className={`text-[17px] font-bold ${isComplete ? 'text-white' : 'text-[#A19185]'}`}>
              {isComplete ? 'Verify & Continue ✓' : 'Enter OTP'}
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Trust badges */}
        <View className="flex-row gap-2.5">
          {['🔒 Secure', '⚡ Instant', '✅ Verified'].map(b => (
            <View key={b} className="bg-white rounded-full px-3 py-1.5"
              style={{ shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 1 }}>
              <Text className="text-xs text-[#7C6F65] font-medium">{b}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}
