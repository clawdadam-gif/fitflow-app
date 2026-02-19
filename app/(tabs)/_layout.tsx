import { Tabs } from 'expo-router';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Camera, Home, Chart, User } from 'lucide-react-native';

function TabBarIcon({ icon: Icon, focused, label }: any) {
  return (
    <View style={styles.tabItem}>
      <View style={[styles.iconContainer, focused && styles.iconContainerFocused]}>
        <Icon size={24} color={focused ? '#D4A574' : '#C4B5A0'} strokeWidth={2} />
      </View>
      <Text style={[styles.tabLabel, focused && styles.tabLabelFocused]}>{label}</Text>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#D4A574',
        tabBarInactiveTintColor: '#C4B5A0',
        tabBarStyle: {
          backgroundColor: '#FAF7F5',
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
          height: 85,
          paddingBottom: 20,
          paddingTop: 10,
        },
        tabStyle: {
          height: 65,
        },
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => <TabBarIcon icon={Home} focused={focused} label="Home" />,
        }}
      />
      <Tabs.Screen
        name="camera"
        options={{
          title: 'Scan',
          tabBarIcon: ({ focused }) => <TabBarIcon icon={Camera} focused={focused} label="Scan" />,
        }}
      />
      <Tabs.Screen
        name="progress"
        options={{
          title: 'Progress',
          tabBarIcon: ({ focused }) => <TabBarIcon icon={Chart} focused={focused} label="Progress" />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => <TabBarIcon icon={User} focused={focused} label="Profile" />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  iconContainerFocused: {
    backgroundColor: 'rgba(212, 165, 116, 0.15)',
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: '#C4B5A0',
    letterSpacing: 0.3,
  },
  tabLabelFocused: {
    color: '#D4A574',
    fontWeight: '600',
  },
});
