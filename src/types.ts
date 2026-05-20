export interface LatLng {
  lat: number;
  lng: number;
}

export interface TransitHub {
  id: string;
  name: string;
  description: string;
  coords: LatLng;
}

export interface CandongueiroRoute {
  id: string;
  from: string;
  to: string;
  price: number; // in Kwanza (AOA)
  duration: number; // in minutes
  stops: string[];
  color: string;
  signalsNeeded: string[];
}

export interface ActiveVehicle {
  id: string;
  registration: string;
  driverName: string;
  routeId: string;
  routeName: string;
  currentStopIndex: number;
  capacity: number; // e.g. 15
  occupiedSeats: number;
  speed: number; // km/h
  status: 'active' | 'full' | 'maintenance';
  progress: number; // percentage along the route
  coords: LatLng;
}

export interface HandSignal {
  id: string;
  name: string;
  destination: string;
  gesture: string;
  iconSvg: string;
  description: string;
  slangPhrase: string;
  slangTranslation: string;
}

export interface Transaction {
  id: string;
  type: 'payment' | 'deposit';
  amount: number;
  title: string;
  subtitle: string;
  timestamp: string;
  status: 'completed' | 'pending' | 'failed';
  busReg?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}
