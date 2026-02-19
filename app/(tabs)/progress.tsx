import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { TrendingUp, Award, Target, Calendar } from 'lucide-react-native';
import { LineChart } from 'react-native-chart-kit';

const { width } = Dimensions.get('window');

export default function ProgressScreen() {
  const weeklyData = {
    labels: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    datasets: [
      {
        data: [1650, 1820, 1710, 1890, 1750, 1680, 1800],
        color: (opacity = 1) => `rgba(212, 165, 116, ${opacity})`,
        strokeWidth: 3,
      },
    ],
  };

  const chartConfig = {
    backgroundColor: 'white',
    backgroundGradientFrom: 'white',
    backgroundGradientTo: 'white',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(45, 42, 38, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(139, 134, 128, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '4',
      strokeWidth: '2',
      stroke: '#D4A574',
    },
    propsForBackgroundLines: {
      strokeDasharray: '',
      stroke: 'rgba(0,0,0,0.05)',
    },
  };

  const StatCard = ({ icon: Icon, title, value, subtitle, color }: any) => (
    <View style={styles.statCard}>
      <View style={[styles.statIcon, { backgroundColor: `${color}15` }]}>
        <Icon size={24} color={color} strokeWidth={2} />
      </View>
      <View style={styles.statContent}>
        <Text style={styles.statTitle}>{title}</Text>
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statSubtitle}>{subtitle}</Text>
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Your Progress</Text>
        <Text style={styles.subtitle}>Track your wellness journey</Text>
      </View>

      {/* Weekly Chart */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Weekly Calories</Text>
        <LineChart
          data={weeklyData}
          width={width - 80}
          height={220}
          chartConfig={chartConfig}
          bezier
          style={styles.chart}
          withInnerLines={false}
          withOuterLines={false}
          withVerticalLines={false}
          withDots={true}
        />
        <View style={styles.goalLine}>
          <View style={styles.goalDot} />
          <Text style={styles.goalLabel}>Goal: 1800 kcal/day</Text>
        </View>
      </View>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        <StatCard
          icon={TrendingUp}
          title="Weekly Average"
          value="1,757"
          subtitle="kcal/day"
          color="#D4A574"
        />
        <StatCard
          icon={Award}
          title="Current Streak"
          value="7 days"
          subtitle="Keep it up!"
          color="#8B5CF6"
        />
        <StatCard
          icon={Target}
          title="Goal Hit Rate"
          value="85%"
          subtitle="5 of 7 days"
          color="#EC4899"
        />
        <StatCard
          icon={Calendar}
          title="Total Logged"
          value="47"
          subtitle="meals this week"
          color="#F59E0B"
        />
      </View>

      {/* Macro Consistency */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Macro Consistency</Text>

        {[
          { macro: 'Protein', percentage: 78, color: '#8B5CF6' },
          { macro: 'Carbs', percentage: 92, color: '#EC4899' },
          { macro: 'Fat', percentage: 85, color: '#F59E0B' },
        ].map((item) => (
          <View key={item.macro} style={styles.consistencyItem}>
            <View style={styles.consistencyHeader}>
              <Text style={styles.consistencyLabel}>{item.macro}</Text>
              <Text style={styles.consistencyValue}>{item.percentage}%</Text>
            </View>
            <View style={styles.consistencyBarBg}>
              <View
                style={[
                  styles.consistencyBarFill,
                  { width: `${item.percentage}%`, backgroundColor: item.color }
                ]}
              />
            </View>
          </View>
        ))}
      </View>

      {/* Achievement Card */}
      <View style={[styles.card, styles.achievementCard]}>
        <LinearGradient
          colors={['#D4A574', '#C4956A']}
          style={styles.achievementGradient}
        >
          <View style={styles.achievementContent}>
            <View style={styles.achievementIcon}>
              <Award size={32} color="white" strokeWidth={2.5} />
            </View>
            <View style={styles.achievementText}>
              <Text style={styles.achievementTitle}>New Achievement!</Text>
              <Text style={styles.achievementSubtitle}>
                7-Day Streak Master 🔥
              </Text>
            </View>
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
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 24,
  },
  title: {
    fontSize: 32,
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2D2A26',
    marginBottom: 16,
  },
  chart: {
    borderRadius: 16,
    marginVertical: 8,
  },
  goalLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 12,
  },
  goalDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D4A574',
  },
  goalLabel: {
    fontSize: 12,
    color: '#8B8680',
    fontWeight: '500',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    gap: 12,
  },
  statCard: {
    width: (width - 52) / 2,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#D4A574',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 6,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statContent: {
    flex: 1,
    gap: 2,
  },
  statTitle: {
    fontSize: 11,
    color: '#8B8680',
    fontWeight: '500',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2D2A26',
  },
  statSubtitle: {
    fontSize: 10,
    color: '#8B8680',
    fontWeight: '500',
  },
  consistencyItem: {
    marginBottom: 16,
    gap: 8,
  },
  consistencyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  consistencyLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2D2A26',
  },
  consistencyValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2D2A26',
  },
  consistencyBarBg: {
    height: 8,
    backgroundColor: '#F5F2F0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  consistencyBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  achievementCard: {
    padding: 0,
    overflow: 'hidden',
  },
  achievementGradient: {
    padding: 24,
  },
  achievementContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  achievementIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  achievementText: {
    flex: 1,
    gap: 4,
  },
  achievementTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: 'white',
  },
  achievementSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500',
  },
});
