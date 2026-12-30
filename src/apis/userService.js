import axiosClient from "./axiosClient.js";

const register = async (user) => {
  const res = await axiosClient.post("/user/v1/user", user, { skipAuth: true });
  return res.data;
};

const getUser = async (userId) => {
  const res = await axiosClient.get(`/user/v1/user/${userId}`);
  return res.data;
};

// Trường nào null thì được xóa. Email và username không đổi được
const updateProfile = async (userId, { fullName, phoneNumber, address }) => {
  const res = await axiosClient.put(`/user/v1/user/${userId}`, {
    fullName,
    phoneNumber,
    address,
  });
  return res.data;
};

export { register, getUser, updateProfile };
