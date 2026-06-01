import { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Notification {
  id: string;
  type: 'booking' | 'chat' | 'payment' | 'promo' | 'review';
  title: string;
  body: string;
  time: string;
  read: boolean;
  icon: string;
  gradient: [string, string];
}

const NOTIFICATIONS: Notification[] = [
  { id:'1', type:'booking', title:'Booking Confirmed! ✅',        body:'Amit Sharma will arrive at 2:00 PM today for Deep Home Cleaning.',     time:'2m ago',   read:false, icon:'📋', gradient:['#D946EF','#FF8A5B'] },
  { id:'2', type:'chat',    title:'New Message 💬',               body:'Priya Singh: "Job completed! Please review the work."',                 time:'15m ago',  read:false, icon:'💬', gradient:['#34C759','#30B0C7'] },
  { id:'3', type:'payment', title:'Payment Received 💰',          body:'₹999 paid for Deep Home Cleaning. Invoice saved.',                     time:'1h ago',   read:false, icon:'💳', gradient:['#FB923C','#EC4899'] },
  { id:'4', type:'promo',   title:'50% OFF — Limited Offer! 🎉', body:'Book any service today and get 50% off. Use code PREMIUM50.',          time:'2h ago',   read:true,  icon:'🎁', gradient:['#EC4899','#C026D3'] },
  { id:'5', type:'review',  title:'Leave a Review ⭐',            body:'How was your experience with VoltFix Express? Rate now.',               time:'1d ago',   read:true,  icon:'⭐', gradient:['#FACC15','#FB923C'] },
  { id:'6', type:'booking', title:'Upcoming Reminder 🔔',         body:'AC Repair tomorrow at 10:00 AM by CoolBreeze Tech.',                   time:'2d ago',   read:true,  icon:'⏰', gradient:['#30B0C7','#FF8A5B'] },
  { id:'7', type:'promo',   title:'New Service Available 🆕',     body:'Laundry & Dry Clean service now available in your area.',              time:'3d ago',   read:true,  icon:'👕', gradient:['#FF8A5B','#D946EF'] },
];

const TYPE_LABELS = {
  booking: 'Booking',
  chat:    'Message',
  payment: 'Payment',
  promo:   'Offer',
  review:  'Review',
} as const;

export default function NotificationsScreen() {
  const insets = useSafeAreaInsets();
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const markAllRead = () => setNotifications(n => n.map(x => ({ ...x, read: true })));
  const unreadCount = notifications.filter(n => !n.read).length;

  const dismiss = (id: string) => setNotifications(n => n.filter(x => x.id !== id));

  return (
    <View className="flex-1 bg-[#FFF8F3]" style={{ paddingTop: insets.top }}>

      {/* Header */}
      <BlurView intensity={90} tint="light" className="px-5 pt-4 pb-4 border-b border-black/[0.06]">
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-[28px] font-extrabold text-[#241F1B]">Notifications</Text>
            {unreadCount > 0 && (
              <Text className="text-sm text-[#A19185]">{unreadCount} unread</Text>
            )}
          </View>
          {unreadCount > 0 && (
            <TouchableOpacity onPress={markAllRead} activeOpacity={0.7}
              className="bg-[#D946EF18] px-4 py-2 rounded-full">
              <Text className="text-sm font-semibold text-[#D946EF]">Mark all read</Text>
            </TouchableOpacity>
          )}
        </View>
      </BlurView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20, gap: 10, paddingBottom: 110 }}>

        {/* Unread section */}
        {notifications.some(n => !n.read) && (
          <Text className="text-[13px] font-bold text-[#A19185] uppercase tracking-widest mb-1">
            New
          </Text>
        )}

        {notifications.map((notif, idx) => {
          // Section header for "Earlier"
          const prevRead = idx > 0 ? notifications[idx - 1].read : false;
          const showEarlier = notif.read && (idx === 0 || !prevRead);

          return (
            <View key={notif.id}>
              {showEarlier && (
                <Text className="text-[13px] font-bold text-[#A19185] uppercase tracking-widest mb-1 mt-3">
                  Earlier
                </Text>
              )}
              <TouchableOpacity
                activeOpacity={0.88}
                className={`bg-white rounded-[20px] p-4 flex-row gap-3 ${!notif.read ? 'border-l-4' : ''}`}
                style={[
                  !notif.read ? { borderLeftColor: notif.gradient[0] } : undefined,
                  { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
                ]}
              >
                {/* Icon */}
                <LinearGradient colors={notif.gradient} className="w-12 h-12 rounded-2xl items-center justify-center flex-shrink-0"
                  start={{x:0,y:0}} end={{x:1,y:1}}>
                  <Text className="text-2xl">{notif.icon}</Text>
                </LinearGradient>

                {/* Content */}
                <View className="flex-1 min-w-0">
                  <View className="flex-row items-start justify-between gap-2">
                    <Text className={`text-[15px] flex-1 ${notif.read ? 'font-semibold text-[#4D433C]' : 'font-bold text-[#241F1B]'}`}
                      numberOfLines={1}>
                      {notif.title}
                    </Text>
                    {!notif.read && (
                      <View className="w-2.5 h-2.5 rounded-full bg-[#D946EF] mt-1 flex-shrink-0" />
                    )}
                  </View>
                  <Text className="text-[13px] text-[#7C6F65] leading-[18px] mt-0.5 mb-2" numberOfLines={2}>
                    {notif.body}
                  </Text>
                  <View className="flex-row items-center gap-2">
                    <View className="px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: notif.gradient[0] + '18' }}>
                      <Text className="text-[11px] font-bold" style={{ color: notif.gradient[0] }}>
                        {TYPE_LABELS[notif.type]}
                      </Text>
                    </View>
                    <Text className="text-[12px] text-[#A19185]">{notif.time}</Text>
                    <TouchableOpacity onPress={() => dismiss(notif.id)} activeOpacity={0.7} className="ml-auto">
                      <Text className="text-[12px] text-[#A19185]">✕</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </TouchableOpacity>
            </View>
          );
        })}

        {notifications.length === 0 && (
          <View className="items-center py-20">
            <Text className="text-6xl mb-4">🔔</Text>
            <Text className="text-lg font-bold text-[#241F1B] mb-2">All caught up!</Text>
            <Text className="text-sm text-[#A19185] text-center">No notifications at the moment.</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
