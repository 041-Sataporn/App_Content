import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import styles from '../styles/AppStyle';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container2}>
    <View style={styles.container3}>
      <Text style={styles.title}>🛠️ Chlorophyll Meter</Text>
      <Text style={styles.titleL}>เครื่องคลอโรฟิลล์</Text>
      <Text style={styles.titleR}>เมเตอร์</Text>
      <View style={styles.container2}>
      <Image source={require('../assets/pic1.png')} style={styles.img} />
      <View style={styles.end}>
      <TouchableOpacity onPress={() => navigation.navigate('Tab')}>
        <Image source={require('../assets/on.png')} style={styles.pic} />
      </TouchableOpacity>
      </View>
      </View>
    </View>
    </View>
  );
}