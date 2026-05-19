import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { Video } from 'expo-av';
import { Audio } from 'expo-av';
import PLACES from '../data/Places';
import styles from '../styles/styles';

export default function DetailScreen({ route }) {
  const { id } = route.params; 
  const place = PLACES.find(p => p.id === id) || PLACES[0];

  const [sound, setSound] = useState(null);
  const [isPlaying, setPlaying] = useState(false);

  useEffect(() => {
    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, [sound]);

  const togglePlay = async () => {
    if (!sound) {
      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: place.audio },
        { shouldPlay: true }
      );
      setSound(newSound);
      setPlaying(true);
    } else {
      if (isPlaying) {
        await sound.pauseAsync();
        setPlaying(false);
      } else {
        await sound.playAsync();
        setPlaying(true);
      }
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FDF6E3' }}>
      <View style={{ padding: 20 }}>
        
        {/* การ์ดหัวข้อ */}
        <View style={{
          backgroundColor: '#fff',
          borderRadius: 15,
          padding: 15,
          shadowColor: '#000',
          shadowOpacity: 0.15,
          shadowRadius: 6,
          elevation: 4,
          marginBottom: 20
        }}>
          <Text style={{
            fontSize: 28,
            fontWeight: 'bold',
            color: '#8B4513',
            textAlign: 'center',
            letterSpacing: 1.2
          }}>
            {place.title}
          </Text>
        </View>

        {/* รูปภาพ */}
        <Image 
          source={{ uri: place.image }}
          style={{
            width: '100%',
            height: 250,
            borderRadius: 15,
            marginBottom: 20,
            shadowColor: '#000',
            shadowOpacity: 0.2,
            shadowRadius: 8,
            elevation: 5
          }}
        />

        {/* การ์ดคำบรรยาย */}
        <View style={{
          backgroundColor: '#fff',
          borderRadius: 12,
          padding: 15,
          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowRadius: 5,
          elevation: 3,
          marginBottom: 20
        }}>
          <Text style={{ fontSize: 18, color: '#4E342E', lineHeight: 24, marginBottom: 10 }}>
            {place.description}
          </Text>
          <Text style={{ fontStyle: 'italic', color: '#6D4C41', textAlign: 'right' }}>
            {place.location}
          </Text>
        </View>

        {/* วิดีโอ */}
        {place.video ? (
          <View style={{
            backgroundColor: '#fff',
            borderRadius: 15,
            padding: 10,
            shadowColor: '#000',
            shadowOpacity: 0.15,
            shadowRadius: 6,
            elevation: 4,
            marginBottom: 25
          }}>
            <Text style={{
              fontSize: 20,
              fontWeight: 'bold',
              color: '#8B4513',
              marginBottom: 12,
              textAlign: 'center'
            }}>
              🎥 วิดีโอแนะนำสถานที่
            </Text>
            <Video
              source={{ uri: place.video }}
              style={{
                width: '100%',
                height: 1020,
                borderRadius: 12
              }}
              useNativeControls
              resizeMode="cover"
            />
          </View>
        ) : null}

        {/* ปุ่มเล่นเสียง */}
        <TouchableOpacity
          style={{
            backgroundColor: '#D4AF37',
            paddingVertical: 14,
            paddingHorizontal: 28,
            borderRadius: 12,
            alignSelf: 'center',
            shadowColor: '#000',
            shadowOpacity: 0.25,
            shadowRadius: 6,
            elevation: 5
          }}
          onPress={togglePlay}
        >
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#fff' }}>
            {isPlaying ? '⏸ หยุดเสียง' : '▶️ เล่นเสียง'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
