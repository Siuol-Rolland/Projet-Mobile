// import { View, Text, Dimensions } from 'react-native'
// import React, { useContext, useEffect, useState } from 'react'
// import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps'
// import { UserLocationContext } from '../../Context/UserLocationContext';

// export default function GoogleMapsView() {
//   const [mapRegion, setmapRegion] = useState([]);

//   // Récupération de la localisation de l'utilisateur
//   const { location, setLocation} = useContext(UserLocationContext);
//   console.log("location", location)
  

//   useEffect(() => {
//     if (location) {
//       setmapRegion({
//         latitude: location.coords.latitude,
//         longitude: location.coords.longitude,
//         latitudeDelta: 0.0522,
//         longitudeDelta: 0.0421,
//       })
//     }
//   },[])

//   return (
//     <View style={{marginTop: 20}}>
//       <Text style={{ fontSize: 20,
//         marginBottom: 10, fontWeight: "600", fontFamily:'raleway-bold'}}
//       >
//         Top Near By Places
//       </Text>
//       <View style={{borderRadius: 20, overflow: 'hidden',}}>
//         <MapView
//         style={{ 
//           width: Dimensions.get('screen').width*0.89,
//           height: Dimensions.get('screen').height*0.23,
//           borderRadius: 20
//         }}
//         provider={PROVIDER_GOOGLE}
//         showUserLocation={true}
//         region={mapRegion}
//         >
//            <Marker 
//             title="You"
//             coordinate={mapRegion}
//           /> 

//         </MapView>
//       </View>
      
//     </View>
//   ) 
// }

// //MIS à JOUR DU CODE PRECEDENT EN STOCKANT LA LOCALISATION DANS ASYNC STORAGE
// import { View, Text, Dimensions } from 'react-native'
// import React, { useContext, useEffect, useState } from 'react'
// import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps'
// import { UserLocationContext } from '../../Context/UserLocationContext'
// import AsyncStorage from '@react-native-async-storage/async-storage'

// export default function GoogleMapsView() {
//   const [mapRegion, setmapRegion] = useState(null)
//   const { location, setLocation } = useContext(UserLocationContext)

//   console.log("location", location)

//   // Sauvegarder la localisation dans AsyncStorage
//   const saveLocationToStorage = async (coords) => {
//     try {
//       await AsyncStorage.setItem('userLocation', JSON.stringify(coords))
//       console.log("Localisation sauvegardée localement")
//     } catch (error) {
//       console.error("Erreur lors de la sauvegarde :", error)
//     }
//   }

//   // Charger la localisation stockée
//   const loadLocationFromStorage = async () => {
//     try {
//       const storedLocation = await AsyncStorage.getItem('userLocation')
//       if (storedLocation) {
//         const coords = JSON.parse(storedLocation)
//         setmapRegion({
//           latitude: coords.latitude,
//           longitude: coords.longitude,
//           latitudeDelta: 0.0522,
//           longitudeDelta: 0.0421
//         })
//         console.log("Localisation récupérée depuis le stockage :", coords)
//       }
//     } catch (error) {
//       console.error("Erreur lors du chargement :", error)
//     }
//   }

//   useEffect(() => {
//     if (location) {
//       const coords = location.coords
//       setmapRegion({
//         latitude: coords.latitude,
//         longitude: coords.longitude,
//         latitudeDelta: 0.0522,
//         longitudeDelta: 0.0421
//       })
//       saveLocationToStorage(coords)
//     } else {
//       // si location est null, on tente de charger la dernière localisation connue
//       loadLocationFromStorage()
//     }
//   }, [location])

//   return (
//     <View style={{ marginTop: 20 }}>
//       <Text style={{
//         fontSize: 20, marginBottom: 10, fontWeight: "600", fontFamily: 'raleway-bold'
//       }}>
//         Top Near By Places
//       </Text>
//       <View style={{ borderRadius: 20, overflow: 'hidden' }}>
//         <MapView
//           style={{
//             width: Dimensions.get('screen').width * 0.89,
//             height: Dimensions.get('screen').height * 0.23,
//             borderRadius: 20
//           }}
//           provider={PROVIDER_GOOGLE}
//           showsUserLocation={true}
//           region={mapRegion}
//         >
//           {mapRegion && (
//             <Marker
//               title="You"
//               coordinate={mapRegion}
//             />
//           )}
//         </MapView>
//       </View>
//     </View>
//   )
// }

import { View, Text, Dimensions } from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import MapView, { Marker, UrlTile } from 'react-native-maps'; // retirer PROVIDER_GOOGLE
import { UserLocationContext } from '../../Context/UserLocationContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PlaceMarker from './PlaceMarker';

export default function GoogleMapsView({placeList}) {
  const [mapRegion, setmapRegion] = useState(null);
  const { location, setLocation } = useContext(UserLocationContext);

  console.log("location", location);

  const saveLocationToStorage = async (coords) => {
    try {
      await AsyncStorage.setItem('userLocation', JSON.stringify(coords));
      console.log("Localisation sauvegardée localement");
    } catch (error) {
      console.error("Erreur lors de la sauvegarde :", error);
    }
  };

  const loadLocationFromStorage = async () => {
    try {
      const storedLocation = await AsyncStorage.getItem('userLocation');
      if (storedLocation) {
        const coords = JSON.parse(storedLocation);
        setmapRegion({
          latitude: coords.latitude,
          longitude: coords.longitude,
          latitudeDelta: 0.0522,
          longitudeDelta: 0.0421
        });
        console.log("Localisation récupérée depuis le stockage :", coords);
      }
    } catch (error) {
      console.error("Erreur lors du chargement :", error);
    }
  };

  useEffect(() => {
    if (location) {
      const coords = location.coords;
      setmapRegion({
        latitude: coords.latitude,
        longitude: coords.longitude,
        latitudeDelta: 0.0522,
        longitudeDelta: 0.0421
      });
      saveLocationToStorage(coords);
    } else {
      loadLocationFromStorage();
    }
  }, [location]);

  return (
    <View style={{ marginTop: 20 }}>
      <Text style={{
        fontSize: 20, marginBottom: 10, fontWeight: "600", fontFamily: 'raleway-bold'
      }}>
        Top Near By Places
      </Text>
      <View style={{ borderRadius: 20, overflow: 'hidden' }}>
        <MapView
          style={{
            width: Dimensions.get('screen').width * 0.89,
            height: Dimensions.get('screen').height * 0.23,
            borderRadius: 20
          }}
          region={mapRegion}
          showsUserLocation={true}
        >
          {/* Chargement des tuiles OpenStreetMap */}
          <UrlTile
            urlTemplate="http://c.tile.openstreetmap.org/{z}/{x}/{y}.png"
            maximumZ={19}
          />

          {mapRegion && (
            <Marker
              title="Vous êtes ici"
              coordinate={mapRegion}
            />
          )}

          {placeList.map((item, index) => index <= 1&& (
            <PlaceMarker item={item}/>
          ))}
        </MapView>
      </View>
    </View>
  );
}
