const BMW_MODELS = [
  {
    id: 1,
    name: "3 Series",
    series: "3 Series",
    category: "Sedan",
    basePrice: 43900,
    description: "The benchmark. The 3 Series defines what a sports sedan should be — precise, dynamic, and effortlessly elegant. A legacy of driving perfection.",
    specs: {
      engine: "2.0L TwinPower Turbo",
      horsepower: 255,
      torque: 295,
      acceleration: 5.6,
      topSpeed: 250,
      drivetrain: "RWD",
      transmission: "8-speed Steptronic",
      fuelType: "Petrol"
    },
    imageUrls: ["/assets/generated/bmw-3series.dim_800x500.jpg"],
    isElectric: false,
    isMPerformance: false,
    colors: [
      {
        id: 101,
        modelId: 1,
        name: "Alpine White",
        hexCode: "#F0F0F0",
        imageUrl: "/assets/generated/bmw-3series.dim_800x500.jpg"
      },
      {
        id: 102,
        modelId: 1,
        name: "Black Sapphire",
        hexCode: "#1A1A2E",
        imageUrl: "/assets/generated/bmw-3series.dim_800x500.jpg"
      },
      {
        id: 103,
        modelId: 1,
        name: "Portimao Blue",
        hexCode: "#1C3A6B",
        imageUrl: "/assets/generated/bmw-3series.dim_800x500.jpg"
      },
      {
        id: 104,
        modelId: 1,
        name: "Sophisto Grey",
        hexCode: "#5A5A6B",
        imageUrl: "/assets/generated/bmw-3series.dim_800x500.jpg"
      },
      {
        id: 105,
        modelId: 1,
        name: "Phytonic Blue",
        hexCode: "#2E5E8E",
        imageUrl: "/assets/generated/bmw-3series.dim_800x500.jpg"
      },
      {
        id: 106,
        modelId: 1,
        name: "Sunset Orange",
        hexCode: "#C0441A",
        imageUrl: "/assets/generated/bmw-3series.dim_800x500.jpg"
      }
    ],
    trims: [
      {
        id: 1001,
        modelId: 1,
        name: "Sport Line",
        description: "Sporty exterior accents with M aerodynamics",
        priceModifier: 0,
        features: [
          "M Sport steering wheel",
          "Sport seats",
          '18" alloys',
          "LED headlights"
        ]
      },
      {
        id: 1002,
        modelId: 1,
        name: "M Sport",
        description: "Athletic elegance with M-enhanced performance",
        priceModifier: 4500,
        features: [
          "M Sport body kit",
          "M Sport suspension",
          '19" M alloys',
          "Harman Kardon audio",
          "Ambient lighting"
        ]
      },
      {
        id: 1003,
        modelId: 1,
        name: "M Sport Pro",
        description: "The pinnacle of 3 Series performance",
        priceModifier: 9e3,
        features: [
          "M Adaptive suspension",
          "Variable sport steering",
          '20" M alloys',
          "BMW Live Cockpit Pro",
          "Head-Up Display",
          "Parking Assistant Pro"
        ]
      }
    ]
  },
  {
    id: 2,
    name: "5 Series",
    series: "5 Series",
    category: "Executive Sedan",
    basePrice: 57900,
    description: "Executive presence redefined. The 5 Series blends cutting-edge technology with business-class comfort — a statement of success on every road.",
    specs: {
      engine: "3.0L TwinPower Turbo",
      horsepower: 335,
      torque: 450,
      acceleration: 4.6,
      topSpeed: 250,
      drivetrain: "xDrive AWD",
      transmission: "8-speed Steptronic",
      fuelType: "Petrol"
    },
    imageUrls: ["/assets/generated/bmw-5series.dim_800x500.jpg"],
    isElectric: false,
    isMPerformance: false,
    colors: [
      {
        id: 201,
        modelId: 2,
        name: "Alpine White",
        hexCode: "#F0F0F0",
        imageUrl: "/assets/generated/bmw-5series.dim_800x500.jpg"
      },
      {
        id: 202,
        modelId: 2,
        name: "Black Sapphire",
        hexCode: "#1A1A2E",
        imageUrl: "/assets/generated/bmw-5series.dim_800x500.jpg"
      },
      {
        id: 203,
        modelId: 2,
        name: "Phytonic Blue",
        hexCode: "#2E5E8E",
        imageUrl: "/assets/generated/bmw-5series.dim_800x500.jpg"
      },
      {
        id: 204,
        modelId: 2,
        name: "Carbon Black",
        hexCode: "#2B2B2B",
        imageUrl: "/assets/generated/bmw-5series.dim_800x500.jpg"
      },
      {
        id: 205,
        modelId: 2,
        name: "Manhattan Green",
        hexCode: "#2C4A2E",
        imageUrl: "/assets/generated/bmw-5series.dim_800x500.jpg"
      },
      {
        id: 206,
        modelId: 2,
        name: "Frozen Pure Grey",
        hexCode: "#8A8A8A",
        imageUrl: "/assets/generated/bmw-5series.dim_800x500.jpg"
      }
    ],
    trims: [
      {
        id: 2001,
        modelId: 2,
        name: "Luxury Line",
        description: "Refined elegance with premium materials",
        priceModifier: 0,
        features: [
          "Dakota leather",
          "Luxury ambient lighting",
          '19" alloys',
          "Panoramic roof"
        ]
      },
      {
        id: 2002,
        modelId: 2,
        name: "M Sport",
        description: "Athletic character with executive sophistication",
        priceModifier: 5500,
        features: [
          "M Sport body kit",
          "M Sport seats",
          '20" M alloys',
          "Bowers & Wilkins audio",
          "Driving Assistant Pro"
        ]
      },
      {
        id: 2003,
        modelId: 2,
        name: "M Sport xDrive",
        description: "All-weather performance with M refinement",
        priceModifier: 11e3,
        features: [
          "xDrive AWD",
          "M Adaptive suspension",
          "Sport Plus seats",
          '21" M alloys',
          "BMW Gesture Control",
          "Remote Software Upgrade"
        ]
      }
    ]
  },
  {
    id: 3,
    name: "X3",
    series: "X Series",
    category: "Sports Activity Vehicle",
    basePrice: 48900,
    description: "Versatility meets precision. The X3 commands every terrain with athletic confidence — the quintessential Sports Activity Vehicle for modern explorers.",
    specs: {
      engine: "2.0L TwinPower Turbo",
      horsepower: 248,
      torque: 350,
      acceleration: 6,
      topSpeed: 235,
      drivetrain: "xDrive AWD",
      transmission: "8-speed Steptronic",
      fuelType: "Petrol"
    },
    imageUrls: ["/assets/generated/bmw-x3.dim_800x500.jpg"],
    isElectric: false,
    isMPerformance: false,
    colors: [
      {
        id: 301,
        modelId: 3,
        name: "Alpine White",
        hexCode: "#F0F0F0",
        imageUrl: "/assets/generated/bmw-x3.dim_800x500.jpg"
      },
      {
        id: 302,
        modelId: 3,
        name: "Black Sapphire",
        hexCode: "#1A1A2E",
        imageUrl: "/assets/generated/bmw-x3.dim_800x500.jpg"
      },
      {
        id: 303,
        modelId: 3,
        name: "Phytonic Blue",
        hexCode: "#2E5E8E",
        imageUrl: "/assets/generated/bmw-x3.dim_800x500.jpg"
      },
      {
        id: 304,
        modelId: 3,
        name: "Mineral White",
        hexCode: "#E8E8E8",
        imageUrl: "/assets/generated/bmw-x3.dim_800x500.jpg"
      },
      {
        id: 305,
        modelId: 3,
        name: "Xpanse Green",
        hexCode: "#3D5C3A",
        imageUrl: "/assets/generated/bmw-x3.dim_800x500.jpg"
      },
      {
        id: 306,
        modelId: 3,
        name: "Skyscraper Grey",
        hexCode: "#6B6B7A",
        imageUrl: "/assets/generated/bmw-x3.dim_800x500.jpg"
      }
    ],
    trims: [
      {
        id: 3001,
        modelId: 3,
        name: "sDrive20i",
        description: "Dynamic performance with rear-wheel drive",
        priceModifier: 0,
        features: [
          '18" alloys',
          "Sport seats",
          "LED headlights",
          "Rear Park Distance"
        ]
      },
      {
        id: 3002,
        modelId: 3,
        name: "xDrive20i",
        description: "All-weather confidence with xDrive",
        priceModifier: 3e3,
        features: [
          "xDrive AWD",
          '19" alloys',
          "Heated seats",
          "BMW Live Cockpit Plus"
        ]
      },
      {
        id: 3003,
        modelId: 3,
        name: "M Sport xDrive30i",
        description: "M-tuned performance for the adventurous",
        priceModifier: 7500,
        features: [
          "M Sport body kit",
          '20" M alloys',
          "M Adaptive suspension",
          "Panoramic sunroof",
          "Harman Kardon audio"
        ]
      }
    ]
  },
  {
    id: 4,
    name: "X5",
    series: "X Series",
    category: "Sports Activity Vehicle",
    basePrice: 71900,
    description: "Dominant presence, supreme comfort. The X5 pioneers the SAV concept — combining legendary off-road capability with first-class interior luxury.",
    specs: {
      engine: "3.0L TwinPower Turbo",
      horsepower: 335,
      torque: 450,
      acceleration: 5.5,
      topSpeed: 250,
      drivetrain: "xDrive AWD",
      transmission: "8-speed Steptronic",
      fuelType: "Petrol"
    },
    imageUrls: ["/assets/generated/bmw-x5.dim_800x500.jpg"],
    isElectric: false,
    isMPerformance: false,
    colors: [
      {
        id: 401,
        modelId: 4,
        name: "Black Sapphire",
        hexCode: "#1A1A2E",
        imageUrl: "/assets/generated/bmw-x5.dim_800x500.jpg"
      },
      {
        id: 402,
        modelId: 4,
        name: "Alpine White",
        hexCode: "#F0F0F0",
        imageUrl: "/assets/generated/bmw-x5.dim_800x500.jpg"
      },
      {
        id: 403,
        modelId: 4,
        name: "Sophisto Grey",
        hexCode: "#5A5A6B",
        imageUrl: "/assets/generated/bmw-x5.dim_800x500.jpg"
      },
      {
        id: 404,
        modelId: 4,
        name: "Sparkling Copper",
        hexCode: "#8B4513",
        imageUrl: "/assets/generated/bmw-x5.dim_800x500.jpg"
      },
      {
        id: 405,
        modelId: 4,
        name: "Dravit Grey",
        hexCode: "#4A4A56",
        imageUrl: "/assets/generated/bmw-x5.dim_800x500.jpg"
      },
      {
        id: 406,
        modelId: 4,
        name: "Tanzanite Blue",
        hexCode: "#1C3A6B",
        imageUrl: "/assets/generated/bmw-x5.dim_800x500.jpg"
      }
    ],
    trims: [
      {
        id: 4001,
        modelId: 4,
        name: "xLine",
        description: "Elevated commanding presence",
        priceModifier: 0,
        features: [
          '20" alloys',
          "xLine exterior",
          "Panoramic sunroof",
          "Heated front seats"
        ]
      },
      {
        id: 4002,
        modelId: 4,
        name: "M Sport",
        description: "Assertive styling with M performance DNA",
        priceModifier: 7e3,
        features: [
          "M Sport body kit",
          '21" M alloys',
          "M Sport seats",
          "Bowers & Wilkins Diamond audio"
        ]
      },
      {
        id: 4003,
        modelId: 4,
        name: "M Sport Pro",
        description: "Flagship X5 with maximum capability",
        priceModifier: 14e3,
        features: [
          "Professional Driver Package",
          '22" M alloys',
          "Sky Lounge panoramic roof",
          "BMW Theatre Screen",
          "Head-Up Display"
        ]
      }
    ]
  },
  {
    id: 5,
    name: "M3 Competition",
    series: "M Series",
    category: "High-Performance Sedan",
    basePrice: 98900,
    description: "Born on the track. Refined for the road. The M3 Competition is the ultimate expression of BMW M performance — uncompromising, exhilarating, iconic.",
    specs: {
      engine: "3.0L M TwinPower Turbo S58",
      horsepower: 510,
      torque: 650,
      acceleration: 3.5,
      topSpeed: 290,
      drivetrain: "M xDrive AWD",
      transmission: "8-speed M Steptronic",
      fuelType: "Petrol"
    },
    imageUrls: ["/assets/generated/bmw-m3.dim_800x500.jpg"],
    isElectric: false,
    isMPerformance: true,
    colors: [
      {
        id: 501,
        modelId: 5,
        name: "Isle of Man Green",
        hexCode: "#2D5016",
        imageUrl: "/assets/generated/bmw-m3.dim_800x500.jpg"
      },
      {
        id: 502,
        modelId: 5,
        name: "Frozen Portimao Blue",
        hexCode: "#1C3A6B",
        imageUrl: "/assets/generated/bmw-m3.dim_800x500.jpg"
      },
      {
        id: 503,
        modelId: 5,
        name: "Sao Paulo Yellow",
        hexCode: "#E8C000",
        imageUrl: "/assets/generated/bmw-m3.dim_800x500.jpg"
      },
      {
        id: 504,
        modelId: 5,
        name: "Black Sapphire",
        hexCode: "#1A1A2E",
        imageUrl: "/assets/generated/bmw-m3.dim_800x500.jpg"
      },
      {
        id: 505,
        modelId: 5,
        name: "Frozen Dark Silver",
        hexCode: "#6B6B6B",
        imageUrl: "/assets/generated/bmw-m3.dim_800x500.jpg"
      },
      {
        id: 506,
        modelId: 5,
        name: "Toronto Red",
        hexCode: "#8B1A1A",
        imageUrl: "/assets/generated/bmw-m3.dim_800x500.jpg"
      }
    ],
    trims: [
      {
        id: 5001,
        modelId: 5,
        name: "M3 Competition",
        description: "Track-bred performance in daily form",
        priceModifier: 0,
        features: [
          "510 hp S58 engine",
          "M xDrive",
          '19"/20" M alloys',
          "M Carbon seats",
          "M Compound brakes"
        ]
      },
      {
        id: 5002,
        modelId: 5,
        name: "M3 Competition xDrive",
        description: "All-weather M performance at its peak",
        priceModifier: 5e3,
        features: [
          "xDrive AWD",
          "M Traction Control",
          '20"/21" M alloys',
          "M Carbon ceramic brakes option"
        ]
      },
      {
        id: 5003,
        modelId: 5,
        name: "M3 CS",
        description: "Circuit-proven street car — the ultimate M3",
        priceModifier: 22e3,
        features: [
          "543 hp output",
          "Carbon fiber hood/trunk",
          "Clubsport chassis",
          "Ceramic brakes",
          "Bucket seats"
        ]
      }
    ]
  },
  {
    id: 6,
    name: "M5 Competition",
    series: "M Series",
    category: "High-Performance Executive",
    basePrice: 142900,
    description: "The super sedan benchmark. The M5 Competition fuses executive luxury with supercar-rivalling performance — 617 horsepower of pure engineering audacity.",
    specs: {
      engine: "4.4L M TwinPower Turbo V8 S63",
      horsepower: 617,
      torque: 750,
      acceleration: 3.3,
      topSpeed: 305,
      drivetrain: "M xDrive AWD",
      transmission: "8-speed M Steptronic",
      fuelType: "Petrol"
    },
    imageUrls: ["/assets/generated/bmw-m5.dim_800x500.jpg"],
    isElectric: false,
    isMPerformance: true,
    colors: [
      {
        id: 601,
        modelId: 6,
        name: "Frozen Dark Silver",
        hexCode: "#6B6B6B",
        imageUrl: "/assets/generated/bmw-m5.dim_800x500.jpg"
      },
      {
        id: 602,
        modelId: 6,
        name: "Black Sapphire",
        hexCode: "#1A1A2E",
        imageUrl: "/assets/generated/bmw-m5.dim_800x500.jpg"
      },
      {
        id: 603,
        modelId: 6,
        name: "Marina Bay Blue",
        hexCode: "#1C5E8A",
        imageUrl: "/assets/generated/bmw-m5.dim_800x500.jpg"
      },
      {
        id: 604,
        modelId: 6,
        name: "Dravit Grey",
        hexCode: "#4A4A56",
        imageUrl: "/assets/generated/bmw-m5.dim_800x500.jpg"
      },
      {
        id: 605,
        modelId: 6,
        name: "Frozen Arctic White",
        hexCode: "#E8E8E8",
        imageUrl: "/assets/generated/bmw-m5.dim_800x500.jpg"
      },
      {
        id: 606,
        modelId: 6,
        name: "Tanzanite Blue",
        hexCode: "#1A3060",
        imageUrl: "/assets/generated/bmw-m5.dim_800x500.jpg"
      }
    ],
    trims: [
      {
        id: 6001,
        modelId: 6,
        name: "M5 Competition",
        description: "617 hp of executive fury",
        priceModifier: 0,
        features: [
          "617 hp V8",
          "M xDrive",
          '20"/21" M alloys',
          "M Sport seats",
          "M Carbon ceramic brakes"
        ]
      },
      {
        id: 6002,
        modelId: 6,
        name: "M5 Competition xDrive",
        description: "Unmatched all-weather supercar performance",
        priceModifier: 6e3,
        features: [
          "xDrive Plus",
          "M Track mode",
          '21"/22" alloys',
          "Bowers & Wilkins Diamond audio"
        ]
      },
      {
        id: 6003,
        modelId: 6,
        name: "M5 CS",
        description: "The most powerful M5 ever built",
        priceModifier: 35e3,
        features: [
          "635 hp output",
          "Carbon fiber package",
          "Lightweight titanium exhaust",
          "M Carbon bucket seats"
        ]
      }
    ]
  },
  {
    id: 7,
    name: "iX xDrive50",
    series: "i Series",
    category: "Electric SAV",
    basePrice: 87900,
    description: "The future of driving. The BMW iX redefines electric mobility — a flagship SAV that pioneers new technologies with breathtaking range and sustainable luxury.",
    specs: {
      engine: "Dual Electric Motor",
      horsepower: 516,
      torque: 765,
      acceleration: 4.6,
      topSpeed: 200,
      drivetrain: "iDrive AWD",
      transmission: "Single-speed automatic",
      fuelType: "Electric",
      range: 630
    },
    imageUrls: ["/assets/generated/bmw-ix.dim_800x500.jpg"],
    isElectric: true,
    isMPerformance: false,
    colors: [
      {
        id: 701,
        modelId: 7,
        name: "Frozen Cashmere Silver",
        hexCode: "#C8C8C0",
        imageUrl: "/assets/generated/bmw-ix.dim_800x500.jpg"
      },
      {
        id: 702,
        modelId: 7,
        name: "Black Sapphire",
        hexCode: "#1A1A2E",
        imageUrl: "/assets/generated/bmw-ix.dim_800x500.jpg"
      },
      {
        id: 703,
        modelId: 7,
        name: "Skyscraper Grey",
        hexCode: "#6B6B7A",
        imageUrl: "/assets/generated/bmw-ix.dim_800x500.jpg"
      },
      {
        id: 704,
        modelId: 7,
        name: "Mineral White",
        hexCode: "#E8E8E8",
        imageUrl: "/assets/generated/bmw-ix.dim_800x500.jpg"
      },
      {
        id: 705,
        modelId: 7,
        name: "Phytonic Blue",
        hexCode: "#2E5E8E",
        imageUrl: "/assets/generated/bmw-ix.dim_800x500.jpg"
      },
      {
        id: 706,
        modelId: 7,
        name: "Cape York Green",
        hexCode: "#3D6B4A",
        imageUrl: "/assets/generated/bmw-ix.dim_800x500.jpg"
      }
    ],
    trims: [
      {
        id: 7001,
        modelId: 7,
        name: "xDrive40",
        description: "Pure electric SUV excellence",
        priceModifier: 0,
        features: [
          "Up to 425 km range",
          '20" aerodynamic wheels',
          "Panoramic glass roof",
          "Heated seats"
        ]
      },
      {
        id: 7002,
        modelId: 7,
        name: "xDrive50",
        description: "Extended range with maximum performance",
        priceModifier: 12e3,
        features: [
          "Up to 630 km range",
          "516 hp",
          '21" wheels',
          "Bowers & Wilkins Diamond audio",
          "BMW Assist"
        ]
      },
      {
        id: 7003,
        modelId: 7,
        name: "M60",
        description: "M Performance electrified — ultimate iX",
        priceModifier: 25e3,
        features: [
          "619 hp",
          "0-100 in 3.8s",
          '22" M alloys',
          "Full carbon package",
          "Sky Lounge roof"
        ]
      }
    ]
  },
  {
    id: 8,
    name: "i4 M50",
    series: "i Series",
    category: "Electric Gran Coupe",
    basePrice: 75900,
    description: "Electrifying performance in a gran coupe body. The BMW i4 M50 proves electric driving and M performance are not just compatible — they are extraordinary.",
    specs: {
      engine: "Dual Electric Motor",
      horsepower: 544,
      torque: 795,
      acceleration: 3.9,
      topSpeed: 225,
      drivetrain: "iDrive AWD",
      transmission: "Single-speed automatic",
      fuelType: "Electric",
      range: 510
    },
    imageUrls: ["/assets/generated/bmw-i4.dim_800x500.jpg"],
    isElectric: true,
    isMPerformance: true,
    colors: [
      {
        id: 801,
        modelId: 8,
        name: "Portimao Blue",
        hexCode: "#1C3A6B",
        imageUrl: "/assets/generated/bmw-i4.dim_800x500.jpg"
      },
      {
        id: 802,
        modelId: 8,
        name: "Black Sapphire",
        hexCode: "#1A1A2E",
        imageUrl: "/assets/generated/bmw-i4.dim_800x500.jpg"
      },
      {
        id: 803,
        modelId: 8,
        name: "Brooklyn Grey",
        hexCode: "#7A7A8A",
        imageUrl: "/assets/generated/bmw-i4.dim_800x500.jpg"
      },
      {
        id: 804,
        modelId: 8,
        name: "Frozen Dark Silver",
        hexCode: "#6B6B6B",
        imageUrl: "/assets/generated/bmw-i4.dim_800x500.jpg"
      },
      {
        id: 805,
        modelId: 8,
        name: "Mineral White",
        hexCode: "#E8E8E8",
        imageUrl: "/assets/generated/bmw-i4.dim_800x500.jpg"
      },
      {
        id: 806,
        modelId: 8,
        name: "Zanzibar Blue",
        hexCode: "#1A4A7A",
        imageUrl: "/assets/generated/bmw-i4.dim_800x500.jpg"
      }
    ],
    trims: [
      {
        id: 8001,
        modelId: 8,
        name: "eDrive40",
        description: "RWD efficiency with outstanding range",
        priceModifier: 0,
        features: [
          "340 hp",
          "Up to 590 km range",
          '19" aero wheels',
          "BMW Curved Display"
        ]
      },
      {
        id: 8002,
        modelId: 8,
        name: "eDrive40 M Sport",
        description: "M Sport styling meets EV efficiency",
        priceModifier: 5500,
        features: [
          "M Sport body kit",
          '20" M alloys',
          "M Sport seats",
          "Harman Kardon audio"
        ]
      },
      {
        id: 8003,
        modelId: 8,
        name: "M50 xDrive",
        description: "The ultimate electric M gran coupe",
        priceModifier: 15e3,
        features: [
          "544 hp",
          "0-100 in 3.9s",
          '20"/21" M alloys',
          "M Adaptive suspension",
          "M Carbon brakes"
        ]
      }
    ]
  }
];
function getModelById(id) {
  return BMW_MODELS.find((m) => m.id === id);
}
export {
  BMW_MODELS as B,
  getModelById as g
};
