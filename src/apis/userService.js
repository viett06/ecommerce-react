import axiosClient from "./axiosClient.js";

const register = async (user) => {
  const res = await axiosClient.post("/user/v1/user", user, { skipAuth: true });
  return res.data;
};

const getUser = async (userId) => {
  const res = await axiosClient.get(`/user/v1/user/${userId}`);
  return res.data;
};

export { register, getUser };
