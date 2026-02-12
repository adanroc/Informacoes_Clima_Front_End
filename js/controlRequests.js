const API_KEY_EXPIRED = true
const isExpiredLicenceApiKey = () => API_KEY_EXPIRED

const countRequest = () => {
    const requestCount = localStorage.getItem('requestCount')
    
    if (requestCount === null) {
        localStorage.setItem('requestCount', 1)
    } else {
        localStorage.setItem('requestCount', Number(requestCount) + 1)
    }
}

const reachedLimitRequestsPrivat = limitRequests => {       
    const requestCount = localStorage.getItem('requestCount')

    if (requestCount !== null) {  
        if (Number(requestCount) >= limitRequests) {            
            localStorage.setItem('creditDateExpired', new Date())
            return true
        }         
        return false
    } 
    return false
}

const isIntervalBetweenCreditsRequests = timeCreditsRequestsMinutes => {
    const creditDateExpired = localStorage.getItem('creditDateExpired')  
    if (!creditDateExpired) return 0

    const diffMinutes = Math.abs(new Date() - new Date(creditDateExpired)) / (1000 * 60)

    return diffMinutes < timeCreditsRequestsMinutes ? diffMinutes : 0          
}

const isIntervalBetweenTowRequests = timeBetweenTwoRequestsSeconds => {
    const CityWeatherInfoJSON = localStorage.getItem('cityWeatherInfo')     
    if (!CityWeatherInfoJSON) return 0

    const { dateRequest } = JSON.parse(CityWeatherInfoJSON)
    if (!dateRequest) return 0

    const diffSeconds = Math.abs(new Date() - new Date(dateRequest)) / 1000

    return diffSeconds < timeBetweenTwoRequestsSeconds ? diffSeconds : 0          
}

const showIntervalBetween = (func, timeBloqued, timeUnit) => {
    const idSetInterval = setInterval(() => { 
        const currentValue = func(timeBloqued)

        if (currentValue === 0) {
            clearInterval(idSetInterval)
            requestInfoContainer.textContent = ''
            return 
        }    
        requestInfoContainer.textContent = `${currentValue} / ${timeBloqued} ${timeUnit}`

    }, 1000)       

}

const showCreditsRequest = () => {  
    const requestCount = localStorage.getItem('requestCount')

    if (requestCount === null) {
        requestInfoContainer.textContent = `Créditos: ${limitRequests}/${limitRequests}`
    } else if (Number(requestCount) < limitRequests) {
        requestInfoContainer.textContent =  `Créditos: ${limitRequests - requestCount}/${limitRequests}`
    } else if (Number(requestCount) === limitRequests) {
        requestInfoContainer.textContent =  `Créditos: 0/${limitRequests} (limite atingido)`
    }    
}





