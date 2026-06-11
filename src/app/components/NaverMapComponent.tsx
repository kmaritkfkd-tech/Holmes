import { useEffect, useRef } from "react";
import { MOCK_PROPERTIES } from "../data";

const NAVER_CLIENT_ID = "YOUR_CLIENT_ID_HERE";

// Declare global types for Naver Map API to prevent TS errors
declare global {
  interface Window {
    naver: any;
  }
}

export function NaverMapComponent() {
  const mapElement = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);

  useEffect(() => {
    // We load the script manually instead of using the react-naver-maps package 
    // because its latest version causes a SyntaxError with React 18 (missing 'preconnect' export).
    const initMap = () => {
      if (!mapElement.current || !window.naver || !window.naver.maps) return;

      const defaultCenter = new window.naver.maps.LatLng(37.5666, 126.9784);
      
      mapInstance.current = new window.naver.maps.Map(mapElement.current, {
        center: defaultCenter,
        zoom: 13,
      });

      // Add markers for mock properties
      MOCK_PROPERTIES.forEach((prop) => {
        const offsetLat = (parseInt(prop.id) || 1) * 0.005;
        const offsetLng = (parseInt(prop.id) || 1) * 0.005;
        
        new window.naver.maps.Marker({
          position: new window.naver.maps.LatLng(
            defaultCenter.lat() + offsetLat, 
            defaultCenter.lng() - offsetLng
          ),
          map: mapInstance.current,
          title: prop.title
        });
      });
    };

    if (!document.getElementById("naver-map-script")) {
      const script = document.createElement("script");
      script.id = "naver-map-script";
      script.src = `https://openapi.map.naver.com/openapi/v3/maps.js?ncpClientId=${NAVER_CLIENT_ID}`;
      script.async = true;
      script.onload = initMap;
      document.head.appendChild(script);
    } else {
      // Script already loaded
      initMap();
    }
  }, []);

  return <div ref={mapElement} style={{ width: "100%", height: "100%" }} />;
}
