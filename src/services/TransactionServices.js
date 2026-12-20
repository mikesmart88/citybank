
import api from "./Api";
export const SendFunds = async formData => {
  const response = await api.post("/transactions/", formData, {
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
  return response.data;
};


export const ConvertFunds = async formData => {
  const response = await api.post("/convert/", formData, {
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
  return response.data
}