import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, ActivityIndicator, Alert, SafeAreaView } from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import axios from 'axios';

const AnalysisScreen = ({ navigation }) => {
  const [imageUri, setImageUri] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const API_URL = 'http://10.0.2.2:8000/tahmin';

  const handleImage = async (type) => {
    const options = { mediaType: 'photo', quality: 0.8 };
    const res = type === 'camera' ? await launchCamera(options) : await launchImageLibrary(options);
    
    if (res.assets && res.assets.length > 0) {
      const uri = res.assets[0].uri;
      setImageUri(uri);
      uploadImage(uri);
    }
  };

  const uploadImage = async (uri) => {
    setLoading(true);
    setResult(null);

    const formData = new FormData();
    formData.append('file', {
      uri: uri,
      type: 'image/jpeg',
      name: 'cilt_resmi.jpg',
    });

    try {
      const response = await axios.post(API_URL, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setResult(response.data.hastalik);
    } catch (error) {
      Alert.alert('Hata', 'Sunucuya bağlanılamadı. Python API açık mı?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Analiz Et</Text>
      <Text style={styles.subtitle}>Etkilenen bölgenin net bir fotoğrafını yükleyin.</Text>

      <View style={styles.imageContainer}>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={styles.image} />
        ) : (
          <Text style={styles.placeholderText}>Fotoğraf Bekleniyor...</Text>
        )}
      </View>

      {loading && <ActivityIndicator size="large" color="#007BFF" style={{ marginVertical: 20 }} />}
      
      {result && !loading && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultTitle}>Teşhis Sonucu:</Text>
          <Text style={styles.resultText}>{result}</Text>
          
          <TouchableOpacity 
            style={styles.detailButton} 
            // Sonucu ve hastalığı bir sonraki Detay ekranına parametre olarak yolluyoruz
            onPress={() => navigation.navigate('Detail', { hastalikAdi: result })}
          >
            <Text style={styles.detailButtonText}>Hastalık Detaylarını Gör</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={() => handleImage('camera')}>
          <Text style={styles.buttonText}>Kamera</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.galleryButton]} onPress={() => handleImage('gallery')}>
          <Text style={styles.buttonText}>Galeri</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC', alignItems: 'center', paddingTop: 40, paddingHorizontal: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#0F172A', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#64748B', textAlign: 'center', marginBottom: 30 },
  imageContainer: { width: 260, height: 260, backgroundColor: '#E2E8F0', borderRadius: 24, justifyContent: 'center', alignItems: 'center', overflow: 'hidden', marginBottom: 20 },
  image: { width: '100%', height: '100%' },
  placeholderText: { color: '#94A3B8', fontSize: 16 },
  resultContainer: { backgroundColor: '#FFFFFF', padding: 20, borderRadius: 16, width: '100%', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10, elevation: 3, marginVertical: 10 },
  resultTitle: { fontSize: 14, color: '#64748B', marginBottom: 5 },
  resultText: { fontSize: 24, fontWeight: 'bold', color: '#10B981', marginBottom: 15 },
  detailButton: { backgroundColor: '#EFF6FF', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 12 },
  detailButtonText: { color: '#007BFF', fontWeight: 'bold', fontSize: 14 },
  buttonContainer: { flexDirection: 'row', width: '100%', justifyContent: 'space-between', marginTop: 'auto', marginBottom: 30 },
  button: { backgroundColor: '#007BFF', paddingVertical: 16, borderRadius: 16, flex: 0.48, alignItems: 'center' },
  galleryButton: { backgroundColor: '#475569' },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});

export default AnalysisScreen;