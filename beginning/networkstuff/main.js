const ipAndMask = process.argv;

const ip = ipAndMask[2];
const mask = ipAndMask[3];
let validMask = true;
let binarycheck = [];
let lastBit = 1;

for (let i = 0; i < 4; i++) {
  binarycheck.push(parseInt(mask.split('.')[i]).toString(2).padStart(8, '0'));
};

let maskBits = binarycheck.join('');

//checks for valid mask (good: 11100000 bad: 10101010)
for (let i = 0; i < 32; i++) {
  if (lastBit < maskBits[i]) {
    validMask = false;
  };
  lastBit = maskBits[i];
  if (!validMask) {
    console.log('Usage: node main.js <ip> <mask>');
    console.log('error: invalid mask syntax');
    process.exit(1);
  };
};


if (ipAndMask.length !== 4) {
  console.log('Usage: node main.js <ip> <mask>');
  console.log('error: invalid amount of arguments');
  process.exit(1);
};

if (ip.split('.').length !== 4 || mask.split('.').length !== 4) {
  console.log('Usage: node main.js <ip> <mask>');
  console.log('error: invalid ip or mask');
  process.exit(1);
};

for (let i = 0; i < 4; i++) {
  if (parseInt(ip.split('.')[i]) < 0 || parseInt(ip.split('.')[i]) > 255 || parseInt(mask.split('.')[i]) < 0 || parseInt(mask.split('.')[i]) > 255) {
    console.log('Usage: node main.js <ip> <mask>');
    console.log('error: invalid ip or mask');
    process.exit(1);
  };
};

// compares ip and mask to determine net id
let themask = '';
for (let i = 0; i < 4; i++) {
  themask += ip.split('.')[i] & mask.split('.')[i];
  themask += '.';
};

// inverted mask for calculating host id
let invertedmask = '';
for (let i = 0; i < 4; i++) {
  invertedmask += ~mask.split('.')[i] & 0xFF;
  invertedmask += '.';
};

// uses invertedmask to calculate host id
let hostid = '';
for (let i = 0; i < 4; i++) {
  hostid += invertedmask.split('.')[i] & ip.split('.')[i];
  hostid += '.';
};

// calculates number of network spots and host bits
let networkSpotsBi = '';
let hostBits = 0;
for (let i = 0; i < 4; i++) {
  let testing = parseInt(invertedmask.split('.')[i]).toString(2).padStart(8, '0');
  console.log("testing", testing)
  networkSpotsBi += testing + '.';
  for (const bit of testing) {
    if (bit === '1') {
      hostBits++;
    };
  };
};
let networkSpotsDeci = 2 ** hostBits - 2;


console.log(ipAndMask, ip.split('.'), mask.split('.'), '\n', 'network id: ', themask, 'inverted mask: ', invertedmask, 'host id: ', hostid, 'network spots: ', networkSpotsDeci);
