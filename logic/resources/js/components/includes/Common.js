const Common = {
    currentUser : JSON.parse(localStorage.getItem('userData')),
    isOn: localStorage.getItem('isOn'),  
    baseUrl : process.env.MIX_BASE_URL || 'https://rio.medvieexpert.com/',
    baseApiUrl : process.env.MIX_BASE_API_URL || 'https://rio.medvieexpert.com/api/', 
    
}
export default Common;