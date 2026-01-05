import { ExchangeRateSection } from "./section/ExchangeRateSection"
// import { BottomTab } from "@/component/BottomTab"
import { isLogged } from "@/middleware/checkLogin"
import { SearchHeaderSection } from "./section/SearchHeaderSection"
import { SearchHeaderDesktop } from "@/component/SearchHeaderDesktop"
import CardProduct from "./section/CardPrductSection/index"
import { ProductSuggest } from "./section/ProductSuggest"

export default async function IndexScreenHome() {
  const { logged } = await isLogged()
  const serverGetUrl = async (str: string) => {
    "use server"
    try {
      const response = await fetch(str, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        // This will activate the closest `error.js` Error Boundary
        throw new Error("Failed to fetch data")
      }
      const data = await response.text()
      return data
    } catch (error) {
      return error
    }
  }

  const itemsProductHot: any = [
    {
      key: "anchorHot",
      label: "Sản phẩm hot 1688",
      tooltip: "Dựa trên dữ liệu bán sản phẩm phổ biến gần đây trên nền tảng mua sắm trực tuyến Trung Quốc",
    },
    {
      key: "anchorNew",
      label: "Sản phẩm mới nổi 1688 ",
      tooltip: "Dựa trên dữ liệu mua hàng gần đây trên nền tảng mua sắm trực tuyến Trung Quốc",
    },
    {
      key: "anchorRecommend",
      label: "Sản phẩm gợi ý 1688",
      tooltip: "Dựa trên dữ liệu bán hàng của người dùng có ảnh hưởng trên nền tảng mua sắm trực tuyến Trung Quốc",
    },
  ];

  const itemsProductMarket: any = [
    {
      key: "VNHot",
      label: "Sản phẩm bán chạy tại Việt Nam",
      tooltip: "Dựa trên số lượng bán sản phẩm trên 1688 tại thị trường Việt Nam",
    },
    {
      key: "VNTrend",
      label: "Sản phẩm xu hướng tại Việt Nam",
      tooltip: "Dựa trên số lượng sản phẩm có lượt bán tăng vọt trong khoảng thời gian ngắn trên 1688 tại thị trường Việt Nam",
    },
  ];

  return (
    <div className="home-wrapper flex flex-col h-full bg-[#e4f4eb] pb-[50px] min-h-screen">
      <SearchHeaderSection />
      <SearchHeaderDesktop serverGetUrl={serverGetUrl} logged={logged} />
      <div className="hidden">
        <ExchangeRateSection />
      </div>
      <CardProduct title="Cơ hội kinh doanh từ 1688" srcImg="/home/logo1688.png" listTab={itemsProductHot}/>
      <CardProduct title="Dành riêng cho thị trường Việt Nam" srcImg="/home/covn.png" listTab={itemsProductMarket}/>
      <ProductSuggest/>
      {/* <BottomTab activeKey="home" logged={logged} /> */}
    </div>
  )
}
