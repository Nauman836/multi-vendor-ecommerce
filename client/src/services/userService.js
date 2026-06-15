import API from "@/utils/api";

export const getUser = async () => {
    const { data } = await API.get('/user/me');
    return data;
}