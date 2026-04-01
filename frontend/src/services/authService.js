import API from "./api";

export const loginAdmin = async (loginData) => {
  const res = await API.post("/admin/login", loginData);
  return res.data;
};