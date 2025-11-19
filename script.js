let apikey = "0d4b90dadc031c9efe2be9e7";
let data = "";
let btn = document.querySelector(".js-btn");
let resbtn = document.querySelector(".btn-ghost");
let swapbtn = document.querySelector(".swap-btn");
let from = document.querySelector(".js-from");
let to = document.querySelector(".js-to");
let result = document.querySelector(".js-result");
let amount = document.querySelector(".field__input");
let finalamount = "";
let firstvalue = "";
let secondvalue = "";

async function currency(params) {
  let url = `https://v6.exchangerate-api.com/v6/${apikey}/latest/${from.value}`;

  let current = await fetch(url);
  data = await current.json();

  console.log(data);

  firstvalue = from.value;
  secondvalue = to.value;

  if (data.conversion_rates[firstvalue] && data.conversion_rates[secondvalue]) {
    finalamount =
      Number(amount.value) *
      (
        data.conversion_rates[secondvalue] / data.conversion_rates[firstvalue]
      ).toFixed(2);

    result.innerHTML = finalamount;
  }
}

btn.addEventListener("click", function () {
  console.log("hello");
  currency();
});

resbtn.addEventListener("click", function () {
  result.innerHTML = "Enter amount and press Convert";
  amount.value = "";
});

swapbtn.addEventListener("click", async function () {
  let previous = from.value;
  from.value = to.value;
  to.value = previous;
  result.innerHTML = "Enter amount and press Convert";
  amount.value = "";
});
