import httpInstance from "@/utils/http";

// axios 默认get
export function getCategory() {
    return httpInstance({
        url: 'home/category/head'
    })
}
