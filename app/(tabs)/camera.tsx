import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Camera } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';

export default function CameraTabScreen() {
  const router = useRouter();

  const openCamera = () => {
    router.push('/camera');
  };

  const pickFromGallery = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.9,
        base64: true,
      });

      if (!result.canceled) {
        router.push({
          pathname: '/food-detail',
          params: { imageUri: result.assets[0].uri }
        });
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Large Scan Button */}
        <TouchableOpacity style={styles.scanButton} onPress={openCamera}>
          <View style={styles.scanButtonInner}>
            <Camera size={48} color="white" strokeWidth={2.5} />
          </View>
        </TouchableOpacity>

        <Text style={styles.title}>Scan Your Meal</Text>
        <Text style={styles.subtitle}>
          Take a photo or select from gallery to instantly analyze calories and macros
        </Text>

        {/* Options */}
        <View style={styles.options}>
          <TouchableOpacity style={styles.option} onPress={openCamera}>
            <View style={styles.optionIcon}>
              <Text style={styles.optionEmoji}>📸</Text>
            </View>
            <Text style={styles.optionTitle}>Take Photo</Text>
            <Text style={styles.optionDesc}>Open camera</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.option} onPress={pickFromGallery}>
            <View style={styles.optionIcon}>
              <Text style={styles.optionEmoji}>🖼️</Text>
            </View>
            <Text style={styles.optionTitle}>From Gallery</Text>
            <Text style={styles.optionDesc}>Select photo</Text>
          </TouchableOpacity>
        </View>

        {/* Tips */}
        <View style={styles.tipsCard}>
          <Text style={styles.tipsTitle}>💡 Pro Tips</Text>
          <Text style={styles.tipsText}>
            • Capture food in good lighting{'\n'}
            • Include the entire plate{'\n'}
            • Avoid blurry photos{'\n'}
            • AI works best with clear images
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF7F5',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  scanButton: {
    marginBottom: 32,
    shadowColor: '#D4A574',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 12,
  },
  scanButtonInner: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#D4A574',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2D2A26',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#8B8680',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 22,
  },
  options: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 32,
  },
  option: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    gap: 12,
    shadowColor: '#D4A574',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 8,
  },
  optionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(212, 165, 116, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionEmoji: {
    fontSize: 28,
  },
  optionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2D2A26',
  },
  optionDesc: {
    fontSize: 12,
    color: '#8B8680',
    fontWeight: '500',
  },
  tipsCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    width: '100%',
    shadowColor: '#D4A574',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 8,
  },
  tipsTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2D2A26',
    marginBottom: 12,
  },
  tipsText: {
    fontSize: 13,
    color: '#8B8680',
    lineHeight: 20,
  },
});
