
// Data array of object.
const products = [ 
{ 
    id: 1,
    name: "Sugar",
    price: 3,
    qty:  10
},
{
    id: 2,
    name: "Milk",
    price: 8,
    qty:  8
},
{
    id: 3,
    name: "Pasta",
    price: 5,
    qty:  14
},
];


// Algrothim:

// 1. id exist.
// 2. id is must a number.
// 3. name exist.
// 4. name is string.
// 5. price exist.
// 6. price is must be number.
// 7. qty exist.
// 8. qty is must be number.

function validationProduct(product) {
    if (!product.id) {
        return "Id is required"
    }

    if (typeof(product.id) !== "number" || !Number.isInteger(product.id)) {
        return "Id must be a number";
    }

    if (!product.name) {
        return "Name is required"
    }
 
    if(typeof(product.name) !== "string") {
        return "Name must be string"
    };

   if (product.price === undefined) {
        return "Price is required"
    }
   if (typeof(product.price) !== "number") {
    return "Price is a number";
   }

   if (product.qty === undefined) {
    return "Qty is required";
  }

   if (typeof(product.qty) !== "number" || !Number.isInteger(product.qty)) {
    return "qty is must be a number"
   };
}

function findById(id) {
    return products.find(product => product.id === id);
}
findById(2);

function findIndexProduct(id) {
   const index = products.findIndex(product => product.id === id)
   return index;
}
findIndexProduct()

// Algorithm:

// 1. Receive product.
// 2. Validate the product.
// 3. If validation fails, return the error.
// 4. Check every existing product.
// 5. If the ID already exists, return an error.
// 6. Add the product to products.
// 7. Return updated products.

function addProduct(product) {
  
    const error = validationProduct(product)

    if (error) {
        return error;
    }

   for (let i = 0; i < products.length; i++) {
 
     if (products[i].id === product.id) {
        return "Please change you ID"
     }
   }

 products.push(product)
 return products;
}

addProduct({id: 4, name: "Vimto", price: 3.5, qty: 4});

// Algrothim:

// 2. Find product by id.
// 3. delete one id.
// 4. return products.

function removeProductId(id) {
    const index = findIndexProduct(id)

    if (index !== -1) {
         products.splice(index, 1)
    }
    return products;
}
removeProductId();

// Algrothim:

// 2. find ids.
// 3. compare id.
// 4. delete multi id.
// 5. return updated products

function removeMultiProduct(ids) {
    const deleteMulti = products.filter(product => !ids.includes(product.id));
    
    products.splice(0, products.length, ...deleteMulti);

     return products
     
}
removeMultiProduct([1, 3]);

// Algorithm:
// 1. Find product by id.
// 2. If product doesn't exist, return error.
// 3. Create the updated product.
// 4. Find the product index.
// 5. Replace the old product with the updated product.
// 6. Return updated products.

function updateProduct(id, update) {
   const product = findById(id)
    
   if (!product) {
    return  "Product Not found";
   }
  
   const newOb = {
    id: product.id,
    name: product.name,
    price: product.price,
    qty: product.qty
   };
   
   const updateprod = {
    ...newOb,
    ...update
   };

   const index = findIndexProduct(id);
  products[index] = updateprod;

  return updateprod
}
updateProduct(2,{ name: "Henna", price: 10});



// Algrothim:
// 1. Create searchProduct().
// 2. Receive the keyword.
// 3. Validate the keyword.
// 4. Create an empty array to store matching products.
// 5. Check every product one by one.
// 6. Compare the product name with the keyword.
// 7. If it matches, add the product to the result array.
// 8. Return the result array.

function searchProduct(keyword) {
     const result = [];

    for (let i = 0; i < products.length; i++) {
       if (products[i].name.toLowerCase().includes(keyword.toLowerCase())) {
        result.push(products[i])
       }
    }
    return result;
};
searchProduct("i");

// Soo celi product-ka qty-goodu ka yar yahay limit.
// getLowerStockProducts(limit).
// Algorithm:

// 1. Create an empty result array.
// 2. Check every product one by one.
// 3. Compare the product quantity with the limit.
// 4. If the quantity is less than the limit,
//  add the product to the result array.
// 5. Otherwise, skip it.
// 6. Return the result array.

function getLowerStockProducts(limit){
    const result = [];
 for (let i = 0; i < products.length; i++){
    const proLi = products[i];
    if (proLi.qty < limit) {
        result.push(proLi);
    }
 }
 return result
}
getLowerStockProducts(15);


// Algorithm:

// 1. Compare two products by price.
// 2. Return a negative value if the first price is smaller.
// 3. Return a positive value if the first price is larger.
// 4. Repeat until the products are sorted.

function sortProductsByPrice(){
    const sorted = products.sort((productOne, productTwo) => 
        productOne.price - productTwo.price);
   return sorted;
}
sortProductsByPrice();


function sortProductsByQty() {
   return products.sort((product1, product2) => 
    product1.qty - product2.qty
    )
};
sortProductsByQty();


//getTotalInventoryValue;
// soo hel wadarta guud ee qiimaha badecada ama agabka keydka ganacsiga.

// Algorithm:
// 1. Check every product.
// 2. Calculate product value (price × qty).
// 3. Add the value to the running total.
// 4. Repeat for all products.
// 5. Return the total.

function getTotalInventoryValue() {
 const total = products.reduce((acc, product) =>  {
  acc += product.qty * product.price;
    

   return acc;
  }, 0)
  return total;
}
getTotalInventoryValue()

//getMostExpensiveProduct();
// Algorithm:
// 1. Check every product one by one.
// 2. Compare the current product with the current most expensive product.
// 3. If the current product is more expensive, replace the most expensive product.
// 4. Otherwise, keep the current most expensive product.
// 5. Return the most expensive product.

function getMostExpensiveProduct() {
  return products.reduce((acc, product) => {
   return acc.price > product.price ? acc : product;
  }, products[0])
   
};
getMostExpensiveProduct()


// Algorithm:

// 1. check every product one by one.
// 2. increase the stock of the current product.
// 3. repeat for all products.
// 4. return the updated products.

function increaseStock(amount) {
   products.forEach(product => {
    product.qty += amount
  })
 return products
}
increaseStock(10);


// Algorithm:

// 1. Check every product one by one.
// 2. If the current product has enough stock:
//    - decrease its qty.
// 3. Otherwise:
//    - skip this product.
// 4. repeat for all products.
// 5. return the updated products.

function decreaseStock(amount) {
  products.forEach(product => {
    if (product.qty < amount) {
       return;
    }
    product.qty -= amount;
  })
  return products;

}
decreaseStock(2);

function showProducts() {
    console.log(products)
}
showProducts()

function getSummaryInventory() {
    const totalInventory = getTotalInventoryValue();
    const expensiveProd = getMostExpensiveProduct()
    const totalLower = getLowerStockProducts(15);


    return {
        totalInventory,
        expensiveProd,
        totalLower
    }
}
console.log(getSummaryInventory())