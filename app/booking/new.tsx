import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

type Step = 1 | 2 | 3;

const TIME_SLOTS = ['9:00 AM','10:00 AM','11:00 AM','12:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM'];
const DATES = ['Today','Tomorrow','Wed 25','Thu 26','Fri 27','Sat 28'];

export default function BookingNewScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [step, setStep]         = useState<Step>(1);
  const [selectedDate, setDate] = useState('Today');
  const [selectedTime, setTime] = useState('');
  const [address, setAddress]   = useState('');
  const [notes, setNotes]       = useState('');

  const stepTitles: Record<Step, string> = {
    1: 'Select Date & Time',
    2: 'Service Address',
    3: 'Confirm Booking',
  };

  const goNext = () => {
    if (step < 3) setStep((step + 1) as Step);
    else router.push('/payment');
  };

  return (
    <View className="flex-1 bg-[#FFF8F3]" style={{ paddingTop: insets.top }}>

      {/* Header */}
      <BlurView intensity={90} tint="light" className="px-5 py-3 border-b border-black/[0.06]">
        <View className="flex-row items-center gap-3">
          <TouchableOpacity onPress={() => step > 1 ? setStep((step - 1) as Step) : router.back()}
            activeOpacity={0.7}
            className="w-9 h-9 rounded-full bg-[#FFF1E8] items-center justify-center">
            <Text className="text-base font-semibold text-[#241F1B]">←</Text>
          </TouchableOpacity>
          <View className="flex-1">
            <Text className="text-[18px] font-bold text-[#241F1B]">{stepTitles[step]}</Text>
            <Text className="text-[12px] text-[#A19185]">Step {step} of 3</Text>
          </View>
          <TouchableOpacity onPress={() => router.back()} activeOpacity={0.7}
            className="w-9 h-9 rounded-full bg-[#FFF1E8] items-center justify-center">
            <Text className="text-sm text-[#A19185]">✕</Text>
          </TouchableOpacity>
        </View>

        {/* Step progress bar */}
        <View className="flex-row gap-2 mt-3">
          {([1,2,3] as Step[]).map(s => (
            <View key={s} className="flex-1 h-1.5 rounded-full overflow-hidden bg-[#F1DDD2]">
              {s <= step && (
                <LinearGradient colors={['#D946EF','#FF8A5B']} className="flex-1 rounded-full"
                  start={{x:0,y:0}} end={{x:1,y:0}} />
              )}
            </View>
          ))}
        </View>
      </BlurView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20, paddingBottom: 120 }}>

        {/* Service summary card */}
        <View className="bg-white rounded-[20px] p-4 flex-row items-center gap-3 mb-5"
          style={{ shadowColor:'#000', shadowOffset:{width:0,height:2}, shadowOpacity:0.06, shadowRadius:10, elevation:3 }}>
          <LinearGradient colors={['#D946EF','#FF8A5B']} className="w-12 h-12 rounded-2xl items-center justify-center">
            <Text className="text-2xl">🧹</Text>
          </LinearGradient>
          <View className="flex-1">
            <Text className="text-[15px] font-bold text-[#241F1B]">Deep Home Cleaning</Text>
            <Text className="text-[13px] text-[#A19185]">CleanPro Services · ⭐ 4.9</Text>
          </View>
          <Text className="text-[18px] font-extrabold text-[#D946EF]">₹999</Text>
        </View>

        {/* STEP 1 — Date & Time */}
        {step === 1 && (
          <View className="gap-5">
            <View>
              <Text className="text-[17px] font-bold text-[#241F1B] mb-3">📅 Select Date</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 10 }}>
                {DATES.map(d => (
                  <TouchableOpacity key={d} onPress={() => setDate(d)} activeOpacity={0.8}>
                    <View className={`px-5 py-3 rounded-2xl ${selectedDate === d ? '' : 'bg-white border border-[#F1DDD2]'}`}
                      style={selectedDate === d ? {
                        shadowColor:'#D946EF', shadowOffset:{width:0,height:4}, shadowOpacity:0.2, shadowRadius:10, elevation:4
                      } : undefined}>
                      {selectedDate === d ? (
                        <LinearGradient colors={['#D946EF','#FF8A5B']} className="absolute inset-0 rounded-2xl"
                          start={{x:0,y:0}} end={{x:1,y:1}} />
                      ) : null}
                      <Text className={`text-[15px] font-bold ${selectedDate === d ? 'text-white' : 'text-[#241F1B]'}`}>{d}</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            <View>
              <Text className="text-[17px] font-bold text-[#241F1B] mb-3">⏰ Select Time</Text>
              <View className="flex-row flex-wrap gap-2.5">
                {TIME_SLOTS.map(t => (
                  <TouchableOpacity key={t} onPress={() => setTime(t)} activeOpacity={0.8}>
                    <View className={`px-4 py-2.5 rounded-2xl ${selectedTime === t ? '' : 'bg-white border border-[#F1DDD2]'}`}
                      style={selectedTime === t ? {
                        shadowColor:'#D946EF', shadowOffset:{width:0,height:4}, shadowOpacity:0.2, shadowRadius:10, elevation:4
                      } : undefined}>
                      {selectedTime === t && (
                        <LinearGradient colors={['#D946EF','#FF8A5B']} className="absolute inset-0 rounded-2xl"
                          start={{x:0,y:0}} end={{x:1,y:1}} />
                      )}
                      <Text className={`text-[14px] font-semibold ${selectedTime === t ? 'text-white' : 'text-[#241F1B]'}`}>{t}</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        )}

        {/* STEP 2 — Address */}
        {step === 2 && (
          <View className="gap-5">
            <View>
              <Text className="text-[17px] font-bold text-[#241F1B] mb-3">📍 Service Address</Text>

              {/* Saved addresses */}
              <Text className="text-[13px] font-semibold text-[#A19185] mb-2">Saved Addresses</Text>
              {['🏠 Home — 42, MG Road, New Delhi', '🏢 Office — Plot 7, Cyber City, Gurugram'].map(a => (
                <TouchableOpacity key={a} onPress={() => setAddress(a)} activeOpacity={0.8}
                  className={`flex-row items-center gap-3 p-4 rounded-2xl mb-2.5 border ${address === a ? 'border-[#D946EF] bg-[#FDF0FF]' : 'border-[#F1DDD2] bg-white'}`}>
                  <Text className="text-[15px] flex-1" numberOfLines={1}>{a}</Text>
                  {address === a && <View className="w-2 h-2 rounded-full bg-[#D946EF]" />}
                </TouchableOpacity>
              ))}

              {/* Custom input */}
              <Text className="text-[13px] font-semibold text-[#A19185] mb-2 mt-2">Or Enter Address</Text>
              <View className="bg-white rounded-2xl border border-[#F1DDD2] p-4"
                style={{ shadowColor:'#000', shadowOpacity:0.04, shadowRadius:8, elevation:2 }}>
                <TextInput
                  className="text-[15px] text-[#241F1B] min-h-[80px]"
                  placeholder="Enter full address with landmark..."
                  placeholderTextColor="#A19185"
                  value={address}
                  onChangeText={setAddress}
                  multiline
                  style={{ backgroundColor:'transparent' }}
                />
              </View>
            </View>

            <View>
              <Text className="text-[17px] font-bold text-[#241F1B] mb-2">📝 Special Notes</Text>
              <View className="bg-white rounded-2xl border border-[#F1DDD2] p-4"
                style={{ shadowColor:'#000', shadowOpacity:0.04, shadowRadius:8, elevation:2 }}>
                <TextInput
                  className="text-[15px] text-[#241F1B] min-h-[60px]"
                  placeholder="Any specific instructions for the provider?"
                  placeholderTextColor="#A19185"
                  value={notes}
                  onChangeText={setNotes}
                  multiline
                  style={{ backgroundColor:'transparent' }}
                />
              </View>
            </View>
          </View>
        )}

        {/* STEP 3 — Confirm */}
        {step === 3 && (
          <View className="gap-4">
            <Text className="text-[17px] font-bold text-[#241F1B] mb-1">✅ Review & Confirm</Text>

            {[
              { icon:'🧹', label:'Service',   value:'Deep Home Cleaning' },
              { icon:'📅', label:'Date',      value:`${selectedDate}` },
              { icon:'⏰', label:'Time',      value:selectedTime || '2:00 PM' },
              { icon:'📍', label:'Address',   value:address || '42, MG Road, New Delhi' },
              { icon:'📝', label:'Notes',     value:notes || 'None' },
              { icon:'💰', label:'Amount',    value:'₹948 (incl. taxes)' },
            ].map(d => (
              <View key={d.label} className="bg-white rounded-[20px] p-4 flex-row items-start gap-3"
                style={{ shadowColor:'#000', shadowOpacity:0.04, shadowRadius:8, elevation:2 }}>
                <Text className="text-2xl">{d.icon}</Text>
                <View className="flex-1">
                  <Text className="text-[12px] text-[#A19185] font-medium mb-0.5">{d.label}</Text>
                  <Text className="text-[15px] text-[#241F1B] font-semibold">{d.value}</Text>
                </View>
              </View>
            ))}

            {/* Cancellation policy */}
            <View className="bg-[#FFF4E8] rounded-2xl p-4 border border-[#FB923C]/20">
              <Text className="text-[13px] font-bold text-[#FB923C] mb-1">⚠️ Cancellation Policy</Text>
              <Text className="text-[12px] text-[#7C6F65] leading-5">
                Free cancellation up to 2 hours before the service. 20% fee applies after that.
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Bottom CTA */}
      <BlurView intensity={90} tint="light"
        className="absolute bottom-0 left-0 right-0 border-t border-black/[0.06]"
        style={{ paddingBottom: insets.bottom + 8 }}>
        <View className="px-5 pt-3">
          <TouchableOpacity onPress={goNext} activeOpacity={0.88}
            className="rounded-[18px] overflow-hidden"
            style={{ shadowColor:'#D946EF', shadowOffset:{width:0,height:6}, shadowOpacity:0.3, shadowRadius:16, elevation:8 }}>
            <LinearGradient colors={['#D946EF','#FF8A5B']} className="py-[18px] items-center rounded-[18px]"
              start={{x:0,y:0}} end={{x:1,y:0}}>
              <Text className="text-white text-[17px] font-bold">
                {step === 3 ? '💳 Proceed to Payment' : `Continue →`}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </BlurView>
    </View>
  );
}
