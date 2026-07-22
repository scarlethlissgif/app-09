import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { db } from '../firebase/config';
import { onValue, ref } from 'firebase/database';

export default function PerfilScreen() {
    const [usuario, setusuario] = useState("")
    useEffect(() => {
    leerUsuario("HqvmsDe5YbaT6FhoZMtCuix4VYF2")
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