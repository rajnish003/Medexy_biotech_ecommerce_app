import React, { useRef } from 'react';
import { View, Text, Image, StyleSheet, TextInput, TouchableOpacity, NativeSyntheticEvent, TextInputKeyPressEventData } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';

const VerifyEmailScreen = ({ navigation }: any) => {
  const input1 = useRef<TextInput>(null);
  const input2 = useRef<TextInput>(null);
  const input3 = useRef<TextInput>(null);
  const input4 = useRef<TextInput>(null);

  // ✅ Move to next field when number entered
  const handleChange = (
    text: string,
    nextRef?: React.RefObject<TextInput | null>
  ) => {
    if (/^[0-9]$/.test(text)) {
      if (nextRef?.current) nextRef.current.focus();
    }
  };

  // ✅ Move to previous field when backspace pressed
  const handleKeyPress = (
    e: NativeSyntheticEvent<TextInputKeyPressEventData>,
    currentRef: React.RefObject<TextInput | null>,
    prevRef?: React.RefObject<TextInput | null>
  ) => {
    if (e.nativeEvent.key === 'Backspace') {
      // @ts-ignore
      if (currentRef.current && currentRef.current._lastNativeText === '') {
        if (prevRef?.current) prevRef.current.focus();
      }
    }
  };

  return (
    <>
      <SafeAreaView style={styles.safeAreaTop} />
      <View style={styles.container}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={require('../assets/icons/backArrow.png')}
            style={styles.backArrow}
          />
        </TouchableOpacity>

        <View style={{ alignItems: 'center', marginTop: 20 }}>
          <Text style={styles.title}>Enter the verification code</Text>
        </View>

        {/* OTP Section */}
        <View style={styles.otpContainer}>
          <Text style={styles.verifyText}>Enter the OTP sent to your email</Text>

          <View style={styles.inputContainer}>
            <TextInput
              ref={input1}
              style={styles.otpInput}
              keyboardType="number-pad"
              maxLength={1}
              onChangeText={(text) => handleChange(text, input2)}
              onKeyPress={(e) => handleKeyPress(e, input1)}
            />
            <TextInput
              ref={input2}
              style={styles.otpInput}
              keyboardType="number-pad"
              maxLength={1}
              onChangeText={(text) => handleChange(text, input3)}
              onKeyPress={(e) => handleKeyPress(e, input2, input1)}
            />
            <TextInput
              ref={input3}
              style={styles.otpInput}
              keyboardType="number-pad"
              maxLength={1}
              onChangeText={(text) => handleChange(text, input4)}
              onKeyPress={(e) => handleKeyPress(e, input3, input2)}
            />
            <TextInput
              ref={input4}
              style={styles.otpInput}
              keyboardType="number-pad"
              maxLength={1}
              onKeyPress={(e) => handleKeyPress(e, input4, input3)}
            />
          </View>

          <Button
            title="Verify Email"
            onPress={() => navigation.navigate('Home')}
            disabled={false}
            style={styles.button}
          />

          <TouchableOpacity>
            <Text style={styles.resendText}>Resend OTP</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
};

export default VerifyEmailScreen;

const styles = StyleSheet.create({
  safeAreaTop: {
    flex: 0,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    paddingTop: 20,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
  },
  backArrow: {
    width: 22,
    height: 22,
    marginLeft: 20,
    tintColor: '#000000',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#090F47',
  },
  otpContainer: {
    marginTop: 40,
    alignItems: 'center',
  },
  verifyText: {
    fontSize: 16,
    color: '#555',
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '70%',
    marginBottom: 30,
  },
  otpInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    textAlign: 'center',
    fontSize: 18,
    width: 50,
    height: 50,
    color: '#000',
  },
  resendText: {
    color: '#246BFD',
    marginTop: 20,
    fontWeight: '500',
  },
  button: {
    marginTop: 20,
    minWidth: 311,
    alignSelf: 'center',
    paddingVertical: 15,
    borderRadius: 50,
    fontSize: 16,
  },
});
