import { useState } from 'react';
import {
  View, Text, TouchableOpacity, TextInput,
  ScrollView, KeyboardAvoidingView, Platform, Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { GirlImages } from '../../src/theme/girls';

interface FieldProps {
  icon: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (t: string) => void;
  keyboardType?: 'default' | 'email-address' | 'phone-pad';
  secure?: boolean;
}

function Field({ icon, label, placeholder, value, onChange, keyboardType = 'default', secure = false }: FieldProps) {
  const [focused, setFocused] = useState(false);
  return (
    <View className="mb-4">
      <Text className="text-[13px] font-semibold text-[#4D433C] mb-2">{label}</Text>
      <View className={`flex-row items-center rounded-2xl bg-[#FFF8F3] px-4 h-[52px] border-[1.5px] ${focused ? 'border-[#D946EF]' : 'border-[#F1DDD2]'}`}>
        <Text className="text-base mr-2.5">{icon}</Text>
        <TextInput
          className="flex-1 text-base text-[#241F1B]"
          placeholder={placeholder}
          placeholderTextColor="#A19185"
          value={value}
          onChangeText={onChange}
          keyboardType={keyboardType}
          secureTextEntry={secure}
          autoCapitalize="none"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      </View>
    </View>
  );
}

const STRENGTH_COLORS = ['#FF3B30', '#FB923C', '#FACC15', '#34C759'] as const;
const STRENGTH_LABELS = ['Weak', 'Fair', 'Good', 'Strong'] as const;

export default function RegisterScreen() {
  const router = useRouter();
  const [name, setName]         = useState('');
  const [email, setEmail]       = useState('');
  const [phone, setPhone]       = useState('');
  const [password, setPassword] = useState('');
  const [strength, setStrength] = useState(0);

  const checkStrength = (p: string) => {
    let s = 0;
    if (p.length >= 6)          s++;
    if (/[A-Z]/.test(p))       s++;
    if (/[0-9]/.test(p))       s++;
    if (/[^a-zA-Z0-9]/.test(p)) s++;
    setStrength(s);
    setPassword(p);
  };

  return (
    <View className="flex-1 bg-[#FFF8F3]">
      <StatusBar style="dark" />
      <View className="absolute w-64 h-64 rounded-full -top-20 -right-16"
        style={{ backgroundColor: 'rgba(52,199,89,0.08)' }} />
      <View className="absolute w-44 h-44 rounded-full bottom-24 -left-12"
        style={{ backgroundColor: 'rgba(251,146,60,0.07)' }} />

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1">
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 24, paddingTop: 60, paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Back */}
          <TouchableOpacity
            onPress={() => router.back()}
            className="w-10 h-10 rounded-full bg-white items-center justify-center mb-6"
            style={{ shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, elevation: 3 }}
            activeOpacity={0.7}
          >
            <Text className="text-xl font-semibold text-[#241F1B]">←</Text>
          </TouchableOpacity>

          {/* Header */}
          <View className="items-center mb-7">
            <LinearGradient
              colors={['#34C759', '#30B0C7']}
              className="w-16 h-16 rounded-[18px] items-center justify-center mb-4"
              style={{ shadowColor: '#34C759', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 16, elevation: 8 }}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            >
              <Image source={GirlImages.pink} className="w-[58px] h-[58px] rounded-[14px]" resizeMode="cover" />
            </LinearGradient>
            <Text className="text-3xl font-extrabold text-[#241F1B] mb-1.5">Create Account</Text>
            <Text className="text-base text-[#A19185]">Join thousands of happy homeowners</Text>
          </View>

          {/* Form card */}
          <View className="bg-white rounded-[28px] p-6 mb-6"
            style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.07, shadowRadius: 24, elevation: 6 }}>

            <Field icon="👤" label="Full Name" placeholder="John Doe" value={name} onChange={setName} />
            <Field icon="✉️" label="Email" placeholder="you@example.com" value={email} onChange={setEmail} keyboardType="email-address" />
            <Field icon="📱" label="Phone Number" placeholder="+91 98765 43210" value={phone} onChange={setPhone} keyboardType="phone-pad" />

            {/* Password + strength */}
            <View className="mb-4">
              <Text className="text-[13px] font-semibold text-[#4D433C] mb-2">Password</Text>
              <View className="flex-row items-center rounded-2xl bg-[#FFF8F3] px-4 h-[52px] border-[1.5px] border-[#F1DDD2]">
                <Text className="text-base mr-2.5">🔒</Text>
                <TextInput
                  className="flex-1 text-base text-[#241F1B]"
                  placeholder="Create a strong password"
                  placeholderTextColor="#A19185"
                  value={password}
                  onChangeText={checkStrength}
                  secureTextEntry
                />
              </View>
              {password.length > 0 && (
                <View className="flex-row items-center gap-2 mt-2">
                  <View className="flex-1 flex-row gap-1">
                    {[0, 1, 2, 3].map(i => (
                      <View key={i} className="flex-1 h-1 rounded-full"
                        style={{ backgroundColor: i < strength ? STRENGTH_COLORS[strength - 1] : '#F1DDD2' }} />
                    ))}
                  </View>
                  <Text className="text-xs font-bold w-14"
                    style={{ color: STRENGTH_COLORS[strength - 1] ?? '#A19185' }}>
                    {STRENGTH_LABELS[strength - 1] ?? 'Too Short'}
                  </Text>
                </View>
              )}
            </View>

            {/* Terms */}
            <View className="flex-row items-start gap-2.5 mb-6">
              <View className="w-5 h-5 rounded-md bg-[#D946EF] items-center justify-center mt-0.5">
                <Text className="text-white text-xs font-bold">✓</Text>
              </View>
              <Text className="flex-1 text-[13px] text-[#7C6F65] leading-5">
                I agree to the <Text className="text-[#D946EF] font-semibold">Terms of Service</Text> and{' '}
                <Text className="text-[#D946EF] font-semibold">Privacy Policy</Text>
              </Text>
            </View>

            {/* Register CTA */}
            <TouchableOpacity
              onPress={() => router.replace('/auth/otp')}
              activeOpacity={0.88}
              className="rounded-[16px] overflow-hidden"
              style={{ shadowColor: '#34C759', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 16, elevation: 8 }}
            >
              <LinearGradient
                colors={['#34C759', '#30B0C7']}
                className="py-[17px] items-center rounded-[16px]"
                start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
              >
                <Text className="text-white text-[17px] font-bold">Create Account 🚀</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <View className="flex-row justify-center">
            <Text className="text-[15px] text-[#7C6F65]">Already have an account? </Text>
            <TouchableOpacity onPress={() => router.replace('/auth/login')} activeOpacity={0.7}>
              <Text className="text-[15px] text-[#D946EF] font-bold">Sign In</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
