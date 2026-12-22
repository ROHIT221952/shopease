import api from "./api";

export const getProducts = async () => {
  const response = await api.get("/products?limit=0");
  return response.data;
};

export const getCategories = async () => {
  const response = await api.get("/products/categories");
  return response.data;
};

// Fetch a single product by its ID
export const getProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};
