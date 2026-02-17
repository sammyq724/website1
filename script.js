const form = document.getElementById("predictionForm");
const gif = document.getElementById("successGif");

form.addEventListener("submit", (e) => {
   e.preventDefault();


  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }//if check validity=true, no return is done, and gif is shown

  form.classList.add("hidden");
  gif.classList.remove("hidden");
});
