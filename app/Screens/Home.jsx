import { Ionicons } from '@expo/vector-icons'
import React, { useContext, useEffect, useState } from 'react'
import { Linking, Modal, Pressable, Text, View } from 'react-native'
import CategoryList from '../Compents/Home/CategoryList'
import GoogleMapsView from '../Compents/Home/GoogleMapsView'
import Header from '../Compents/Home/Header'
import PlaceList from '../Compents/Home/PlaceList'
import UserLocationContext from '../Context/UserLocationContext'
import GlobalApi from '../Services/GlobalApi'
import OverpassApi from '../Services/OverpassApi'

export default function Home() {
  
  // useEffect(() => {
  //   GetNearBySearchPlace();
  // }, [])

  // const GetNearBySearchPlace=() => {
  //   GlobalApi.nearByPalce().then(resp=> {
  //     console.log("NearBy Search Place", resp.data)
  //   })
  // }

    const [placeList,setPlaceList] = useState([]);
    const [loading, setLoading] = useState(false);
    const {location, setLocation}= useContext(UserLocationContext);
    // Pour le filtrage par catégorie (à venir)
    const [selectedCategory, setSelectedCategory] = useState('');
    // Pour la recherche
    const [searchQuery, setSearchQuery] = useState('');
    // Pour l'affichage des détails
    const [selectedPlace, setSelectedPlace] = useState(null);
    const [error, setError] = useState(null);
    // Pour le bilan des catégories
    const [categoryCounts, setCategoryCounts] = useState({});

    useEffect(() => {
      const lat = location?.coords?.latitude || location?.latitude;
      const lon = location?.coords?.longitude || location?.longitude;
      if (!lat || !lon) return;
      setLoading(true);
      setError(null);
      const delta = 0.05;
      const bbox = [
        lat - delta,
        lon - delta,
        lat + delta,
        lon + delta
      ];
      // Filtrage dynamique par catégorie
      let amenities = ['restaurant', 'cafe', 'fuel', 'hospital', 'university', 'place_of_worship', 'bank', 'police', 'marketplace'];
      if (selectedCategory) {
        amenities = [selectedCategory];
      }
      OverpassApi.fetchPOIs(bbox, amenities)
        .then(pois => {
          const mapped = pois.map(poi => {
            const tags = poi.tags || {};
            const address =
              tags['addr:street'] ||
              tags['addr:place'] ||
              tags['addr:city'] ||
              tags['addr:postcode'] ||
              tags['name'] ||
              '';
            return {
              name: tags.name || 'Lieu OSM',
              type: tags.amenity || 'Type OSM',
              amenity: tags.amenity || '',
              address: { road: address },
              city: tags['addr:city'] || '',
              postcode: tags['addr:postcode'] || '',
              phone: tags['phone'] || tags['contact:phone'] || '',
              website: tags['website'] || tags['contact:website'] || '',
              opening_hours: tags['opening_hours'] || '',
              description: tags['description'] || '',
              place_rank: tags['rank'] || 0,
              geometry: {
                location: {
                  lat: poi.lat,
                  lng: poi.lon
                }
              }
            };
          });
          setPlaceList(mapped);
          // Calcul du bilan par catégorie
          const counts = {};
          amenities.forEach(cat => {
            counts[cat] = mapped.filter(p => p.amenity === cat).length;
          });
          setCategoryCounts(counts);
          if (mapped.length === 0) setError("Aucun lieu OSM trouvé dans la zone.");
        })
        .catch(err => {
          setPlaceList([]);
          setCategoryCounts({});
          setError("Erreur Overpass API ou réseau.");
        })
        .finally(() => setLoading(false));
    }, [location, selectedCategory]);

  const GetNearBySearchPlace = () => {
    if (!location) {
      setError("Localisation non disponible. Veuillez activer la localisation.");
      return;
    }
    setLoading(true);
    setError(null);
    // Si une recherche est en cours, on utilise la recherche comme catégorie
    const query = searchQuery.trim() !== '' ? searchQuery : selectedCategory;
    GlobalApi.nearByPlace(location, query)
      .then(resp => {
        setPlaceList(resp);
        if (resp.length === 0) setError("Aucun lieu trouvé à proximité.");
      })
      .catch(err => {
        setPlaceList([]);
        setError("Erreur lors de la récupération des lieux. Veuillez réessayer.");
      })
      .finally(() => setLoading(false));
  }


  return (
    <View style={{padding:20, backgroundColor: '#fff', flex:1}}>
      <View style={{marginBottom: 10}}>
        <Text style={{fontSize: 18, fontFamily: 'raleway-bold', marginBottom: 4}}>Bilan des lieux trouvés :</Text>
        {Object.keys(categoryCounts).length > 0 ? (
          Object.entries(categoryCounts).map(([cat, count]) => (
            <Text key={cat} style={{fontSize: 15}}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)} : {count}
            </Text>
          ))
        ) : (
          <Text style={{fontSize: 15}}>Aucune donnée</Text>
        )}
      </View>
      <PlaceList 
        placeList={placeList} 
        onPlacePress={setSelectedPlace}
        ListHeaderComponent={
          <>
            <Header 
              onSearch={setSearchQuery}
              searchValue={searchQuery}
            />
            <View style={{flexDirection:'row', alignItems:'center', marginBottom:10}}>
              <Text style={{fontSize:16, fontFamily:'raleway', flex:1}}>Lieux à proximité</Text>
              <Pressable onPress={GetNearBySearchPlace} style={{padding:6, borderRadius:20, backgroundColor:'#f0f0f0'}}>
                <Ionicons name="refresh" size={22} color="#007AFF" />
              </Pressable>
            </View>
            {error && (
              <View style={{backgroundColor:'#ffe0e0', padding:10, borderRadius:8, marginBottom:10}}>
                <Text style={{color:'#b00020', fontSize:15}}>{error}</Text>
              </View>
            )}
            <GoogleMapsView placeList={placeList}/>
            <CategoryList 
              onCategorySelect={setSelectedCategory}
              selectedCategory={selectedCategory}
            />
          </>
        }
      />
      {loading && <Text>Chargement des lieux...</Text>}
      {/* Modal de détails */}
      <Modal
        visible={!!selectedPlace}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setSelectedPlace(null)}
      >
        <View style={{ flex:1, backgroundColor:'rgba(0,0,0,0.3)', justifyContent:'center', alignItems:'center' }}>
          <View style={{ backgroundColor:'#fff', borderRadius:20, padding:20, width:'85%' }}>
            <Text style={{fontSize:22, fontFamily:'raleway-bold', marginBottom:10}}>{selectedPlace?.name}</Text>
            <Text style={{fontSize:18, marginBottom:5}}>Type: {selectedPlace?.type}</Text>
            <Text style={{fontSize:16, marginBottom:5}}>Adresse: {selectedPlace?.address?.road || 'Indisponible'}</Text>
            {selectedPlace?.city && (
              <Text style={{fontSize:16, marginBottom:5}}>Ville: {selectedPlace.city}</Text>
            )}
            {selectedPlace?.postcode && (
              <Text style={{fontSize:16, marginBottom:5}}>Code postal: {selectedPlace.postcode}</Text>
            )}
            {selectedPlace?.phone && (
              <Text style={{fontSize:16, marginBottom:5}}>Téléphone: {selectedPlace.phone}</Text>
            )}
            {selectedPlace?.website && (
              <Text style={{fontSize:16, marginBottom:5, color:'#007AFF'}} onPress={() => Linking.openURL(selectedPlace.website)}>
                Site web: {selectedPlace.website}
              </Text>
            )}
            {selectedPlace?.opening_hours && (
              <Text style={{fontSize:16, marginBottom:5}}>Horaires: {selectedPlace.opening_hours}</Text>
            )}
            {selectedPlace?.description && (
              <Text style={{fontSize:16, marginBottom:5}}>Description: {selectedPlace.description}</Text>
            )}
            <Text style={{fontSize:16, marginBottom:5}}>Rank: {selectedPlace?.place_rank}</Text>
            {selectedPlace?.geometry?.location && (
              <Pressable
                onPress={() => {
                  const lat = selectedPlace.geometry.location.lat;
                  const lng = selectedPlace.geometry.location.lng;
                  const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
                  Linking.openURL(url);
                }}
                style={{marginTop:10, backgroundColor:'#007AFF', borderRadius:8, padding:10, alignItems:'center'}}
              >
                <Text style={{color:'#fff', fontSize:16}}>Itinéraire</Text>
              </Pressable>
            )}
            <Pressable onPress={() => setSelectedPlace(null)} style={{marginTop:15, alignSelf:'flex-end'}}>
              <Text style={{color:'#007AFF', fontSize:16}}>Fermer</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  )
}