import config from "../conf/index.js";

//Implementation of fetch call to fetch all reservations
async function fetchReservations() {
  // TODO: MODULE_RESERVATIONS
  // 1. Fetch Reservations by invoking the REST API and return them
  try{
    let response = await fetch(`${config.backendEndpoint}/reservations/`);
    if(!response.ok)
    {
      console.log("Http error: ", response.status);
      return null;
    }
    console.log("success fetched");
    return await response.json();
  }
  catch(error){
    console.log(error);
    return null;
  }

  // Place holder for functionality to work in the Stubs
  // return null;
}

//Function to add reservations to the table. Also; in case of no reservations, display the no-reservation-banner, else hide it.
function addReservationToTable(reservations) {
  // TODO: MODULE_RESERVATIONS
  // 1. Add the Reservations to the HTML DOM so that they show up in the table

  //Conditionally render the no-reservation-banner and reservation-table-parent

  /*
    Iterating over reservations, adding it to table (into div with class "reservation-table") and link it correctly to respective adventure
    The last column of the table should have a "Visit Adventure" button with id=<reservation-id>, class=reservation-visit-button and should link to respective adventure page

    Note:
    1. The date of adventure booking should appear in the format D/MM/YYYY (en-IN format) Example:  4/11/2020 denotes 4th November, 2020
    2. The booking time should appear in a format like 4 November 2020, 9:32:31 pm
  */

 if(reservations.length <= 0){
    document.getElementById("no-reservation-banner").style.display = "block";
    document.getElementById("reservation-table-parent").style.display = "none";
 }
 else
 {
  document.getElementById("no-reservation-banner").style.display = "none";
  document.getElementById("reservation-table-parent").style.display = "block";
 }

  reservations.forEach(elem => {
    const timeDate = new Date(elem.time);
    const datePart = timeDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    const timePart = timeDate.toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
      hour12: true,
    });
    const bookingTime = `${datePart}, ${timePart}`;
    let row = document.createElement("tr");
    row.innerHTML = `
    <td>${elem.id}</td>
    <td>${elem.name}</td>
    <td>${elem.adventureName}</td>
    <td>${elem.person}</td>
    <td>${new Date(elem.date).toLocaleDateString("en-IN")}</td>
    <td>${elem.price}</td>
    <td>${bookingTime}</td>
    <td><div class="reservation-visit-button" id="${elem.id}"><a href="../detail/?adventure=${elem.adventure}">Visit Adventure</a></div></td>
    `
    document.getElementById("reservation-table").appendChild(row);
  })
}

export { fetchReservations, addReservationToTable };
