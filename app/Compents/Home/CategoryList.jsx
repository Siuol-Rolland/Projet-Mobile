import React from 'react'
import { FlatList, Text, TouchableOpacity, View } from 'react-native'
import CategoryItem from './CategoryItem'

export default function CategoryList({ onCategorySelect, selectedCategory }) {
    const categoryList=[
        {
            id:1,
            name:'Gas Station',
            value:'fuel',
            icon: require('../../../assets/gas.png')
        },
        {
            id:2,
            name:'Restaurant',
            value:'restaurant',
            icon: require('../../../assets/food.png')
        },
        {
            id:3,
            name:'Cafe',
            value:'cafe',
            icon: require('../../../assets/cafe.png')
        },
        {
            id:4,
            name:'Hospital',
            value:'hospital',
            icon: require('../../../assets/location-pin.png') // Utilise une icône existante ou ajoute une icône d'hôpital
        },
        {
            id:5,
            name:'Université',
            value:'university',
            icon: require('../../../assets/logo.png') // Utilise une icône existante ou ajoute une icône université
        },
        {
            id:6,
            name:'Église',
            value:'place_of_worship',
            icon: require('../../../assets/location-pin.png') // Utilise une icône existante ou ajoute une icône église
        },
        {
            id:7,
            name:'Banque',
            value:'bank',
            icon: require('../../../assets/location-pin.png') // Utilise une icône existante ou ajoute une icône banque
        },
        {
            id:8,
            name:'Police',
            value:'police',
            icon: require('../../../assets/location-pin.png') // Utilise une icône existante ou ajoute une icône police
        },
        {
            id:9,
            name:'Bazard',
            value:'marketplace',
            icon: require('../../../assets/location-pin.png') // Utilise une icône existante ou ajoute une icône bazard
        }
    ]
  return (
    <View style={{marginTop: 15}}>
      <Text style={{
          fontSize: 20,
          fontFamily: 'raleway'
        }}
      >
        Select Top Category
      </Text>

      <FlatList
        data={categoryList}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        renderItem={({item}) => (
            <TouchableOpacity 
              onPress={() => onCategorySelect && onCategorySelect(item.value)}
              style={{
                borderWidth: selectedCategory === item.value ? 2 : 0,
                borderColor: selectedCategory === item.value ? '#fabd07' : 'transparent',
                borderRadius: 15
              }}
            > 
              <CategoryItem category={item}/>
            </TouchableOpacity>
        )}
      />

    </View>
  )
}