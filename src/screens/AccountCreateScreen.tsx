import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';

const AccountCreateScreen = ({ navigation }: any) => {
    const [name, setName] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [showPassword, setShowPassword] = React.useState(false);
    return (
        <>
            <SafeAreaView style={styles.safeAreaTop} />
            <View style={styles.container}>
                {/* Back Button */}
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Image
                        source={require('../assets/icons/backArrow.png')}
                        style={styles.backArrow}
                    />
                </TouchableOpacity>

                {/* Header Section */}
                <View style={styles.headerContainer}>
                    <Text style={styles.headerText}>Create your account</Text>
                </View>

                {/* input field */}

                <View style={styles.inputContainer}>
                    <Image
                        source={require('../assets/icons/user.png')}
                        style={styles.userIcon}
                    />
                    <TextInput
                        placeholder="Your Full Name"
                        value={name}
                        onChangeText={setName}
                        style={styles.input}
                        keyboardType="name-phone-pad"

                    />
                </View>
                <View style={styles.inputContainer}>
                    <Image
                        source={require('../assets/icons/call.png')}
                        style={styles.userIcon}
                    />
                    <TextInput
                        placeholder="Mobile Number"
                        value={name}
                        onChangeText={setName}
                        style={styles.input}
                        keyboardType="phone-pad"

                    />
                </View>

                <View style={styles.inputContainer}>
                    <Image
                        source={require('../assets/icons/email.png')}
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

                {/* Login Button */}
                <Button
                    title="CREATE ACCOUNT"
                    onPress={() => navigation.navigate('verifyEmailScreen')}
                    disabled={false}
                    style={styles.button}
                />

                <TouchableOpacity onPress={() => navigation.navigate('loginScreen')}>
                    <Text style={styles.bottomText}> &lt; Already have account? Login</Text>
                </TouchableOpacity>

            </View>
        </>
    );
};

export default AccountCreateScreen;

const styles = StyleSheet.create({
    safeAreaTop: {
        flex: 0,
        backgroundColor: '#FFFFFF',
    },
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    backArrow: {
        width: 22,
        height: 22,
        tintColor: '#000000',
        marginLeft: 10,
    },
    headerContainer: {
        marginTop: 30,
        marginBottom: 20,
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
