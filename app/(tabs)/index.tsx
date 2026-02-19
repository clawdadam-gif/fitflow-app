import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Plus, Flame, Apple, Activity, TrendingUp } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useState, useEffect } from 'react';

const { width } = Dimensions.get('window');

interface DailyStats {
  calories: {
    current: number;
    goal: number;
  };
  macros: {
    protein: { current: number; goal: number };
    carbs: { current: number; goal: number };
    fat: { current: number; goal: number };
  };
}

export default function HomeScreen() {
  const router = useRouter();
  const [stats, setStats] = useState<DailyStats>({
    calories: { current: 1250, goal: 1800 },
    macros: {
      protein: { current: 75, goal: 120 },
      carbs: { current: 140, goal: 200 },
      fat: { current: 45, goal: 60 }
    }
  });

  const remaining = stats.calories.goal - stats.calories.current;
  const progress = stats.calories.current / stats.calories.goal;

  const MacroBar = ({ label, current, goal, color }: any) => {
    const percentage = Math.min((current / goal) * 100, 100);
    return (
      <View style={styles.macroItem}>
        <View style={styles.macroHeader}>
          <Text style={styles.macroLabel}>{label}</Text>
          <Text style={styles.macroValue}>{current}g / {goal}g</Text>
        </View>
        <View style={styles.macroBarBg}>
          <View style={[styles.macroBarFill, { width: `${percentage}%`, backgroundColor: color }]} />
        </View>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good evening ✨</Text>
          <Text style={styles.subtitle}>Track your journey beautifully</Text>
        </View>
        <TouchableOpacity style={styles.profilePic}>
          <View style={styles.profilePicPlaceholder}>
            <Text style={styles.profileInitial}>S</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Calorie Ring Card */}
      <View style={styles.card}>
        <LinearGradient
          colors={['rgba(212, 165, 116, 0.1)', 'rgba(212, 165, 116, 0.02)']}
          style={styles.calorieCard}
        >
          <View style={styles.calorieContent}>
            <View style={styles.calorieLeft}>
              <View style={styles.iconCircle}>
                <Flame size={24} color="#D4A574" strokeWidth={2} />
              </View>
              <View style={styles.calorieNumbers}>
                <Text style={styles.calorieCurrent}>{stats.calories.current}</Text>
                <Text style={styles.calorieLabel}>of {stats.calories.goal} kcal</Text>
              </View>
            </View>
            <View style={styles.calorieRight}>
              <Text style={styles.remainingLabel}>Remaining</Text>
              <Text style={styles.remainingValue}>{remaining}</Text>
            </View>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${progress * 100}%` }]} />
          </View>
        </LinearGradient>
      </View>

      {/* Macros Section */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Today's Macros</Text>
        <View style={styles.macroList}>
          <MacroBar label="Protein" current={stats.macros.protein.current} goal={stats.macros.protein.goal} color="#8B5CF6" />
          <MacroBar label="Carbs" current={stats.macros.carbs.current} goal={stats.macros.carbs.goal} color="#EC4899" />
          <MacroBar label="Fat" current={stats.macros.fat.current} goal={stats.macros.fat.goal} color="#F59E0B" />
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Log Food</Text>
        <View style={styles.actionGrid}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => router.push('/camera')}
          >
            <View style={[styles.actionIcon, { backgroundColor: 'rgba(212, 165, 116, 0.15)' }]}>
              <Apple size={24} color="#D4A574" strokeWidth={2} />
            </View>
            <Text style={styles.actionLabel}>AI Scan</Text>
            <Text style={styles.actionSubtext}>Snap a photo</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <View style={[styles.actionIcon, { backgroundColor: 'rgba(139, 92, 246, 0.15)' }]}>
              <Plus size={24} color="#8B5CF6" strokeWidth={2} />
            </View>
            <Text style={styles.actionLabel}>Manual</Text>
            <Text style={styles.actionSubtext}>Quick add</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Recent Meals */}
      <View style={styles.card}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Today's Meals</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.mealList}>
          {[
            { name: 'Avocado Toast', time: '8:30 AM', calories: 420, emoji: '🥑' },
            { name: 'Grilled Salmon', time: '1:15 PM', calories: 550, emoji: '🐟' },
            { name: 'Greek Yogurt Bowl', time: '4:00 PM', calories: 280, emoji: '🫐' }
          ].map((meal, i) => (
            <View key={i} style={styles.mealItem}>
              <View style={styles.mealEmoji}>{meal.emoji}</View>
              <View style={styles.mealInfo}>
                <Text style={styles.mealName}>{meal.name}</Text>
                <Text style={styles.mealTime}>{meal.time}</Text>
              </View>
              <Text style={styles.mealCalories}>{meal.calories} kcal</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Streak Card */}
      <View style={[styles.card, styles.streakCard]}>
        <LinearGradient
          colors={['#D4A574', '#C4956A']}
          style={styles.streakGradient}
        >
          <View style={styles.streakContent}>
            <Activity size={32} color="white" strokeWidth={2} />
            <View style={styles.streakText}>
              <Text style={styles.streakTitle}>7-Day Streak!</Text>
              <Text style={styles.streakSubtitle}>You're on fire 🔥</Text>
            </View>
            <TrendingUp size={24} color="white" strokeWidth={2} />
          </View>
        </LinearGradient>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 24,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2D2A26',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    color: '#8B8680',
    marginTop: 4,
    fontWeight: '500',
  },
  profilePic: {
    width: 48,
    height: 48,
  },
  profilePicPlaceholder: {
    width: '100%',
    height: '100%',
    borderRadius: 24,
    backgroundColor: '#D4A574',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInitial: {
    fontSize: 20,
    fontWeight: '700',
    color: 'white',
  },
  card: {
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#D4A574',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 8,
  },
  calorieCard: {
    borderRadius: 20,
    padding: 24,
  },
  calorieContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  calorieLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(212, 165, 116, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  calorieNumbers: {
    gap: 2,
  },
  calorieCurrent: {
    fontSize: 32,
    fontWeight: '700',
    color: '#2D2A26',
  },
  calorieLabel: {
    fontSize: 14,
    color: '#8B8680',
    fontWeight: '500',
  },
  calorieRight: {
    alignItems: 'flex-end',
  },
  remainingLabel: {
    fontSize: 12,
    color: '#8B8680',
    fontWeight: '500',
  },
  remainingValue: {
    fontSize: 28,
    fontWeight: '700',
    color: '#D4A574',
  },
  progressBarBg: {
    height: 8,
    backgroundColor: 'rgba(212, 165, 116, 0.15)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#D4A574',
    borderRadius: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2D2A26',
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  seeAll: {
    fontSize: 14,
    color: '#D4A574',
    fontWeight: '600',
  },
  macroList: {
    gap: 16,
  },
  macroItem: {
    gap: 8,
  },
  macroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  macroLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2D2A26',
  },
  macroValue: {
    fontSize: 13,
    color: '#8B8680',
    fontWeight: '500',
  },
  macroBarBg: {
    height: 6,
    backgroundColor: '#F5F2F0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  macroBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  actionGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#FAF7F5',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    gap: 8,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  actionLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2D2A26',
  },
  actionSubtext: {
    fontSize: 12,
    color: '#8B8680',
    fontWeight: '500',
  },
  mealList: {
    gap: 12,
  },
  mealItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAF7F5',
    borderRadius: 16,
    padding: 16,
    gap: 12,
  },
  mealEmoji: {
    fontSize: 28,
  },
  mealInfo: {
    flex: 1,
    gap: 4,
  },
  mealName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2D2A26',
  },
  mealTime: {
    fontSize: 12,
    color: '#8B8680',
    fontWeight: '500',
  },
  mealCalories: {
    fontSize: 15,
    fontWeight: '700',
    color: '#D4A574',
  },
  streakCard: {
    padding: 0,
    overflow: 'hidden',
  },
  streakGradient: {
    padding: 24,
  },
  streakContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  streakText: {
    flex: 1,
    gap: 2,
  },
  streakTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: 'white',
  },
  streakSubtitle: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500',
  },
});
