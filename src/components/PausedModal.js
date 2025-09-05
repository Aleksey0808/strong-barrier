import React from 'react';
import { Modal, Text, View, Image, StyleSheet, Dimensions, TouchableWithoutFeedback, TouchableOpacity } from 'react-native';
import { useFont } from '../context/FontContext';
import { useSound } from '../context/SoundProvider'; 

const { width, height } = Dimensions.get('window');

const PausedModal = ({ navigation, isVisible, onClose }) => {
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
              <Image style={styles.paused} source={require('../../assets/modal/paused.png')} />
            <View style={styles.wrapperButtons}>
               <TouchableOpacity style={styles.nextButton} onPress={() => {
                onClose();
                isSoundOn && playClickSound();
               }
              }>
                  <Image source={require('../../assets/modal/continue.png')} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.nextButton} onPress={() => {
                  navigation.navigate('Settings')
                  onClose();
                  isSoundOn && playClickSound();
                }}>
                  <Image source={require('../../assets/modal/settings.png')} />
                </TouchableOpacity>
                 <TouchableOpacity style={styles.nextButton} onPress={() => {
                  navigation.navigate('Home');
                  onClose();
                  isSoundOn && playClickSound();
                }
                }>
                  <Image source={require('../../assets/modal/exit.png')} />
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
    height: 220,
    width: 280,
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
  wrapperButtons: {
    // flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 20,
  }
});

export default PausedModal;