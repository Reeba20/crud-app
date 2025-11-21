import axios from "axios";

const url = "http://localhost:3000/products";

export const getProducts = () => axios.get(url);
export const addProduct = (data) => axios.post(url, data);

