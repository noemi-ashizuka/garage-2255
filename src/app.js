// DON'T CHANGE THIS LINE
window.myBadAssGarage = "bad-ass-garage";
if (myBadAssGarage) document.querySelector("#garage-name").innerText = myBadAssGarage.replace(/-/g, " ");

// api docs: https://github.com/lewagon/garage-api#wagon---garage-api-

// GET https://garage.api.lewagon.com/:garage/cars

// POST https://garage.api.lewagon.com/:garage/cars


// //////////////////////
// PSEUDOCODE
// //////////////////////

// Get all the cars
// //////////////////////

const displayCars = (carsInfo) => {
  const carsList = document.querySelector(".cars-list");
  carsList.innerHTML = "";
  carsInfo.forEach((carInfo) => {
    // Put in relevant information and into the card
    const card = `
      <div class="car">
            <div class="car-image">
              <img src="http://loremflickr.com/280/280/${carInfo.brand},${carInfo.model}" />
            </div>
            <div class="car-info">
              <h4>${carInfo.brand} ${carInfo.model}</h4>
              <p><strong>Owner:</strong> ${carInfo.owner}</p>
              <p><strong>Plate:</strong> ${carInfo.plate}</p>
            </div>
          </div>`
    // insert car cards into list
    carsList.insertAdjacentHTML("beforeend", card);
    });
}

// Select the class .cars-list
// get api url of cars

const getCars = () => {
  const getUrl = `https://garage.api.lewagon.com/${myBadAssGarage}/cars`;
  // fetch url(get) and get data from api
  fetch(getUrl)
    .then(response => response.json())
    .then((data) => {
      //console.log(data)
      displayCars(data)
    });
};

getCars();



// Add a new car
// //////////////////////
// Select the form and each input from the form
const newCarForm = document.querySelector("#new-car");
const brandEl = document.querySelector("#brand");
const modelEl = document.querySelector("#model");
const ownerEl = document.querySelector("#owner");
const plateEl = document.querySelector("#plate");
// console.log(brandEl, modelEl);
// add event listener
newCarForm.addEventListener("submit", (event) => {
  event.preventDefault();
  // get api url of cars
  const url = `https://garage.api.lewagon.com/${myBadAssGarage}/cars`;
  const options = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      brand: brandEl.value,
      model: modelEl.value,
      owner: ownerEl.value,
      plate: plateEl.value
    })
  }
  // fetch url(post)
  fetch(url, options)
  .then(response => response.json())
  .then((data) => {
    // console.log(brandEl.value, modelEl.value);
    console.log(data); 
    // refresh the list
    getCars();
    newCarForm.reset();
  });
});
