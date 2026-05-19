import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';
import PLACES from '../data/Places';
import styles from '../styles/styles';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* หัวข้อใหญ่ */}
      <Text style={styles.title}>⛩️ สถานที่ท่องเที่ยวเชิงวัฒนธรรม</Text>

      {PLACES.map((place) => (
        <TouchableOpacity
          key={place.id}
          style={[styles.card, { borderLeftColor: '#D4AF37' }]} // สีทองเหมือนวัด
          onPress={() => navigation.navigate('Detail', { id: place.id })}
        >
          {/* รูปภาพสถานที่ */}
          <Image 
            source={{ uri: place.image }}
            style={styles.thumbnail}
          />

          {/* ข้อมูลสถานที่ */}
          <View style={styles.info}>
            <Text style={styles.placeTitle}>{place.title}</Text>
            <Text style={styles.placeLocation}>{place.location}</Text>
          </View>

          {/* ไอคอนลูกศร */}
          <Text style={styles.arrow}>▶</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
