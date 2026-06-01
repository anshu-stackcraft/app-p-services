import { useState, useRef } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  TextInput, KeyboardAvoidingView, Platform, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Animated, {
  useSharedValue, useAnimatedStyle, withSpring,
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'provider';
  time: string;
  status?: 'sent' | 'delivered' | 'read';
  type?: 'text' | 'image' | 'system';
}

const INITIAL_MESSAGES: Message[] = [
  { id:'s1', text:'Booking confirmed for today at 2:00 PM', sender:'provider', time:'1:30 PM', type:'system' },
  { id:'1',  text:'Hello! I have confirmed your booking for Deep Home Cleaning.',  sender:'provider', time:'1:31 PM' },
  { id:'2',  text:'I will bring all necessary cleaning supplies.',                  sender:'provider', time:'1:31 PM' },
  { id:'3',  text:'Great! Please be on time. Do you need the gate code?',          sender:'user',     time:'1:32 PM', status:'read' },
  { id:'4',  text:'Yes please, that would be helpful.',                            sender:'provider', time:'1:33 PM' },
  { id:'5',  text:'It is 2847. Ring the doorbell when you arrive.',               sender:'user',     time:'1:33 PM', status:'read' },
  { id:'6',  text:'Perfect! I am 5 minutes away now 🚗',                          sender:'provider', time:'1:58 PM' },
  { id:'7',  text:'On my way! See you soon 👍',                                   sender:'user',     time:'1:59 PM', status:'delivered' },
];

