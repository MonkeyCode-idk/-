import httpInstance from "@/utils/http";

export const getCategoryAPI = (id) => httpInstance('/category', { params: { id } })
