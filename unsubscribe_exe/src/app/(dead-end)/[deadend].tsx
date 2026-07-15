import { View, Text, StyleSheet, TouchableOpacity, Vibration } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useEffect } from 'react';

export default function DeadEnd() {
  const { deadend } = useLocalSearchParams();

  // returns to previous page if one exists, else to home page
  const handleGoBack = () => {
    if (router.canGoBack()) {
      router.back()
    } else {
      router.replace('/')
    }
  }

  useEffect(() => {
          Vibration.vibrate(1000);
  }, [])

  return (
    <View style={styles.container}>
      <Ionicons name="close-circle-outline" size={80} color="#d9534f" style={styles.icon} />
      
      <Text style={styles.title}>Nope, wrong door!</Text>
      
      <Text style={styles.bodyText}>
        You clicked on <Text style={{fontWeight: 'bold'}}>"{deadend}"</Text>, but the "Cancel Subscription" option is definitely not hiding here. 
      </Text>

      <TouchableOpacity 
        style={styles.button} 
        onPress={() => handleGoBack()}
      >
        <Text style={styles.buttonText}>Go Back & Keep Searching</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  icon: {
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 10,
  },
  bodyText: {
    fontSize: 16,
    color: '#4b5563',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#5CA4A9', // Amazon Gelb für den Wiedererkennungswert
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#5CA4A9',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f1111',
  }
});