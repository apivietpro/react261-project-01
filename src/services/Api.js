import Http from "./Http";
export const getProducts = (config) => Http.get("/products", config);
export const getCategories = () => Http.get("/categories");
export const getProduct = (id) => Http.get(`/products/${id}`);
export const getProductsCategory = (id, config) =>
  Http.get(`/categories/${id}/products`, config);
export const getCategory = (id) => Http.get(`/categories/${id}`);
export const getComments = (id, config) =>
  Http.get(`/products/${id}/comments`, config);
export const createComment = (id, data) =>
  Http.post(`/products/${id}/comments`, data);
export const createOrder = (data) => Http.post("/customers/orders", data);
export const getBanners = (config) => Http.get("/banners", config);
export const getSliders = (config) => Http.get("/sliders", config);
