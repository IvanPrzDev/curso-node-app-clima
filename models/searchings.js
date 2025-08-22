const fs = require('fs');

const axios = require('axios');



class Searching {
    
    history = [];
    
    dbpath = './db/databases.json';


    constructor() {
        // Read DB if exists
        this.readDB();
    }

    get CapitalizedHistory() {
        return this.history.map(place => {
            let words = place.split(' ');
            words = words.map(word => word.charAt(0).toUpperCase() + word.slice(1));
            return words.join(' ');
        });
    }

    paramsLocation(place) {
        return {
            key: process.env.LOCATION_KEY,
            q: place,
            limit: 5,
            format: 'json'
        };

    }

    paramsWeather(lat, lon) {
        return {
            lat,
            lon,
            appid: process.env.OPENWEATHER_KEY,
            units: 'metric'
        };
    }

    async city( place  = '') {
    // Http request to a weather API
        try {
            // peticion http
            const instance = axios.create({
                baseURL: `https://us1.locationiq.com/v1/search`,
                params: this.paramsLocation(place)
            });

            const resp = await instance.get();
            return resp.data.map(info => ({
                id: info.place_id,
                name: info.display_name,
                lat: info.lat,
                lon: info.lon,
                boundingbox: info.boundingbox
            }));
        } catch (error) {
            console.log('Error:', error.message);
            return [];
        }
    }

    async weatherByPlace(lat, lon) {
        try {
            const instance = axios.create({
                baseURL: `https://api.openweathermap.org/data/2.5/weather`,
                params: this.paramsWeather(lat, lon)
            });

            const resp = await instance.get();
            return {
                description: resp.data.weather[0].description,
                min: resp.data.main.temp_min,
                max: resp.data.main.temp_max,
                temp: resp.data.main.temp
            };
        } catch (error) {
            console.log('Error:', error.message);
            return null;
        }
    }

    addHistory(place) {
        this.history.unshift(place);
        // Remove duplicates
        this.history = this.history.filter((item, index) => this.history.indexOf(item) === index);
        // Limit history to 5 items
        if (this.history.length > 5) {
            this.history.pop();
        }
        this.saveDB();
    }

    // Save on db
    saveDB() {
        const payload = {
            history: this.history
        };
        fs.writeFileSync(this.dbpath, JSON.stringify(payload));
    }

    readDB() {
        if (!fs.existsSync(this.dbpath)) return;

        const info = fs.readFileSync(this.dbpath, { encoding: 'utf-8' });
        const data = JSON.parse(info);
        this.history = data.history || [];
    }

    getHistory() {
        return this.history;
    }


}

module.exports = Searching;
