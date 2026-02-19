import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useState, useEffect } from 'react';
import { Check, Plus, Minus, Edit3 } from 'lucide-react-native';

interface FoodAnalysis {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  confidence: number;
}

export default function FoodDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const imageUri = params.imageUri as string;

  const [analyzing, setAnalyzing] = useState(true);
  const [analysis, setAnalysis] = useState<FoodAnalysis | null>(null);
  const [servings, setServings] = useState(1);

  useEffect(() => {
    analyzeFood();
  }, []);

  const analyzeFood = async () => {
    setAnalyzing(true);

    // TODO: Replace with actual AI API call
    // For now, simulate analysis
    setTimeout(() => {
      setAnalysis({
        name: 'Grilled Salmon Bowl',
        calories: 450,
        protein: 38,
        carbs: 32,
        fat: 18,
        confidence: 0.92,
      });
      setAnalyzing(false);
    }, 2000);

    // Real implementation would be:
    // const base64Image = await FileSystem.readAsStringAsync(imageUri, { encoding: 'base64' });
    // const response = await fetch('https://api.openai.com/v1/chat/completions', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${OPENAI_API_KEY}`
    //   },
    //   body: JSON.stringify({
    //     model: 'gpt-4o',
    //     messages: [{
    //       role: 'user',
    //       content: [
    //         { type: 'text', text: 'Analyze this food image and estimate calories, protein, carbs, and fat. Return JSON.' },
    //         { type: 'image_url', image_url: { url: `data:image/jpeg;base64,${base64Image}` } }
    //       ]
    //     }]
    //   })
    // });
  };

  const handleSave = () => {
    // Save to daily log
    console.log('Saving meal:', { ...analysis, servings });
    router.back();
  };

  if (analyzing) {
    return (
      <View style={styles.container}>
        <Image source={{ uri: imageUri }} style={styles.image} />
        <View style={styles.analyzingOverlay}>
          <ActivityIndicator size="large" color="#D4A574" />
          <Text style={styles.analyzingText}>Analyzing your meal...</Text>
          <Text style={styles.analyzingSubtext}>AI is identifying foods and estimating nutrition</Text>
        </View>
      </View>
    );
  }

  if (!analysis) return null;

  const totalCalories = Math.round(analysis.calories * servings);
  const totalProtein = Math.round(analysis.protein * servings);
  const totalCarbs = Math.round(analysis.carbs * servings);
  const totalFat = Math.round(analysis.fat * servings);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Image source={{ uri: imageUri }} style={styles.image} />

      <View style={styles.content}>
        {/* AI Confidence Badge */}
        <View style={styles.confidenceBadge}>
          <Text style={styles.confidenceText}>
            {Math.round(analysis.confidence * 100)}% AI Confidence
          </Text>
        </View>

        {/* Food Name */}
        <View style={styles.nameSection}>
          <Text style={styles.foodName}>{analysis.name}</Text>
          <TouchableOpacity style={styles.editButton}>
            <Edit3 size={18} color="#D4A574" strokeWidth={2} />
          </TouchableOpacity>
        </View>

        {/* Calories */}
        <View style={styles.caloriesCard}>
          <Text style={styles.caloriesLabel}>Calories</Text>
          <Text style={styles.caloriesValue}>{totalCalories}</Text>
          <Text style={styles.caloriesUnit}>kcal</Text>
        </View>

        {/* Macros */}
        <View style={styles.macrosSection}>
          <Text style={styles.sectionTitle}>Macros</Text>

          <View style={styles.macroGrid}>
            <View style={[styles.macroCard, { backgroundColor: 'rgba(139, 92, 246, 0.1)' }]}>
              <Text style={styles.macroLabel}>Protein</Text>
              <Text style={[styles.macroValue, { color: '#8B5CF6' }]}>{totalProtein}g</Text>
            </View>

            <View style={[styles.macroCard, { backgroundColor: 'rgba(236, 72, 153, 0.1)' }]}>
              <Text style={styles.macroLabel}>Carbs</Text>
              <Text style={[styles.macroValue, { color: '#EC4899' }]}>{totalCarbs}g</Text>
            </View>

            <View style={[styles.macroCard, { backgroundColor: 'rgba(245, 158, 11, 0.1)' }]}>
              <Text style={styles.macroLabel}>Fat</Text>
              <Text style={[styles.macroValue, { color: '#F59E0B' }]}>{totalFat}g</Text>
            </View>
          </View>
        </View>

        {/* Servings Adjuster */}
        <View style={styles.servingsSection}>
          <Text style={styles.sectionTitle}>Servings</Text>
          <View style={styles.servingsControls}>
            <TouchableOpacity
              style={styles.servingsButton}
              onPress={() => setServings(Math.max(0.5, servings - 0.5))}
            >
              <Minus size={20} color="#D4A574" strokeWidth={2.5} />
            </TouchableOpacity>

            <View style={styles.servingsValue}>
              <Text style={styles.servingsNumber}>{servings}</Text>
              <Text style={styles.servingsLabel}>servings</Text>
            </View>

            <TouchableOpacity
              style={styles.servingsButton}
              onPress={() => setServings(Math.min(5, servings + 0.5))}
            >
              <Plus size={20} color="#D4A574" strokeWidth={2.5} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Disclaimer */}
        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerText}>
            ℹ️ AI estimates may vary. Adjust portions as needed for accuracy.
          </Text>
        </View>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Check size={20} color="white" strokeWidth={2.5} />
          <Text style={styles.saveButtonText}>Add to Daily Log</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF7F5',
  },
  image: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
  },
  analyzingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  analyzingText: {
    fontSize: 20,
    fontWeight: '700',
    color: 'white',
  },
  analyzingSubtext: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    paddingHorizontal: 40,
  },
  content: {
    padding: 24,
    marginTop: -30,
    backgroundColor: '#FAF7F5',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  confidenceBadge: {
    backgroundColor: 'rgba(212, 165, 116, 0.15)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 16,
  },
  confidenceText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#D4A574',
  },
  nameSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  foodName: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2D2A26',
    flex: 1,
  },
  editButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(212, 165, 116, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  caloriesCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#D4A574',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 8,
  },
  caloriesLabel: {
    fontSize: 14,
    color: '#8B8680',
    fontWeight: '500',
    marginBottom: 8,
  },
  caloriesValue: {
    fontSize: 48,
    fontWeight: '700',
    color: '#D4A574',
  },
  caloriesUnit: {
    fontSize: 16,
    color: '#8B8680',
    fontWeight: '500',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2D2A26',
    marginBottom: 16,
  },
  macrosSection: {
    marginBottom: 24,
  },
  macroGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  macroCard: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 4,
  },
  macroLabel: {
    fontSize: 12,
    color: '#8B8680',
    fontWeight: '500',
    marginBottom: 8,
  },
  macroValue: {
    fontSize: 20,
    fontWeight: '700',
  },
  servingsSection: {
    marginBottom: 24,
  },
  servingsControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#D4A574',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 8,
  },
  servingsButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(212, 165, 116, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  servingsValue: {
    alignItems: 'center',
  },
  servingsNumber: {
    fontSize: 32,
    fontWeight: '700',
    color: '#2D2A26',
  },
  servingsLabel: {
    fontSize: 12,
    color: '#8B8680',
    fontWeight: '500',
    marginTop: 2,
  },
  disclaimer: {
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    borderRadius: 12,
    padding: 12,
    marginBottom: 24,
  },
  disclaimerText: {
    fontSize: 12,
    color: '#8B5CF6',
    textAlign: 'center',
    lineHeight: 18,
  },
  saveButton: {
    backgroundColor: '#D4A574',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 20,
    marginBottom: 20,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: 'white',
  },
});
