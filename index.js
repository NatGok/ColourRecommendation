// Validate hex code (3 or 6 digits, with or without #)
function checkHexValid(hex) {
    if (!hex) return false;
    const strippedHex = hex.replace('#', '');
    return strippedHex.length === 3 || strippedHex.length === 6;
}

// Ensure DOM is loaded before running code
document.addEventListener('DOMContentLoaded', function() {
    const hexInput = document.getElementById('hexdata');
    const favColour = document.getElementById('favColour');
    const hexDisplay = document.getElementById('hexDisplay');
    const colourName = document.getElementById('colourName');

    // Simple color name lookup for common hex codes
    const hexToName = {
        '#000000': 'Black',
        '#ffffff': 'White',
        '#ff0000': 'Red',
        '#00ff00': 'Lime',
        '#0000ff': 'Blue',
        '#ffff00': 'Yellow',
        '#00ffff': 'Cyan',
        '#ff00ff': 'Magenta',
        '#808080': 'Gray',
        '#c0c0c0': 'Silver',
        '#800000': 'Maroon',
        '#808000': 'Olive',
        '#008000': 'Green',
        '#800080': 'Purple',
        '#008080': 'Teal',
        '#ffa500': 'Orange',
        '#a52a2a': 'Brown',
        '#f5f5dc': 'Beige',
        '#add8e6': 'Light Blue',
        '#ffc0cb': 'Pink',
        '#ffd700': 'Gold',
        '#90ee90': 'Light Green',
        '#d3d3d3': 'Light Grey',
        '#f0e68c': 'Khaki',
        '#e6e6fa': 'Lavender',
        '#ffb6c1': 'Light Pink',
        '#20b2aa': 'Light Sea Green',
        '#87cefa': 'Light Sky Blue',
        '#778899': 'Light Slate Gray',
        '#b0c4de': 'Light Steel Blue',
        '#ffffe0': 'Light Yellow',
        '#00ff7f': 'Spring Green',
        '#4682b4': 'Steel Blue',
        '#d2b48c': 'Tan',
    };

    hexInput.addEventListener('input', function() {
        let hex = hexInput.value.trim().toLowerCase();
        if (hex && hex[0] !== '#') hex = '#' + hex;
        if (checkHexValid(hex)) {
            hexDisplay.textContent = hex;
            favColour.style.backgroundColor = hex;
            favColour.style.color = '#fff';
            // Show color name if known
            colourName.textContent = hexToName[hex] || 'Not one of the main Colours';
        } else {
            hexDisplay.textContent = 'Invalid Hex Code';
            favColour.style.backgroundColor = '#f1f5f9';
            favColour.style.color = '#334155';
            colourName.textContent = '';
        }
    });
});
//Create a function to convert Hex to RGB
const convertHexToRGB = (hex) => {
  if(!isValidHex(hex)) return null;
  
  let strippedHex = hex.replace('#','');
  
  if(strippedHex.length === 3) {
    strippedHex = strippedHex[0] + strippedHex[0]
    + strippedHex[1] + strippedHex[1]
    + strippedHex[2] + strippedHex[2];
  }
  
  }const r = parseInt(strippedHex.substring(0,2), 16);
  const g = parseInt(strippedHex.substring(2,4), 16);
  const b = parseInt(strippedHex.substring(4,6), 16);  
    return {r, g, b};
//test results
console.log(convertHexToRGB('#0033ff'));
console.log(convertHexToRGB('ffe')); // {r: 255, g: 255, b: 238 }

//convert RGB to Hex
const convertRGBToHex = (r, g, b) => {
  if(//any value in the array meets any of the conditions return null )can set upto 3 conditions
    [r,g,b].some((val) => val < 0 || val > 255 || typeof val !== 'number' || !Number.isInteger(val))
  ) return null;

  const toHex = (num) => {
    const hex = num.toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
};console.log(convertRGBToHex(255,255,255)); // test results