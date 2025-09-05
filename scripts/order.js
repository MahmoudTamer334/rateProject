let selected = 0;

function showStars(num) {
  const starsContainer = document.getElementById('starsContainer');
  starsContainer.innerHTML = "";
  for (let i = 0; i < num; i++) {
    const star = document.createElement("img");
    star.src = "images/icon-star.svg";
    star.className = "star";
    star.style.width = "30px";
    star.style.height = "30px";
    starsContainer.appendChild(star);
  }
  selected = num; 
}

function submitRating() {
  if (selected > 0) {
    document.getElementById('selectedRating').textContent = selected;

    
    document.getElementById('ratingContainer').classList.add("hidden");
   
    document.getElementById('thankContainer').classList.remove("hidden");
  } else {
    alert("Please select a rating before submitting.");
  }
}
