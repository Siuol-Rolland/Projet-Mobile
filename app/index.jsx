// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'
// import { StatusBar } from 'expo-status-bar'
// import TabNavigation from './Navigations/TabNavigation'

// const index = () => {
  
//   return (
//     <View style={styles.container}>
//       <TabNavigation/>
//     </View>
//   )
// }

// export default index

// const styles = StyleSheet.create({
//     container:{
//         flex: 1,
//         backgroundColor: '#fff',
        
//     }
// })

import { useFonts } from 'expo-font'
import * as Location from 'expo-location'
import React, { useEffect, useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { FavProvider } from './Context/FavContext'
import { UserLocationContext } from './Context/UserLocationContext'
import TabNavigation from './Navigations/TabNavigation'

export default function index() {
  const [location, setLocation] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [fontsLoaded] = useFonts({
    'raleway': require('../assets/Fonts/Raleway-Regular.ttf'),
    'raleway-bold': require('../assets/Fonts/Raleway-SemiBold.ttf'),
  })

  useEffect(() => {
    (async () =>{

      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setLocation(location);
      
    })();
}, [])
  
return (
    <View style={styles.container}>
      <UserLocationContext.Provider value={{ location, setLocation }}>
        <FavProvider>
          <TabNavigation/>
        </FavProvider>
      </UserLocationContext.Provider>
   </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
})