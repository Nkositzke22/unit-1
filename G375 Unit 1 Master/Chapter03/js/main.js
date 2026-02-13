//Authorship by Nick Kositzke, 2026

//initialize function called when the script loads
function jsAjax(){
    // Define variable
    var myData;

    // Fetch request
    fetch('data/MegaCities.geojson')
        .then(function(response){
            // Step 2: Convert the data to usable JSON
            return response.json();
        }) 
        .then(function(response){
            // Assign the data to variable inside the callback
            myData = response;

            // Accessible data console log
            console.log('1. Data is accessible here because we are inside the callback:', myData);
            
            // Print data to webpage
            document.querySelector("#mydiv").insertAdjacentHTML('beforeend', '<br>GeoJSON data:<br>' + JSON.stringify(myData));
        });

    // Because the browser reaches this line while the fetch is pending, it will print "undefined"
    console.log('2. Data is undefined here because the fetch is asynchronous:', myData);
};

// Ensure the function in the correct order
document.addEventListener('DOMContentLoaded', jsAjax);

//------------------------------------------------------------------

// Authorship by Nick Kositzke, 2026

//Package the fetch request (with correct sequence of calls) into the Ajax function
function jsAjax(){
    fetch('data/MegaCities.geojson')
        .then(function(response){
//Convert response into JSON format
            return response.json(); 
        }) 
//Once data is converted, send back to callback function
        .then(callback)
};

function callback(response){
//Log response to console
    console.log("From jsAjax:", response); 
}


//Callback function to ensure that the data is loaded before it the browser tries to print it
function debugCallback(response){

//Make the response readable
    document.querySelector("#mydiv").insertAdjacentHTML('beforeend', 'GeoJSON data: ' + JSON.stringify(response));
};

//---------------------------------------------------------------------------------------
function debugAjax(){
	var myData; 
	
//Fetch request
	fetch("data/MegaCities.geojson")
		.then(function(response){
//Convert response to JSON format
			return response.json(); 
		})
        .then(function(response){
// STEP 3: Assign converted data to myData and send to callback
            myData = response;
            debugCallback(myData); 
            
//Since this data is inside the callback, it loads properly and is accessible
            console.log('Data is accessible here inside the callback: ', myData);
        });


//Since the browser tries to load this too early, it will not work
	console.log('Data is undefined here due to async timing: ', myData);
};

// Initialize both functions when the window loads
window.onload = function() {
    jsAjax();
    debugAjax();
};