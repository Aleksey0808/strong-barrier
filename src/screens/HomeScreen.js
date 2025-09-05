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
import BonusModal from '../components/BonusModal';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width, height } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { isSoundOn, playClickSound } = useSound(); 
  const { coins, addCoins } = useGame();
  const [modalVisible, setModalVisible] = useState(false);

const runOncePerDay = async () => {
  try {
    const lastRun = await AsyncStorage.getItem('lastRunDate');
    const today = new Date().toISOString().split('T')[0];

    if (lastRun !== today) {
      addCoins(100); 
      setModalVisible(true); 
      await AsyncStorage.setItem('lastRunDate', today);
    } else {
      console.log('⏳ Bonus already received today');
    }
  } catch (error) {
    console.error('Error AsyncStorage:', error);
  }
};

  useEffect(() => {
    runOncePerDay()
  }, []);
  
  return (
      <ImageBackground
        source={require('../../assets/home/background.png')}
        style={styles.backgroundImg}
      >
      <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Header 
          navigation={navigation} 
          coin={coins} 
          show={true} 
          settings={false}
          />
      </View>
      <View style={styles.buttonWrapper}>
        <TouchableOpacity style={styles.play} onPress={() =>  {
          isSoundOn && playClickSound();
          navigation.navigate('Difficulty');
          }
        }>
          <Image source={require('../../assets/home/play.png')} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.play} onPress={() =>  {
          isSoundOn && playClickSound();
          navigation.navigate('About')
          }
        }>
          <Image source={require('../../assets/home/about.png')} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.play} onPress={() =>  {
          isSoundOn && playClickSound();
          navigation.navigate('Settings')
          }
        }>
          <Image source={require('../../assets/home/settings.png')} />
        </TouchableOpacity>
        </View>
        <BonusModal
          isVisible={modalVisible}
          onClose={() => {setModalVisible(false)}}
          navigation={navigation}
      />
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
  buttonWrapper: {
    alignItems: 'center',
    gap: 10,
  },
  play: {

  },
});

export default HomeScreen;