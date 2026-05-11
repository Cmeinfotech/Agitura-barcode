import React from 'react';
import { Modal, StyleSheet, View, SafeAreaView } from 'react-native';
import { Camera, useCameraDevice, useCodeScanner } from 'react-native-vision-camera';
import { IconButton, Text } from 'react-native-paper';
import { colors } from '../utils/theme';

type Props = {
  visible: boolean;
  onClose: () => void;
  onScan: (code: string) => void;
};

export default function BarcodeScannerModal({ visible, onClose, onScan }: Props) {
  const device = useCameraDevice('back');
  
  const codeScanner = useCodeScanner({
    codeTypes: ['ean-13', 'ean-8', 'upc-a', 'upc-e', 'code-128', 'code-39', 'qr'],
    onCodeScanned: (codes) => {
      if (codes.length > 0 && codes[0].value) {
        onScan(codes[0].value);
        onClose();
      }
    },
  });

  if (!device) return null;

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text variant="titleMedium" style={styles.title}>Scan Barcode</Text>
          <IconButton icon="close" iconColor="#fff" onPress={onClose} />
        </View>
        <View style={styles.cameraWrap}>
          <Camera
            style={StyleSheet.absoluteFill}
            device={device}
            isActive={visible}
            codeScanner={codeScanner}
          />
          <View style={styles.overlay}>
            <View style={styles.frame} />
            <Text style={styles.hint}>Align barcode within the frame</Text>
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    height: 56,
    backgroundColor: colors.primary,
  },
  title: {
    color: '#fff',
    fontWeight: '700',
  },
  cameraWrap: {
    flex: 1,
    position: 'relative',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  frame: {
    width: '80%',
    height: 200,
    borderWidth: 2,
    borderColor: '#7ff0a8',
    borderRadius: 8,
  },
  hint: {
    color: '#fff',
    marginTop: 20,
    fontWeight: '600',
  },
});
