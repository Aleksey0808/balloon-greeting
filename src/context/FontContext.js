import React, { createContext, useContext } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useFonts, OpenSans_400Regular, OpenSans_700Bold, OpenSans_900Bold } from '@expo-google-fonts/open-sans';   

const FontContext = createContext();

export const FontProvider = ({ children }) => { 
  const [fontsLoaded] = useFonts({
    OpenSans_400Regular,
    OpenSans_700Bold,
    // OpenSans_900Bold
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
        regular: 'OpenSans_400Regular', 
        medium: 'OpenSans_700Bold', 
        bold: 'OpenSans_900Bold', 
      }}
    >
      {children}
    </FontContext.Provider>
  );
};

export const useFont = () => useContext(FontContext);
