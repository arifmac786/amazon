 
export let cart = JSON.parse(localStorage.getItem('cart'));

if(!cart){
  cart = [ 
  {
    productId:'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
    quantity:2,
    deliveryOptionId:'1'

  },
  {
    productId:'15b6fc6f-327a-4ec4-896f-486349e85a3d',
    quantity:1,
     deliveryOptionId:'2'

  },
  {
    productId:'83d4ca15-0f35-48f5-b7a3-1ea210004f2e',
    quantity:3,
    deliveryOptionId:'3'
  }
]
}



function saveToStorage(){
  localStorage.setItem("cart",JSON.stringify(cart))
}


export function addToCart(productId){
  let matching;

     cart.forEach((item)=>{
        if(productId === item.productId){
            matching = item
        }

     })

     if(matching){
        matching.quantity += 1
     }else{

     cart.push({
        productId:productId,
        quantity:1,
         deliveryOptionId:'1'
     })}
     saveToStorage();
}

export function updateCartQuantity(){
   let cartQuantity = 0
     cart.forEach((item)=>{
        cartQuantity += item.quantity
     })
      document.querySelector('.cart-quantity').innerText = cartQuantity
        
}


export function removeFromCart(productId){
    const newCart = [];

    cart.forEach((cartItem)=>{
      if(cartItem.productId !== productId){
        newCart.push(cartItem)
      }
    })

    cart = newCart
    saveToStorage();
}

// export function removeFromCart(productId){
//     cart = cart.filter((cartItem)=>cartItem.id !== productId)
// }

export function updateDeliveryOption(productId,deliveryOptionId){
 let matching;

     cart.forEach((item)=>{
        if(productId === item.productId){
            matching = item
        }

     })
matching.deliveryOptionId = deliveryOptionId
saveToStorage()
  

}