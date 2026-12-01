import axios from 'axios'

const ServerApi = axios.create({
    baseURL: 'https://movie-explorer-api-i7bh.onrender.com'
})

export default ServerApi