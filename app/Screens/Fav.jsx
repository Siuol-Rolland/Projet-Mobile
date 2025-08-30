import React from 'react';
import { Text, View } from 'react-native';
import PlaceList from '../Compents/Home/PlaceList';
import { useFav } from '../Context/FavContext';

export default function Fav() {
  const { favorites } = useFav();
  return (
    <View style={{flex:1, backgroundColor:'#fff', padding:20}}>
      <Text style={{fontSize:22, fontFamily:'raleway-bold', marginBottom:10}}>Mes Favoris</Text>
      {favorites.length > 0 ? (
        <PlaceList placeList={favorites} />
      ) : (
        <Text>Aucun lieu en favori.</Text>
      )}
    </View>
  )
}