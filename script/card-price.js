

function getElement(id) {
    const element = document.getElementById(id)
    return element;
}



//delegation

getElement("product-box").addEventListener('click',function(e){
    if(e.target.className.includes="card-btn"){
     const cardBtn = e.target;
     const cardImg= cardBtn.parentNode.parentNode.children[0].children[0].src;
   const cardTitle = cardBtn.parentNode.parentNode.children[1].children[1].innerText;
   const cardPrice = cardBtn.parentNode.parentNode.children[1].children[2].children[0].innerText;

    const totalPrice = getElement('total-price').innerText
    const currentTotal = Number(cardPrice)+Number(totalPrice);
    getElement('total-price').innerText = currentTotal.toFixed(2);

    const cartContainer = getElement('cart-container')
    const newCart=document.createElement('div')
    newCart.innerHTML=`
         <div class="bg-gray-300  flex justify-between p-5 rounded-[10px]">
                            <img src="${cardImg}" alt="" class="w-10">
                            <div>
                                <h2>${cardTitle}</h2>
                                <p>${cardPrice} Tk</p>
                            </div>

                        </div> 
    `
   cartContainer.append(newCart);

   const totalQuantity = getElement('total-quantity').innerText;
    const currentQuantity = Number(totalQuantity)+ 1;
    getElement('total-quantity').innerText=currentQuantity;




     
        
    }
})






//traverse technique

// const cardBtns = document.getElementsByClassName('card-btn')
// for(const cardBtn of cardBtns){
//     cardBtn.addEventListener('click', function(){

//    const cardImg= cardBtn.parentNode.parentNode.children[0].children[0].src;
//    const cardTitle = cardBtn.parentNode.parentNode.children[1].children[1].innerText;
//    const cardPrice = cardBtn.parentNode.parentNode.children[1].children[2].children[0].innerText;

//     const totalPrice = getElement('total-price').innerText
//     const currentTotal = Number(cardPrice)+Number(totalPrice);
//     getElement('total-price').innerText = currentTotal.toFixed(2);

//     const cartContainer = getElement('cart-container')
//     const newCart=document.createElement('div')
//     newCart.innerHTML=`
//          <div class="bg-gray-300  flex justify-between p-5 rounded-[10px]">
//                             <img src="${cardImg}" alt="" class="w-10">
//                             <div>
//                                 <h2>${cardTitle}</h2>
//                                 <p>${cardPrice} Tk</p>
//                             </div>

//                         </div> 
//     `
//    cartContainer.append(newCart);

//    const totalQuantity = getElement('total-quantity').innerText;
//     const currentQuantity = Number(totalQuantity)+ 1;
//     getElement('total-quantity').innerText=currentQuantity;



//     })


    
// }









//  traditional way

// document.getElementById('card-btn-1').addEventListener('click', function () {
//     const title = getElement('card-title-1').innerText;
//     const price = getElement('card-price-1').innerText;
//     // console.log(title, price)
//     // total price 
//     const totalPrice = getElement('total-price').innerText;

//     // calculet
//     const currentTotal = Number(price) + Number(totalPrice);
//     //  add
//     getElement('total-price').innerText = currentTotal.toFixed(2);

//     const cartContainer = getElement('cart-container')
//     const newCart = document.createElement('div')
//     newCart.innerHTML = `
                //   <div class="bg-gray-300  flex justify-between p-5 rounded-[10px]">
                //             <img src="./assets/kitchen-1.png" alt="" class="w-10">
                //             <div>
                //                 <h2>${title}</h2>
                //                 <p>${price} Tk</p>
                //             </div>

                //         </div>
    
//     `;

//     cartContainer.append(newCart)

// })

