import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  Animated
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSound } from '../context/SoundProvider';
import { useGame } from '../context/GameContext';
import Header from '../components/Header';
import GameModal from '../components/GameModal'
import PausedModal from '../components/PausedModal'

const { width, height } = Dimensions.get('window');

const GameScreen = ({ navigation, route }) => {
  const { isSoundOn, playClickSound } = useSound();
  const { addCoins, coins } = useGame();
  const [start, setStart] = useState(false);
  const [chickenImg, setChickenImg] = useState(true);
  const [busAnim] = useState(new Animated.Value(0));
  const [busActive, setBusActive] = useState(false);
  const [chickenDead, setChickenDead] = useState(false);
  const [barrierVisible, setBarrierVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [successTimer, setSuccessTimer] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [pauseVisible, setPauseVisible] = useState(false);
  const [type, setType] = useState(false);
  const busAnimRef = useRef(null);
  const busTimeoutRef = useRef(null);
  const isMounted = useRef(true);

  const coinLeft1Anim = useRef(new Animated.Value(0)).current;
  const coinLeft2Anim = useRef(new Animated.Value(1)).current;
  const coinLeft3Anim = useRef(new Animated.Value(2)).current;
  const coinRight1Anim = useRef(new Animated.Value(3)).current;
  const coinRight2Anim = useRef(new Animated.Value(4)).current;
  const coinRight3Anim = useRef(new Animated.Value(5)).current;
  const { car, difficulty } = route.params || {};

  const handleTimeUp = () => {
    setChickenDead(true); 
    console.log('⏰ time out!');
    setModalVisible(true); 
    setType(true);
    setIsPaused(true);
  };

useEffect(() => {
  isMounted.current = true;
  return () => {
    isMounted.current = false;

    console.log('🧹 Leaving the stage - we clean everything');
    if (busTimeoutRef.current) {
      clearTimeout(busTimeoutRef.current);
      busTimeoutRef.current = null;
    }
    if (busAnimRef.current) {
      busAnimRef.current.stop();
      busAnimRef.current = null;
    }
  };
}, []);

const spawnBus = () => {
  const delay = difficulty === 'easy' ? Math.floor(Math.random() * 5000) + 2000 :
              difficulty === 'medium' ? Math.floor(Math.random() * 4000) + 1500 :
              Math.floor(Math.random() * 3000) + 1000;

  busTimeoutRef.current = setTimeout(() => {
    if (!isMounted.current || !start || chickenDead) return;

    busAnim.setValue(0);
    setBusActive(true);

    busAnimRef.current = Animated.timing(busAnim, {
      toValue: height / 2,
      duration: difficulty === 'easy' ? 4000 : difficulty === 'medium' ? 3000 : 2000,
      useNativeDriver: false,
    });

    busAnimRef.current.start(({ finished }) => {
      if (!isMounted.current) return;

      const barrierWasVisible = barrierVisible;

      if (finished && !barrierWasVisible) {
        setChickenDead(true);
        console.log('❌ Loss, barrier not set');
        setModalVisible(true); 
        setType(false); 
        setIsPaused(true);
      } else if (finished && barrierWasVisible) {
        setIsPaused(true);
        console.log('✅ Successfully blocked');
        setTimeout(() => {
          if (!isMounted.current) return;
          setBusActive(false);
          setBarrierVisible(false); 
          setIsPaused(false); 
        }, 2000); 
      }

      if (isMounted.current && start && !chickenDead) spawnBus();
    });
  }, delay);
};


useEffect(() => {
  if (busAnimRef.current && (!start || modalVisible)) {
    busAnimRef.current.stop();
    console.log('🛑 Machine stopped manually during pause or modal');
  }
}, [start, modalVisible]);

useEffect(() => {
  if (start && !chickenDead && !isPaused) {
    spawnBus();
  }

  return () => {
    if (busTimeoutRef.current) clearTimeout(busTimeoutRef.current);
  };
}, [start, chickenDead, isPaused, modalVisible]);

useEffect(() => {
  let animationLeft, animationRight, interval;
  if (start && !modalVisible) {
    animationLeft = Animated.loop(
      Animated.parallel([
        Animated.timing(coinLeft1Anim, {
          toValue: height,
          duration: 2500,
          useNativeDriver: true,
        }),
        Animated.timing(coinLeft2Anim, {
          toValue: height,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(coinLeft3Anim, {
          toValue: height,
          duration: 4000,
          useNativeDriver: true,
        }),
      ])
    ).start();
    animationRight = Animated.loop(
      Animated.parallel([
        Animated.timing(coinRight1Anim, {
          toValue: height,
          duration: 5000,
          useNativeDriver: true,
        }),
        Animated.timing(coinRight2Anim, {
          toValue: height,
          duration: 6000,
          useNativeDriver: true,
        }),
        Animated.timing(coinRight3Anim, {
          toValue: height,
          duration: 7000,
          useNativeDriver: true,
        }),
      ])
    ).start();
    interval = setInterval(() => {
      setChickenImg((prev) => !prev);
    }, 1000);
  } else {
    coinLeft1Anim.stopAnimation();
    coinLeft2Anim.stopAnimation();
    coinLeft3Anim.stopAnimation();
    coinRight1Anim.stopAnimation();
    coinRight2Anim.stopAnimation();
    coinRight3Anim.stopAnimation();
    clearInterval(interval);
  }

  return () => {
    animationLeft?.stop();
    animationRight?.stop();
    clearInterval(interval);
  };
}, [start, coinLeft1Anim, coinLeft2Anim, coinLeft3Anim, coinRight1Anim, coinRight2Anim, coinRight3Anim, modalVisible]);

const retry = () => {
  if (busAnimRef.current) {
    busAnimRef.current.stop();
    busAnimRef.current = null;
  }
  if (busTimeoutRef.current) {
    clearTimeout(busTimeoutRef.current);
    busTimeoutRef.current = null;
  }
  coinLeft1Anim.stopAnimation();
  coinLeft2Anim.stopAnimation();
  coinLeft3Anim.stopAnimation();
  coinRight1Anim.stopAnimation();
  coinRight2Anim.stopAnimation();
  coinRight3Anim.stopAnimation();
  if (successTimer) {
    clearTimeout(successTimer);
    setSuccessTimer(null);
  }

  setStart(false);
  setChickenImg(true);
  setBusActive(false);
  setChickenDead(false);
  setBarrierVisible(false);
  setIsPaused(false); 
  setModalVisible(false); 
  setType(false);
  busAnim.setValue(0); 

  let animationLeft, animationRight, interval;
  if (animationLeft) animationLeft.stop();
  if (animationRight) animationRight.stop();
  if (interval) clearInterval(interval);
};

  return (
    <ImageBackground
      source={require('../../assets/game/background.png')}
      style={styles.backgroundImg}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>  
          <Header 
            navigation={navigation} 
            coin={coins} 
            pause={() => {
              if(start) {
              setStart(prev => !prev)
            }
              setPauseVisible(prev => !prev)
            }} 
            show={false}
            settings={false}
            start={start}
            isPaused={isPaused}
            game={true}
            onTimeUp={handleTimeUp}
          />
       </View>
        <Animated.Image 
          source={require('../../assets/game/coinLeft1.png')} 
          style={[styles.coin, styles.coinLeft1, { transform: [{ translateY: coinLeft1Anim }] }]}
        />
        <Animated.Image 
          source={require('../../assets/game/coinLeft2.png')} 
          style={[styles.coin, styles.coinLeft2, { transform: [{ translateY: coinLeft2Anim }] }]}
        />
        <Animated.Image 
          source={require('../../assets/game/coinLeft3.png')} 
          style={[styles.coin, styles.coinLeft3, { transform: [{ translateY: coinLeft3Anim }] }]}
        />
        <Animated.Image 
          source={require('../../assets/game/coinRight1.png')} 
          style={[styles.coin, styles.coinRight1, { transform: [{ translateY: coinRight1Anim }] }]}
        />
        <Animated.Image 
          source={require('../../assets/game/coinRight2.png')} 
          style={[styles.coin, styles.coinRight2, { transform: [{ translateY: coinRight2Anim }] }]}
        />
        <Animated.Image 
          source={require('../../assets/game/coinRight3.png')} 
          style={[styles.coin, styles.coinRight3, { transform: [{ translateY: coinRight3Anim }] }]}
        />
        {chickenImg ?
          <Image style={styles.chicken} source={require('../../assets/game/chickenRight.png')} />
        :
          <Image style={styles.chicken} source={require('../../assets/game/chickenLeft.png')} />
        }
        {!start ?
        <TouchableOpacity 
        style={styles.go}
          onPress={() =>  {
            isSoundOn && playClickSound();
            setStart(true)
            }
          }>
          <Image source={require('../../assets/game/go.png')} />
        </TouchableOpacity>
        :
            <TouchableOpacity 
        style={styles.go}
          onPress={() =>  {
            isSoundOn && playClickSound();
            if (busActive && busAnim._value < 250) {
              console.log('✅ The barrier is set on time, the position of the car:', busAnim._value);
              setBarrierVisible(true);
              setIsPaused(true); 
              if (busAnimRef.current) {
                busAnimRef.current.stop(); 
              }
              setTimeout(() => {
                if (!isMounted.current) return;
                setBarrierVisible(false); 
                setBusActive(false); 
                setIsPaused(false); 
              }, 2000);
            } else {
                console.log('❌ The barrier was not installed on time or without a car, position:', busAnim._value, 'busActive:', busActive);
                setChickenDead(true); // 
                console.log('❌ Error: Barrier without a car');
                setModalVisible(true); 
                setType(false);
                setIsPaused(true);
            }
            }
          }>
          <Image source={require('../../assets/game/barrierButton.png')} />
        </TouchableOpacity>
        }
        {busActive && (
          <Animated.Image
            source={car} 
            style={[styles.bus, { transform: [{ translateY: busAnim }] }]}
          />
        )}
      {barrierVisible && (
        <Image
          source={require('../../assets/game/barrier.png')} 
          style={styles.barrier}
        />
      )}
      {barrierVisible && (
        <Image
          source={require('../../assets/game/great.png')} 
          style={styles.great}
        />
      )}
      <GameModal
        isVisible={modalVisible}
        type={type}
        onClose={() => {
          setModalVisible(false)

        }}
        retry={retry}
        coins={coins}
        navigation={navigation}

      />
        <PausedModal
          isVisible={pauseVisible}
          onClose={() => {
            setStart(true)
            setPauseVisible(false)
            retry();
          }}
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
  },
  header: {
    position: 'absolute',
    top: 60,
  },
  coin: {
    position: 'absolute',
  },
  coinLeft1: { 
    left: width * 0.2 
  }, 
  coinLeft2: { 
    left: width * 0.35 
  },
  coinLeft3: { 
    left: width * 0.1 
  },
  coinRight1: { 
    right: width * 0.2 
  }, 
  coinRight2: { 
    right: width * 0.35 
  },
  coinRight3: { 
    right: width * 0.1 
  },
  chicken: {
    marginTop: 'auto',
    marginBottom: 20,
  },
  go: {
    marginBottom: 20,
  },
  bus: {
    position: 'absolute',
  },
  barrier: {
    position: 'absolute',
    top: 340, 
  },
  great: {
    position: 'absolute',
    top: 340, 
  },
});

export default GameScreen;
