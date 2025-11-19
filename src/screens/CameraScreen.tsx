import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { Camera, useCameraDevice, useCameraPermission } from 'react-native-vision-camera';
import TextRecognition from '@react-native-ml-kit/text-recognition';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SPACING } from '../constants/theme';

export const CameraScreen = () => {
  const device = useCameraDevice('back');
  const { hasPermission, requestPermission } = useCameraPermission();
  const camera = useRef<Camera>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const navigation = useNavigation();

  useEffect(() => {
    if (!hasPermission) {
      requestPermission();
    }
  }, [hasPermission, requestPermission]);

  const captureAndScan = async () => {
    if (!camera.current) return;

    try {
      setIsProcessing(true);
      const photo = await camera.current.takePhoto({
        flash: 'off',
      });

      const result = await TextRecognition.recognize(photo.path);
      
      // Navigate to AddMedicine with the scanned text
      // We'll handle the Gemini parsing in the next step or in the AddMedicine screen
      (navigation as any).navigate('AddMedicine', { scannedText: result.text });
      
    } catch (error) {
      console.error('OCR Error:', error);
      Alert.alert('Error', 'Failed to scan prescription');
    } finally {
      setIsProcessing(false);
    }
  };

  if (!hasPermission) return <View style={styles.center}><Text>No Camera Permission</Text></View>;
  if (!device) return <View style={styles.center}><Text>No Camera Device</Text></View>;

  return (
    <View style={styles.container}>
      <Camera
        ref={camera}
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={true}
        photo={true}
      />
      
      <View style={styles.overlay}>
        <TouchableOpacity 
          style={styles.captureButton} 
          onPress={captureAndScan}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <ActivityIndicator color="#FFF" size="large" />
          ) : (
            <View style={styles.captureInner} />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    position: 'absolute',
    bottom: 50,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFF',
  },
});
