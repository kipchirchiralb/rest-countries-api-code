const countries = ["kenya", "uganda", "tanzania", "rwanda", "burundi"];

const html = countries.map((country) => `<p>${country}</p>`).join("");

console.log(html);

// map method is used to loop through an array and perform an operation on each element of the array. It returns a new array with the results of the operation performed on each element. In this example, we are using the map method to create a new array of HTML strings that represent each country in the original array. The join method is then used to concatenate all the HTML strings into a single string that can be rendered in the browser.