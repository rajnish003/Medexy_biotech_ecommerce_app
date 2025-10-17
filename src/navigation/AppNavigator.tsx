import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList } from "./types";
import {NavigationContainer} from '@react-navigation/native'
import Splash1 from "../screens/Splash1";
import WalkThrough_1 from "../screens/WalkThrough_1";
import SignUpPage from "../screens/SignUpPage";
import LoginScreen from "../screens/LoginScreen";
import AccountCreateScreen from "../screens/AccountCreateScreen";
import VerifyEmailScreen from "../screens/VerifyEmailScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <NavigationContainer>
    <Stack.Navigator 
    initialRouteName="splash1" 
    screenOptions={{headerShown: false, animation: 'slide_from_right'}
    }>  
        <Stack.Screen name="splash1" component={Splash1} />
        <Stack.Screen name="walkThrough_1" component={WalkThrough_1} />
        <Stack.Screen name="signupPage" component={SignUpPage} />
        <Stack.Screen name="loginScreen" component={LoginScreen} />
        <Stack.Screen name="createAccountScreen" component={AccountCreateScreen} />
        <Stack.Screen name="verifyEmailScreen" component={VerifyEmailScreen} />
    </Stack.Navigator>
    </NavigationContainer>
  )
}
export default AppNavigator;