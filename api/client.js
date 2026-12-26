import axios from "axios";

const BASE_URL = "http://192.168.1.190:8080/api";

async function apiGet(path) {
  try {
    const response = await axios.get(BASE_URL + path);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

async function apiPost(path, body) {
  try {
    const response = await axios.post(BASE_URL + path, body);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

async function apiDelete(path) {
  try {
    const response = await axios.delete(BASE_URL + path);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

async function apiPut(path, body) {
  try {
    const response = await axios.put(BASE_URL + path, body);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export { apiGet, apiPost, apiDelete, apiPut };
