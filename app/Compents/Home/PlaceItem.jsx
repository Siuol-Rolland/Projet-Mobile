import { AntDesign } from '@expo/vector-icons'
import React from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import { useFav } from '../../Context/FavContext'
import Share from '../../Services/Share'
import Color from '../../Shared/Color'

export default function PlaceItem({place, onPress}) {
  const { addToFav, removeFromFav, isFav } = useFav();
  const fav = isFav(place);
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <View style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 15,
          marginTop:20,
      }}>
          
          <Image source={require ('../../../assets/placeholder.jpg')}
                 style={{
                      width: 130.15, height: 130.5,
                      borderRadius:15,
                 }}
          />
          <View style={{flex:1,}} >
              
              <Text 
                  numberOfLines={2}
                  style={{fontSize:18,
                          marginBottom:5,
                          fontFamily:'raleway-bold'
              }}>
                  {place.name || 'Nom inconnu'}
              </Text>

              <Text numberOfLines={2}
                    style={{fontSize:16,marginBottom:5,}}>

                  {place.type || 'Type inconnu'}

              </Text>

              <Text numberOfLines={2}
                    style={{fontSize:16,marginBottom:5,}}>

                  {place.address?.road || 'Adresse indisponible'}

              </Text>
                          
              <View style={{display: 'flex',
                            alignItems: 'center', flexDirection: 'row',
                            gap:2,
                          }}> 
                  <TouchableOpacity onPress={() => fav ? removeFromFav(place) : addToFav(place)}>
                    <AntDesign name={fav ? "heart" : "hearto"} size={25} color={Color.YELLOW} />
                  </TouchableOpacity>
                  <Text>{place.place_rank ?? 0}</Text> 
                  
                  <View style={{marginLeft: 'auto'}}>
                      <TouchableOpacity onPress={() => Share.SharePlace(place)}>
                          <AntDesign name="sharealt" size={22} color={Color.PRIMARY} />
                      </TouchableOpacity>
                  </View>
                  
              </View>

              
          </View>
          
      </View>
    </TouchableOpacity>
  )
}