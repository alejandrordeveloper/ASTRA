async function ApiNasa(params) {
    try {
        const response = await fetch(`https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY&date=${params}`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching data from NASA API:", error);
        throw error;
    }
}

export { ApiNasa };