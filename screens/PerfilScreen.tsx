import { Button, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { auth, db } from '../firebase/config'
import { onValue, ref } from 'firebase/database'
import { onAuthStateChanged, signOut } from 'firebase/auth'

export default function PerfilScreen() {

    const [usuario, setUsuario] = useState<any>({})

    useEffect(() => {

        onAuthStateChanged(auth, (user) => {

            if (user) {
                leerUsuario(user.uid)
            }

        })

    }, [])

    function leerUsuario(uid: string) {

        const starCountRef = ref(db, 'usuarios/' + uid)

        onValue(starCountRef, (snapshot) => {

            const data = snapshot.val()
            setUsuario(data)

        })

    }

    function cerrarSesion() {

        signOut(auth)

    }

    return (
        <View style={styles.container}>

            <Text style={styles.titulo}>Perfil</Text>

            <Text>Nick: {usuario.nick}</Text>
            <Text>Correo: {usuario.correo}</Text>
            <Text>Edad: {usuario.edad}</Text>

            <Button
                title="Cerrar Sesión"
                color="red"
                onPress={cerrarSesion}
            />

        </View>
    )
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },

    titulo: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20
    }

})