const products=window.BAKERY_PRODUCTS||[];
let cart=JSON.parse(localStorage.getItem("bakeryCart")||"[]");
const $=id=>document.getElementById(id);
const cartButton = $("cart-fab");

if (cartButton) {
  document.body.appendChild(cartButton);

  cartButton.style.setProperty("position", "fixed", "important");
  cartButton.style.setProperty("left", "auto", "important");
  cartButton.style.setProperty("right", "20px", "important");
  cartButton.style.setProperty("top", "auto", "important");
  cartButton.style.setProperty("bottom", "20px", "important");
  cartButton.style.setProperty("z-index", "1000", "important");
}

const money=n=>n.toLocaleString("ru-RU")+" ₽";
function save(){localStorage.setItem("bakeryCart",JSON.stringify(cart));renderCart()}
function renderProducts(filter="all"){
  $("products").innerHTML=products.filter(p=>filter==="all"||p.category===filter).map(p=>'<article class="product"><img src="'+p.image+'" alt="'+p.name+'"><div><h3>'+p.name+'</h3><p>'+p.desc+'</p><div class="product-bottom">'+money(p.price)+'<button data-add="'+p.id+'">+</button></div></div></article>').join("");
}
let previousCartCount = -1;
function renderCart(){
  const count = cart.reduce((n,p)=>n+p.qty,0);
  $("count").textContent=count;
  $("count").setAttribute("aria-label",count+" товаров");
  if(count!==previousCartCount){
    $("count").classList.remove("changed");
    void $("count").offsetWidth;
    $("count").classList.add("changed");
    previousCartCount=count;
  }
  $("cart-items").innerHTML=cart.map(p=>'<div class="line"><span>'+p.name+' × '+p.qty+'</span><b>'+money(p.price*p.qty)+'</b><button data-remove="'+p.id+'">−</button></div>').join("");
  $("total").textContent="Итого: "+money(cart.reduce((n,p)=>n+p.price*p.qty,0));
}
function open(id){$("shade").classList.add("show");$(id).classList.add("show")}
function close(){ $("shade").classList.remove("show");$("cart").classList.remove("show");$("modal").classList.remove("show")}
document.querySelector(".filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;document.querySelectorAll(".filters button").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderProducts(b.dataset.filter)});
$("products").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const p=products.find(x=>x.id===Number(b.dataset.add));const old=cart.find(x=>x.id===p.id);if(old)old.qty++;else cart.push({...p,qty:1});save()});
$("cart-items").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(!b)return;const p=cart.find(x=>x.id===Number(b.dataset.remove));p.qty--;if(!p.qty)cart=cart.filter(x=>x.id!==p.id);save()});
$("cart-fab").onclick=()=>open("cart");$("cart-close").onclick=close;$("modal-close").onclick=close;$("shade").onclick=close;
$("checkout").onclick=()=>{if(!cart.length){alert("Корзина пока пуста");return}open("modal")};
$("order-form").addEventListener("submit",e=>{e.preventDefault();const order={name:$("customer").value,phone:$("phone").value,address:$("address").value,time:$("time").value,payment:$("payment").value,items:cart,total:cart.reduce((n,p)=>n+p.price*p.qty,0),createdAt:new Date().toISOString()};const orders=JSON.parse(localStorage.getItem("bakeryOrders")||"[]");orders.push(order);localStorage.setItem("bakeryOrders",JSON.stringify(orders));cart=[];save();close();e.target.reset();alert("Заказ принят! Это демонстрационный сайт, оплата не производится.")});
$("login").onclick=()=>alert("Демо-версия: аккаунты пока не подключены. Заказы и корзина сохраняются в этом браузере.");
renderProducts();renderCart();