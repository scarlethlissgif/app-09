import { createStackNavigator} from '@react-navigation/stack';
import LoginScreen from '../screens/LoginScreen';
import RegistroScreen from '../screens/RegistroScreen';
import { createDrawerNavigator } from '@react-navigation/drawer';
import LeerScreen from '../screens/LeerScreen';
import PerfilScreen from '../screens/PerfilScreen';
import { NavigationContainer } from '@react-navigation/native';
import GuardarScreens from '../screens/GuardarScreens';
import ValorScreen from '../screens/ValorScreen';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();


function MyStack() {
    return (
        <Stack.Navigator initialRouteName='Login'>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Registro" component={RegistroScreen} />
            <Stack.Screen name='Drawer' component={MyDrawer}/>
        </Stack.Navigator>
    );
}


function MyDrawer() {
    return (
        <Drawer.Navigator>
            <Drawer.Screen name="Guardar" component={GuardarScreens} />
            <Drawer.Screen name="Leer" component={LeerScreen} />
            <Drawer.Screen name="Perfil" component={PerfilScreen} />
            <Drawer.Screen name="Valor" component={ValorScreen} />
        </Drawer.Navigator>
    );
}

export function Navegador(){
    return(
        <NavigationContainer>
            <MyStack/>
        </NavigationContainer>
    )
}



