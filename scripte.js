
// TABLE BOOKING SYSTEM

const bookingForm =
  document.getElementById("bookingForm");

const bookingMessage =
  document.getElementById("bookingMessage");

bookingForm.addEventListener("submit", (e) => {

  e.preventDefault();

  const guests =
    parseInt(
      document.getElementById("guests").value
    );

  let assignedTable = "";

// TABLE ALLOCATION LOGIC

  if (guests <= 2) {

    assignedTable = "TC1";

  }

  else if (guests <= 4) {

    assignedTable = "TF1";

  }

  else if (guests <= 6) {

    assignedTable = "MT1";

  }

  else {

    assignedTable = "PT1";

  }

// SHOW MESSAGE

  bookingMessage.innerHTML = `
    ✅ Table Booked Successfully! <br>
    Assigned Table: <strong>${assignedTable}</strong>
  `;

  // RESET FORM

  bookingForm.reset();

});


// SMOOTH SCROLL EFFECT

document.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

  anchor.addEventListener("click", function(e) {

    e.preventDefault();

    document.querySelector(
      this.getAttribute("href")
    ).scrollIntoView({

      behavior: "smooth"

    });

  });

});



// NAVBAR BACKGROUND ON SCROLL


window.addEventListener("scroll", () => {

  const navbar =
    document.querySelector(".navbar");

  if(window.scrollY > 50){

    navbar.style.background = "#5c0000";

  }

  else{

    navbar.style.background = "#8b0000";

  }

});



// SIMPLE PAGE LOAD ANIMATION


window.addEventListener("load", () => {

  document.body.style.opacity = "1";

});


// OPTIONAL WELCOME MESSAGE

console.log(
  "Welcome to Andhra Ruchulu 🍛"
);