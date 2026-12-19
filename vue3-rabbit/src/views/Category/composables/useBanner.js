// 封装bannner轮播图相关的业务代码
import { ref, onMounted } from "vue";
import { getBannerAPI } from "@/apis/home";
export function useBanner() {
    // 获取bannner
    const bannerList = ref([])

    const getBanner = async () => {
        const res = await getBannerAPI({
            distributionSite: '2'
        })
        console.log('轮播图', res);
        bannerList.value = res.data.result
        // console.log(bannerList.value);

    }

    onMounted(() => {
        getBanner()
    })
    return {
        bannerList
    }
}