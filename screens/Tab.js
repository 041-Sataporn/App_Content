import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView } from 'react-native';
import styles from '../styles/AppStyle';
import Data from '../data/data';

export default function TabScreen({ navigation }) {
  return (
    <View style={styles.container2}>
      <Text style={styles.title}>🛠️ Chlorophyll Meter</Text>
      <Image source={require('../assets/pic2.png')} style={styles.img} />
      <View style={styles.container3}>
      <Text style={styles.bird}>แนะนำและทำความรู้จักกับเครื่อง คลอโรฟิลล์เมเตอร์</Text>
      <Text style={styles.title}>🏪 ยี่ห้อ</Text>
      
      <ScrollView contentContainerStyle={styles.scrollWrap} style={styles.scrollContent}
      >

      {Data.map((data) => (
        <TouchableOpacity
          key={data.id}
          style={[styles.item, { borderLeftColor: data.color }]}
          onPress={() => navigation.navigate('DetailTab', { id: data.id })}>
          <Image style={styles.epic} source={data.pic}></Image>
          <View style={styles.info}>
          <Text style={styles.title}>{data.title}</Text>
          </View>
          <Text style={styles.emoji}>▶</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
    </View>
      </View>
    
  );
}
