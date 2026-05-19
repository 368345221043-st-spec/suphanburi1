import React from 'react';
import { View, Text, ScrollView, Image } from 'react-native';
import styles from '../styles/styles';

export default function ResumeScreen() {
  const profiles = [
    {
      id: 1,
      name: 'ลลิตา อังกุลดี',
      code: '035',
      image: 'https://lh3.googleusercontent.com/a/ACg8ocJEYOMOKjRnojogZeH5LzeW0Kv9PVlmiBzmgbVdrGjTEmEIYKW5=s288-c-no',
    },
    {
      id: 2,
      name: 'สุภัสสรา สุขสุชีพ',
      code: '043',
      image: 'https://lh3.googleusercontent.com/a/ACg8ocKUJheS2cdLrbvslUlM8PrpyTA4Gqxhw7QLNknlSUrTmrdCiEY=s288-c-no',
    },
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FDF6E3' }}>
      <View style={{ padding: 20 }}>
        <Text style={{
          fontSize: 28,
          fontWeight: 'bold',
          color: '#8B4513',
          marginBottom: 25,
          textAlign: 'center'
        }}>
          📄 Resume
        </Text>

        {profiles.map((profile) => (
          <View
            key={profile.id}
            style={{
              backgroundColor: '#fff',
              borderRadius: 15,
              padding: 20,
              marginBottom: 20,
              shadowColor: '#000',
              shadowOpacity: 0.15,
              shadowRadius: 6,
              elevation: 4,
              alignItems: 'center'
            }}
          >
            <Image
              source={{ uri: profile.image }}
              style={{
                width: 100,
                height: 100,
                borderRadius: 50,
                marginBottom: 15
              }}
            />
            <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#4E342E' }}>
              {profile.name}
            </Text>
            <Text style={{ fontSize: 16, color: '#6D4C41', marginTop: 5 }}>
              รหัส: {profile.code}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
