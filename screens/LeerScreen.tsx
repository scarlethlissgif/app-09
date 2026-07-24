import { FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth, db } from '../firebase/config'
import { onValue, ref } from 'firebase/database'

export default function LeerScreen() {

    const [usuario, setUsuario] = useState<any>({})
    const [videojuegos, setVideojuegos] = useState<any[]>([])

    useEffect(() => {
        onAuthStateChanged(auth, (user) => {
            if (user) {
                const uid = user.uid

                leerUsuario(uid)
                leerVideojuegos(uid)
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

    function leerVideojuegos(uid: string) {
        const starCountRef = ref(db, 'videojuegos/' + uid)

        onValue(starCountRef, (snapshot) => {
            const data = snapshot.val()

            if (data) {

                const lista = Object.keys(data).map((key) => ({
                    id: key,
                    ...data[key]
                }))

                setVideojuegos(lista)

            } else {
                setVideojuegos([])
            }
        })
    }

    return (
        <View style={styles.container}>

            <Text style={styles.titulo}>LeerScreen</Text>

            <Text>Nick: {usuario.nick}</Text>
            <Text>Correo: {usuario.correo}</Text>
            <Text>Edad: {usuario.edad}</Text>

            <Text style={styles.subtitulo}>Mis Videojuegos</Text>

            <FlatList
                data={videojuegos}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.card}>

                        <Text>Nombre: {item.nombre}</Text>
                        <Text>Precio: ${item.precio}</Text>
                        <Text>Stock: {item.stock}</Text>
                        <Text>Descripción: {item.descripcion}</Text>

                    </View>
                )}
            />

        </View>
    )
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        padding: 15
    },

    titulo: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 10
    },

    subtitulo: {
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 20,
        marginBottom: 10
    },

    card: {
        borderWidth: 1,
        borderRadius: 10,
        padding: 10,
        marginBottom: 10
    }

})