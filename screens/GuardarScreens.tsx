import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { auth, db } from '../firebase/config'
import { push, ref, set } from 'firebase/database'
import { estiloGlobal } from '../styles/EstiloGlobal'

export default function GuardarScreens() {

    const [nombre, setNombre] = useState("")
    const [precio, setPrecio] = useState(0)
    const [stock, setStock] = useState(0)
    const [descripcion, setDescripcion] = useState("")

    function guardarJuego() {

        const usuario = auth.currentUser;

        if (!usuario) {
            Alert.alert("Error", "No hay un usuario autenticado");
            return;
        }

        const nuevoJuego = push(ref(db, "videojuegos/" + usuario.uid));

        set(nuevoJuego, {
            nombre: nombre,
            precio: precio,
            stock: stock,
            descripcion: descripcion
        });

        Alert.alert("Éxito", "Videojuego guardado");

        setNombre("");
        setPrecio(0);
        setStock(0);
        setDescripcion("");
    }

    return (
        <View>

            <Text>Guardar Videojuego</Text>

            <TextInput
                placeholder="Nombre"
                style={estiloGlobal.input}
                value={nombre}
                onChangeText={setNombre}
            />

            <TextInput
                placeholder="Precio"
                style={estiloGlobal.input}
                keyboardType="numeric"
                value={precio == 0 ? "" : precio.toString()}
                onChangeText={(texto) => setPrecio(+texto)}
            />

            <TextInput
                placeholder="Stock"
                style={estiloGlobal.input}
                keyboardType="numeric"
                value={stock == 0 ? "" : stock.toString()}
                onChangeText={(texto) => setStock(+texto)}
            />

            <TextInput
                placeholder="Descripción"
                style={estiloGlobal.input}
                value={descripcion}
                onChangeText={setDescripcion}
            />

            <Button
                title="Guardar"
                color="green"
                onPress={guardarJuego}
            />

        </View>
    )
}

const styles = StyleSheet.create({})