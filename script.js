async function fetchData (place){

    // do not forget to change the API
    const data = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${place}?key=YOURAPI`)
    
    return data.json();
}

async function requireData(place){
    const requiredData = await fetchData(place);
    const temp = requiredData.currentConditions.temp;
    const celsiusTemp =Math.round((temp-32)*5/9);

    // to figure out the object 

    console.log(requiredData);
    console.log(celsiusTemp);
}

requireData('delhi')

