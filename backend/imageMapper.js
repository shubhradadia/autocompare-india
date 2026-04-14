const fs = require('fs');
const path = require('path');

const imagesDir = path.join(__dirname, 'public', 'images', 'cars');

// Car name to filename mappings
const carFilenames = {
  'Swift': 'swift',
  'Hyundai i20': 'hyundai-i20',
  'Tata Nexon': 'tata-nexon',
  'Mahindra XUV500': 'mahindra-xuv500',
  'Honda City': 'honda-city',
  'Kia Seltos': 'kia-seltos',
  'Toyota Fortuner': 'toyota-fortuner',
  'Tata Altroz': 'tata-altroz',
  'Hyundai Creta': 'hyundai-creta',
  'Maruti Wagon R': 'maruti-wagon-r',
  'Toyota Fortuner GR Sport': 'toyota-fortuner-gr',
  'Skoda Slavia': 'skoda-slavia',
  'Volkswagen Vento': 'volkswagen-vento',
  'Mahindra Bolero': 'mahindra-bolero',
  'Citroen C3': 'citroen-c3',
  'Renault Kwid': 'renault-kwid',
  'Jeep Compass': 'jeep-compass',
  'BMW 3 Series': 'bmw-3-series',
  'Mercedes-Benz C-Class': 'mercedes-c-class',
  'Audi A4': 'audi-a4',
  'Lamborghini Huracán': 'lamborghini-hurican',
  'Ferrari F8 Tributo': 'ferrari-f8',
  'Maruti Swift Automatic': 'swift',
  'Hyundai Venue': 'hyundai-venue',
  'Tata Harrier': 'tata-harrier',
  'MG Astor': 'mg-astor',
  'Renault Triber': 'renault-triber',
  'Force Gurkha': 'force-gurkha',
  'BYD Qin DM-i': 'hyundai-qin',
  'BMW M440i xDrive': 'bmw-m440i',
  'Tata Punch': 'tata-punch',
  'Mahindra Thar': 'mahindra-thar',
  'Maruti Ertiga': 'maruti-ertiga',
  'Hyundai Tucson': 'hyundai-tucson',
  'Honda BR-V': 'honda-brv',
  'Kia EV6': 'kia-ev6',
  'Skoda Superb': 'skoda-superb',
  'Volkswagen Polo': 'volkswagen-polo',
  'Citroen C5 Aircross': 'citroen-c5',
  'Renault Duster': 'renault-duster',
  'MG Hector': 'mg-hector',
  'Toyota Innova Crysta': 'toyota-innova',
  'Nissan Magnite': 'renault-magnite',
  'Hyundai Kona Electric': 'hyundai-kona',
  'Maruti Alto': 'maruti-alto',
  'Tata Safari': 'tata-safari',
  'BMW M440i SUV': 'bmw-m440i-suv',
  'Honda Accord': 'honda-accord',
  'Hyundai i10': 'hyundai-i10',
  'Toyota Fortuner Legender': 'toyota-fortuner-legender',
  'MG ZS EV': 'mg-zs-ev',
  'Mahindra Scorpio Classic': 'mahindra-scorpio',
  'Kia Carnival': 'kia-carnival',
  'Skoda Octavia': 'skoda-octavia',
  'BMW X3': 'bmw-x3',
  'Maruti Baleno': 'maruti-baleno',
  'Hyundai Grand i10 Nios': 'hyundai-grand-i10',
};

/**
 * Find image file for a car
 * Prefers JPG over SVG
 */
function getCarImagePath(carName) {
  const baseFilename = carFilenames[carName];
  if (!baseFilename) return '/images/cars/car-placeholder.svg';

  // Check JPG first, then SVG
  const jpgPath = path.join(imagesDir, `${baseFilename}.jpg`);
  const svgPath = path.join(imagesDir, `${baseFilename}.svg`);

  if (fs.existsSync(jpgPath)) {
    return `/images/cars/${baseFilename}.jpg`;
  } else if (fs.existsSync(svgPath)) {
    return `/images/cars/${baseFilename}.svg`;
  } else {
    // Fallback to SVG even if doesn't exist
    return `/images/cars/${baseFilename}.svg`;
  }
}

/**
 * Get all available images
 */
function getAllImageStats() {
  let jpgCount = 0;
  let svgCount = 0;

  for (const carName in carFilenames) {
    const imagePath = getCarImagePath(carName);
    if (imagePath.includes('.jpg')) jpgCount++;
    if (imagePath.includes('.svg')) svgCount++;
  }

  return { jpgCount, svgCount };
}

module.exports = { getCarImagePath, getAllImageStats };
