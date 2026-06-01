import { useState, useRef } from 'react';
import {
  View, Text, TouchableOpacity, TextInput,
  ScrollView, KeyboardAvoidingView, Platform, Animated, Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { GirlImages } from '../../src/theme/girls';

interface FloatingInputProps {
  icon: string;
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (t: string) => void;
  keyboardType?: 'default' | 'email-address' | 'phone-pad' | 'number-pad';
  secureTextEntry?: boolean;
  rightSlot?: React.ReactNode;
}

function FloatingInput({
  icon, label, placeholder, value, onChangeText,
  keyboardType = 'default', secureTextEntry = false, rightSlot,
}: FloatingInputProps) {
  const borderAnim = useRef(new Animated.Value(0)).current;
  const borderColor = borderAnim.interpolate({
    inputRange: [0, 1], outputRange: ['#F1DDD2', '#D946EF'],
  });
  const animate = (focused: boolean) =>
    Animated.spring(borderAnim, { toValue: focused ? 1 : 0, tension: 100, friction: 10, useNativeDriver: false }).start();

  return (
    <View className="mb-4">
      <Text className="text-[13px] font-semibold text-[#4D433C] mb-2">{label}</Text>
      <Animated.View
        className="flex-row items-center rounded-2xl bg-[#FFF8F3] px-4 h-[52px]"
        style={{ borderWidth: 1.5, borderColor }}
      >
        <Text className="text-base mr-2.5">{icon}</Text>
        <TextInput
          className="flex-1 text-base text-[#241F1B]"
          placeholder={placeholder}
          placeholderTextColor="#A19185"
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          autoCapitalize="none"
          onFocus={() => animate(true)}
          onBlur={() => animate(false)}
        />
        {rightSlot}
      </Animated.View>
    </View>
  );
}

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  return (
    <View className="flex-1 bg-[#FFF8F3]">
      <StatusBar style="dark" />

      {/* Background orbs */}
      <View className="absolute w-64 h-64 rounded-full -top-20 -right-16"
        style={{ backgroundColor: 'rgba(217,70,239,0.08)' }} />
      <View className="absolute w-44 h-44 rounded-full top-48 -left-16"
        style={{ backgroundColor: 'rgba(255,138,91,0.07)' }} />
      <View className="absolute w-36 h-36 rounded-full bottom-24 right-8"
        style={{ backgroundColor: 'rgba(251,146,60,0.07)' }} />

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1">
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 24, paddingTop: 64, paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View className="items-center mb-8">
            <LinearGradient
              colors={['#D946EF', '#FF8A5B']}
              className="w-20 h-20 rounded-[22px] items-center justify-center mb-5"
              style={{ shadowColor: '#D946EF', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 20, elevation: 10 }}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            >
              <Image source={GirlImages.avatar} className="w-[72px] h-[72px] rounded-[16px]" resizeMode="cover" />
            </LinearGradient>
            <Text className="text-[32px] font-extrabold text-[#241F1B] tracking-tight mb-2">Welcome Back</Text>
            <Text className="text-base text-[#A19185] text-center">Sign in to your Premium Services account</Text>
          </View>

          {/* Card */}
          <View className="bg-white rounded-[28px] p-6 mb-6"
            style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.07, shadowRadius: 24, elevation: 6 }}>

            <FloatingInput
              icon="✉️" label="Email Address"
              placeholder="you@example.com"
              value={email} onChangeText={setEmail}
              keyboardType="email-address"
            />

            <FloatingInput
              icon="🔒" label="Password"
              placeholder="Enter your password"
              value={password} onChangeText={setPassword}
              secureTextEntry={!showPass}
              rightSlot={
                <TouchableOpacity onPress={() => setShowPass(!showPass)} className="p-1">
                  <Text className="text-base">{showPass ? '👁️' : '🙈'}</Text>
                </TouchableOpacity>
              }
            />

            <TouchableOpacity className="items-end mb-6 -mt-1" activeOpacity={0.7}>
              <Text className="text-sm font-semibold text-[#D946EF]">Forgot Password?</Text>
            </TouchableOpacity>

            {/* Login button */}
            <TouchableOpacity
              onPress={() => router.replace('/(tabs)')}
              activeOpacity={0.88}
              className="rounded-[16px] overflow-hidden mb-6"
              style={{ shadowColor: '#D946EF', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 16, elevation: 8 }}
            >
              <LinearGradient
                colors={['#D946EF', '#FF8A5B']}
                className="py-[17px] items-center rounded-[16px]"
                start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
              >
                <Text className="text-white text-[17px] font-bold tracking-wide">Sign In</Text>
              </LinearGradient>
            </TouchableOpacity>

            {/* Divider */}
            <View className="flex-row items-center mb-5">
              <View className="flex-1 h-px bg-[#F1DDD2]" />
              <Text className="mx-3 text-[13px] text-[#A19185] font-medium">or continue with</Text>
              <View className="flex-1 h-px bg-[#F1DDD2]" />
            </View>

            {/* Social buttons */}
            <View className="flex-row gap-3">
              {[
                { emoji: '🍎', label: 'Apple',  onPress: () => {} },
                { emoji: '🌐', label: 'Google', onPress: () => {} },
                { emoji: '📱', label: 'OTP',    onPress: () => router.push('/auth/otp') },
              ].map(b => (
                <TouchableOpacity
                  key={b.label}
                  onPress={b.onPress}
                  activeOpacity={0.8}
                  className="flex-1 flex-row items-center justify-center gap-1.5 bg-[#FFF8F3] rounded-[14px] py-3 border border-[#F1DDD2]"
                >
                  <Text className="text-lg">{b.emoji}</Text>
                  <Text className="text-sm font-semibold text-[#241F1B]">{b.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Register link */}
          <View className="flex-row justify-center">
            <Text className="text-[15px] text-[#7C6F65]">Don't have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/auth/register')} activeOpacity={0.7}>
              <Text className="text-[15px] text-[#D946EF] font-bold">Create Account</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
