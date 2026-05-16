let foods = JSON.parse(localStorage.getItem("foods")) || [

  {
    name:"Burger",
    price:50,
    image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
  },

  {
    name:"Pizza",
    price:80,
    image:"https://images.unsplash.com/photo-1513104890138-7c749659a591"
  },

  {
    name:"Chicken",
    price:70,
    image:"https://images.unsplash.com/photo-1604503468506-a8da13d82791"
  }

];

let orders = JSON.parse(localStorage.getItem("orders")) || [];

const foodGrid = document.getElementById("foodGrid");
const ordersList = document.getElementById("ordersList");

/* SAVE */

function saveFoods(){
  localStorage.setItem("foods", JSON.stringify(foods));
}

function saveOrders(){
  localStorage.setItem("orders", JSON.stringify(orders));
}

/* DISPLAY FOOD */

function displayFoods(){

  foodGrid.innerHTML = "";

  foods.forEach((food,index)=>{

    foodGrid.innerHTML += `

      <div class="card">

        <img src="${food.image}">

        <div class="card-content">

          <div class="food-name">
            ${food.name}
          </div>

          <div class="price">
            K${food.price}
          </div>

          <button class="order-btn"
            onclick="orderFood('${food.name}',${food.price})">

            Order Now

          </button>

          <button class="delete-btn"
            onclick="deleteFood(${index})">

            Delete Food

          </button>

        </div>

      </div>

    `;
  });

}

/* ADD FOOD */

function addFood(){

  const name = document.getElementById("foodName").value;

  const price = document.getElementById("foodPrice").value;

  let image = document.getElementById("foodImage").value;

  if(name === "" || price === ""){
    alert("Fill all fields");
    return;
  }

  /* AUTOMATIC FOOD IMAGES */

  if(name.toLowerCase().includes("burger")){
    image =
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd";
  }

  else if(name.toLowerCase().includes("pizza")){
    image =
    "https://images.unsplash.com/photo-1513104890138-7c749659a591";
  }

  else if(name.toLowerCase().includes("chicken")){
    image =
    "https://images.unsplash.com/photo-1604503468506-a8da13d82791";
  }

  else if(name.toLowerCase().includes("fries")){
    image =
    "https://images.unsplash.com/photo-1576107232684-1279f390859f";
  }

  else if(name.toLowerCase().includes("shawarma")){
    image =
    "https://images.unsplash.com/photo-1529006557810-274b9b2fc783";
  }

  else if(name.toLowerCase().includes("hot dog")){
    image =
    "https://images.unsplash.com/photo-1612392062798-8f5d5d6fef47";
  }

  foods.push({
    name:name,
    price:price,
    image:image
  });

  saveFoods();
  displayFoods();

  document.getElementById("foodName").value = "";
  document.getElementById("foodPrice").value = "";
  document.getElementById("foodImage").value = "";
}

/* DELETE FOOD */

function deleteFood(index){

  foods.splice(index,1);

  saveFoods();
  displayFoods();
}

/* ORDER FOOD */

function orderFood(name,price){

  const customer = prompt("Enter your name");

  if(!customer) return;

  orders.push({
    customer:customer,
    food:name,
    price:price
  });

  saveOrders();
  displayOrders();

  alert("Order placed successfully!");
}

/* DISPLAY ORDERS */

function displayOrders(){

  ordersList.innerHTML = "";

  if(orders.length === 0){

    ordersList.innerHTML = "No orders yet";

    return;
  }

  orders.forEach((order,index)=>{

    ordersList.innerHTML += `

      <div class="order-item">

        <strong>${order.customer}</strong>

        ordered

        <strong>${order.food}</strong>

        for K${order.price}

        <br><br>

        <button onclick="removeOrder(${index})">

          Remove Order

        </button>

      </div>

    `;
  });
}

/* REMOVE ORDER */

function removeOrder(index){

  orders.splice(index,1);

  saveOrders();
  displayOrders();
}

/* START */

displayFoods();
displayOrders();