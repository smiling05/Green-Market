const products = [
    { 
        id: 1, 
        name: "ผักกาดแก้ว", 
        description: "สด กรอบ เหมาะสำหรับทำสลัดหรือแซนด์วิช.", 
        price: 45, 
        image: "https://st.bigc-cs.com/cdn-cgi/image/format=webp,quality=90/public/media/catalog/product/05/02/0213405/thumbnail/0213405_1-20250321102503-.jpg" 
    },
    { 
        id: 2, 
        name: "มะเขือเทศเชอร์รี่", 
        description: "ลูกเล็ก รสหวานอมเปรี้ยว ใช้ตกแต่งหรือกินเล่น.", 
        price: 65, 
        image: "https://www.foodgallery.co.th/wp-content/uploads/2018/06/Tomato-Cherry-On-Vine.jpg" 
    },
    { 
        id: 3, 
        name: "แครอท", 
        description: "หัวใหญ่ สีส้มสด อุดมด้วยเบต้าแคโรทีน.", 
        price: 35, 
        image: "https://media.komchadluek.net/media/img/size1/2021/07/15/cid76eaba7d6gkgd6hj7a.jpg?x-image-process=style/lg-webp" 
    },
    { 
        id: 4, 
        name: "บรอกโคลี", 
        description: "ดอกแน่น สีเขียวเข้ม มีวิตามินสูง.", 
        price: 79, 
        image: "https://s359.thaicdn.net//pagebuilder/c5631452-5ddb-426c-8129-7da72d8f1fea.jpg" 
    },
    { 
        id: 5, 
        name: "คะน้า", 
        description: "ใบใหญ่ ก้านกรอบ นิยมนำไปผัดน้ำมันหอย.", 
        price: 40, 
        image: "https://www.clinicneo.com/wp-content/uploads/2021/05/-4.jpg-4.jpg" 
    },
    { 
        id: 6, 
        name: "พริกหวานสีแดง", 
        description: "เม็ดใหญ่ หวาน ไม่มีรสเผ็ด ใช้ทำอาหารได้หลายเมนู.", 
        price: 85, 
        image: "https://hkm.hrdi.or.th//upload/images/Thumbimg/20150811131455.jpg" 
    },
    { 
        id: 7, 
        name: "เห็ดออรินจิ", 
        description: "เนื้อแน่น เคี้ยวเพลิน เหมาะสำหรับย่างหรือผัด.", 
        price: 95, 
        image: "https://s.isanook.com/he/0/ud/0/4517/istock_63533003_medium.jpg?ip/crop/w1200h700/q80/webp" 
    },
    { 
        id: 8, 
        name: "ข้าวโพดหวาน", 
        description: "ฝักใหญ่ เม็ดเหลืองทอง รสชาติหวานมัน.", 
        price: 50, 
        image: "https://cms.dmpcdn.com/food/2023/01/06/c300dcc0-8da4-11ed-87fc-63f8136dd88d_webp_original.jpg" 
    },
    { 
        id: 9, 
        name: "หอมหัวใหญ่", 
        description: "หัวใหญ่ เนื้อแน่น รสชาติหวานเมื่อนำไปปรุงสุก.", 
        price: 30, 
        image: "https://img.lazcdn.com/g/p/3138bbdce363ca1bb519166f1bca3355.jpg_720x720q80.jpg_.webp" 
    },
    { 
        id: 10, 
        name: "กระเทียม", 
        description: "กลีบใหญ่ กลิ่นหอม เป็นส่วนผสมหลักในครัวไทย.", 
        price: 25, 
        image: "https://medthai.com/wp-content/uploads/2013/07/Garlic-1.jpg" 
    },
    { 
        id: 11, 
        name: "ผักชี", 
        description: "ใบสวย รากหอม ใช้โรยหน้าหรือใส่ในน้ำซุป.", 
        price: 20, 
        image: "https://image.makewebeasy.net/makeweb/m_1920x0/10fpwExto/products/%E0%B8%9C%E0%B8%B1%E0%B8%81%E0%B8%8A%E0%B8%B5.jpg?v=202405291424" 
    },
    { 
        id: 12, 
        name: "มันฝรั่ง", 
        description: "หัวกลมใหญ่ เนื้อนุ่ม ใช้ทำเฟรนช์ฟรายส์หรืออบ.", 
        price: 49, 
        image: "https://cms.dmpcdn.com/food/2023/02/16/e768fb60-adbb-11ed-abff-2398d9706d3c_webp_original.jpg" 
    },
    { 
        id: 13, 
        name: "กะหล่ำปลี", 
        description: "หัวแน่น สีเขียวอ่อน เหมาะสำหรับผัดหรือทำซุป.", 
        price: 42, 
        image: "https://spfresh.co.th/wp-content/uploads/2022/10/%E0%B8%81%E0%B8%B0%E0%B8%AB%E0%B8%A5%E0%B9%88%E0%B8%B3%E0%B8%9B%E0%B8%A5%E0%B8%B5%E0%B8%82%E0%B8%B2%E0%B8%A7-2.jpg" 
    },
    { 
        id: 14, 
        name: "หน่อไม้ฝรั่ง", 
        description: "ลำต้นอ่อน กรอบ หวาน นิยมนำไปลวกจิ้ม.", 
        price: 110, 
        image: "https://ci.lnwfile.com/_/ci/_raw/76/qy/y8.jpg" 
    },
    { 
        id: 15, 
        name: "ผักโขม", 
        description: "ใบสีเขียวเข้ม มีธาตุเหล็กสูง เหมาะสำหรับซุปครีม.", 
        price: 55, 
        image: "https://happygrocers.co/cdn/shop/files/Amaranth2-2.jpg?crop=center&height=640&v=1689657258&width=640" 
    },
    { 
        id: 16, 
        name: "บีทรูท", 
        description: "หัวสีม่วงเข้ม รสหวาน ดื่มเป็นน้ำเพื่อสุขภาพ.", 
        price: 69, 
        image: "https://image.makewebcdn.com/makeweb/m_1920x0/aNSsujWTa/FruitandVegs/Picture44.png?v=202405291424" 
    },
    { 
        id: 17, 
        name: "ถั่วฝักยาว", 
        description: "ฝักยาว สีเขียวสด ใช้ทำส้มตำหรือผัด.", 
        price: 35, 
        image: "https://medthai.com/wp-content/uploads/2013/07/Yard-Long-bean-1.jpg" 
    },
    { 
        id: 18, 
        name: "ขิงอ่อน", 
        description: "หัวอ่อน สีเหลืองอ่อน กลิ่นหอม มีรสเผ็ดเล็กน้อย.", 
        price: 45, 
        image: "https://www.calforlife.com/image/food/Young-ginger-raw.jpg" 
    },
    { 
        id: 19, 
        name: "ผักกาดขาว", 
        description: "ใบอ่อน กรอบ เหมาะสำหรับแกงจืดหรือสุกี้.", 
        price: 38, 
        image: "https://f.ptcdn.info/327/065/000/pvo12myggJ48pC94NKB-o.jpg" 
    },
    { 
        id: 20, 
        name: "แตงกวา", 
        description: "ผลยาว สีเขียวอ่อน สดชื่น เหมาะสำหรับกินคู่กับน้ำพริก.", 
        price: 29, 
        image: "https://i0.wp.com/fsccth.com/wp-content/uploads/2024/08/2-1.png?w=1200&ssl=1" 
    },
];

export default products;