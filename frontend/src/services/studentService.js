import axios from "axios";

const API_URL = "/api/students";
const authApi = axios.create({ baseURL: "/api" });

export const login = async (email, password) => {
    const response = await authApi.post("/auth/login", { email, password });
    return response.data;
};

const api = axios.create();
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("studentCrudToken");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export const getStudents = async () => (await api.get(API_URL)).data;
export const addStudent = async (student) => (await api.post(API_URL, student)).data;
export const updateStudent = async (id, student) => (await api.put(`${API_URL}/${id}`, student)).data;
export const deleteStudent = async (id) => (await api.delete(`${API_URL}/${id}`)).data;
