import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';

const DetailScreen = ({ route, navigation }) => {
  // Önceki sayfadan gönderdiğimiz hastalık ismini yakalıyoruz
  const { hastalikAdi } = route.params;

  // Hastalıklar için bilgi bankası
  const hastalikBilgileri = {
    "Akne ve Rozasea": {
      aciklama: "Akne, kıl foliküllerinin ve yağ bezlerinin tıkanmasıyla oluşan yaygın bir cilt durumudur. Rozasea ise genellikle yüzde kızarıklık ve görünür kan damarları ile karakterize kronik bir durumdur.",
      tavsiye: "Günde iki kez nazik bir temizleyici ile yüzünüzü yıkayın. Komedojenik olmayan (gözenek tıkamayan) ürünler ve mutlaka güneş koruyucu kullanın. Şiddetli durumlarda bir dermatoloğa başvurun."
    },
    "Egzama": {
      aciklama: "Ciltte kaşıntı, kuruluk, kızarıklık ve iltihaplanmaya neden olan kronik bir cilt rahatsızlığıdır. Cilt bariyerinin zayıflamasıyla tetiklenir.",
      tavsiye: "Cildinizi sürekli nemli tutun. Parfümsüz ve hassas ciltlere uygun ürünler kullanın. Çok sıcak suyla duş almaktan kaçının ve stresten uzak durmaya çalışın."
    },
    "Sedef Hastalığı, Liken Planus ve İlgili Hastalıklar": {
      aciklama: "Sedef (Psoriasis), cilt hücrelerinin normalden çok daha hızlı çoğalmasına neden olan, gümüş renkli pullanmalarla karakterize otoimmün bir hastalıktır. Liken planus ise deride ve mukozada kaşıntılı döküntülere yol açar.",
      tavsiye: "Cildi tahriş etmekten kaçının. Nemlendirici kremler kullanın ve stres yönetimi tekniklerini deneyin. Kesin teşhis ve medikal tedavi (krem/ışık tedavisi) için uzman hekime görünün."
    },
    "Siğiller, Molluscum ve Diğer Viral Enfeksiyonlar": {
      aciklama: "Bu durumlar genellikle HPV veya Poxvirus gibi virüslerin cildin üst tabakasına yerleşmesiyle oluşur. Bulaşıcıdır ve genellikle zararsız olmalarına rağmen yayılabilirler.",
      tavsiye: "Siğillere dokunmaktan veya koparmaktan kesinlikle kaçının, aksi takdirde yayılabilir. Kişisel eşyalarınızı (havlu vb.) başkalarıyla paylaşmayın ve dermatolojik tedavi (kriyoterapi vb.) alın."
    },
    "Tırnak Mantarı ve Diğer Tırnak Hastalıkları": {
      aciklama: "Tırnak mantarı (Onikomikoz), tırnakların renginin değişmesine, kalınlaşmasına ve kırılganlaşmasına neden olan fungal bir enfeksiyondur.",
      tavsiye: "Ayaklarınızı temiz ve kuru tutun. Pamuklu çoraplar giyin ve ortak alanlarda (havuz, spor salonu) çıplak ayakla dolaşmayın. Antifungal tedaviler için doktora başvurun."
    },
    "Atopik Dermatit": {
      aciklama: "Genellikle çocukluk çağında başlayan, genetik yatkınlığı olan, şiddetli kaşıntı ve ciltte kuruluk ile seyreden kronik bir egzama türüdür.",
      tavsiye: "Alerjenlerden (toz, polen, evcil hayvan tüyü) uzak durmaya çalışın. Banyodan hemen sonra, cilt hala nemliyken yoğun bir nemlendirici uygulayın."
    }
  };

  // Eğer modelden gelen isim listede yoksa gösterilecek varsayılan mesaj
  const gosterilecekBilgi = hastalikBilgileri[hastalikAdi] || {
    aciklama: "Bu hastalık hakkında detaylı bilgi bulunmamaktadır.",
    tavsiye: "En doğru teşhis ve tedavi için lütfen bir dermatoloji uzmanına başvurunuz."
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.header}>
          <Text style={styles.title}>Hastalık Detayı</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.hastalikIsmi}>{hastalikAdi}</Text>
          
          <View style={styles.divider} />
          
          <Text style={styles.sectionTitle}>Tıbbi Açıklama</Text>
          <Text style={styles.text}>{gosterilecekBilgi.aciklama}</Text>

          <Text style={styles.sectionTitle}>Öneriler ve Önlemler</Text>
          <Text style={styles.text}>{gosterilecekBilgi.tavsiye}</Text>
        </View>

        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>Yeni Analiz Yap</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    padding: 20,
    alignItems: 'center',
  },
  header: {
    marginTop: 20,
    marginBottom: 30,
    width: '100%',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  card: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    borderRadius: 20,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 5,
  },
  hastalikIsmi: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#007BFF',
    textAlign: 'center',
    marginBottom: 15,
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    width: '100%',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#334155',
    marginBottom: 10,
    marginTop: 10,
  },
  text: {
    fontSize: 16,
    color: '#64748B',
    lineHeight: 24,
    marginBottom: 10,
  },
  backButton: {
    backgroundColor: '#0F172A',
    width: '100%',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 30,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default DetailScreen;