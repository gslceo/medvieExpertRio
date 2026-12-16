const Common = {
    currentUser : JSON.parse(localStorage.getItem('userData')),
    isOn: localStorage.getItem('isOn'),  
    baseUrl : 'https://rio.medvieexpert.com/',
    baseApiUrl : 'https://rio.medvieexpert.com/api/', 
    
}
export default Common;               