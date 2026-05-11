fetch("https://fakestoreapi.com/products")
    .then((products)=>products.json())
    .then((data)=>console.log(data))
    .catch((error)=>console.log(error.message));