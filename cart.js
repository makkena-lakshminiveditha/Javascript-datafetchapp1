// let bg = document.getElementById('bg');
// let data = JSON.parse(localStorage.getItem('cart'));
// let sum =0;

// function toCreateCard(product){
//     let div = document.createElement('div');
//     div.classList.add('card');
//     bg.appendChild(div);
    
//     let img = document.createElement('img');
//     img.classList.add('img');
//     img.src = product.image
//     div.appendChild(img);

//     let h2 = document.createElement("h2");
//     h2.textContent = product.title.substr(0,30);
//     h2.classList.add("title")
//     div.appendChild(h2);

//     let p = document.createElement("p");
//     p.textContent = product.description.substr(0,120);
//     p.classList.add("des")
//     div.appendChild(p);

//     let h3 = document.createElement("h3");
//     h3.textContent = "price: "+product.price;
//     h3.classList.add("price");
//     div.appendChild(h3);

//     let h4 = document.createElement("h4");
//     h4.textContent = "rating: "+product.rating.rate+"("+product.rating.count+")";
//     div.appendChild(h4);

//     let button = document.createElement("button");
//     button.classList.add('btn')
//     button.textContent="Delete";
//     div.appendChild(button);

//     button.onclick  = function(){
//         let index = data.indexOf(product)
//         data.splice(index,1)
//         sum-=product.price;
//         localStorage.setItem('cart',JSON.stringify(data))
//         bg.removeChild(div)

//     }

// }
// for(i of data){
//     toCreateCard(i)
// }

// for(let i of data){
//     sum+=(i.price)
// }

// let h1 = document.createElement('h1')
// h1.textContent = 'Totalprice' = sum


let bg = document.getElementById('bg');
let data = JSON.parse(localStorage.getItem('cart')) || [];
let sum = 0;
let cartsearch = document.getElementById('cartsearch')
console.log(data); // Debug check

function toCreateCard(product){
    let div = document.createElement('div');
    div.classList.add('card');
    bg.appendChild(div);
    
    let img = document.createElement('img');
    img.classList.add('img');
    img.src = product.image;
    div.appendChild(img);

    let h2 = document.createElement("h2");
    h2.textContent = product.title.substr(0,30);
    h2.classList.add("title");
    div.appendChild(h2);

    let p = document.createElement("p");
    p.textContent = product.description.substr(0,120);
    p.classList.add("des");
    div.appendChild(p);

    let h3 = document.createElement("h3");
    h3.textContent = "Price: $" + product.price;
    h3.classList.add("price");
    div.appendChild(h3);

    let h4 = document.createElement("h4");
    h4.textContent = "Rating: " + product.rating.rate + " (" + product.rating.count + ")";
    div.appendChild(h4);

    let button = document.createElement("button");
    button.classList.add('btn');
    button.textContent = "Delete";
    div.appendChild(button);

    button.onclick = function(){
        let index = data.indexOf(product);
        data.splice(index,1);
        sum -= product.price;
        localStorage.setItem('cart', JSON.stringify(data));
        bg.removeChild(div);
        totalDisplay.textContent = 'Total Price: $' + sum.toFixed(2);
    }
}

for (let i of data){
    toCreateCard(i);
    sum += i.price;
}

let totalDisplay = document.createElement('h1');
totalDisplay.textContent = 'Total Price: $' + sum.toFixed(2);
bg.appendChild(totalDisplay);



cartsearch.onkeyup=function(event){
    let arr = []
    for(let i of data){
        if(i.title.toLowerCase().includes(event.target.value.toLowerCase())){
            arr.push(i);
        }
    }
    bg.textContent = '';
    if(arr.length ==0){
        let h1 = document.createElement('h1');
        h1.textContent = 'No products found.';
        h1.style.color = 'red';
        h1.style.display='flex';
        h1.style.justifyContent = 'center';
        h1.style.alignItems = 'center';
        h1.style.height = '100vh';
        bg.appendChild(h1);

    }else{
        for(i of arr){
            toCreateCard(i);
        }
    }
}
