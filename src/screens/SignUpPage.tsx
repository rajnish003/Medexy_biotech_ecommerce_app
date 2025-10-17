import React from 'react'
import { View, Image, StyleSheet, Text, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
// const { width } = Dimensions.get('window');
const SignUpPage = ({ navigation }: any) => {
    return (
        <>
            <SafeAreaView style={styles.safeAreaTop} />
            <View style={styles.container}>
                <View>
                    <Image
                        source={require('../assets/images/signUpImage.png')}
                        style={styles.signUpImage}
                        resizeMode="contain"
                    />

                </View>

                <View style={{ alignItems: 'center' }}>
                    <Text style={styles.title}>
                        Welcome to
                        <Text style={styles.subTitle}> Medexy</Text>
                    </Text>
                    <Text style={styles.secSubTitle}>
                        Biotech
                    </Text>
                </View>

                <View style={styles.thirdSubTitle}>
                    <Text style={styles.textthirdSubTitle}>
                        Do you want some help with your
                    </Text>
                    <Text style={styles.textthirdSubTitle}>
                        health to get better life?
                    </Text>
                </View>


                <View>
                    <Button
                        title="SIGN UP WITH EMAIL"
                        onPress={() => navigation.navigate('createAccountScreen')}
                        disabled={false}
                        style={styles.button}
                    />

                    <TouchableOpacity style={styles.socialBtn}>
                        <Image
                            style={{ width: 24, height: 24 }}
                            source={require('../assets/icons/facebook.png')}
                        />
                        <Text style={styles.socialText}>Login with Facebook</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.socialBtn}>
                        <Image
                            style={{ width: 24, height: 24 }}
                            source={require('../assets/icons/google.png')}
                        />
                        <Text style={styles.socialText}>Login with Gmail</Text>
                    </TouchableOpacity>

                </View>

                <TouchableOpacity onPress={() => navigation.navigate('loginScreen')}>
                    <Text style={styles.LoginButton} >LOGIN</Text>
                </TouchableOpacity>

            </View>
        </>
    )
}

export default SignUpPage

const styles = StyleSheet.create({
    safeAreaTop: {
        flex: 0,
        backgroundColor: '#fff',
    },
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    signUpImage: {
        width: '100%',
        height: 300,
        marginTop: 50,
    },
    button: {
        marginTop: 20,
        minWidth: 311,
        alignSelf: 'center',
        paddingVertical: 15,
        borderRadius: 50,
        fontSize: 16,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#090F47',
        textAlign: 'center',
        marginTop: 30,
        width: 300,
        lineHeight: 30,
    },
    subTitle: {
        color: '#01558B',
    },
    secSubTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#9D0407',
        textAlign: 'center',
        marginTop: 10,
        lineHeight: 20,
    },
    thirdSubTitle: {
        fontSize: 16,
        color: '#6e6e6e',
        alignItems: 'center',
        marginTop: 20,
    },
    textthirdSubTitle: {
        color: '#6e6e6e',
        fontSize: 16,
        textAlign: 'center',
        lineHeight: 20,
    },

    socialBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 50,
        paddingVertical: 12,
        paddingHorizontal: 15,
        marginBottom: 15,
        width: 311,
        alignSelf: 'center',
        marginTop: 15,
        gap: 10,
    },
    socialText: {
        marginLeft: 10,
        fontSize: 14,
    },
    LoginButton: {
        color: '#01558B',
        fontSize: 16,   
        fontWeight: '600',
        textAlign: 'center',
        marginTop: 20,
        marginBottom: 30,

    }


})
