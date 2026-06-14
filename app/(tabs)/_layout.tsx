import { Tabs } from 'expo-router';
import { View } from 'react-native';
import { Home, BookOpen, MessageCircle, Library, Compass, Menu as MenuIcon } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../../src/theme';

export default function TabLayout() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }} edges={['top']}>
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#10B981', // Vibrant parrot green
        tabBarInactiveTintColor: '#A0A0A0',
        tabBarStyle: {
          backgroundColor: theme.colors.background,
          borderTopColor: 'rgba(212, 175, 55, 0.15)',
          borderTopWidth: 1,
          paddingTop: 8,
          paddingBottom: 12,
          height: 70,
        },
        headerBackground: () => (
          <LinearGradient
            colors={[theme.colors.primary, theme.colors.accent]}
            style={{ flex: 1 }}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
        ),
        headerTintColor: theme.colors.secondary,
        headerTitleStyle: {
          fontFamily: theme.typography.fontFamily.bold,
          color: theme.colors.secondary,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <View style={{ alignItems: 'center', justifyContent: 'center' }}>
              <Home color={color} size={focused ? 28 : 24} />
              {focused && <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: color, marginTop: 4, position: 'absolute', bottom: -12 }} />}
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="quran"
        options={{
          title: "Qur'an",
          tabBarIcon: ({ color, focused }) => (
            <View style={{ alignItems: 'center', justifyContent: 'center' }}>
              <BookOpen color={color} size={focused ? 28 : 24} />
              {focused && <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: color, marginTop: 4, position: 'absolute', bottom: -12 }} />}
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color, focused }) => (
            <View style={{ alignItems: 'center', justifyContent: 'center' }}>
              <Compass color={color} size={focused ? 28 : 24} />
              {focused && <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: color, marginTop: 4, position: 'absolute', bottom: -12 }} />}
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: 'Ask AI',
          tabBarIcon: ({ color, focused }) => (
            <View style={{ alignItems: 'center', justifyContent: 'center' }}>
              <MessageCircle color={color} size={focused ? 28 : 24} />
              {focused && <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: color, marginTop: 4, position: 'absolute', bottom: -12 }} />}
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="menu"
        options={{
          title: 'Menu',
          tabBarIcon: ({ color, focused }) => (
            <View style={{ alignItems: 'center', justifyContent: 'center' }}>
              <MenuIcon color={color} size={focused ? 28 : 24} />
              {focused && <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: color, marginTop: 4, position: 'absolute', bottom: -12 }} />}
            </View>
          ),
        }}
      />
    </Tabs>
    </SafeAreaView>
  );
}
