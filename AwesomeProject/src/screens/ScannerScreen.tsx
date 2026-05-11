import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import { Alert, Animated, StyleSheet, View } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import {
  Camera,
  useCameraDevice,
  useCameraPermission,
  useCodeScanner,
} from 'react-native-vision-camera';
import { Text } from 'react-native-paper';
import Header from '../components/Header';
import AppButton from '../components/AppButton';
import SelectField from '../components/SelectField';
import Loader from '../components/Loader';
import { useApp } from '../context/AppContext';
import { colors, stores } from '../utils/theme';

export default function ScannerScreen({ navigation }: any) {
  const { hasPermission, requestPermission } = useCameraPermission();
  const device = useCameraDevice('back');
  const isFocused = useIsFocused();
  const scannedRef = useRef(false);
  const scanLine = useRef(new Animated.Value(0)).current;
  const { selectedStore, setSelectedStore, loadProduct, error, clearError } = useApp();

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scanLine, { toValue: 1, duration: 1500, useNativeDriver: true }),
        Animated.timing(scanLine, { toValue: 0, duration: 1500, useNativeDriver: true }),
      ]),
    ).start();
  }, [scanLine]);

  useEffect(() => {
    if (error) {
      Alert.alert('Agritura Scanner', error, [{ text: 'OK', onPress: clearError }]);
    }
  }, [clearError, error]);

  const lineStyle = useMemo(
    () => ({
      transform: [
        {
          translateY: scanLine.interpolate({ inputRange: [0, 1], outputRange: [0, 210] }),
        },
      ],
    }),
    [scanLine],
  );

  const handleBarcode = useCallback(
    async (data: string) => {
      if (scannedRef.current || !data) return;
      scannedRef.current = true;
      
      const product = await loadProduct(data);
      
      if (product) {
        navigation.navigate('ProductDetails', { barcode: data, store: selectedStore });
      } else {
        navigation.navigate('AddProduct', { barcode: data, store: selectedStore });
      }

      setTimeout(() => {
        scannedRef.current = false;
      }, 2000);
    },
    [loadProduct, navigation, selectedStore],
  );

  const codeScanner = useCodeScanner({
    codeTypes: ['ean-13', 'ean-8', 'upc-a', 'upc-e', 'code-128', 'code-39', 'qr'],
    onCodeScanned: (codes) => {
      const value = codes[0]?.value;
      if (value != null) {
        handleBarcode(value);
      }
    },
  });

  return (
    <View style={styles.screen}>
      <Header title="Agritura Scanner" subtitle="Store-wise stock management" />
      <View style={styles.controls}>
        <SelectField label="Select Store" value={selectedStore} options={stores} onChange={setSelectedStore} />
      </View>

      {hasPermission === undefined ? (
        <Loader label="Checking camera permission..." />
      ) : !hasPermission ? (
        <View style={styles.permission}>
          <Text variant="titleMedium" style={styles.permissionTitle}>
            Camera access is needed to scan stock barcodes.
          </Text>
          <AppButton icon="camera" onPress={() => requestPermission()}>
            Allow Camera
          </AppButton>
        </View>
      ) : !device ? (
        <Loader label="Loading camera..." />
      ) : (
        <View style={styles.cameraWrap}>
          <Camera
            style={styles.camera}
            device={device}
            isActive={isFocused}
            codeScanner={codeScanner}
          />
          <View style={styles.overlay}>
            <View style={styles.frame}>
              <Animated.View style={[styles.scanLine, lineStyle]} />
            </View>
            <Text style={styles.hint}>Align barcode within the frame</Text>
          </View>
        </View>
      )}

      <View style={styles.manual}>
        <Text style={styles.manualText}>Testing without camera?</Text>
        <AppButton
          mode="outlined"
          icon="barcode"
          onPress={() => handleBarcode('8901234567890')}
        >
          Use Sample Barcode
        </AppButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  controls: {
    padding: 16,
  },
  cameraWrap: {
    flex: 1,
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#111',
  },
  camera: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.18)',
  },
  frame: {
    width: '74%',
    height: 230,
    borderWidth: 3,
    borderColor: '#7ff0a8',
    borderRadius: 8,
    overflow: 'hidden',
  },
  scanLine: {
    height: 3,
    backgroundColor: '#7ff0a8',
  },
  hint: {
    color: '#fff',
    marginTop: 16,
    fontWeight: '700',
  },
  permission: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    gap: 16,
  },
  permissionTitle: {
    color: colors.text,
    textAlign: 'center',
    fontWeight: '800',
  },
  manual: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 8,
  },
  manualText: {
    color: colors.muted,
    textAlign: 'center',
  },
});
