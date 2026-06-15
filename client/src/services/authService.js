import API from "../utils/api";

export const login = async (email, password) => {
    const { data } = await API.post("/auth/login", { email, password });
    return data;
};

export const signup = async (userData) => {
    const { data } = await API.post("/auth/signup", userData);
    return data;
};

export const logout = async () => {
    const { data } = await API.get('/auth/logout')
}