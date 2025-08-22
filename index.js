require('dotenv').config();


const { leerInput, inquireMenu, pausa, listPlaces } = require('./helpers/inquirer');
const colors = require('colors');
const Searching = require('./models/searchings');


const main = async () => {

    const searching = new Searching();
    
    let opt = '';
    do {
        opt = await inquireMenu();
        switch (opt) {
            case 1:
                // Show message
                const city = await leerInput('City: ');
                // Search for the city
                const places = await searching.city(city);
                // Select a place
                if (places.length === 0) {
                    console.log('No results found for the city'.red);
                    continue;
                }   
                

                const id = await listPlaces(places);
                if (id === '0') {
                    console.log('Selection cancelled.');
                    break; // Exit case if user cancels
                }

                const selectedPlace = places.find(place => place.id === id);

                // Save on db
                searching.addHistory(selectedPlace.name);

                // Wheather information
                const weather = await searching.weatherByPlace(selectedPlace.lat, selectedPlace.lon);

                // Show resutls
                console.log('\nInformation about the city\n'.green);
                console.log('City: ', selectedPlace.name);
                console.log('Lat:', selectedPlace.lat);
                console.log('Lng:', selectedPlace.lon);
                console.log('Temperature:', weather.temp);
                console.log('Min:', weather.min);
                console.log('Max:', weather.max);
                console.log('Description:', weather.description);
                break;
            case 2:
                // Lógica para mostrar historial de búsqueda
                searching.CapitalizedHistory.forEach((place, i) => {
                    const idx = `${i + 1}.`.green;
                    console.log(`${idx} ${place}`);
                })
                break;
            case 0:
                // Lógica para salir
                console.log('Exiting...');
                break;
            default:
                console.log('Invalid option, please try again.');
        }
        await pausa();
    } while (opt !== 0);
    
}



main();