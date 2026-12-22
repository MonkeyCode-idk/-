import httpInstance from "@/utils/http";

export const getCategoryAPI = (id) => httpInstance('/category', { params: { id } })

export const getCategoryFilterAPI = (id) => {
    return httpInstance({
        url: '/category/sub/filter',
        params: {
            id
        }
    })
}

// 获取导航数据
export const getSubCategoryAPI = (data) => {
    return httpInstance({
        url: '/category/goods/temporary',
        method: 'POST',
        data
    })
}