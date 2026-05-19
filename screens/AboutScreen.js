import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import contents from '../data/Places';
import styles from '../styles/styles';

export default function AboutScreen() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FDF6E3' }}>
      <View style={[styles.container, { padding: 20 }]}>
        
        {/* หัวข้อ */}
        <Text style={{
          fontSize: 28,
          fontWeight: 'bold',
          color: '#8B4513',
          marginBottom: 25,
          textAlign: 'center',
          letterSpacing: 1.2
        }}>
          ℹ️ เกี่ยวกับแอปท่องเที่ยว
        </Text>


        {/* ข้อความปิดท้าย */}
        <Text style={{
          fontStyle: 'italic',
          color: '#6D4C41',
          textAlign: 'center',
          marginTop: 15
        }}>
          ✨ แอปนี้จัดทำขึ้นเพื่อการเรียนรู้และการอนุรักษ์วัฒนธรรมไทย ✨
        </Text>
      </View>
    </ScrollView>
  );
}
