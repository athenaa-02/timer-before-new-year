const timer = document.querySelector(".remaining_time");
const container = document.querySelector(".container");

function getNewYear() {
  const currentYear = new Date().getFullYear();

  const newYear = new Date(currentYear + 1, 0, 1);
  return newYear;
}

setInterval(() => {
  const nextNewYear = getNewYear();
  const now = new Date();

  const difference = nextNewYear - now;

  const days = Math.floor(difference / 1000 / 60 / 60 / 24);
  const hours = Math.floor(difference / 1000 / 60 / 60) % 24;
  const minutes = Math.floor(difference / 1000 / 60) % 60;
  const seconds = Math.floor(difference / 1000) % 60;

  timer.textContent = `${days} days, ${hours} : ${minutes} : ${seconds}`;

  if (difference <= 0) {
    timer.textContent = `congratulations, its new year`;
  }
}, 1000);

async function getProducts() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    const data = await response.json();

    return data;
  } catch (error) {
    console.log(error);
  }
}

async function renderProducts() {
  const products = await getProducts();

  console.log(products);

  products.forEach((product) => {
    console.log(product);
    const card = document.createElement('div')
    card.setAttribute('class', 'card')

    const {image, title, price, rating, category, description } = product

    card.innerHTML = `
    <img class="product_img" src="${image}" alt="" />
      <p class="title">${title}</p>
      <div class="info">
        <span class="price">${price}$</span>
        <span class="category">${category}</span>
      </div>
      <div class="rating">
        <span class="score">${rating.rate}</span>
        <span class="count">${rating.count}</span>
      </div>
      <p class="description">${description}</p>
`
container.append(card)

  });
}

renderProducts();
