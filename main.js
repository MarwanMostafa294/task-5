const products = [
    {
        title: "Lenovo IdeaPad 3 Laptop",
        price: 18500,
        category: "Electronics",
        inStock: true,
        rating: 4.6
    },
    {
        title: "Wireless Bluetooth Headphones",
        price: 750,
        category: "Electronics",
        inStock: false,
        rating: 4.3
    },
    {
        title: "Nike Running Shoes",
        price: 2200,
        category: "Fashion",
        inStock: true,
        rating: 4.7
    },
    {
        title: "Men Cotton T-Shirt",
        price: 350,
        category: "Fashion",
        inStock: true,
        rating: 4.1
    },
    {
        title: "Samsung 55-inch Smart TV",
        price: 14500,
        category: "Electronics",
        inStock: true,
        rating: 4.8
    },
    {
        title: "Office Chair – Ergonomic",
        price: 4800,
        category: "Furniture",
        inStock: false,
        rating: 4.4
    },
    {
        title: "Wooden Study Desk",
        price: 3900,
        category: "Furniture",
        inStock: true,
        rating: 4.5
    },
    {
        title: "Classic Leather Wallet",
        price: 900,
        category: "Fashion",
        inStock: true,
        rating: 4.2
    }
];



const filterOne = products.filter((product)=>product.inStock)
for (const product of filterOne) {
console.log(`product name : ${product.title}`)
}


const filterTwo = products.filter((product)=>product.price<1000)
for (const product of filterTwo) {
    console.log(`product name : ${product.title} - Price :${product.price}`);
    
}

const filterThree = products.filter((product)=>product.rating>=4.5)
for (const product of filterThree) {
    console.log(`product name :${product.title} - Rating : ${product.rating}`);
}

const filterFour = products.filter((product)=>product.inStock && product.category === "Electronics" && product.price < 5000)
for (const product of filterFour) {
    console.log(`product name :${product.title} - Price : ${product.price} - Rating : ${product.rating}`);
}