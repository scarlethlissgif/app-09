import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { estiloGlobal } from '../styles/EstiloGlobal'
import { auth } from '../firebase/config'
import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth/cordova'

export default function LoginScreen({ navigation }: any) {

    const [correo, setcorreo] = useState("")
    const [contrasenia, setcontrasenia] = useState("")


    function login() {
        signInWithEmailAndPassword(auth, correo, contrasenia)
            .then((userCredential) => {
                // Signed in 
                const user = userCredential.user;
                //console.log(user)

                // ...      
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;

                console.log(errorCode);


                if (errorCode == "auth/invalid-email") {
                    Alert.alert("Correo invalido", "Verificar el campo de correo")
                } else if (errorCode == "auth/missing-pasword") {
                    Alert.alert("Contraseña incorrecta", "Verificar el campo de contraseña")
                }

                else {
                    Alert.alert("Error", "Verificar credenciales")
                }




            });
    }

    function restablecerContraseña() {
        sendPasswordResetEmail(auth, correo)
            .then(() => {
                // Password reset email sent!
                Alert.alert("Mensaje", "Se envio un mensaje a tu correo")
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                // ..
            });
    }

    return (
        <View>
            <Text>LoginScreen</Text>

            <TextInput placeholder='Ingresar correo'
                style={estiloGlobal.input}
                onChangeText={setcorreo} />
            <TextInput placeholder='Ingresar contrasenia'
                style={estiloGlobal.input}
                onChangeText={setcontrasenia} />


            <Button
                title='Login' onPress={()=> navigation.navigate("Drawer")} />
            <Text onPress={() => navigation.navigate("Registro")}
            >Registrate por aki</Text>
            <Button title='olvidaste contraseña'
            onPress={restablecerContraseña}/>


        </View>
    )
}

const styles = StyleSheet.create({})