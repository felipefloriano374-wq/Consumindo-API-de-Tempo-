document.querySelector('#search').addEventListener('submit', async (event)=>{
    event.preventDefault();

    const cityName = document.querySelector('#city_name').value;

    if (!cityName) {
        return showAlert('você nâo digitou nenhuma cidade');
     }

     const apiKey = 'cb6cc46e9d99cb82f9cf943411037ed0';
     const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURI(cityName)}&appid=${apiKey}&units=metric&lang=pt_br`;
    
     const results = await fetch(apiUrl);
     const json = await results.json();

    if(json.cod === 200) {
        showinfo({
            city: json.name,
            country: json.sys.country,
            temp: json.main.temp,
            temp_max: json.main.temp_max,
            temp_min: json.main.temp_min,
            description: json.weather[0].description,
            tempIcon: json.weather[0].icon,
            windSpeed: json.wind.speed,
            humidity: json.main.humidity,
        });

    } else {
        showAlert("Não foi possivel realizar a busca");
    }
});

function showinfo(json){
    showAlert('');

    document.querySelector('#weather').classList.add('show');

    document.querySelector('#title').innerHTML = `${json.city}, ${json.country}`;
    document.querySelector('#temp_value').innerHTML = `${json.temp.toFixed(1).toString().replace('.', ',')}<sup>C°</sup>`;
    document.querySelector('#temp_description').innerHTML = `${json.description}`;
    document.querySelector('#temp_img').setAttribute('src,', `https://openweathermap.org/img/wn/${json.tempIcon}@2x.png`);
    document.querySelector('#temp_max').innerHTML = `${json.temp_max.toFixed(1).toString().replace('.', ',')}<sup>C°</sup>`;
    document.querySelector('#temp_min').innerHTML = `${json.temp_min.toFixed(1).toString().replace('.', ',')}<sup>C°</sup>`;
    document.querySelector('#wind').innerHTML = `${json.windSpeed.toFixed(1)}km/h`;
    document.querySelector('#humidity').innerHTML = `${json.humidity}%`;


}

function showAlert(msg) {
    document.querySelector('#alert').innerHTML = msg;
}

