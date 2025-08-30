import React from 'react'
import { Dimensions, Image, StyleSheet, TextInput, View } from 'react-native'
import Color from '../../Shared/Color'

export default function Header({ onSearch, searchValue }) {
  return (
    <View style={{display:'flex', flexDirection:'row',
       justifyContent:'space-evenly', gap:'10',
       alignItems:'center'
    }}>
      <Image 
        source={require('./../../../assets/logo.png')}
        style={styles.logo}
      />
      <View>
        <TextInput placeholder='Search'
            style={styles.searchcBar}
            value={searchValue}
            onChangeText={onSearch}
        />
      </View>
      <Image 
        source={require('./../../../assets/placeholder.jpg')}
        style={styles.userImage}
      />
    </View>
  )
}

const styles = StyleSheet.create({
    logo:{
        width:50,
        height:50
    },

    searchcBar:{
        borderWidth:1,
        borderColor: Color.black,
        padding:4,
        borderRadius:50,
        paddingLeft:10,
        width: Dimensions.get('screen').width*0.5
    },

    userImage:{
        width:50,
        height:50,
        borderRadius:100

    }
})

