import ProductCard from "./ProductCard";

export default function ProductGrid() {
  const products = [
    {
      id: 1,

      // CHANGE PRODUCT NAME
      name: "Iphone 17 pro max S.S PTA APPROVE 256. orange , silver , blue",

      // CHANGE BRAND
      brand: "Apple",
      // CHANGE IMAGE
      image: "https://gadgetbd.com/wp-content/uploads/2025/08/imgi_151_iPhone_17_Pro_Cosmic_Orange_PDP_Image_Position_7_Colours__MY-EN-scaled.jpeg",
      // CHANGE PRICE
      price: 465000,
      // CHANGE OLD PRICE
      originalPrice: 469999,
      // CHANGE RATING
      rating: 4.5,
      // CHANGE REVIEWS
      reviews: 340,
      // CHANGE STOCK
      stock: 25,
      // CHANGE WHATSAPP NUMBER
      // Pakistan format: 923001234567
      whatsappNumber: "923353428993",
    },
     {
      id: 2,
      // CHANGE PRODUCT NAME
      name: "Iphone 17 pro max S.S PTA APPROVE 512. orange , silver , blue",
      brand: "Apple",
      image: "https://gadgetbd.com/wp-content/uploads/2025/08/imgi_151_iPhone_17_Pro_Cosmic_Orange_PDP_Image_Position_7_Colours__MY-EN-scaled.jpeg",
      price: 545000,
      originalPrice: 650000,
      rating: 4.5,
      reviews: 340,
      stock: 25,
      whatsappNumber: "923353428993",
    },
    {
      id: 3,
      // CHANGE PRODUCT NAME
      name: "Iphone 17 pro max E-sim NON-PTA 256. orange , silver , blue",
      brand: "Apple",
      image: "https://gadgetbd.com/wp-content/uploads/2025/08/imgi_151_iPhone_17_Pro_Cosmic_Orange_PDP_Image_Position_7_Colours__MY-EN-scaled.jpeg",
      price: 365000,
      originalPrice: 370000,
      rating: 4.5,
      reviews: 340,
      stock: 25,
      whatsappNumber: "923353428993",
    },

    {
      id: 4,

      name: "Iphone 17 pro NON-PTA 256 orange , blue , silver",
      brand: "Apple",
      image: "https://gadgetbd.com/wp-content/uploads/2025/08/imgi_151_iPhone_17_Pro_Cosmic_Orange_PDP_Image_Position_7_Colours__MY-EN-scaled.jpeg",
      price: 249999,
      originalPrice: 269999,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    
    {
      id: 5,

      name: "Iphone 17 pro PTA 256 orange , blue , silver",
      brand: "Apple",
      image: "https://gadgetbd.com/wp-content/uploads/2025/08/imgi_151_iPhone_17_Pro_Cosmic_Orange_PDP_Image_Position_7_Colours__MY-EN-scaled.jpeg",
      price: 440000,
      originalPrice: 469999,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 6,

      name: "Iphone 17 NON-PTA 256 orange , blue , silver",
      brand: "Apple",
      image: "https://www.apple.com/newsroom/images/2025/09/apple-debuts-iphone-17/article/Apple-iPhone-17-hero-250909_inline.jpg.large.jpg",
      price: 330000,
      originalPrice: 349999,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 7,

      name: "Iphone 17 PTA 256 orange , blue , silver",
      brand: "Apple",
      image: "https://www.apple.com/newsroom/images/2025/09/apple-debuts-iphone-17/article/Apple-iPhone-17-hero-250909_inline.jpg.large.jpg",
      price: 355000,
      originalPrice: 369999,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
     {
      id: 8,

      name: "Ipad 11 A16 128 blue, silver , pink",
      brand: "Apple",
      image: "https://cdn.salla.sa/ZqmQB/a3697fd9-e931-4686-a1a9-5583f019515c-1000x1000-I2sR71TTJQp8ExmzaDiSOPKONFjf5kniZca8RIsD.png",
      price: 130000,
      originalPrice: 140000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 8,

      name: "Ipad 11 A16 256 blue, silver , pink",
      brand: "Apple",
      image: "https://cdn.salla.sa/ZqmQB/a3697fd9-e931-4686-a1a9-5583f019515c-1000x1000-I2sR71TTJQp8ExmzaDiSOPKONFjf5kniZca8RIsD.png",
      price: 165000,
      originalPrice: 170000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
     {
      id: 9,

      name: "Airpods plain 4",
      brand: "Apple",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAdCJqoytRc3yL3zCFZAQJnn0ZiZbtfO9H9DorgqFzq7hSBb-I-1tjoPpV&s=10",
      price: 35000,
      originalPrice: 40000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 10,

      name: "Airpods 4 ANC Black",
      brand: "Apple",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQF6q5Y3MBlPLjtRFK9T92Vp9bOryW3O5fBZRLJSMap_7qRKPg6r5V-ni4&s=10",
      price: 60000,
      originalPrice: 64000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
     {
      id: 11,

      name: "Apple watch series 11 p 46 mm Black",
      brand: "Apple",
      image: "https://applekid.pk/wp-content/uploads/2026/07/MFFM4ref_VW_PFwatch-case-46-aluminum-spacegray-cell-s11_VW_PFwatch-face-46-aluminum-spacegray-s11_VW_PF.jpeg",
      price: 110000,
      originalPrice: 120000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 12,

      name: "Apple watch series 11 p 42 mm Black",
      brand: "Apple",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWrnSwBUAK5PrusTnwgNDeBrQOEryng_DRuzwUSgkI8inR04EBDUqdUBI&s=10",
      price: 100000,
      originalPrice: 120000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
     {
      id: 13,

      name: "Iphone 17 Pro Max JV 256 orange , blue , silver",
      brand: "Apple",
      image: "https://gadgetbd.com/wp-content/uploads/2025/08/imgi_151_iPhone_17_Pro_Cosmic_Orange_PDP_Image_Position_7_Colours__MY-EN-scaled.jpeg",
      price: 278000,
      originalPrice: 285000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
     {
      id: 13,

      name: "Iphone 17 Air PTA-APPROVE 256 orange , blue , silver",
      brand: "Apple",
      image: "https://applemac.pk/public/uploads/products/org/1771245015.webp",
      price: 185000,
      originalPrice: 190000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
     {
      id: 13,

      name: "Mouse 2",
      brand: "Apple",
      image: "https://i.ytimg.com/vi/qn6fz_6_fcw/maxresdefault.jpg",
      price: 20000,
      originalPrice: 25000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 14,

      name: "Redmi A5 4/64 Gold",
      brand: "Xiaomi",
      image: "https://www.authentico.pk/images/product_gallery/redmia5.webp",
      price: 20000,
      originalPrice: 25000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
     {
      id: 15,

      name: "Redmi Pad SE 8/256",
      brand: "Xiaomi",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcST604HG569WGWWGl2C_GFgIiwLehIwPDrvWlAf9c0g_A&s=10",
      price: 64000,
      originalPrice: 70000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },

     {
      id: 16,

      name: "Realme C75 8/256",
      brand: "Realme",
      image: "https://www.payfor.pk/images/thumbs/0017212_realme-c75-8128_1200.jpeg",
      price: 46000,
      originalPrice: 50000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 17,

      name: "Realme note 60x",
      brand: "Realme",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_XzSeA7XnSpqD7j_H3FGXpASZenDzmAEdzYFB-Y9aG4IoeGwI1O9QFXw1&s=10",
      price: 32000,
      originalPrice: 40000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 18,

      name: "Realme 13+",
      brand: "Realme",
      image: "https://i0.wp.com/pricedekho.com.pk/wp-content/uploads/2024/11/realme-13-plus-5g-1000x1000.png",
      price: 83000,
      originalPrice: 90000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
     {
      id: 19,

      name: "Realme C53 Midnight 6/128",
      brand: "Realme",
      image: "https://images.priceoye.pk/realme-c53-pakistan-priceoye-76k55.jpg",
      price: 33000,
      originalPrice: 40000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 20,

      name: "Realme Note 50 6/128",
      brand: "Realme",
      image: "https://images.priceoye.pk/realme-note-50-pakistan-priceoye-e2uk6.jpg",
      price: 26500,
      originalPrice: 30000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
     {
      id: 21,

      name: "Iphone 16 256 PRO-MAX PTA-Approve ",
      brand: "Iphone",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMz_yQJDoJ5LzIjWMreKFHeXZrXI2e98CaN7n3cUAerw&s",
      price: 375000,
      originalPrice: 500000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 22,

      name: "Iphone 16 PRO-MAX PTA-Approve ",
      brand: "Iphone",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMz_yQJDoJ5LzIjWMreKFHeXZrXI2e98CaN7n3cUAerw&s",
      price: 475000,
      originalPrice: 500000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 23,

      name: "Iphone 16 plus 128 White LLA",
      brand: "Iphone",
      image: "https://m.media-amazon.com/images/I/41HCeyEFICL._AC_UF894,1000_QL80_.jpg",
      price: 280000,
      originalPrice: 300000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 23,

      name: "Iphone 17 Case brown color",
      brand: "Iphone",
      image: "https://appleman.pk/cdn/shop/files/Untitleddesign_21_150a6c3c-887b-4436-9b1b-0f9916bb824c.png?v=1761583732&width=1445",
      price: 8000,
      originalPrice: 10000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 24,

      name: "Iphone Shoe 20W cable",
      brand: "Iphone",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSI7Gm7PrPgNB3zpBL8PfOXW23zQRwI6taOQLg6lGW497vXwc6jJrpPoKs&s=10",
      price: 10500,
      originalPrice: 11000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 24,

      name: "Privacy glass 17 pro max",
      brand: "Iphone",
      image: "https://cdn11.bigcommerce.com/s-uv4dd6xvbk/images/stencil/original/products/4040/22843/200118658_Hero__70632.1761853325.jpg?c=1?format=webp&quality=60",
      price: 4000,
      originalPrice: 5000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
        {
      id: 25,

      name: "Privacy glass 14 pro max",
      brand: "Iphone",
      image: "https://image.made-in-china.com/2f0j00apzbGjnBJgoR/for-iPhone-14-PRO-Max-Privacy-Screen-Protector-Full-Cover-Anti-Spy-Dark-Tempered-Glass-Anti-Scratch-Screen-Film-Guard.webp",
      price: 1500,
      originalPrice: 2000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 26,

      name: "Privacy glass 11 pro max",
      brand: "Iphone",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHsiGkCdHUPDudp3OO5ZTzoranpdTabMRnzPoI-8PF2PANDl3dzFJRrh1O&s=10",
      price: 1000,
      originalPrice: 1500,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 27,

      name: "Privacy glass X pro max",
      brand: "Iphone",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSRWw32ZTUaBEKDGXijeQglPKfe6BoBWv-g_wJ70jIl11dpRsiXZJ1vPKt&s=10",
      price: 1000,
      originalPrice: 1500,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 28,

      name: "Privacy glass 12 pro max",
      brand: "Iphone",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5ddYuW5cZYdtlK5MeKJgQ48bW4YQZJ1heuFID2tyUIaDGqglgUu7qcxkj&s=10",
      price: 1500,
      originalPrice: 2000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 29,

      name: "Privacy glass 13 pro max",
      brand: "Iphone",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxPAao9cjM2tQHtYgkekuET0h1oAcaOjTi_qpVpiq8fw&s=10",
      price: 1500,
      originalPrice: 2000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
      {
      id: 30,

      name: "Privacy glass 15 pro max",
      brand: "Iphone",
      image: "https://iplus.com.ge/images/detailed/10/Screenshot_2024-01-19_at_14.04.00.png",
      price: 1500,
      originalPrice: 2000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 31,

      name: "Privacy glass 16 pro max",
      brand: "Iphone",
      image: "https://www.hatech.pk/web/image/product.product/36885/image_1920?unique=daf6dff",
      price: 1500,
      originalPrice: 2000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 32,

      name: "Leather Mega safe 14 pro max cover",
      brand: "Iphone",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZHUsDl_PX23hmV-nlWAEGFtqzA3jL0Uf5A64_gb1TJg&s",
      price: 1500,
      originalPrice: 2000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 33,

      name: "Leather Mega safe 11 pro max cover",
      brand: "Iphone",
      image: "https://www.clair.pk/cdn/shop/products/18_c942a11e-ad0d-4a50-bff6-fd8dc59db123.jpg?v=1704400425&width=1445",
      price: 1500,
      originalPrice: 2000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 34,

      name: "Leather Mega safe 12 pro max cover",
      brand: "Iphone",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0tIPhxzLQ0WGx-LGb-LxoRqmQC_ppLnTR3o1t7fBE48dDfWfwqajndqE&s=10",
      price: 1500,
      originalPrice: 2000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 35,

      name: "Leather Mega safe 13 pro max cover",
      brand: "Iphone",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFccyZqMmwWoYEd5gzb9DAeCoKwn9T2ogAXbmQCsvb3L7Xv__oSezvcPI&s=10",
      price: 2000,
      originalPrice: 2500,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 36,

      name: "Leather Mega safe 15 pro max cover",
      brand: "Iphone",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUUzXCUHlhb9GBGdfEugb2QtGtGOgx-EZMcyQo1WT4nQ&s",
      price: 2500,
      originalPrice: 3000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 37,

      name: "Leather Mega safe 16 pro max cover",
      brand: "Iphone",
      image: "https://cellstory.pk/cdn/shop/files/FineWoven15.webp?v=1729090509",
      price: 1500,
      originalPrice: 2000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 38,

      name: "Leather Mega safe 17 pro max cover",
      brand: "Iphone",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNtwcoIXT5jFNfWT30L1joQD9Vf-sroPvMKYuIEa6sWSMBKVsdi8pR1lg&s=10",
      price: 1500,
      originalPrice: 2000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 39,

      name: "Type C iphone cable",
      brand: "Iphone",
      image: "https://pakistanstore.pk/wp-content/uploads/2024/07/Type-C-to-C-Cable.jpg",
      price: 1500,
      originalPrice: 2000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 40,

      name: "Ipad mini 6 case",
      brand: "Ipad",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5IR0yYLilsc69l95GuzQCXpDY-3gQ-mODzUwCZ5ej8WoJfY0GgwtYGY01&s=10",
      price: 2500,
      originalPrice: 3000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 41,

      name: "flip 5 transparent case",
      brand: "Samsung",
      image: "https://microless.com/cdn/products/f0ec8c4fdcd7d3db1f2ef5120c7adaf8-hi.jpg",
      price: 2500,
      originalPrice: 3000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 42,

      name: "Macbook air 256 15 inch",
      brand: "Apple",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6oJADwmommDTvHBWczH4Qj23esL0WINHMwiCB3BWioA&s=10",
      price: 25000,
      originalPrice: 3000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 43,

      name: "Macbook air m2 chip 256 gb",
      brand: "Apple",
      image: "https://static.webx.pk/files/4012/Images/3-4012-1130747-020822071004672.jpg",
      price: 27200,
      originalPrice: 30000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 44,

      name: "Screen Protector Macbook",
      brand: "Apple",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIqPeXXsYesdxLbqVhVeXuUjGsdztMOTsx4G2nvzRN1971i5Ckn0hd4jo&s=10",
      price: 2500,
      originalPrice: 3000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
     {
      id: 45,

      name: "macbook air m1 chip 256 gb",
      brand: "Apple",
      image: "https://laptopworld.com.pk/wp-content/uploads/2023/11/Used-Macbook-Air-M1-2020-scaled.jpg",
      price: 196000,
      originalPrice: 200000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
   {
      id: 46,

      name: "Macbook type C charger 87W",
      brand: "Apple",
      image: "https://www.itpalacehub.pk/wp-content/uploads/2024/03/96W-TYPE-C-01.jpg",
      price: 14000,
      originalPrice: 20000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 47,

      name: "Macbook air m4 chip 256 gb",
      brand: "Apple",
      image: "https://virtu.net/wp-content/uploads/2025/05/Buying-Guide-Product-Picture-Bundle-Website-Catalogue-Thumbnail-1-1.png",
      price: 330000,
      originalPrice: 350000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
     {
      id: 48,

      name: "Macbook Type C charger 61W",
      brand: "Apple",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRLvKaq7b8tXpMJikaRVFrsOsNhvyKG0LYySZNPHmUbt7nhNfFk-wQhmE&s=10",
      price: 8500,
      originalPrice: 9000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 49,

      name: "Macbook air 2018 256 gb",
      brand: "Apple",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUH3fRBjtNxk3m7BbtU4s-DCYMgYenTwkz--G7TrRVBOYiP7GiAsH2MDA&s=10",
      price: 8500,
      originalPrice: 9000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
    {
      id: 50,

      name: "Macbook Type C charger 61W",
      brand: "Apple",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLEXCaRZs0eDSw5c1ApRKe9hnnK53t3NbXJ4sd36ESzQbSCH8cRTzzPYIG&s=10",
      price: 8500,
      originalPrice: 9000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923001234567",
    },
     {
      id: 51,

      name: "Macbook Pro M5 chip",
      brand: "Apple",
      image: "https://jang.com.pk/assets/uploads/updates/2026-03-03/61024_4608654_macbook-proooo_updates.jpg",
      price: 520000,
      originalPrice: 580000,
      rating: 4.9,
      reviews: 540,
      stock: 12,
      whatsappNumber: "923433333315",
    },
    
  ];

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5 lg:grid-cols-4 xl:grid-cols-5">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          id={product.id}
          name={product.name}
          brand={product.brand}
          image={product.image}
          price={product.price}
          originalPrice={product.originalPrice}
          rating={product.rating}
          reviews={product.reviews}
          stock={product.stock}
          // whatsappNumber={product.whatsappNumber}
        />
      ))}
    </div>
  );
}