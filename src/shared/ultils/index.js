import { BASE_URL } from "../constants/app";
import moment from "moment";
export const getImageProduct = (name) =>
  `${BASE_URL}/assets/uploads/products/${name}`;
export const getImageBanner = (name) =>
  `${BASE_URL}/assets/uploads/banners/${name}`;
export const getImageSlider = (name) =>
  `${BASE_URL}/assets/uploads/sliders/${name}`;
export const buildUrlPagination = (pathname, searchParams, newPage) => {
  const params = new URLSearchParams(searchParams);
  params.set("page", newPage);
  return `${pathname}?${params}`;
};

export const formatPrice = (price) => {
  if (price == null) return "";
  return Number(price).toLocaleString("vi-VN", {
    style: "currency",
    currency: "VND",
  });
};

export const formatDate = (date) => {
  if (date == null) return "";
  return moment(date).format("DD-MM-YYYY H:m:s");
};
