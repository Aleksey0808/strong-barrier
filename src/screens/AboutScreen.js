import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSound } from '../context/SoundProvider'; 

const { width, height } = Dimensions.get('window');

const AboutScreen = ({ navigation }) => {
  const fonts = useFont();
  const [step, setStep] = useState(0);
  const { isSoundOn, playClickSound } = useSound(); 

  const stepsData = [
    {
      title: 'How to play',
      image: require('../../assets/welcome/image1.png'),
      text: (
            <>
              Tap the <Text style={{ color: '#27f123' }}>“GO”</Text> button to start collecting coins!{'\n\n'}
              Your chicken runs forward while the timer counts down.{'\n\n'}
              Collect as many coins as you can before time runs out!
            </>
          ),
      button: require('../../assets/welcome/next.png'),
    },
    {
      title: 'WATCH OUT FOR CARS',
      image: require('../../assets/welcome/image1.png'),
      text: (
        <>
          At any moment, a car may suddenly appear on the road! {'\n\n'} 
          You need to quickly tap the <Text style={{ color: '#ecf123' }}>“BARRIER”</Text> button {'\n\n'} 
          to place an obstacle and stop the car.
        </>
      ),
      button: require('../../assets/welcome/next.png'),
    },
    {
      title: 'Be Quick or...!',
      image: require('../../assets/welcome/image3.png'),
      text: 'If you fail to block the car in time, it will hit your chicken, and the game ends. \n\n So stay alert, react fast, and protect your chicken!',
      button: require('../../assets/welcome/go.png'),
    },
  ];

  const handleNext = () => {
    if (step < stepsData.length - 1) {
      setStep((prev) => prev + 1);
    } else {
      navigation.navigate('Home');
    }
  };

    const handleBack = () => {
    if (step > 0) {
      setStep((prev) => prev - 1); 
    } else {
      navigation.navigate('Home'); 
    }
  };

  return (
      <ImageBackground
        source={require('../../assets/welcome/background.png')}
        style={styles.backgroundImg}
      >
      <SafeAreaView style={styles.container}>
        <View style={styles.wrapperText}>
          <Text style={[styles.stepTitle, {fontSize: height <= 620 ? 25 : 40, fontFamily: fonts.regular }]}>{stepsData[step].title}</Text>
          <Text style={[styles.stepText, {fontSize: height <= 620 ? 15 : 30, fontFamily: fonts.regular }]}>{stepsData[step].text}</Text>
        </View>
          <Image source={stepsData[step].image} style={[styles.stepImage, {marginLeft: step === 0 ? 200 : 0,}]} />
        <View style={styles.buttonWrapper}>
          {step > 0 ?
           <TouchableOpacity style={styles.nextButton} onPress={() => {
            handleBack();
            isSoundOn && playClickSound();
           }}>
            <Image source={require('../../assets/welcome/back.png')} />
          </TouchableOpacity>
          :
          <TouchableOpacity style={styles.nextButton} onPress={() => {
            handleBack();
            isSoundOn && playClickSound();
           }}>
            
          </TouchableOpacity>
          }
          <TouchableOpacity style={styles.nextButton} onPress={() => {
            handleNext();
            isSoundOn && playClickSound();
           }}>
            <Image source={stepsData[step].button} />
          </TouchableOpacity>
        </View>
        {step === 0 &&
        <>
          <Image style={styles.coin1} source={require('../../assets/welcome/coin1.png')} />
          <Image style={styles.coin2} source={require('../../assets/welcome/coin2.png')} />
          <Image style={styles.coin3} source={require('../../assets/welcome/coin3.png')} />
        </>
        }
        {step === 2 &&
          <>
            <Image style={styles.bg} source={require('../../assets/welcome/bg.png')} />
          </>
        }
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  stepTitle: {
    color: '#09FF00',
    marginBottom: 10,
    fontWeight: 900,
    textAlign: 'center',
    fontSize: 40,
  },
  stepText: {
    color: '#fff',
    fontWeight: 900,
    textAlign: 'center',
  },
  wrapperText: {
    marginHorizontal: 20,
  },
  stepImage: {
    marginVertical: 10,
    resizeMode: 'contain',
    marginTop: 'auto',
    zIndex: 999
  },
  buttonWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    zIndex: 999,
  },
  nextButton: {
    marginTop: 'auto',
    marginBottom:20,
  },
  coin1: {
    position: 'absolute',
    bottom: 350,
    left: 60,
  },
  coin2: {
    position: 'absolute',
    bottom: 250,
    left: 140,
  },
  coin3: {
    position: 'absolute',
    bottom: 180,
    left: 60,
  },
  bg: {
    position: 'absolute',
  }
});

export default AboutScreen;