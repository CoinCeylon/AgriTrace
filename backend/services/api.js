import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
    headers:{"Content-Type":"application/json"},
    timeout:10000
});

api.interceptor.request.use((config)=>{
    const token = sessionStorage.getItem("token");

    if(token){
        config.headers.Authorization = `Bearer ${token}`
    }

    return config;
})

export default api;



// Login successful වුණාම frontend එකේ මේ විදිහට token එක save කරන්න.
// const data = await loginUser({
//     email,
//     password
// });

// sessionStorage.setItem("token", data.token);

// sessionStorage.setItem(
//     "user",
//     JSON.stringify(data.user)
// );


// Logout කරනකොට:
// sessionStorage.removeItem("token");
// sessionStorage.removeItem("user");