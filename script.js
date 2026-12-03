const menu = [
 {id:1,name:"Grilled Chicken Bowl",category:"Mains",price:850,desc:"Tender grilled chicken, fresh greens and a bright house dressing.",img:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=80"},
 {id:2,name:"Classic Beef Burger",category:"Mains",price:750,desc:"A juicy beef patty, crisp lettuce and our signature sauce.",img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80"},
 {id:3,name:"Creamy Pasta",category:"Mains",price:900,desc:"Comforting pasta tossed in a silky, flavour-packed sauce.",img:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=700&q=80"},
 {id:4,name:"Loaded Fries",category:"Sides",price:450,desc:"Golden crispy fries with delicious toppings and a dip.",img:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=80"},
 {id:5,name:"Garden Fresh Salad",category:"Sides",price:550,desc:"Crunchy seasonal vegetables with a light, zesty dressing.",img:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80"},
 {id:6,name:"Fresh Fruit Juice",category:"Drinks",price:300,desc:"A refreshing glass of fruity goodness, served chilled.",img:"https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=700&q=80"},
 {id:7,name:"Iced Coffee",category:"Drinks",price:350,desc:"Smooth coffee poured over ice for a cool pick-me-up.",img:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=80"},
 {id:8,name:"Chocolate Cake",category:"Desserts",price:400,desc:"Rich, soft chocolate cake for your sweet little moment.",img:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80"},
 {id:9,name:"Vanilla Ice Cream",category:"Desserts",price:250,desc:"Cool, creamy and wonderfully simple.",img:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=700&q=80"}
];
let cart = [];
let activeCategory = "All";
const money = n => "KSh " + n.toLocaleString("en-KE");
const grid = document.getElementById("menuGrid");
function renderMenu(){
 const term = document.getElementById("searchInput").value.toLowerCase();
 const items = menu.filter(x => (activeCategory==="All" || x.category===activeCategory) && (x.name.toLowerCase().includes(term)||x.desc.toLowerCase().includes(term)));
 grid.innerHTML = items.length ? items.map(x=>`<article class="food-card"><img src="${x.img}" alt="${x.name}" loading="lazy"><div class="food-info"><div class="food-top"><h3>${x.name}</h3><span class="food-price">${money(x.price)}</span></div><p>${x.desc}</p><div class="food-bottom"><span class="category-tag">${x.category}</span><button class="add-button" data-add="${x.id}" aria-label="Add ${x.name} to order">+</button></div></div></article>`).join("") : '<p>No dishes found. Try another search.</p>';
}
function addItem(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});renderCart();}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);renderCart();}
function renderCart(){
 const count=cart.reduce((s,x)=>s+x.qty,0),total=cart.reduce((s,x)=>s+menu.find(m=>m.id===x.id).price*x.qty,0);
 document.getElementById("cartCount").textContent=count;document.getElementById("cartTotal").textContent=money(total);
 document.getElementById("cartItems").innerHTML=cart.length?cart.map(x=>{const m=menu.find(y=>y.id===x.id);return `<div class="cart-row"><div><strong>${m.name}</strong><small>${money(m.price)} each</small></div><div class="quantity"><button data-qty="${m.id}" data-delta="-1" aria-label="Remove one">−</button><span>${x.qty}</span><button data-qty="${m.id}" data-delta="1" aria-label="Add one">+</button></div></div>`}).join(""):'<p class="empty-cart">Your basket is waiting for something delicious.</p>';
}
function showCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("overlay").classList.add("show");}
function hideCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("overlay").classList.remove("show");}
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderMenu();});
document.getElementById("searchInput").addEventListener("input",renderMenu);
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)addItem(Number(b.dataset.add));});
document.getElementById("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-qty]");if(b)changeQty(Number(b.dataset.qty),Number(b.dataset.delta));});
document.getElementById("openCart").addEventListener("click",showCart);
document.getElementById("closeCart").addEventListener("click",hideCart);
document.getElementById("overlay").addEventListener("click",hideCart);
document.getElementById("checkoutButton").addEventListener("click",()=>{if(!cart.length){alert("Please add a dish to your order first.");return;}hideCart();document.getElementById("checkoutModal").classList.add("show");});
document.getElementById("closeCheckout").addEventListener("click",()=>document.getElementById("checkoutModal").classList.remove("show"));
document.getElementById("checkoutModal").addEventListener("click",e=>{if(e.target.id==="checkoutModal")e.currentTarget.classList.remove("show");});
document.getElementById("checkoutForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);const lines=cart.map(x=>{const m=menu.find(y=>y.id===x.id);return `${x.qty} x ${m.name} — ${money(m.price*x.qty)}`;});const total=cart.reduce((s,x)=>s+menu.find(m=>m.id===x.id).price*x.qty,0);const message=`SILVER DOODLES ORDER\nName: ${f.get("customer")}\nPhone: ${f.get("phone")}\nOrder type: ${f.get("orderType")}\nAddress: ${f.get("address")||"Not provided"}\nItems:\n${lines.join("\n")}\nSubtotal: ${money(total)}\nNotes: ${f.get("notes")||"None"}`;document.getElementById("checkoutMessage").textContent="Your order summary is ready. You can copy it and send it to the restaurant to confirm your order.";const old=document.getElementById("orderSummary");if(old)old.remove();const pre=document.createElement("textarea");pre.id="orderSummary";pre.readOnly=true;pre.rows=8;pre.value=message;pre.style.cssText="width:100%;margin-top:12px;padding:12px;border:1px solid #ddd;background:#fff;font:11px monospace";e.target.appendChild(pre);const copy=document.createElement("button");copy.type="button";copy.className="btn btn-dark full-button";copy.textContent="Copy order summary";copy.onclick=()=>{navigator.clipboard?.writeText(message).then(()=>copy.textContent="Copied!").catch(()=>{pre.select();document.execCommand("copy");copy.textContent="Copied!";});};e.target.appendChild(copy);});
document.getElementById("contactForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("contactMessage").textContent="Thanks for reaching out! This demo form is ready to connect to an email or server service.";e.target.reset();});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
renderMenu();renderCart();
