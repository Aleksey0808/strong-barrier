import React, { createContext, useContext, useState, useEffect } from 'react';
import { Audio } from 'expo-av';

const SoundContext = createContext();

export const SoundProvider = ({ children }) => {
  const [music, setMusic] = useState(null);
  const [isMusicOn, setIsMusicOn] = useState(false); 
  const [isSoundOn, setIsSoundOn] = useState(false); 

  const playMusic = async () => {
    if (music) return;  
    const { sound } = await Audio.Sound.createAsync(
      require('../../assets/sound/music.mp3'),
      { isLooping: true }
    );
    setMusic(sound);
    if (isMusicOn) {
      await sound.playAsync();
    }
  };

  const stopMusic = async () => {
    if (music) {
      await music.stopAsync();
      await music.unloadAsync();
      setMusic(null);
    }
  };

  const playClickSound = async () => {
    if (!isSoundOn) return; 

    const { sound } = await Audio.Sound.createAsync(
      require('../../assets/sound/click.mp3')
    );
    await sound.playAsync();
    sound.setOnPlaybackStatusUpdate(status => {
      if (status.didJustFinish) {
        sound.unloadAsync(); 
      }
    });
  };

  useEffect(() => {
    if (isMusicOn) {
      playMusic();
    } else {
      stopMusic();
    }

    return () => {
      if (music) music.unloadAsync();
    };
  }, [isMusicOn]);

  return (
    <SoundContext.Provider value={{ playMusic, stopMusic, isMusicOn, setIsMusicOn, playClickSound, isSoundOn, setIsSoundOn }}>
      {children}
    </SoundContext.Provider>
  );
};

export const useSound = () => useContext(SoundContext);