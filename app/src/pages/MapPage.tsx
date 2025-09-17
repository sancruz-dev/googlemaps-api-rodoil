import mplIcon from '../assets/img/mpl-icon.png'
import { 
  GoogleMap, 
  useJsApiLoader, 
  Marker,
  DistanceMatrixService
} from '@react-google-maps/api';

export function MapPage () {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: "AIzaSyBwcNRu5PludaNNQW3dISHlQQci7itXNPs"
  })

  const iconBase = 'https://maps.google.com/mapfiles/kml/shapes/';
  const icons = {
    mpl: {
      icon: iconBase + 'parking_lot_maps.png'
    },
    parking: {
      icon: iconBase + 'parking_lot_maps.png'
    },
    library: {
      icon: iconBase + 'library_maps.png'
    },
    info: {
      icon: iconBase + 'info-i_maps.png'
    }
  };

  
  const positions = {
    main: {lat: -23.6067200, lng: -46.6938000},
    parking: {lat: -23.6057200, lng: -46.6935000},
    library: {lat: -23.603200, lng: -46.6930000},
    curious: {lat: -23.6088200, lng: -46.6930000}
  }

  const features = [
    {
      position: positions.main,
      icon: mplIcon,
      text: "MPL CORPORATE SOFTWARE"
    },
    {
      position: positions.curious,
      icon: icons.info.icon,
      text: "Curiosidade"
    },
    {
      position: positions.parking,
      icon: icons.parking.icon,
      text: "Estacionamento"
    },
    {
      position: positions.library,
      icon: icons.library.icon,
      text: "Biblioteca"
    },
  ];

  const origin1 = positions.main;
  const destinationA = positions.parking;
  const destinationB = positions.library;

  return <div>
    {
      isLoaded ? (
        <GoogleMap
          mapContainerStyle={{width: '800px', height: '800px'}}
          center={positions.main}
          zoom={17}
        >
          {features.map((i, key) => {
            return (
              <Marker 
                position={i.position} 
                icon={i.icon}
                key={key}
                options={{
                  label: {
                    text: `${i.text}`,
                    className: 'mb-60 font-bold bg-emerald-400 p-2 rounded',
                  }
                }}
              />
            )
          })}

        </GoogleMap>
    ) : <></>
    }
  </div>
}