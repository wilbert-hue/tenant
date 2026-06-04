const fs = require('fs');
const path = require('path');

// Years: 2021-2033
const years = [2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033];

// Turkey-only geography
const regions = {
  "Turkey": []
};

// Utility billing software segment definitions with market share splits
const segmentTypes = {
  "By Billing Coverage": {
    "Single Utility Billing Software": 0.38,
    "Multi Utility Billing Software": 0.42,
    "Common Area Utility Cost Allocation Software": 0.20
  },
  "By Utility Type": {
    "Electricity": 0.40,
    "Water": 0.25,
    "Gas": 0.20,
    "Central Heating and Cooling": 0.15
  },
  "By Meter Reading Technology": {
    "Manual Meter Reading Integrated Systems": 0.22,
    "Automated Meter Reading Systems": 0.38,
    "Advanced Metering Infrastructure and Smart Meter Systems": 0.40
  },
  "By Deployment Model": {
    "Cloud Based Solutions": 0.62,
    "On Premise Solutions": 0.38
  },
  "By Commercial Model": {
    "Licensed Software": 0.28,
    "Subscription Based Software Platforms": 0.52,
    "Managed Billing Services": 0.20
  },
  "By Property Type": {
    "Residential Apartment Complexes": 0.32,
    "Commercial Office Buildings": 0.22,
    "Retail and Mixed Use Properties": 0.15,
    "Industrial and Logistics Facilities": 0.10,
    "Student Housing and Dormitories": 0.08,
    "Serviced Apartments and Long Stay Accommodation Properties": 0.13
  }
};

// Turkey utility billing software market base value (USD Million) for 2021
const regionBaseValues = {
  "Turkey": 45
};

const regionGrowthRates = {
  "Turkey": 0.132
};

const segmentGrowthMultipliers = {
  "By Billing Coverage": {
    "Single Utility Billing Software": 0.95,
    "Multi Utility Billing Software": 1.08,
    "Common Area Utility Cost Allocation Software": 1.15
  },
  "By Utility Type": {
    "Electricity": 1.05,
    "Water": 0.98,
    "Gas": 1.02,
    "Central Heating and Cooling": 1.12
  },
  "By Meter Reading Technology": {
    "Manual Meter Reading Integrated Systems": 0.88,
    "Automated Meter Reading Systems": 1.05,
    "Advanced Metering Infrastructure and Smart Meter Systems": 1.18
  },
  "By Deployment Model": {
    "Cloud Based Solutions": 1.14,
    "On Premise Solutions": 0.92
  },
  "By Commercial Model": {
    "Licensed Software": 0.90,
    "Subscription Based Software Platforms": 1.16,
    "Managed Billing Services": 1.08
  },
  "By Property Type": {
    "Residential Apartment Complexes": 1.10,
    "Commercial Office Buildings": 1.05,
    "Retail and Mixed Use Properties": 1.08,
    "Industrial and Logistics Facilities": 1.02,
    "Student Housing and Dormitories": 1.20,
    "Serviced Apartments and Long Stay Accommodation Properties": 1.14
  }
};

// Volume multiplier: installations per USD Million
const volumePerMillionUSD = 320;

let seed = 42;
function seededRandom() {
  seed = (seed * 16807 + 0) % 2147483647;
  return (seed - 1) / 2147483646;
}

function addNoise(value, noiseLevel = 0.03) {
  return value * (1 + (seededRandom() - 0.5) * 2 * noiseLevel);
}

function roundTo1(val) {
  return Math.round(val * 10) / 10;
}

function roundToInt(val) {
  return Math.round(val);
}

function generateTimeSeries(baseValue, growthRate, roundFn) {
  const series = {};
  for (let i = 0; i < years.length; i++) {
    const year = years[i];
    const rawValue = baseValue * Math.pow(1 + growthRate, i);
    series[year] = roundFn(addNoise(rawValue));
  }
  return series;
}

function generateData(isVolume) {
  const data = {};
  const roundFn = isVolume ? roundToInt : roundTo1;
  const multiplier = isVolume ? volumePerMillionUSD : 1;

  // Global-level data (sum of Turkey market)
  const globalBase = regionBaseValues["Turkey"] * multiplier;
  const globalGrowth = regionGrowthRates["Turkey"];

  data["Global"] = {};
  for (const [segType, segments] of Object.entries(segmentTypes)) {
    data["Global"][segType] = {};
    for (const [segName, share] of Object.entries(segments)) {
      const segGrowth = globalGrowth * segmentGrowthMultipliers[segType][segName];
      const segBase = globalBase * share;
      data["Global"][segType][segName] = generateTimeSeries(segBase, segGrowth, roundFn);
    }
  }

  // By Region under Global
  data["Global"]["By Region"] = {
    "Turkey": generateTimeSeries(globalBase, globalGrowth, roundFn)
  };

  // Turkey country-level data
  const turkeyBase = regionBaseValues["Turkey"] * multiplier;
  const turkeyGrowth = regionGrowthRates["Turkey"];

  data["Turkey"] = {};
  for (const [segType, segments] of Object.entries(segmentTypes)) {
    data["Turkey"][segType] = {};
    for (const [segName, share] of Object.entries(segments)) {
      const segGrowth = turkeyGrowth * segmentGrowthMultipliers[segType][segName];
      const segBase = turkeyBase * share;
      const shareVariation = 1 + (seededRandom() - 0.5) * 0.08;
      data["Turkey"][segType][segName] = generateTimeSeries(segBase * shareVariation, segGrowth, roundFn);
    }
  }

  return data;
}

seed = 42;
const valueData = generateData(false);
seed = 7777;
const volumeData = generateData(true);

const outDir = path.join(__dirname, 'public', 'data');
fs.writeFileSync(path.join(outDir, 'value.json'), JSON.stringify(valueData, null, 2));
fs.writeFileSync(path.join(outDir, 'volume.json'), JSON.stringify(volumeData, null, 2));

console.log('Generated value.json and volume.json successfully');
console.log('Value geographies:', Object.keys(valueData));
console.log('Segment types:', Object.keys(valueData['Global']).filter(k => k !== 'By Region'));
console.log('Sample - Turkey, By Billing Coverage:', JSON.stringify(valueData['Turkey']['By Billing Coverage'], null, 2));
