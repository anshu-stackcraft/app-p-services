import { Tabs } from 'expo-router';
import { View, Text, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue, useAnimatedStyle, withSpring,
} from 'react-native-reanimated';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';

interface TabItem {
  name: string;
  icon: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
  label: string;
  activeColor: string;
  badge?: number;
}

const TAB_ITEMS: TabItem[] = [
  { name: 'index', icon: 'home-variant-outline', label: 'Home', activeColor: '#D946EF' },
  { name: 'chats', icon: 'message-text-outline', label: 'Chats', activeColor: '#EC4899', badge: 5 },
  { name: 'bookings', icon: 'calendar-check-outline', label: 'Bookings', activeColor: '#FB923C' },
  { name: 'notifications', icon: 'bell-outline', label: 'Alerts', activeColor: '#F59E0B', badge: 3 },
  { name: 'profile', icon: 'account-outline', label: 'Profile', activeColor: '#FF8A5B' },
];

function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="absolute bottom-0 left-0 right-0 px-4"
      style={{ paddingBottom: insets.bottom + 8 }}
    >
      <BlurView
        intensity={85} tint="light"
        className="rounded-[28px] overflow-hidden border border-white/80"
        style={{
          shadowColor: '#000', shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.08, shadowRadius: 24, elevation: 12,
        }}
      >
        <View className="flex-row px-2 py-2.5" style={{ backgroundColor: 'rgba(255,255,255,0.72)' }}>
          {state.routes.map((route, index) => {
            const tab = TAB_ITEMS[index];
            const isFocused = state.index === index;
            const scale = useSharedValue(1);

            const animStyle = useAnimatedStyle(() => ({
              transform: [{ scale: scale.value }],
            }));

            const onPress = () => {
              scale.value = withSpring(0.85, {}, () => { scale.value = withSpring(1); });
              if (!isFocused) navigation.navigate(route.name);
            };

            return (
              <TouchableOpacity
                key={route.name}
                onPress={onPress}
                activeOpacity={1}
                className="flex-1 items-center"
              >
                <Animated.View
                  className="items-center relative py-1.5 px-3 rounded-2xl"
                  style={[
                    animStyle,
                    isFocused
                      ? { backgroundColor: tab.activeColor + '18' }
                      : undefined,
                  ]}
                >
                  <MaterialCommunityIcons
                    name={tab.icon}
                    size={22}
                    color={isFocused ? tab.activeColor : '#A19185'}
                    style={{ marginBottom: 2 }}
                  />
                  <Text
                    className="text-[10px]"
                    style={{
                      color: isFocused ? tab.activeColor : '#A19185',
                      fontWeight: isFocused ? '700' : '500',
                    }}
                  >
                    {tab.label}
                  </Text>

                  {tab.badge !== undefined && (
                    <View
                      className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 rounded-full bg-[#FF3B30] items-center justify-center px-1 border-[1.5px] border-white"
                    >
                      <Text className="text-white text-[9px] font-extrabold">{tab.badge}</Text>
                    </View>
                  )}
                </Animated.View>
              </TouchableOpacity>
            );
          })}
        </View>
      </BlurView>
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs tabBar={props => <CustomTabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="chats" />
      <Tabs.Screen name="bookings" />
      <Tabs.Screen name="notifications" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
