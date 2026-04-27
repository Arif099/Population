// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

const countryPopulation = {
  Usa: 329484123,
  China: 1433783686,
  India: 1366417754,
  Indonesia: 270625568,
};

function getLowestAndHighestPopulationCountries(countries) {
  let highestPopulationCountry = '';
  let lowestPopulationCountry = '';
  let highestPopulation = -Infinity;
  let lowestPopulation = Infinity;

  // for (let country of Object.keys(countries)) {
  for (let country in countries) {
    const population = countries[country];

    if (population > highestPopulation) {
      highestPopulation = population;
      highestPopulationCountry = country;
    }
    if (population < lowestPopulation) {
      lowestPopulation = population;
      lowestPopulationCountry = country;
    }
  }

  return {
    highestPopulationCountry,
    lowestPopulationCountry,
    highestPopulation,
    lowestPopulation,
  };
}

const result = getLowestAndHighestPopulationCountries(countryPopulation);
console.log(
  `Highest population country: ${result.highestPopulationCountry} (${result.highestPopulation})`
);
console.log(
  `Lowest population country: ${result.lowestPopulationCountry} (${result.lowestPopulation})`
);