export default function ChatScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<ScrollView>(null);
  const sendScale = useSharedValue(1);

  const sendAnimStyle = useAnimatedStyle(() => ({
    transform: [{ scale: sendScale.value }],
  }));

  const sendMessage = () => {
    if (!inputText.trim()) return;
    const msg: Message = {
      id: Date.now().toString(),
      text: inputText.trim(),
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent',
    };
    setMessages(prev => [...prev, msg]);
    setInputText('');
    sendScale.value = withSpring(0.85, {}, () => { sendScale.value = withSpring(1); });
    scrollRef.current?.scrollToEnd({ animated: true });

    // Simulate typing response
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: Date.now().toString() + 'r',
        text: 'Got it! I will be there shortly ✅',
        sender: 'provider',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }]);
    }, 2000);
  };

  return (
    <View className="flex-1 bg-[#FFF8F3]" style={{ paddingTop: insets.top }}>

      {/* Header */}
      <BlurView intensity={90} tint="light" className="border-b border-black/[0.06]">
        <View className="flex-row items-center px-4 py-3 gap-3">
          <TouchableOpacity onPress={() => router.back()} activeOpacity={0.7}
            className="w-9 h-9 rounded-full bg-[#FFF1E8] items-center justify-center">
            <Text className="text-base font-semibold text-[#241F1B]">←</Text>
          </TouchableOpacity>

          <LinearGradient colors={['#D946EF', '#FF8A5B']}
            className="w-10 h-10 rounded-full items-center justify-center">
            <Text className="text-white font-bold text-sm">AS</Text>
          </LinearGradient>

          <View className="flex-1">
            <Text className="text-[16px] font-bold text-[#241F1B]">Amit Sharma</Text>
            <View className="flex-row items-center gap-1.5">
              <View className="w-2 h-2 rounded-full bg-[#34C759]" />
              <Text className="text-[12px] text-[#34C759] font-semibold">Online · Plumber</Text>
            </View>
          </View>

          {/* Action buttons */}
          <View className="flex-row gap-2">
            {[
              { icon:'📞', color:'#34C759', bg:'#FFF5E8' },
              { icon:'📹', color:'#D946EF', bg:'#FDF0FF' },
            ].map(btn => (
              <TouchableOpacity key={btn.icon} activeOpacity={0.8}
                className="w-9 h-9 rounded-full items-center justify-center"
                style={{ backgroundColor: btn.bg }}>
                <Text className="text-base">{btn.icon}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </BlurView>

      {/* Messages */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
        keyboardVerticalOffset={0}
      >
        <ScrollView
          ref={scrollRef}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: 16, paddingBottom: 12, gap: 4 }}
          onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
        >
          {messages.map((msg, idx) => {
            if (msg.type === 'system') {
              return (
                <View key={msg.id} className="items-center my-2">
                  <View className="bg-[#F1DDD2] px-4 py-1.5 rounded-full">
                    <Text className="text-[12px] text-[#7C6F65] font-medium">{msg.text}</Text>
                  </View>
                </View>
              );
            }

            const isUser = msg.sender === 'user';
            const showAvatar = !isUser && (idx === 0 || messages[idx - 1]?.sender !== 'provider' || messages[idx - 1]?.type === 'system');

            return (
              <View key={msg.id} className={`flex-row gap-2 ${isUser ? 'justify-end' : 'justify-start'} mb-1`}>
                {!isUser && (
                  <View style={{ width: 28 }}>
                    {showAvatar && (
                      <LinearGradient colors={['#D946EF', '#FF8A5B']}
                        className="w-7 h-7 rounded-full items-center justify-center">
                        <Text className="text-white text-[10px] font-bold">AS</Text>
                      </LinearGradient>
                    )}
                  </View>
                )}

                <View style={{ maxWidth: width * 0.72 }}>
                  <View
                    className={`px-4 py-2.5 rounded-[20px] ${
                      isUser
                        ? 'rounded-br-[4px]'
                        : 'bg-white rounded-bl-[4px]'
                    }`}
                    style={isUser
                      ? { backgroundColor: '#D946EF', shadowColor: '#D946EF', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 6, elevation: 3 }
                      : { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 1 }
                    }
                  >
                    <Text className={`text-[15px] leading-5 ${isUser ? 'text-white' : 'text-[#241F1B]'}`}>
                      {msg.text}
                    </Text>
                  </View>
                  <Text className={`text-[11px] text-[#A19185] mt-0.5 ${isUser ? 'text-right' : 'text-left ml-1'}`}>
                    {msg.time}
                    {isUser && msg.status && (
                      <Text className="text-[#A19185]">
                        {msg.status === 'read' ? ' ✓✓' : msg.status === 'delivered' ? ' ✓✓' : ' ✓'}
                      </Text>
                    )}
                  </Text>
                </View>
              </View>
            );
          })}

          {/* Typing indicator */}
          {isTyping && (
            <View className="flex-row gap-2 items-end mb-1">
              <LinearGradient colors={['#D946EF', '#FF8A5B']} className="w-7 h-7 rounded-full items-center justify-center">
                <Text className="text-white text-[10px] font-bold">AS</Text>
              </LinearGradient>
              <View className="bg-white px-4 py-3 rounded-[20px] rounded-bl-[4px] flex-row gap-1 items-center"
                style={{ shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 1 }}>
                {[0, 1, 2].map(i => (
                  <View key={i} className="w-1.5 h-1.5 rounded-full bg-[#A19185]" />
                ))}
              </View>
            </View>
          )}
        </ScrollView>

        {/* Input bar */}
        <BlurView intensity={90} tint="light" className="border-t border-black/[0.06]"
          style={{ paddingBottom: insets.bottom + 8 }}>
          {/* Quick replies */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 10, gap: 8 }}>
            {['OK 👍', 'On my way!', 'Please wait', 'Almost done ✅'].map(r => (
              <TouchableOpacity key={r} onPress={() => setInputText(r)} activeOpacity={0.8}
                className="bg-[#FDF0FF] border border-[#D946EF]/30 px-3.5 py-1.5 rounded-full">
                <Text className="text-[13px] font-medium text-[#D946EF]">{r}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View className="flex-row items-end gap-2 px-4 pt-2 pb-1">
            {/* Attachment */}
            <TouchableOpacity activeOpacity={0.7}
              className="w-10 h-10 rounded-full bg-[#FFF1E8] items-center justify-center mb-0.5">
              <Text className="text-lg">📎</Text>
            </TouchableOpacity>

            {/* Text input */}
            <View className="flex-1 bg-[#FFF1E8] rounded-[22px] px-4 py-2 min-h-[42px] max-h-[100px] justify-center">
              <TextInput
                className="text-[16px] text-[#241F1B]"
                placeholder="iMessage..."
                placeholderTextColor="#A19185"
                value={inputText}
                onChangeText={setInputText}
                multiline
                style={{ backgroundColor: 'transparent' }}
              />
            </View>

            {/* Send / Mic */}
            {inputText.trim() ? (
              <Animated.View style={sendAnimStyle}>
                <TouchableOpacity onPress={sendMessage} activeOpacity={0.85}
                  className="w-10 h-10 rounded-full items-center justify-center mb-0.5"
                  style={{ shadowColor:'#D946EF', shadowOffset:{width:0,height:3}, shadowOpacity:0.3, shadowRadius:8, elevation:4 }}>
                  <LinearGradient colors={['#D946EF','#FF8A5B']} className="w-10 h-10 rounded-full items-center justify-center">
                    <Text className="text-white font-bold text-base">↑</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </Animated.View>
            ) : (
              <TouchableOpacity activeOpacity={0.7}
                className="w-10 h-10 rounded-full bg-[#FFF1E8] items-center justify-center mb-0.5">
                <Text className="text-lg">🎤</Text>
              </TouchableOpacity>
            )}
          </View>
        </BlurView>
      </KeyboardAvoidingView>
    </View>
  );
}
