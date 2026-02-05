/*Authorship by Nick Kositzke, 2026*/

//Create (define) an array of city/population combinations
var cityPop = [
    { 
        city: 'Madison',
        population: 233209
    },
    {
        city: 'Milwaukee',
        population: 594833
    },
    {
        city: 'Green Bay',
        population: 104057
    },
    {
        city: 'Superior',
        population: 27244
    }]

//Initialize cities function when the script loads
function initialize(){
    cities();
};

//Function to create a city/population table
function cities(){

//Create the table element
    var table = document.createElement("table");

//Create a header row
    var headerRow = document.createElement("tr");

//Add the "City" and "Population" columns to the header row
    headerRow.insertAdjacentHTML("beforeend","<th>City</th><th>Population</th>")

//Add the row to the table
    table.appendChild(headerRow);

//Use a for loop to add a new row for each city
    for(var i = 0; i < cityPop.length; i++){

//Concatenate html tags to city name and city population data
        var rowHtml = "<tr><td>" + cityPop[i].city + "</td><td>" + cityPop[i].population + "</td></tr>";

//Add the row's html string just before the end of the table
        table.insertAdjacentHTML('beforeend',rowHtml);
    }

//Select the div and append the completed table to the DOM
	document.querySelector("#mydiv").appendChild(table);

//Call the function that adds city pop column to the table
	addColumns(cityPop);

//Calls the function that handles the mouse-over and click events
	addEvents();
};

//Function to calculate and add a "City Size" column to the table
function addColumns(cityPop){
    
//Select all table rows and iterate through them with "forEach"	
    document.querySelectorAll("tr").forEach(function(row, i){

    	if (i == 0){

//Add a header cell to the first row
    		row.insertAdjacentHTML('beforeend', '<th>City Size</th>');
    	} else {

    		var citySize;

//Logic code to sort cities into size categories by population
    		if (cityPop[i-1].population < 100000){
    			citySize = 'Small';

    		} else if (cityPop[i-1].population < 500000){
    			citySize = 'Medium';

    		} else {
    			citySize = 'Large';
    		};

//Add the city size data as a new table row
			row.insertAdjacentHTML('beforeend', '<td>' + citySize + '</td>');
    	};
    });
};

//Adds the event listeners  to make the table interactive
function addEvents(){

//Adds mouseover listener with random color
	document.querySelector("table").addEventListener("mouseover", function(){
		
		var color = "rgb(";

		for (var i=0; i<3; i++){

			var random = Math.round(Math.random() * 255);

			color += random;

			if (i<2){
				color += ",";
			
			} else {
				color += ")";
			};
		}
//Apply the color generated during mouseover to the table's style attribute
		document.querySelector("table").style.color = color;
	});

//Define the clickme function and set a popup alert when it is triggered
	function clickme(){

		alert('Hey, you clicked me!');
	};

	document.querySelector("table").addEventListener("click", clickme)
};

// Trigger the script when the DOM is ready
document.addEventListener('DOMContentLoaded', initialize);