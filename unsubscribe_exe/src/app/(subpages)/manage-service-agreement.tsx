import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

const ManageServiceAgreement = () => {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.headerTitle}>Your Premium Benefits</Text>
        <Text style={styles.headerSub}>
          Thank you for being a loyal member since 2023. Your current agreement includes free shipping, exclusive media access, and priority support.
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Service Continuity Options</Text>
        <Text style={styles.bodyText}>
          By maintaining your current service agreement, you ensure uninterrupted access to all tiered benefits. If you choose to modify your agreement, certain background services and partner data sharing preferences may be affected.
        </Text>
        <Text style={styles.bodyText}>
          Please review the <Text style={styles.fakeLink}>Terms of Service</Text> and <Text style={styles.fakeLink}>Benefit Distribution Policy</Text> before making changes to your account status.
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Agreement Actions</Text>
        
        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Keep My Benefits & Agreement</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>Pause Benefits for 30 Days</Text>
        </TouchableOpacity>

        <View style={styles.hiddenCancelContainer}>
          <Text style={styles.microText}>
            Or, if you no longer wish to retain your benefits, you can{' '}
            <Text 
              style={styles.cancelLink} 
              onPress={() => router.push('/(cancel-subscription)/confirm-cancel')} // placeholder: entrypoint for level 2
            >
              proceed to end your agreement
            </Text>.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

export default ManageServiceAgreement

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  divider: {
    height: 6,
    backgroundColor: '#eaeded',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#d5d9d9',
  },
  headerContainer: {
    padding: 20,
    backgroundColor: '#f8f8f8',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f1111',
    marginBottom: 8,
  },
  headerSub: {
    fontSize: 15,
    color: '#565959',
    lineHeight: 22,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f1111',
    marginBottom: 12,
  },
  bodyText: {
    fontSize: 15,
    color: '#0f1111',
    lineHeight: 22,
    marginBottom: 16,
  },
  fakeLink: {
    color: '#007185',
    textDecorationLine: 'underline',
  },
  primaryButton: {
    backgroundColor: '#5CA4A9',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#5CA4A9',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#0f1111',
  },
  secondaryButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#D5D9D9',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#0f1111',
  },
  hiddenCancelContainer: {
    marginTop: 10,
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  microText: {
    fontSize: 13,
    color: '#565959',
    textAlign: 'center',
    lineHeight: 18,
  },
  cancelLink: {
    textDecorationLine: 'underline',
  }
});