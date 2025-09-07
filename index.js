// 1. Remove the element with id 'main'
const main = document.querySelector('#main');
main.remove();

// 2. Create a new <h1> element
const newHeader = document.createElement('h1');

// 3. Assign it an id of 'victory'
newHeader.id = 'victory';

// 4. Insert your text
newHeader.textContent = "Jerry is the champion"; // <-- change Jerry to your name

// 5. Append it to the body
document.body.append(newHeader);
