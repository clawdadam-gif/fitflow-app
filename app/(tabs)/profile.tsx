import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Target,
  Scale,
  Award,
  Bell,
  Lock,
  Heart,
  ChevronRight,
  Palette,
  LogOut,
  Camera
} from 'lucide-react-native';
import { useState } from 'react';

export default function ProfileScreen() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const ProfileRow = ({ icon: Icon, title, subtitle, onPress, color = '#D4A574' }: any) => (
    <TouchableOpacity style={styles.profileRow} onPress={onPress}>
      <View style={[styles.rowIcon, { backgroundColor: `${color}15` }]}>
        <Icon size={22} color={color} strokeWidth={2} />
      </View>
      <View style={styles.rowContent}>
        <Text style={styles.rowTitle}>{title}</Text>
        {subtitle && <Text style={styles.rowSubtitle}>{subtitle}</Text>}
      </View>
      <ChevronRight size={20} color="#C4B5A0" strokeWidth={2} />
    </TouchableOpacity>
  );

  const ToggleRow = ({ icon: Icon, title, value, onValueChange, color = '#D4A574' }: any) => (
    <View style={styles.profileRow}>
      <View style={[styles.rowIcon, { backgroundColor: `${color}15` }]}>
        <Icon size={22} color={color} strokeWidth={2} />
      </View>
      <View style={styles.rowContent}>
        <Text style={styles.rowTitle}>{title}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: '#E5E0DB', true: 'rgba(212, 165, 116, 0.3)' }}
        thumbColor={value ? '#D4A574' : '#FFFFFF'}
        ios_backgroundColor="#E5E0DB"
      />
    </View>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header with Profile */}
      <LinearGradient
        colors={['#FAF7F5', '#F5F2F0']}
        style={styles.header}
      >
        <View style={styles.profilePic}>
          <Text style={styles.profileInitial}>S</Text>
        </View>
        <Text style={styles.profileName}>Sarah</Text>
        <Text style={styles.profileEmail}>sarah@example.com</Text>

        {/* Quick Stats */}
        <View style={styles.quickStats}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>7</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>127</Text>
            <Text style={styles.statLabel}>Meals Logged</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Badges</Text>
          </View>
        </View>
      </LinearGradient>

      {/* Goals Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Goals</Text>

        <View style={styles.goalsCard}>
          <View style={styles.goalItem}>
            <View style={[styles.goalIcon, { backgroundColor: 'rgba(212, 165, 116, 0.15)' }]}>
              <Target size={20} color="#D4A574" strokeWidth={2} />
            </View>
            <View style={styles.goalContent}>
              <Text style={styles.goalLabel}>Daily Calories</Text>
              <Text style={styles.goalValue}>1,800 kcal</Text>
            </View>
          </View>

          <View style={[styles.goalItem, styles.goalItemMiddle]}>
            <View style={[styles.goalIcon, { backgroundColor: 'rgba(139, 92, 246, 0.15)' }]}>
              <Scale size={20} color="#8B5CF6" strokeWidth={2} />
            </View>
            <View style={styles.goalContent}>
              <Text style={styles.goalLabel}>Target Weight</Text>
              <Text style={styles.goalValue}>135 lbs</Text>
            </View>
          </View>

          <View style={styles.goalItem}>
            <View style={[styles.goalIcon, { backgroundColor: 'rgba(236, 72, 153, 0.15)' }]}>
              <Award size={20} color="#EC4899" strokeWidth={2} />
            </View>
            <View style={styles.goalContent}>
              <Text style={styles.goalLabel}>Weekly Goal</Text>
              <Text style={styles.goalValue}>Maintain</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Preferences Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>

        <View style={styles.card}>
          <ProfileRow
            icon={Camera}
            title="AI Scan Settings"
            subtitle="Confidence threshold, default servings"
            color="#8B5CF6"
          />
          <ProfileRow
            icon={Palette}
            title="Appearance"
            subtitle="Theme, colors, app icon"
            color="#EC4899"
          />
          <ToggleRow
            icon={Bell}
            title="Notifications"
            value={notifications}
            onValueChange={setNotifications}
            color="#F59E0B"
          />
          <ToggleRow
            icon={Palette}
            title="Dark Mode"
            value={darkMode}
            onValueChange={setDarkMode}
            color="#6366F1"
          />
        </View>
      </View>

      {/* Account Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>

        <View style={styles.card}>
          <ProfileRow
            icon={Lock}
            title="Privacy & Security"
            subtitle="Data, Face ID, passcode"
            color="#10B981"
          />
          <ProfileRow
            icon={Heart}
            title="Export Data"
            subtitle="Download your meal history"
            color="#EF4444"
          />
          <TouchableOpacity style={styles.logoutRow}>
            <View style={[styles.rowIcon, { backgroundColor: 'rgba(239, 68, 68, 0.1)' }]}>
              <LogOut size={22} color="#EF4444" strokeWidth={2} />
            </View>
            <Text style={[styles.rowTitle, { color: '#EF4444' }]}>Log Out</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Premium Banner */}
      <View style={styles.section}>
        <TouchableOpacity style={styles.premiumCard}>
          <LinearGradient
            colors={['#D4A574', '#C4956A']}
            style={styles.premiumGradient}
          >
            <View style={styles.premiumContent}>
              <View style={styles.premiumText}>
                <Text style={styles.premiumTitle}>Upgrade to Premium</Text>
                <Text style={styles.premiumSubtitle}>
                  Unlock advanced features & meal plans
                </Text>
              </View>
              <ChevronRight size={24} color="white" strokeWidth={2.5} />
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF7F5',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 32,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  profilePic: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#D4A574',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#D4A574',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 12,
  },
  profileInitial: {
    fontSize: 42,
    fontWeight: '700',
    color: 'white',
  },
  profileName: {
    fontSize: 26,
    fontWeight: '700',
    color: '#2D2A26',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: '#8B8680',
    fontWeight: '500',
    marginBottom: 24,
  },
  quickStats: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#D4A574',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 8,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#D4A574',
  },
  statLabel: {
    fontSize: 11,
    color: '#8B8680',
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: '#E5E0DB',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#8B8680',
    marginLeft: 24,
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  card: {
    marginHorizontal: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 8,
    shadowColor: '#D4A574',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 8,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  logoutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  rowIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowContent: {
    flex: 1,
    gap: 2,
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2D2A26',
  },
  rowSubtitle: {
    fontSize: 12,
    color: '#8B8680',
    fontWeight: '500',
  },
  goalsCard: {
    marginHorizontal: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 8,
    shadowColor: '#D4A574',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 8,
  },
  goalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  goalItemMiddle: {
    borderTopWidth: 1,
    borderTopColor: '#F5F2F0',
    borderBottomWidth: 1,
    borderBottomColor: '#F5F2F0',
  },
  goalIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goalContent: {
    flex: 1,
    gap: 2,
  },
  goalLabel: {
    fontSize: 13,
    color: '#8B8680',
    fontWeight: '500',
  },
  goalValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2D2A26',
  },
  premiumCard: {
    marginHorizontal: 20,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#D4A574',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 12,
  },
  premiumGradient: {
    padding: 24,
  },
  premiumContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  premiumText: {
    flex: 1,
    gap: 4,
  },
  premiumTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: 'white',
  },
  premiumSubtitle: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500',
  },
});
