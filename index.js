let bg = document.getElementById('bg');
let cartbtn = document.getElementById('cartbtn')
let search = document.getElementById('search')
function getDataFromLocalStorage(){
    let data = localStorage.getItem('cart');
    if(data == null){
        return []
    }else{
        return JSON.parse(data);
    }
}

let productDetails = getDataFromLocalStorage();
let allProducts = [];
console.log(productDetails)

let count = 0
function toCreateCard(product){
    let div = document.createElement('div');
    div.classList.add('card');
    bg.appendChild(div);
    
    let img = document.createElement('img');
    img.classList.add('img');
    img.src = product.image
    div.appendChild(img);


    let h2 = document.createElement("h2");
    h2.textContent = product.title.substr(0,30);
    h2.classList.add("title")
    div.appendChild(h2);

    let p = document.createElement("p");
    p.textContent = product.description.substr(0,120);
    p.classList.add("des")
    div.appendChild(p);

    let h3 = document.createElement("h3");
    h3.textContent = "price: "+product.price;
    h3.classList.add("price");
    div.appendChild(h3);

    let h4 = document.createElement("h4");
    h4.textContent = "rating: "+product.rating.rate+"("+product.rating.count+")";
    div.appendChild(h4);

    let button = document.createElement("button");
    button.classList.add('btn')
    button.textContent="Add to cart";
    div.appendChild(button);

    button.onclick = function(){
        count++;
        alert('Item added successfully!')
        cartbtn.textContent = 'Cart (' + count + ')';
        productDetails.push(product)
        localStorage.setItem('cart',JSON.stringify(productDetails));

        
    }


}

function fetchData(){
    fetch('https://fakestoreapi.com/products').then(function(data){
        return data.json()
    }).then(function(data){
        allProducts = data;
        for (let i of data){
            toCreateCard(i)
        }
    })
    .catch(function(err){
        console.log(err);
    })
}
fetchData();


search.onkeyup=function(event){
    let arr = []
    for(let i of allProducts){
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