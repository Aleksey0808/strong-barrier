import React from 'react';
import { Modal, Text, View, Image, StyleSheet, Dimensions, TouchableWithoutFeedback, TouchableOpacity } from 'react-native';
import { useFont } from '../context/FontContext';
import { useSound } from '../context/SoundProvider'; 

const { width, height } = Dimensions.get('window');

const WinModal = ({ navigation, isVisible, type, onClose, retry, home, coins }) => {
  const fonts = useFont();
  const { isSoundOn, playClickSound } = useSound();

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isVisible}
      onRequestClose={onClose} 
    >
        <View style={styles.overlay}>
          <View style={styles.board}>
            {!type ?
              <Image style={[styles.header, {top: -40}]} source={require('../../assets/modal/try.png')} />
              :
              <Image style={[styles.header, {top: -110}]} source={require('../../assets/modal/good.png')} />
            }
             <View style={styles.coinsWrapper}> 
                <Image source={require('../../assets/modal/coins.png')} />
                <Text style={[styles.coins, { fontFamily: fonts.regular, fontWeight: 'bold' }]}>{coins}</Text>
             </View>
            <View style={styles.wrapperButtons}>
               <TouchableOpacity style={styles.nextButton} onPress={() => {
                retry();
                onClose();
                isSoundOn && playClickSound();
               }
              }>
                  <Image source={require('../../assets/modal/retry.png')} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.nextButton} onPress={() => {
                  navigation.navigate('Home');
                  onClose();
                  isSoundOn && playClickSound();
                }}>
                  <Image source={require('../../assets/modal/home.png')} />
                </TouchableOpacity>
            </View>
          </View>
         
        </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  board: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 230,
    width: 220,
    backgroundColor: '#fff',
    borderRadius: 26,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  header: {
    position: 'absolute',
  },
coinsWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    backgroundColor: '#EDEBE1',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    padding: 10,
},
  coins: {
    color: '#228AED',
    fontSize: 40
  },
  wrapperButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 40,
    marginTop: 20,
  }
});

export default WinModal;