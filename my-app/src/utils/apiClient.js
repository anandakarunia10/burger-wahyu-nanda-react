import axios from "axios"; 
// const token = localStorage.getItem("token"); 
const token = "3|fKoBQh9yLpSz39BgMoWzL3vyahD2D0gMITVgGOAA345aec83"; 
const apiClient = axios.create({ 
    baseURL: "http://127.0.0.1:8000/api", 
    headers: { 
        "Content-Type": "application/json", 
        Accept: "application/json", 
        Authorization: 'Bearer ' + token, 
}, 
}); 
export default apiClient; 