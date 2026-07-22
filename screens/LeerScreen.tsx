import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth/cordova';
import { auth, db } from '../firebase/config';
import { onValue, ref } from 'firebase/database';

export default function LeerScreen() {
    const [usuario, setusuario] = useState({})

    useEffect(() => {
        onAuthStateChanged(auth, (user) => {
            if (user) {
                // User is signed in, see docs for a list of available properties
                // https://firebase.google.com/docs/reference/js/auth.user
                const uid = user.uid;
                //console.log(uid);
                leerUsuario(uid)
                //leerUsuario("HqvmsDe5YbaT6FhoZMtCuix4VYF2")
            } else {
                // User is signed out
                // ...
            }
        });
    }, [])

    function leerUsuario(uid : string) {
        const starCountRef = ref(db, 'usuarios/' + uid);
        onValue(starCountRef, (snapshot) => {
            const data = snapshot.val();
            setusuario(data)
        });
    }




    return (
        <View>
            <Text>LeerScreen</Text>
            <Text>{usuario.nick}</Text>
            <Text>{usuario.correo}</Text>
            <Text>{usuario.edad}</Text>
        </View>
    )
}




const styles = StyleSheet.create({})