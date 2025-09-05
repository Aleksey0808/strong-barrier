import React, { createContext, useContext } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useFonts, Inter_400Regular, Inter_700Bold, Inter_900Bold } from '@expo-google-fonts/inter'; 

const FontContext = createContext(); 

export const FontProvider = ({ children }) => { 
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    // Inter_700Bold,
    // Inter_900Bold
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <FontContext.Provider
      value={{
        regular: 'Inter_400Regular', 
        medium: 'Inter_700Bold', 
        bold: 'Inter_900Bold', 
      }}
    >
      {children}
    </FontContext.Provider>
  );
};

export const useFont = () => useContext(FontContext);
