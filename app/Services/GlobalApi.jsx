// import axios from "axios";

// const BASE_URL = "https://maps.googleapis.com/maps/api/place";
// const API_KEY = "AIzaSyBuN6PuASSsgzjuHZbBwwQorzf17MLKha0";


// const nearByPalce =()=>axios.get(BASE_URL + "/nearbysearch/json?"+
//     "&location=48.8566,2.3522&radius=1500&type=restaurant" + 
//     "&key=" + API_KEY
    
//  );

//  export default{
//     nearByPalce
//  }

//reCUPERATION DU COORDENNES DE LA LOCALISATION STOCKEE POUR L'UTILISER
// import axios from "axios";
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const BASE_URL = "https://maps.googleapis.com/maps/api/place";
// const API_KEY = "AIzaSyBuN6PuASSsgzjuHZbBwwQorzf17MLKha0";

// // Fonction pour récupérer la localisation stockée
// const getStoredLocation = async () => {
//   try {
//     const locationData = await AsyncStorage.getItem('userLocation');
//     return locationData ? JSON.parse(locationData) : null;
//   } catch (error) {
//     console.error("Erreur lors de la récupération de la localisation :", error);
//     return null;
//   }
// };

// // Fonction pour récupérer les places à proximité en utilisant la localisation stockée
// const nearByPlace = async () => {
//   try {
//     const location = await getStoredLocation();
//     if (!location) {
//       throw new Error("Localisation utilisateur introuvable dans le stockage.");
//     }

//     const { latitude, longitude } = location;
//     const response = await axios.get(
//       `${BASE_URL}/nearbysearch/json?location=${latitude},${longitude}&radius=1500&type=restaurant&key=${API_KEY}`
//     );

//     return response.data;
//   } catch (error) {
//     console.error("Erreur lors de la récupération des lieux à proximité :", error);
//     throw error;
//   }
// };

// export default {
//   nearByPlace
// };

import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from "axios";

// URL de l'API Nominatim (OpenStreetMap)
const BASE_URL = "https://nominatim.openstreetmap.org";

// Fonction pour récupérer la localisation stockée
const getStoredLocation = async () => {   
  try {
    const locationData = await AsyncStorage.getItem('userLocation');
    return locationData ? JSON.parse(locationData) : null;
  } catch (error) {
    console.error("Erreur lors de la récupération de la localisation :", error);
    return null;
  }
};

// Fonction pour récupérer les places à proximité avec Nominatim (plusieurs lieux)
const nearByPlace = async (location, category = '') => {
  try {
    if (!location) {
      location = await getStoredLocation();
    }
    if (!location) {
      throw new Error("Localisation utilisateur introuvable dans le stockage.");
    }

    // S'assurer d'avoir les bons champs
    const coords = location.coords || location;
    const latitude = Number(coords.latitude);
    const longitude = Number(coords.longitude);
    // left,top,right,bottom = lonMin,latMax,lonMax,latMin
    const delta = 0.05; // élargir la zone
    const left = longitude - delta;
    const top = latitude + delta;
    const right = longitude + delta;
    const bottom = latitude - delta;
    let url = `${BASE_URL}/search?format=json&addressdetails=1&extratags=1&limit=20&bounded=1&viewbox=${left},${top},${right},${bottom}`;
    if (category) {
      url += `&q=${encodeURIComponent(category)}`;
    }
    url += `&lat=${latitude}&lon=${longitude}`;

    console.log('Nominatim URL:', url);

    let response;
    try {
      response = await axios.get(url, {
        headers: {
          'User-Agent': 'TestLocSIGApp/1.0 (rollandsiuol@gmail.com)'
        }
      });
    } catch (error) {
      // Si erreur 400, on réessaie sans bounded=1
      if (error.response && error.response.status === 400) {
        let url2 = url.replace('&bounded=1', '');
        console.log('Nominatim URL (sans bounded):', url2);
        response = await axios.get(url2, {
          headers: {
            'User-Agent': 'TestLocSIGApp/1.0 (rollandsiuol@gmail.com)'
          }
        });
      } else {
        throw error;
      }
    }

    // On mappe les résultats pour uniformiser le format
    const places = response.data.map(item => ({
      name: item.display_name?.split(',')[0] || 'Lieu Inconnu',
      type: item.type || 'Type Inconnu',
      address: item.address || {},
      place_rank: item.place_rank || 0,
      geometry: {
        location: {
          lat: parseFloat(item.lat),
          lng: parseFloat(item.lon)
        }
      }
    }));

    return places;
    } catch (error) {
    if (error.response && error.response.status === 400) {
      throw new Error("Aucun lieu trouvé dans cette zone. Essayez d'élargir la recherche ou de changer de position.");
    }
    console.error("Erreur lors de la récupération des lieux à proximité :", error);
    throw error;
  }
};

export default {
  nearByPlace
};
