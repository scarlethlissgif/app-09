import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth/cordova'
import { auth, db } from '../firebase/config'
import { onValue, ref } from 'firebase/database'

export default function ValorScreen() {

    const [total, setTotal] = useState(0)

    useEffect(() => {

        onAuthStateChanged(auth, (user) => {

            if (user) {
                calcularTotal(user.uid)
            }

        })

    }, [])

    function calcularTotal(uid: string) {

        const referencia = ref(db, "videojuegos/" + uid)

        onValue(referencia, (snapshot) => {

            const data = snapshot.val()

            if (data) {

                let suma = 0

                Object.values(data).forEach((item: any) => {
                    suma += Number(item.precio)
                })

                setTotal(suma)

            } else {

                setTotal(0)

            }

        })

    }

    return (

        <View style={styles.container}>

            <Text style={styles.titulo}>
                Valor Total de Videojuegos
            </Text>

            <Text style={styles.valor}>
                $ {total}
            </Text>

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
    },

    valor: {
        fontSize: 35,
        fontWeight: 'bold',
        color: 'green'
    }

})