import React from 'react';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { View, Image, StyleSheet, Text } from 'react-native';
import Button from '../components/Button';
import { SafeAreaView } from 'react-native-safe-area-context';

type Splash1Props = NativeStackNavigationProp<RootStackParamList>;
type Props = { navigation: Splash1Props };

const Splash1: React.FC<Props> = ({ navigation }) => {
    return (
        <>
            <SafeAreaView style={styles.safeAreaTop} />
            <View style={styles.safeAreaTop} />
            <View style={styles.container}>
                <View style={styles.imageContainer}>
                    <Image
                        source={require('../assets/images/logo.jpg')}
                        style={styles.logo}
                        resizeMode="contain"
                    />
                    <Text style={styles.text}>Hello</Text>
                </View>
                <Button
                    title="Next &gt;"
                    onPress={() => navigation.navigate('walkThrough_1')}
                    disabled={false}
                    style={styles.button}
                />
            </View>
        </>
    );
};

export default Splash1;

const styles = StyleSheet.create({
    safeAreaTop: {
        flex: 0,
        backgroundColor: '#ffffff',
    },
    container: {
        flex: 1,
        backgroundColor: '#ffffff',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingBottom: 100,
    },
    imageContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
    },
    logo: {
        width: 300,
        height: 100,
    },
    text: {
        color: '#ffffff',
        fontSize: 16,
        marginTop: 10,
    },
    button: {
        marginBottom: 20,
        minWidth: 300,
    },
});
