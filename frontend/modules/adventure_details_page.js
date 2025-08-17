import config from "../conf/index.js";

//Implementation to extract adventure ID from query params
function getAdventureIdFromURL(search) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Get the Adventure Id from the URL
  return new URLSearchParams(search).get('adventure');


  // Place holder for functionality to work in the Stubs
  // return null;
}
//Implementation of fetch call with a paramterized input based on adventure ID
async function fetchAdventureDetails(adventureId) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Fetch the details of the adventure by making an API call
  try
  {
    let response = await fetch(`${config.backendEndpoint}/adventures/detail?adventure=${adventureId}`);
    if(!response.ok)
    {
      console.log("http error:", response.status);
      return null;
    }
    return  await response.json();
  }
  catch(error)
  {
    console.log("Network error:", error);
    return null;
  }

  // Place holder for functionality to work in the Stubs
  // return null;
}

//Implementation of DOM manipulation to add adventure details to DOM
function addAdventureDetailsToDOM(adventure) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Add the details of the adventure to the HTML DOM
  document.getElementById("adventure-name").innerHTML = adventure.name;
  document.getElementById("adventure-subtitle").innerHTML = adventure.subtitle;


  adventure.images.forEach(img_url => {
    let div = document.createElement("div");
    div.innerHTML = `
    <img src="${img_url}" alt="Adventure-Gallery-photo" class="activity-card-image">
    `
    document.getElementById("photo-gallery").appendChild(div);
  });
  document.getElementById("adventure-content").innerText = adventure.content;
}

//Implementation of bootstrap gallery component
function addBootstrapPhotoGallery(images) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Add the bootstrap carousel to show the Adventure images
  let innerhtml = "";
  let indicatorsHTML = "";
  images.forEach((img, idx) => {
    innerhtml += `
    <div class="carousel-item ${idx === 0? "active" : ""}">
    <img src="${img}" class="d-block w-100 activity-card-image" alt="Adventure-Gallery-photo">
    </div>
    `
    indicatorsHTML += `
    <button type="button"
      data-bs-target="#carouselExampleIndicators"
      data-bs-slide-to="${idx}"
      ${idx === 0 ? 'class="active" aria-current="true"' : ""}
      aria-label="Slide ${idx + 1}">
    </button>
  `;
  })
  document.getElementById("photo-gallery").innerHTML = `
  <div id="carouselExampleIndicators" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-indicators">
    ${indicatorsHTML}
  </div>
  <div class="carousel-inner">
  ${innerhtml}
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
  `
}

//Implementation of conditional rendering of DOM based on availability
function conditionalRenderingOfReservationPanel(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. If the adventure is already reserved, display the sold-out message.
  console.log(typeof adventure.costPerHead);
  if (adventure.available)
  {
    document.getElementById("reservation-panel-sold-out").style.display = "none";
    document.getElementById("reservation-panel-available").style.display = "block";
    document.getElementById("reservation-person-cost").innerHTML = String(adventure.costPerHead);
  }
  else 
  {
    document.getElementById("reservation-panel-available").style.display = "none";
    document.getElementById("reservation-panel-sold-out").style.display = "block";
  }


}

//Implementation of reservation cost calculation based on persons
function calculateReservationCostAndUpdateDOM(adventure, persons) {
  // TODO: MODULE_RESERVATIONS
  // 1. Calculate the cost based on number of persons and update the reservation-cost field
  document.getElementById("reservation-cost").innerHTML = `${adventure.costPerHead * persons}`;
}

//Implementation of reservation form submission
function captureFormSubmit(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. Capture the query details and make a POST API call using fetch() to make the reservation
  // 2. If the reservation is successful, show an alert with "Success!" and refresh the page. If the reservation fails, just show an alert with "Failed!".
  let form = document.getElementById("myForm");
  form.addEventListener('submit', async (event)=>
  {
    event.preventDefault();

    let url = config.backendEndpoint+`/reservations/new`;
    let body = JSON.stringify({
      name :form.elements.name.value,
      date :form.elements.date.value,
      person :form.elements.person.value,
      adventure : adventure.id
    })

    try{
      let response = await fetch(url, {
        method: "POST",
        body,
        headers: {
          "Content-Type" : "application/json"
        }
      })
      if (response.ok)
      {
        alert("Success!");
        window.location.reload();
      }
      else
      {
        let data = await response.json();
        alert("Failed: ", data.message);

      }

    }
    catch(error)
    {
      console.log("Network error", error);
      alert("Failed!");
    }
  })
}

//Implementation of success banner after reservation
function showBannerIfAlreadyReserved(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. If user has already reserved this adventure, show the reserved-banner, else don't
  if(adventure.reserved){
  document.getElementById("reserved-banner").style.display = "block";
}else {
  document.getElementById("reserved-banner").style.display = "none";

}
}

export {
  getAdventureIdFromURL,
  fetchAdventureDetails,
  addAdventureDetailsToDOM,
  addBootstrapPhotoGallery,
  conditionalRenderingOfReservationPanel,
  captureFormSubmit,
  calculateReservationCostAndUpdateDOM,
  showBannerIfAlreadyReserved,
};
