In this coding exercise, you will create a JavaScript function that identifies countries with the highest and lowest populations from a given object containing country names and their respective population counts. You will use for..of loop, Object.keys(), and template literals to accomplish this task.

```js
const countryPopulation = {
  usa: 329484123,
  china: 1433783686,
  india: 1366417754,
  indonesia: 270625568
};

// Insert the getLowestAndHighestPopulationCountries function

const result = getLowestAndHighestPopulationCountries(countryPopulation);
console.log(`Highest population country: ${result.highestPopulationCountry}`);
console.log(`Lowest population country: ${result.lowestPopulationCountry}`);
```
The output:
```
Highest population country: china
Lowest population country: indonesia
```