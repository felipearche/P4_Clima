const fs = require("fs").promises;

// Load cities JSON file
exports.load = async (citiesFilename) => {
    const data = await fs.readFile(citiesFilename, "utf8");
    return JSON.parse(data);
};

// Maximum temperature
exports.max_temp = (cities) => {
    return Math.max(...cities.map(c => c.main.temp));
};

// Minimum temperature
exports.min_temp = (cities) => {
    return Math.min(...cities.map(c => c.main.temp));
};

// Maximum of minimum temperatures
exports.max_temp_min = (cities) => {
    return Math.max(...cities.map(c => c.main.temp_min));
};

// Minimum of maximum temperatures
exports.min_temp_max = (cities) => {
    return Math.min(...cities.map(c => c.main.temp_max));
};

// Average temperature
exports.average_temp = (cities) => {
    const sum = cities.reduce((acc, c) => acc + c.main.temp, 0);
    return sum / cities.length;
};

// Cities warmer than average
exports.warmer_average_temp = (cities) => {

    const avg = exports.average_temp(cities);

    return cities
        .filter(c => c.main.temp > avg)
        .map(c => c.name);
};

// Northernmost city
exports.max_north = (cities) => {

    let north = cities[0];

    cities.forEach(c => {
        if (c.coord.lat > north.coord.lat)
            north = c;
    });

    return north.name;
};

// Southernmost city
exports.max_south = (cities) => {

    let south = cities[0];

    cities.forEach(c => {
        if (c.coord.lat < south.coord.lat)
            south = c;
    });

    return south.name;
};

// Gravity center of cities
exports.gravity_center = (cities) => {

    let lat = 0;
    let lon = 0;

    cities.forEach(c => {
        lat += c.coord.lat;
        lon += c.coord.lon;
    });

    return {
        lat: lat / cities.length,
        lon: lon / cities.length
    };
};

// Closest city to gravity center
exports.closest_GC = (cities) => {

    const gc = exports.gravity_center(cities);

    let closest = cities[0];
    let minDist = Infinity;

    cities.forEach(c => {

        const dist = Math.sqrt(
            Math.pow(c.coord.lat - gc.lat, 2) +
            Math.pow(c.coord.lon - gc.lon, 2)
        );

        if (dist < minDist) {
            minDist = dist;
            closest = c;
        }
    });

    return closest.name;
};
