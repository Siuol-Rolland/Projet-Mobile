import { Share } from "react-native"

const SharePlace=(place)=>{
    Share.share({
        title: 'Partager un lieu',
        message: 'Business Name: ' + place.name + '\n' + "Adresss: " + place.address?.road 
    })
}

export default {
    SharePlace
}