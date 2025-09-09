const hex = "632";
const strippedHex = hex.replace('#', '');
const isValid = (strippedHex.length === 3 || strippedHex.length === 6) ? 'Valid Hex Code' : 'Invalid Hex Code';
console.log(isValid);