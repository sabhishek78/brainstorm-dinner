const brainstormDinner = require('./library.cjs');


// Native promise version:
function nativePromiseDinner() {
  brainstormDinner().then((meal) => {
	  console.log(`I'm going to make ${meal} for dinner.`);
  });
}


// async/await version:
async function announceDinner() {
  const meal = await brainstormDinner();
  console.log(`I'm going to make ${meal} for dinner.`); 
}

announceDinner();