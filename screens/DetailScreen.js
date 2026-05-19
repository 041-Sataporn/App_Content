import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';
import Data from '../data/data';
import styles from '../styles/AppStyle'

export default function DetailScreen({ route, navigation }) {
  // ── รับ id จาก params ──────────────────────────────────────
  const { id } = route.params;
  const data = Data[id];

  const player = useVideoPlayer(data.video, player => {
    player.loop = true;
    player.play();
  
  
  });

  return (
    
    <View style={styles.container2}>
    <ScrollView contentContainerStyle={styles.scrollContent}>
    
      {/* Artwork */}
      <View style={[styles.artwork, { backgroundColor: data.color }]}>
      <Image style={styles.img} source={data.pic}></Image>
      </View>

      <Text style={styles.title}>{data.title}</Text>
      <Text style={styles.statNumber}>คุณสมบัติ</Text>
      <Text style={styles.m}>{data.detail1}</Text>
      <Text style={styles.m}>{data.detail2}</Text>

      <VideoView style={styles.video} player={player} source={data.video}>
      </VideoView>



      {/* ปุ่มกลับ */}
      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => {
          player.pause();
          navigation.goBack();
        }}>
        <Image source={require('../assets/back.png')} style={styles.pic} />
      </TouchableOpacity>
      
    </ScrollView>
    </View>
    
  );
}
