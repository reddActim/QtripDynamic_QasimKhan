
import config from "../conf/index.js";

//Implementation to extract city from query params
function getCityFromURL(search) {
  // TODO: MODULE_ADVENTURES
  // 1. Extract the city id from the URL's Query Param and return it
  // console.log(typeof search);
  return new URLSearchParams(search).get('city');

}

//Implementation of fetch call with a paramterized input based on city
async function fetchAdventures(city) {
  // TODO: MODULE_ADVENTURES
  // 1. Fetch adventures using the Backend API and return the data
  try 
  {
  let response = await fetch(`${config.backendEndpoint}/adventures?city=${city}`);
  if(!response.ok)
  {
    console.error("http error:", response.status);
    return null;
  }
  return await response.json();
  }
  catch(error)
  {
    console.error("Network error:", error); 
    return null;
  }

}

//Implementation of DOM manipulation to add adventures for the given city from list of adventures
function addAdventureToDOM(adventures) {
  // TODO: MODULE_ADVENTURES
  // 1. Populate the Adventure Cards and insert those details into the DOM
  // console.log(adventures.length);
  const dataContainer = document.getElementById("data");
  dataContainer.innerHTML = ""; 

  adventures.forEach(adventure => {
    
    const cardWrapper = document.createElement("div");
    cardWrapper.className = "col-6 col-lg-3 mb-4";

    
    cardWrapper.innerHTML = `
      <a href="detail/?adventure=${adventure.id}" id="${adventure.id}">
        <div class="activity-card">
          <div class="category-banner">${adventure.category}</div>
          <img class="img-responsive" src="${adventure.image}" alt="${adventure.name}">
          <div class="d-flex flex-column justify-content-between p-2">
            <div class="d-flex justify-content-between">
              <h6 class="mb-1">${adventure.name}</h6>
              <p class="mb-1">₹${adventure.costPerHead}</p>
            </div>
            <div class="d-flex justify-content-between">
              <p class="mb-0">Duration</p>
              <p class="mb-0">${adventure.duration} Hours</p>
            </div>
          </div>
        </div>
      </a>
    `;

    // Append the card to the container
    dataContainer.appendChild(cardWrapper);
  });
}
    

//Implementation of filtering by duration which takes in a list of adventures, the lower bound and upper bound of duration and returns a filtered list of adventures.
function filterByDuration(list, low, high) {
  // TODO: MODULE_FILTERS
  // 1. Filter adventures based on Duration and return filtered list
  // console.log(list[0]["duration"]);
  return list.filter(ele =>{
    return (ele["duration"] > low && ele["duration"] <= high)
  })
}

//Implementation of filtering by category which takes in a list of adventures, list of categories to be filtered upon and returns a filtered list of adventures.
function filterByCategory(list, categoryList) {
  // TODO: MODULE_FILTERS
  // 1. Filter adventures based on their Category and return filtered list
  return list.filter(ele => {
   return  categoryList.includes(ele["category"]);
  })

}

// filters object looks like this filters = { duration: "", category: [] };

//Implementation of combined filter function that covers the following cases :
// 1. Filter by duration only
// 2. Filter by category only
// 3. Filter by duration and category together

function filterFunction(list, filters) {
  // TODO: MODULE_FILTERS
  // 1. Handle the 3 cases detailed in the comments above and return the filtered list of adventures
  // 2. Depending on which filters are needed, invoke the filterByDuration() and/or filterByCategory() methods
  let filteredList = [];
  // console.log("hello from filter()");
  if (filters["duration"].length > 0 && filters["category"].length > 0)
  {
    let temp = filters["duration"].split("-");
    filteredList = filterByCategory(list, filters["category"]);
    filteredList = filterByDuration(filteredList, temp[0], temp[1]);
    return filteredList;
  }
  else if(filters["category"].length > 0)
  {
    return filterByCategory(list, filters["category"]);
  }
  else if(filters["duration"].length > 0)
  {
    let temp = filters["duration"].split("-");
    // console.log(temp[0], temp[1]);
    return filterByDuration(list, temp[0], temp[1]);
  }
  else
  {
    // Place holder for functionality to work in the Stubs
    return list;
  }
}

// filters object looks like this filters = { duration: "", category: [] };
//Implementation of localStorage API to save filters to local storage. This should get called everytime an onChange() happens in either of filter dropdowns
function saveFiltersToLocalStorage(filters) {
  // TODO: MODULE_FILTERS
  // 1. Store the filters as a String to localStorage
  localStorage.setItem("filters", JSON.stringify(filters));
  return true;
}

//Implementation of localStorage API to get filters from local storage. This should get called whenever the DOM is loaded.
function getFiltersFromLocalStorage() {
  // TODO: MODULE_FILTERS
  // 1. Get the filters from localStorage and return String read as an object
  

  // Place holder for functionality to work in the Stubs
  return JSON.parse(localStorage.getItem('filters')); 
}

//Implementation of DOM manipulation to add the following filters to DOM :
// 1. Update duration filter with correct value
// 2. Update the category pills on the DOM

function generateFilterPillsAndUpdateDOM(filters) {
  // TODO: MODULE_FILTERS
  // 1. Use the filters given as input, update the Duration Filter value and Generate Category Pills
  filters["category"].forEach(ele => {
    let div = document.createElement("div");
    div.className = "category-filter";
    div.innerHTML= `<h6>${ele}</h6>`;
    document.getElementById("category-list").append(div);
  })

  const durationSelect = document.getElementById("duration-select");
  // console.log(durationSelect.selectedIndex)
  if (filters.duration) {
    durationSelect.value = filters.duration;
  } else {
    durationSelect.selectedIndex = 0; 
  }
}
export {
  getCityFromURL,
  fetchAdventures,
  addAdventureToDOM,
  filterByDuration,
  filterByCategory,
  filterFunction,
  saveFiltersToLocalStorage,
  getFiltersFromLocalStorage,
  generateFilterPillsAndUpdateDOM,
};
