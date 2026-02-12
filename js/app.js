const cityForm                 = document.querySelector('[data-js="change-location"]')
const cityNameContainer        = document.querySelector('[data-js="city-name"]')
const cityWeatherContainer     = document.querySelector('[data-js="city-weather"]')
const cityTemperatureContainer = document.querySelector('[data-js="city-temperature"]')
const cityCard                 = document.querySelector('[data-js="city-card"]')
const timeIconContainer        = document.querySelector('[data-js="time-icon"]')
const dateWeatherInfoContainer = document.querySelector('[data-js="date-weather-info"]')
const requestInfoContainer     = document.querySelector('[data-js="request-info"]')
let timeImg                    = document.querySelector('[data-js="time-image"]')
const limitRequests = 3 
const timeBetweenTwoRequestsSeconds = 15
const timeCreditsRequestsMinutes = 2

const setLocalStorageCityWeatherInfo = (cityName, cityWeather, cityTemperature, timeIcon, timeImage, dateRequest) => {
    const cityWeatherInfo = {
        cityName: cityName,
        cityWeather: cityWeather,
        cityTemperature: cityTemperature,
        timeIcon: timeIcon,
        timeImage: timeImage,
        dateRequest: dateRequest
    }

    localStorage.setItem('cityWeatherInfo', JSON.stringify(cityWeatherInfo)) 
}

const showCityWeatherInfoLocalStorage = keyCityWeatherLocalStorage => {
    const CityWeatherInfoJSON = localStorage.getItem(keyCityWeatherLocalStorage) 
    
    if (CityWeatherInfoJSON !== null) {
        const {
            cityName, 
            cityWeather, 
            cityTemperature, 
            timeIcon,
            timeImage,
            dateRequest
        } = JSON.parse(CityWeatherInfoJSON)
        
        const messageDateRequest = `Obtido em ${new Date(dateRequest).toLocaleString('pt-BR')} (estático)`

        timeImg.src                          = timeImage
        timeIconContainer.innerHTML          = timeIcon
        cityNameContainer.textContent        = cityName
        cityWeatherContainer.textContent     = cityWeather
        cityTemperatureContainer.textContent = cityTemperature
        dateWeatherInfoContainer.textContent = messageDateRequest

        showCityCard()
    }    
}

const showCityWeatherInfoStaticsData = cityName => {
    const WeatherIcon = 2
    const IsDayTime = true
    const timeIcon = `<img src="./src/icons/${WeatherIcon}.svg" />`
    const timeImage = IsDayTime ? './src/day.svg' : './src/night.svg'
    const LocalizedName = cityName.toUpperCase()
    const WeatherText = 'PARCIALMENTE NUBLADO'
    const temperatureValue = 23.2
    const dateRequest = new Date() 
    const messageDateRequest = `Obtido em ${dateRequest.toLocaleString('pt-BR')} (estático)` 

    timeImg.src                          = timeImage
    timeIconContainer.innerHTML          = timeIcon
    cityNameContainer.textContent        = LocalizedName
    cityWeatherContainer.textContent     = WeatherText
    cityTemperatureContainer.textContent = temperatureValue
    dateWeatherInfoContainer.textContent = messageDateRequest  

    showCityCard()
}

const showCityCard = () => {
    if (cityCard.classList.contains('d-none')) 
        cityCard.classList.remove('d-none')    
}

const showCityWeatherInfoRequest = async cityName => {
    const [{ Key, LocalizedName }] = await getCityData(cityName) 
    const [{ WeatherText, Temperature, IsDayTime, WeatherIcon }] = await getCityWeather(Key)
    const temperatureValue = Temperature.Metric.Value

    const dateRequest = new Date() // Parâmetro do objeto LocalObservationDateTimestring · date-time · required The date and time at which the data was collected, displayed in ISO 8601 format (yyyy-mm-ddThh:mm:ss±hh:mm). // new Date().toLocaleString('en-US', { hour12: false })
    const messageDateRequest = `Obtido em ${dateRequest.toLocaleString('pt-BR')} (api)`

    const timeIcon = `<img src="./src/icons/${WeatherIcon}.svg" />`
    const timeImage = IsDayTime ? './src/day.svg' : './src/night.svg'

    timeImg.src                          = timeImage
    timeIconContainer.innerHTML          = timeIcon
    cityNameContainer.textContent        = LocalizedName
    cityWeatherContainer.textContent     = WeatherText
    cityTemperatureContainer.textContent = temperatureValue
    dateWeatherInfoContainer.textContent = messageDateRequest
    
    setLocalStorageCityWeatherInfo(LocalizedName, WeatherText, temperatureValue, timeIcon, timeImage, dateRequest)  
    countRequest()
    showCreditsRequest()

    showCityCard()
}

const invalidationInput = input => {
    if (input === '') 
        return 'Preencha o nome da cidade!'  

    if (!Boolean(input)) 
        return 'Preencha um nome válido'

    return false  
}

const appWeatherCity = event => {
    event.preventDefault()
    const inputValue = event.target.city.value.trim()
    const erroValidation = invalidationInput(inputValue)

    if (erroValidation) {
        alert(erroValidation)
        return
    }

    if (isExpiredLicenceApiKey()) { 
        showCityWeatherInfoStaticsData(inputValue)    
        cityForm.reset() 
        return
    }
    
    if (isIntervalBetweenCreditsRequests(timeCreditsRequestsMinutes) !== 0) {
        alert('Bloqueado! Aguarde o tempo para recarregar seus créditos.')
        return
    }  
    
    if (isIntervalBetweenTowRequests(timeBetweenTwoRequestsSeconds) !== 0) {
        alert('Rápidas requisições! Aguarde alguns instantes para fazer uma nova requisição.')
        return
    } 

    if (reachedLimitRequestsPrivat(limitRequests)) {
        showCityWeatherInfoStaticsData(inputValue)    
    } else {
        showCityWeatherInfoRequest(inputValue)    
    }

    cityForm.reset() 
}

const showApplicationHistoryAndStates = () => {
    isExpiredLicenceApiKey()
        ? alert('Alerta! A chave da API está Expirada, os dados do formulário serão estáticos')
        : showCreditsRequest() 
    
    showCityWeatherInfoLocalStorage('cityWeatherInfo')   
    
    if (isIntervalBetweenCreditsRequests(timeCreditsRequestsMinutes) > 0)
        showIntervalBetween(isIntervalBetweenCreditsRequests, timeCreditsRequestsMinutes, 'minutes') 
    else if (isIntervalBetweenTowRequests(timeBetweenTwoRequestsSeconds) > 0) {
        showIntervalBetween(isIntervalBetweenTowRequests, timeBetweenTwoRequestsSeconds, 'seconds') 
    }
}

cityForm.addEventListener('submit', appWeatherCity)
showApplicationHistoryAndStates()
