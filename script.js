document.querySelector('#search').addEventListener('submit', async (event)=>{
    event.preventDefault();

    const cityName = document.querySelector('#city_name').value;

    if (!cityName) {
        return showAlert('você nâo digitou nenhuma cidade');
     }

     const apiUrl ='https://api.openweathermap.org/data/2.5/weather?q=${encodeURI(cityName)}&appid=${apiKey}&units-metric&lang-pt_br';
     const apiKey = 'cb6cc46e9d99cb82f9cf943411037ed0';

     const results = await fetch(apiUrl);
     const json = await results.json();

     console.log(json);
});

function showAlert(msg) {
    document.querySelector('#alert').innerHTML = msg;
}

