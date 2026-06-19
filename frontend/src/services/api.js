import axios from "axios";

const API =
  "http://localhost:5000/api";

export const uploadCSV = (file) => {
  const formData = new FormData();

  formData.append("file", file);

  return axios.post(
    `${API}/validate`,
    formData
  );
};