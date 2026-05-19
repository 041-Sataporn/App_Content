import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import styles from '../styles/AppStyle';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container2}>
    <View style={styles.container3}>
      <Text style={styles.title}>👤 โปรไฟล์</Text>
      <Text style={styles.title}>จัดทำโดย</Text>
      <View style={styles.container2}>
      <Image source={require('../assets/Profile1.png')} style={styles.avatar} />
      <Text style={styles.statNumber}>041 นายสถาพร ขวาธิจักร</Text>
      <Image source={require('../assets/profile2.png')} style={styles.avatar} />
      <Text style={styles.statNumber}>044 นายอติชาต พันธุ์ขะวงษ์</Text>
      </View>
    </View>
    </View>
  );
}