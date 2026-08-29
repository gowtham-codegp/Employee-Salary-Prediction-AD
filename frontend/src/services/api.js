// import axios from "axios";

// const API_BASE = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

// export async function predictSalary(payload) {
//   const { data } = await axios.post(`${API_BASE}/api/predict`, payload);
//   return data;
// }

// export async function getHealth() {
//   const { data } = await axios.get(`${API_BASE}/api/health`);
//   return data;
// }




import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "";

export async function predictSalary(payload) {
  const { data } = await axios.post(`${API_BASE}/api/predict`, payload);
  return data;
}

export async function getHealth() {
  const { data } = await axios.get(`${API_BASE}/api/health`);
  return data;
}