/* EasyFly mock data — typed, attached to window */
;(() => {
const EF: EFData = {
  AIRPORTS: [
    { code: "CDG", city: "Paris", name: "Charles de Gaulle", country: "France" },
    { code: "NCE", city: "Nice", name: "Côte d'Azur", country: "France" },
    { code: "LYS", city: "Lyon", name: "Saint-Exupéry", country: "France" },
    { code: "MRS", city: "Marseille", name: "Provence", country: "France" },
    { code: "BCN", city: "Barcelone", name: "El Prat", country: "Espagne" },
    { code: "LIS", city: "Lisbonne", name: "Humberto Delgado", country: "Portugal" },
    { code: "FCO", city: "Rome", name: "Fiumicino", country: "Italie" },
    { code: "AMS", city: "Amsterdam", name: "Schiphol", country: "Pays-Bas" },
    { code: "LHR", city: "Londres", name: "Heathrow", country: "Royaume-Uni" },
    { code: "ATH", city: "Athènes", name: "Elefthérios-Venizélos", country: "Grèce" },
    { code: "JFK", city: "New York", name: "John F. Kennedy", country: "États-Unis" },
    { code: "DXB", city: "Dubaï", name: "Dubai Intl", country: "Émirats" },
  ],
  DESTINATIONS: [
    { code: "BCN", city: "Barcelone", country: "Espagne", price: 79, dur: "1h45", hue: 28, wiki: "Barcelona" },
    { code: "LIS", city: "Lisbonne", country: "Portugal", price: 94, dur: "2h35", hue: 198, wiki: "Lisbon" },
    { code: "FCO", city: "Rome", country: "Italie", price: 88, dur: "2h05", hue: 12, wiki: "Rome" },
    { code: "ATH", city: "Athènes", country: "Grèce", price: 132, dur: "3h20", hue: 205, wiki: "Athens" },
    { code: "AMS", city: "Amsterdam", country: "Pays-Bas", price: 69, dur: "1h25", hue: 150, wiki: "Amsterdam" },
    { code: "DXB", city: "Dubaï", country: "Émirats", price: 389, dur: "6h45", hue: 38, wiki: "Dubai" },
  ],
  FLIGHTS: [
    { id: "EF118", dep: "06:35", arr: "08:20", dur: "1h45", stops: 0, plane: "Airbus A320", price: 79,  cabin: "Éco", green: true,  fromT: "Terminal 2F" },
    { id: "EF204", dep: "09:10", arr: "11:05", dur: "1h55", stops: 0, plane: "Airbus A319", price: 96,  cabin: "Éco", green: false, fromT: "Terminal 2E" },
    { id: "EF552", dep: "11:40", arr: "14:55", dur: "3h15", stops: 1, plane: "Airbus A320", price: 64,  cabin: "Éco", green: false, fromT: "Terminal 2F", via: "LYS" },
    { id: "EF330", dep: "13:25", arr: "15:10", dur: "1h45", stops: 0, plane: "Airbus A321", price: 118, cabin: "Premium", green: true, fromT: "Terminal 2E" },
    { id: "EF761", dep: "16:50", arr: "18:35", dur: "1h45", stops: 0, plane: "Airbus A320", price: 102, cabin: "Éco", green: false, fromT: "Terminal 2F" },
    { id: "EF889", dep: "19:15", arr: "22:40", dur: "3h25", stops: 1, plane: "Airbus A319", price: 71,  cabin: "Éco", green: false, fromT: "Terminal 2G", via: "MRS" },
    { id: "EF410", dep: "21:05", arr: "22:50", dur: "1h45", stops: 0, plane: "Airbus A321neo", price: 134, cabin: "Premium", green: true, fromT: "Terminal 2E" },
  ],
  FARES: [
    { id: "light",   name: "Light",    price: 0,  bag: "1 bagage cabine", flex: "Non modifiable", seat: "Siège payant" },
    { id: "classic", name: "Classic",  price: 35, bag: "+ 1 bagage 23 kg", flex: "Modif. payante", seat: "Siège standard inclus" },
    { id: "flex",    name: "Flex",     price: 78, bag: "+ 2 bagages 23 kg", flex: "Modifiable gratuit", seat: "Choix du siège inclus" },
  ],
};

window.EF = EF;
})();
