import React, { useContext, useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useSound } from '../context/SoundProvider'; 
import * as Progress from 'react-native-progress';
import { useGame } from '../context/GameContext';

const Header = ({ coin, navigation, pause, show, settings, difficulty, start, isPaused, onTimeUp, game }) => {
  const { addCoins, coins } = useGame();
  const { isSoundOn, playClickSound } = useSound(); 
  const [progress, setProgress] = useState(1);

 useEffect(() => {
  if (start && !isPaused) {
   
  const interval = setInterval(() => {
     addCoins(1)
    setProgress((prev) => {
      console.log('prev', prev)
      if (prev <= 0) {
        clearInterval(interval);
        if (onTimeUp) onTimeUp()
        return 0;
      }
      return +(prev - 0.01).toFixed(4); 
    });
  }, 600); 

  return () => clearInterval(interval);
}
}, [start, isPaused, onTimeUp]);

  return (
    <View style={styles.container}>
      {settings &&
      <TouchableOpacity onPress={() =>  {
          isSoundOn && playClickSound();
            navigation.navigate('Home');
          }
        }>
          <Image source={require('../../assets/header/back.png')} />
      </TouchableOpacity>
      }
      {settings && difficulty &&
      <>
      <TouchableOpacity onPress={() =>  {
          isSoundOn && playClickSound();
            navigation.goBack();
          }
        }>
          <Image source={require('../../assets/header/difficultyText.png')} />
      </TouchableOpacity>
      <View style={{paddingHorizontal: 10,}}></View>
      </>
      }
      {!show && !settings &&
        <TouchableOpacity onPress={() =>  {
            isSoundOn && playClickSound();
            pause();
            }
          }>
            <Image source={require('../../assets/header/pause.png')} />
        </TouchableOpacity>
      }
      {!settings &&
      <View style={{alignItems: 'flex-end', gap: 4}}>
        {game &&
      <View style={styles.progressContainer}>
        <Progress.Bar
          progress={1 - progress}
          width={140} 
          height={12}
          color="#000" 
          unfilledColor="#43D309" 
          borderWidth={2} 
          borderColor='#fff'
          borderRadius={30} 
          animated={true} 
          style={{
            transform: [{ scaleX: -1 }],
            alignSelf: 'flex-end'
          }}
        />
      </View>
      }
        <View style={[styles.wrapper, {marginTop: 20,}]}>
          <Image style={styles.board} source={require('../../assets/header/board.png')} />
          <Text style={styles.coins}>{coin}</Text>
          <Image source={require('../../assets/header/coins.png')} />
        </View>
      </View>
      }
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 999,
  },
  coins: {
    fontSize: 27,
    color: '#fff',
    fontWeight: 700,
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  board: {
    position: 'absolute',
  },
  progressContainer: {
    alignItems: 'center',
  },
});

export default Header;
