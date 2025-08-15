const day = document.querySelector("#calday");
const month = document.querySelector("#calmonth");
const year = document.querySelector("#calyear");
const span = document.querySelectorAll("span");
const errorday = document.querySelector("#errorday");
const errormonth = document.querySelector("#errormonth");
const erroryear = document.querySelector("#erroryear");
const submit = document.querySelector("#submit");
const inputs = document.querySelectorAll("input");
const change = document.querySelector("#change-text");
const today = new Date();
const newDate = new Date(
  today.getFullYear(),
  today.getMonth(),
  today.getDate()
);
let resultday;
let resultmonth;
let resultyear;
function age() {
  resultday = newDate.getDate() - parseInt(day.value);
  resultmonth = newDate.getMonth() - parseInt(month.value);
  resultyear = newDate.getFullYear() - parseInt(year.value);
  if (resultday < 0) {
    resultmonth--;
    const previousMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    resultday += previousMonth.getDate();
  }
  if (resultmonth < 0) {
    resultyear--;
    resultmonth += 12;
  }
}
let isvaild = true;
submit.addEventListener("click", (e) => {
  age();
  e.preventDefault();
  isvaild = true;
  if (
    day.value.trim() === "" ||
    isNaN(day.value) ||
    day.value < 1 ||
    day.value > 30 ||
    day.value.length !== 2
  ) {
    isvaild = false;
    errorday.style.display = "block";
    setTimeout(() => {
      errorday.style.display = "none";
    }, 3000);
  }
  if (
    month.value.trim() === "" ||
    isNaN(month.value) ||
    month.value < 1 ||
    month.value > 12 ||
    month.value.length !== 2
  ) {
    isvaild = false;
    errormonth.style.display = "block";
    setTimeout(() => {
      errormonth.style.display = "none";
    }, 3000);
  }
  if (
    year.value.trim() === "" ||
    isNaN(year.value) ||
    year.value < 1970 ||
    year.value > newDate.getFullYear() ||
    year.value.length !== 4
  ) {
    isvaild = false;
    erroryear.style.display = "block";
    setTimeout(() => {
      erroryear.style.display = "none";
    }, 3000);
  }
  if (isvaild) {
    span.forEach((item, index) => {
      if (index === 0) {
        item.textContent = resultyear;
      } else if (index === 1) {
        item.textContent = resultmonth;
      } else if (index === 2) {
        item.textContent = resultday;
      }
    });
    inputs.forEach((item) => {
      item.value = "";
    }); //خالی کردن ورودی اینپوت اگر درست بود
    change.textContent = "Calculation done✔️";
  } else {
    alert("اطلاعات رو به صورت درست و طبق راهنما پر کنید");
  }
});
inputs.forEach((item) => {
  item.addEventListener("focus", () => {
    item.style.borderColor = "green";
  });
  item.addEventListener("blur", () => {
    item.style.borderColor = "rgb(111, 0, 255)";
  });
});

