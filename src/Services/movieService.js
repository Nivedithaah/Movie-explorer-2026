import axios from 'axios'

const MovieApi = axios.create({
  baseURL: 'https://freeapi.pro/api'
})

export default MovieApi