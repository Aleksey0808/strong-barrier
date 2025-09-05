import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Pressable } from 'react-native';

const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [coins, setCoins] = useState(0);

useEffect(() => {
  const loadData = async () => {
    try {
      const savedCoins = await AsyncStorage.getItem('coins');
      if (savedCoins !== null) setCoins(parseInt(savedCoins) || 0);
    } catch (e) {
      console.log('Error loading from AsyncStorage:', e);
    }
  };
  loadData();
}, []);

  useEffect(() => {
    AsyncStorage.setItem('coins', coins.toString());
  }, [coins]);

  const addCoins = (coin) => {
    setCoins(prev => prev + coin)
  };

  return (
    <GameContext.Provider
      value={{
        coins,
        setCoins,
        addCoins
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);
