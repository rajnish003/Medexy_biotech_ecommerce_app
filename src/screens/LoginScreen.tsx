import React from 'react'
import { View, Image, StyleSheet, Text, TouchableOpacity, TextInput } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';

const LoginScreen = ({ navigation }: any) => {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);

  // const handleLogin = () => {
  //     // Handle login logic here
  //     console.log('Logging in with:', email, password);
  //     // For example, navigate to the dashboard on successful login
  //     navigation.navigate('dashboard');
  //   };
  return (
    <>
      <SafeAreaView style={styles.safeAreaTop} />
      <View style={styles.container}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={require('../assets/icons/backArrow.png')}
            style={styles.backArrow}
          // resizeMode="contain"
          />
          {/* </Image> */}
        </TouchableOpacity>

        <View style={styles.headerContainer}>
          <Text style={styles.headerText}>Welcome Back!</Text>
        </View>
        <View style={styles.inputContainer}>
          <Image
            source={require('../assets/icons/user.png')}
            style={styles.userIcon}
          />
          {/* Email Input */}
          <TextInput
            placeholder="mail@gmail.com"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            keyboardType="email-address"
          />
        </View>
        {/* Password Input */}
        <View style={styles.passwordContainer}>

          <Image
            source={require('../assets/icons/lock.png')}
            style={styles.userIcon}
          />

          <TextInput
            placeholder="Enter Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            style={styles.passwordInput}
          />
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.eyeIcon}
          >

            <Image
              source={showPassword
                ? require('../assets/icons/view_eye_icon.png')
                : require('../assets/icons/hide_eye_icon.png')}
              style={styles.eyeIcon}
            />
          </TouchableOpacity>
        </View>

        {/* Forgot Password */}
        <TouchableOpacity style={styles.forgotBtn}>
          <Text style={styles.forgotText}>Forgot Password?</Text>
        </TouchableOpacity>

        {/* Login Button */}
        <Button
          title="LOGIN"
          onPress={() => navigation.navigate('dashboard')}
          disabled={false}
          style={styles.button}
        />

          <TouchableOpacity onPress={()=> navigation.navigate('signupPage')}>
          <Text style={styles.bottomText}> &lt; Don't have an account? Sign Up</Text>  
          </TouchableOpacity>

      </View>
    </>
  )
}

export default LoginScreen;

const styles = StyleSheet.create({
  safeAreaTop: {
    flex: 0,
    backgroundColor: '#FFFFFF'

  },
  container: {
    flex: 1,
    paddingTop: 20,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
  },
  backArrow: {
    width: 22, height: 22, marginLeft: 20, tintColor: '#000000'
  },
  headerContainer: {
    marginTop: 30,
    marginBottom: 30,
    marginLeft: 20,
  },
  headerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#090F47',
  },
  input: {
    height: 50,
    marginVertical: 5,
    marginHorizontal: 10,
    fontSize: 16,

  },

  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    borderBottomWidth: 2, // Only bottom border
    borderColor: '#ccc',
    borderRadius: 0, // Remove rounded corners
    marginBottom: 8,
  },
  passwordInput: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 14,

  },
  eyeIcon: {
    width: 29,
    height: 21,
    resizeMode: 'contain',
    tintColor: '#858484ff'
  },
  forgotBtn: {
    alignSelf: 'flex-end',
    marginBottom: 20,
  },
  forgotText: {
    color: '#777',
    fontSize: 12,
  },
  loginBtn: {
    backgroundColor: '#53CDF9',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 25,
  },
  loginText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  userIcon: {
    width: 20,
    height: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderColor: '#ccc',
    marginBottom: 8,
    width: '90%',
    marginLeft: 20,
  },
  button: {
    marginTop: 20,
    minWidth: 311,
    alignSelf: 'center',
    paddingVertical: 15,
    borderRadius: 50,
    fontSize: 16,
  },
  bottomText: {
    fontSize: 14,
    color: '#6e6e6e',
    textAlign: 'center',
    marginTop: 40,
  },
});
