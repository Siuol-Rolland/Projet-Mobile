import React from 'react'
import { FlatList } from 'react-native'
import PlaceItem from './PlaceItem'


export default function PlaceList({ placeList, onPlacePress, ListHeaderComponent }) {
  return (
    <FlatList
      data={placeList}
      ListHeaderComponent={ListHeaderComponent}
      renderItem={({item}) => (
        <PlaceItem place={item} onPress={() => onPlacePress && onPlacePress(item)}/>
      )}
      keyExtractor={(item, index) => index.toString()}
    />
  )
}

// import { View, Text, FlatList } from 'react-native';
// import React from 'react';

// export default function PlaceList({ placeList }) {
//   return (
//     <View>
//       <Text
//         style={{ fontSize: 20, fontFamily: 'raleway-bold' }}
//       >Found {placeList.length} Places</Text>

//       <FlatList
//         data={placeList}
//         renderItem={({ item }) => (
//           <Text>{item.display_name || 'Lieu inconnu'}</Text>
//         )}
//         keyExtractor={(item, index) => index.toString()}
//       />
//     </View>
//   );
// }
