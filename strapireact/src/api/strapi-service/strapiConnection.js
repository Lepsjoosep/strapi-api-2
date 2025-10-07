import axios from "axios";

const StrapiInstance = axios.create({
  baseURL: "http://localhost:1337/",
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_STAPI_READ_ONLY_API_KEY}`,
  },
});

export default StrapiInstance;