import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#FDF6E3', // พื้นหลังสีครีมอ่อน เหมือนผนังวัด
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#8B4513', // น้ำตาลเข้มเหมือนไม้แกะสลัก
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
    borderLeftWidth: 6,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  thumbnail: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  placeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6D4C41', // น้ำตาลเข้ม
  },
  placeLocation: {
    fontSize: 14,
    color: '#757575',
  },
  arrow: {
    fontSize: 20,
    color: '#8B4513',
    marginLeft: 10,
  },
});
