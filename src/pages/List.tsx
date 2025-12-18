import React from 'react'
import { Alert, Button, Image, StyleSheet, Text, View } from 'react-native'
import { NavigationProp, useNavigation } from '@react-navigation/native'

import * as placeRepo from '../services/place.repo'
import { Place } from '../models'

export default function ListPage() {

    const navigation = useNavigation<NavigationProp<any>>()

    const [places, setPlaces] = React.useState<Place[]>([])

    React.useEffect(() => {
        navigation.addListener('focus', () => {
            placeRepo.getList().then(places => setPlaces(places))
        })
    }, [])

    function goToEditPlace(place: Place) {
        navigation.navigate('Place', place)
    }

    return (
        <View style={styles.container}>
            { places.map(place => (
                <View
                    style={styles.line}
                    key={place.latitude +'-'+ place.longitude}
                    onTouchEnd={() => goToEditPlace(place)}
                >
                    <View style={styles.textContainer}>
                        <Text style={styles.title}>{place.name}</Text>
                        <Text style={styles.description}>{place.description}</Text>
                    </View>
                    {place.image ? (
                        <Image source={{ uri: place.image }} style={styles.thumbnail} />
                    ) : null}
                </View>
            )) }
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    line: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    textContainer: {
        flex: 1,
        marginRight: 10,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    description: {
        fontSize: 14,
        color: '#666',
    },
    thumbnail: {
        width: 60,
        height: 60,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ddd',
    },
});
