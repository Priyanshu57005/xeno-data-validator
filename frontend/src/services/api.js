import axios from "axios";

const API =
  "https://xeno-data-validator-mdmc.onrender.com/api";

export const uploadCSV = (file) => {
  const formData = new FormData();

  formData.append("file", file);

  return axios.post(
    `${API}/validate`,
    formData
  );
};