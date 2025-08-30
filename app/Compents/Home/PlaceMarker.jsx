import { View, Text } from 'react-native'
import React from 'react'
import { Marker } from 'react-native-maps'

export default function PlaceMarker({item}) {
    console.log('PlaceMarker item:', item);
    const latitude = item?.geometry?.location?.lat;
    const longitude = item?.geometry?.location?.lng;

    if (!latitude || !longitude) return null;
  return (
    <Marker
        title={item.name || "Lieu"}
        coordinate={{
            latitude: latitude,
            longitude: longitude,
            latitudeDelta: 0.0522,
            longitudeDelta: 0.0421
        }}
    >
    
    </Marker>
  )
}