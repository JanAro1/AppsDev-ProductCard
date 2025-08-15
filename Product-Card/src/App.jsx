import ProductCard from "./Components/ProductCard.jsx";
import Header from "./Components/Header.jsx";



const products = [

  {
    id: 1,
    image: "https://static.gigabyte.com/StaticFile/Image/Global/445bf7bf1890bf09e487b64314b7d507/Product/43847/Png",
    name: "GIGABYTE NVIDIA GEFORE RTX 5090",
    price: "2,399",
    description: "32 GB GDDR7, Blackwell architecture, extreme 8K gaming & AI power."
  },

    {
    id: 2,
    image: "https://dlcdnwebimgs.asus.com/gain/347e918c-ba41-4e3e-889a-a2e3de123382/",
    name: "ASUS PRIME NVIDIA GEFORCE RTX 5080",
    price: "1,199",
    description: "16 GB GDDR7, compact SFF‑ready, efficient triple‑fan cooling."
  },

    {
    id: 3,
    image: "https://asset.msi.com/resize/image/global/product/product_1665552671c76199be0956de9b63d7e35b33b91acb.png62405b38c58fe0f07fcef2367d8a9ba1/1024.png",
    name: "MSI GAMING TRIO NVIDIA GEFORCE RTX 4090",
    price: "2,249.99",
    description: "24 GB GDDR6X, Ada Lovelace, high‑end 4K/8K gaming performance."
  },

    {
    id: 4,
    image: "https://bermorzone.com.ph/wp-content/uploads/2022/09/msi-rtx-4080-suprim-x.webp",
    name: "MSI SUPRIM X NVIDIA GEFORCE RTX 4080",
    price: "1,379",
    description: "16 GB GDDR6X, premium cooling, quiet high‑FPS 4K gaming."
  },

    {
    id: 5,
    image: "https://static.gigabyte.com/StaticFile/Image/Global/9a896d8fcee860de2e18e3ac1881017c/Product/45428/Png",
    name: "GIGABYTE AMD RADEON RX 9060 XT",
    price: "269",
    description: "8 GB GDDR6, RDNA 4, strong 1440p performance at budget price."
  },

    {
    id: 6,
    image: "https://netcodex.ph/wp-content/uploads/2025/05/Radeon-RX-9070-XT-Steel-Legend-Dark-16GBL1.png",
    name: "ASROCK STEEL LEGEND AMD RADEON RX 9070 XT",
    price: "799",
    description: "16 GB GDDR6, RDNA 4, 64 compute units for high‑refresh 4K gaming."
  }

] 

function App() {
  return (
    <div className="App">
      <div className="app-header">
        <Header/>
      </div>

      <div className="product-list">
        {products.map((products) => (
          <ProductCard
          key={products.id}
          image = {products.image}
          name = {products.name}
          price = {products.price}
          description = {products.description}
          />
        ))
        }
      </div>

    </div>
  )

}

export default App;