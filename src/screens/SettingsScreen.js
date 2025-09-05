import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Linking,
  Switch,
  ImageBackground
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSound } from '../context/SoundProvider'; 
import Header from '../components/Header';
import { useFont } from '../context/FontContext';

const SettingsScreen = ({ navigation }) => {
const fonts = useFont();
const { isMusicOn, setIsMusicOn, isSoundOn, setIsSoundOn, playClickSound } = useSound(); 

const toggleMusic = () => {
  setIsMusicOn(prev => !prev);
  isSoundOn && playClickSound()
};

const toggleSound = () => {
  setIsSoundOn(!isSoundOn)
  isSoundOn && playClickSound();
};

const handlePolicy = () => {
  Linking.openURL('https://cointrack.click/strongbarrierr-policy');
  isSoundOn && playClickSound()
};

const handleTerms = () => {
  Linking.openURL('https://cointrack.click/strongbarrierr-terms');
  isSoundOn && playClickSound()
};

  return (
      <ImageBackground
        source={require('../../assets/background.png')}
        style={styles.backgroundImg}
      >
        <SafeAreaView style={styles.container}>
          <View style={styles.header}>
            <Header navigation={navigation} show={false} settings={true} />
          </View>
          <View style={styles.board}>
           <View style={styles.wrapperMusic}>
             <View style={styles.wrapper}>  
              <Text style={[styles.text, { fontFamily: fonts.regular, fontWeight: 'bold' }]}>Music</Text>
                <TouchableOpacity style={styles.button} onPress={() => toggleMusic()}>
                  {isMusicOn ?
                    <Image source={require('../../assets/settings/on.png')} />
                  :
                    <Image source={require('../../assets/settings/off.png')} />
                  }
                </TouchableOpacity>
              </View>
              <View style={styles.wrapper}>
                <Text style={[styles.text, { fontFamily: fonts.regular, fontWeight: 'bold' }]}>Sound</Text>
                <TouchableOpacity style={styles.button} onPress={() => toggleSound()}>
                  {isSoundOn ?
                    <Image source={require('../../assets/settings/on.png')} />
                  :
                    <Image source={require('../../assets/settings/off.png')} />
                  }
                </TouchableOpacity>
              </View>
            </View>
          <View style={styles.wrapperPolicy}>
            <TouchableOpacity style={styles.link} onPress={handlePolicy}>
              <Image source={require('../../assets/settings/policy.png')} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.link} onPress={handleTerms}>
              <Image source={require('../../assets/settings/terms.png')} />
            </TouchableOpacity>
          </View>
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
    justifyContent: 'center',
  },
  header: {
    position: 'absolute',
    top: 60,
    left: 20,
  },
  board: {
    backgroundColor: '#65A8FF',
    borderRadius: 21,
    borderWidth: 2,
    borderColor: '#fff',
    paddingHorizontal: 40,
    paddingVertical: 20,
  },
  text: {
    color: '#fff',
    fontSize: 35,
  },
   wrapperPolicy: {
    marginTop: 20,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'flex-start', 
    gap: 40,
  },
  link: {
   
  },
  wrapperMusic: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    padding: 20,
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 40,
  },
});

export default SettingsScreen;