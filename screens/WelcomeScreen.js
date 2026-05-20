import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';

const WelcomeScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      
      {/* Üst Kısım: Karşılama Metinleri */}
      <View style={styles.textContainer}>
        <Text style={styles.title}>Cilt Analizi AI</Text>
        <Text style={styles.subtitle}>
          Yapay zeka destekli görüntü işleme teknolojisi ile cilt sağlığınızı saniyeler içinde analiz edin.
        </Text>
      </View>

      {/* Alt Kısım: Geçiş Butonu */}
      <TouchableOpacity 
        style={styles.button}
        // İşte sihirli dokunuş burada: Butona basınca 'Analysis' sayfasına yönlendiriyor
        onPress={() => navigation.navigate('Analysis')} 
      >
        <Text style={styles.buttonText}>Hemen Başla</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC', 
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 25,
  },
  textContainer: {
    alignItems: 'center',
    marginTop: 80,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 24,
  },
  button: {
    backgroundColor: '#007BFF',
    width: '100%',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#007BFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default WelcomeScreen;