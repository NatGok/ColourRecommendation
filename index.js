// Check if a string is a valid hex colour code

const isHexEnteredValid = (hexCode) => {
    if(!hexCode) return false;
//  I could have used and  if statement looking to see if 
// (hex.startsWith("#")){
// generate a new variable = hex.substring(1);
//      
    
     hexCodeForJs = hexCode.replace('#', '');
    return hexCodeForJs.length === 3 || hexCodeForJs.length === 6;
}
// testing if the code works 
// console.log(isHexEnteredValid('#ff5733')); // true
// console.log(isHexEnteredValid('#ff5733')); // true
// console.log(isHexEnteredValid('#f53')); // true
// console.log(isHexEnteredValid('ff56733')); // false
