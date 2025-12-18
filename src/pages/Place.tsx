import React from 'react'
import { NavigationProp, useNavigation, useRoute } from '@react-navigation/native'
import { Alert, Button, Image, StyleSheet, Text, TextInput, View } from 'react-native'
import * as ImagePicker from 'expo-image-picker'

import * as placeRepo from '../services/place.repo'
import { Place } from '../models'

export default function PlacePage() {
    
    const navigation = useNavigation<NavigationProp<any>>()
    const route = useRoute()
    const param = route.params as Place

    const [name, setName] = React.useState(param.name || '')
    const [description, setDescription] = React.useState(param.description || '')
    const [image, setImage] = React.useState(param.image || '')

    React.useEffect(() => {
        navigation.setOptions({ title: param.name ? 'Editar Local' : 'Novo Local' })
    }, [])

    async function openCamera() {
        // Solicitar permissão para câmera
        const { status } = await ImagePicker.requestCameraPermissionsAsync()
        
        if (status !== 'granted') {
            Alert.alert('Permissão negada', 'Precisamos de acesso à câmera para tirar fotos.')
            return
        }

        // Abrir câmera
        const result = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.7,
        })

        if (!result.canceled && result.assets && result.assets.length > 0) {
            setImage(result.assets[0].uri)
        }
    }

    function savePlace() {
        const place = {
            name, description, image,
            latitude: param.latitude,
            longitude: param.longitude,
        } as Place

        placeRepo.save(place).then(() => {
            navigation.goBack()
        })
    }

    function removePlace() {
        placeRepo.remove(param).then(() => {
            navigation.goBack()
        })
    }

    return (
        <View style={styles.container}>
            <Text>Latitude: {param.latitude}</Text>
            <Text>Longitude: {param.longitude}</Text>

            <View style={styles.main}>
                <Text>Nome:</Text>
                <TextInput style={styles.input} value={name} onChangeText={setName} />

                <Text>Descrição:</Text>
                <TextInput style={styles.input} value={description} onChangeText={setDescription} />

                <Text>Foto do Local:</Text>
                <View style={styles.buttonView}>
                    <Button title="📷 Tirar Foto" onPress={openCamera} />
                </View>
                
                {image ? (
                    <View style={styles.imageContainer}>
                        <Image source={{ uri: image }} style={styles.image} />
                    </View>
                ) : null}
            </View>

            <View style={styles.buttonView}>
                <Button color="red" title="Remover" onPress={removePlace} />
            </View>
            <View style={styles.buttonView}>
                <Button title="Salvar" onPress={savePlace} />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
    },
    main: {
        padding: 30,
        marginBottom: 10,
    },
    imageContainer: {
        marginTop: 15,
        marginBottom: 15,
        alignItems: 'center',
    },
    image: {
        width: 200,
        height: 150,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: '#ddd',
    },
    input: {
        padding: 10,
        borderWidth: 1,
        borderRadius: 5,
        marginBottom: 20,
        borderColor: '#999',
    },
    buttonView: {
        marginLeft: 50,
        marginRight: 50,
    },
})