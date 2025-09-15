document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("eligibilityModal");
  const btn = document.querySelector(".blood-cta-btn");
  const closeBtn = document.querySelector(".modal .close");

  btn.addEventListener("click", function (e) {
    e.preventDefault(); 
    modal.style.display = "block";
  });

  closeBtn.addEventListener("click", function () {
    modal.style.display = "none";
  });

  window.addEventListener("click", function (event) {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  });
});
