import { api } from "../config/axiosConfig";
type DataType = {
  titleName: string;
  dueDate: string;
  status: string;
};
export const getTaskTarcker = async (params = {}) => {
  const res = await api.get("/task", { params });
  return res?.data;
};

export const addTask = async (data: DataType) => {
  const res = await api.post("/task", data);
  return res?.data;
};

export const getByIdTask = async (id: string | undefined) => {
  const res = await api.get(`/task/${id}`);
  return res?.data;
};

export const updateTask = async (id: string | undefined, data: DataType) => {
  const res = await api.put(`/task/${id}`, data);
  return res?.data;
};

export const deleteTask = async (id: string | undefined) => {
  const res = await api.delete(`/task/${id}`);
  return res?.data;
};
