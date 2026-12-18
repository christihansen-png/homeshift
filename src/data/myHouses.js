import { myFurniture } from "./myFurniture.js";

export const myHouses = [
  {
    id: "house1",
    address: "123 Test st",
    name: "christi house",
    beds: 3,
    baths: 2,
    rooms: [
      {
        id: "room1",
        name: "living room",
        width: 129,
        length: 169,
        items: [
          { id: "window1", type: "window", wall: 2, start: 20, width: 35.4 },
          { id: "window2", type: "window", wall: 2, start: 90, width: 35.4 },
          { id: "door", type: "door", wall: 4, start: 2, width: 34 },
          { id: "closet2", type: "closet", wall: 4, start: 60, width: 51.4 },
        ],
        furniture: myFurniture,
      },
    ],
  },
];
