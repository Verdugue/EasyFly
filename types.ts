/* EasyFly — shared domain types (erased at runtime by Babel) */

interface Airport {
  code: string;
  city: string;
  name: string;
  country: string;
}

interface Destination {
  code: string;
  city: string;
  country: string;
  price: number;
  dur: string;
  hue: number;
  wiki?: string;
}

interface Flight {
  id: string;
  dep: string;
  arr: string;
  dur: string;
  stops: number;
  plane: string;
  price: number;
  cabin: string;
  green: boolean;
  fromT: string;
  via?: string;
}

interface Fare {
  id: string;
  name: string;
  price: number;
  bag: string;
  flex: string;
  seat: string;
}

type TripType = "round" | "oneway" | "multi";
type ScreenName = "home" | "results" | "seats" | "payment" | "confirm";

interface SearchState {
  trip: TripType;
  from: string;
  to: string;
  dDate: string;
  rDate: string;
  pax: number;
  cabin: string;
}

interface BookingState {
  flight: Flight | null;
  fare: Fare | null;
  seats: string[];
}

interface EFData {
  AIRPORTS: Airport[];
  DESTINATIONS: Destination[];
  FLIGHTS: Flight[];
  FARES: Fare[];
}

/* augment window so window.EF / window.Ic etc. are typed */
interface Window {
  EF: EFData;
  Ic: Record<string, (props: any) => any>;
  [key: string]: any;
}

type SetState<T> = (updater: T | ((prev: T) => T)) => void;
