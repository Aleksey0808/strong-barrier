import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSound } from '../context/SoundProvider'; 
import { useGame } from '../context/GameContext';
import Header from '../components/Header';

const { width, height } = Dimensions.get('window');

const DifficultyScreens = ({ navigation }) => {
  const { isSoundOn, playClickSound } = useSound(); 
  const { coins, setCoins } = useGame();
  
  return (
      <ImageBackground
        source={require('../../assets/background.png')}
        style={styles.backgroundImg}
      >
      <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Header 
          navigation={navigation} 
          coin={coins} 
          show={true} 
          settings={true}
          difficulty={true}
          />
      </View>
      <View style={styles.wrapperButtons}>
        <TouchableOpacity style={styles.play} onPress={() =>  {
          isSoundOn && playClickSound();
          navigation.navigate('Game', { car: require('../../assets/game/easy.png'), difficulty: 'easy' });
          }
        }>
          <Image source={require('../../assets/difficulty/easy.png')} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.play} onPress={() =>  {
          isSoundOn && playClickSound();
          navigation.navigate('Game', { car: require('../../assets/game/medium.png'), difficulty: 'medium' });
          }
        }>
          <Image source={require('../../assets/difficulty/medium.png')} />
        </TouchableOpacity>
             <TouchableOpacity style={styles.play} onPress={() =>  {
          isSoundOn && playClickSound();
          navigation.navigate('Game', { car: require('../../assets/game/hard.png'), difficulty: 'hard' });
          }
        }>
          <Image source={require('../../assets/difficulty/hard.png')} />
        </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center'
  },
  header: {
   position: 'absolute',
   top: 60,
  },
  wrapperButtons: {
    gap: 20,
  }
});

export default DifficultyScreens;