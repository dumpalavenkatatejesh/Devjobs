document.addEventListener("DOMContentLoaded", () => {
  const searchBar = document.getElementById("searchBar");
  const roleFilter = document.getElementById("roleFilter");
  const techFilter = document.getElementById("techFilter");
  const locationFilter = document.getElementById("locationFilter");
  const experienceFilter = document.getElementById("experienceFilter");
  const resetBtn = document.getElementById("resetBtn");
  const jobCards = document.querySelectorAll(".job-card");

  function filterJobs() {
    const searchText = searchBar.value.toLowerCase();
    const roleValue = roleFilter.value;
    const techValue = techFilter.value;
    const locationValue = locationFilter.value;
    const experienceValue = experienceFilter.value;

    jobCards.forEach(card => {
      const matchesSearch = 
        card.querySelector("h3").textContent.toLowerCase().includes(searchText) ||
        card.querySelector(".company").textContent.toLowerCase().includes(searchText);

      const matchesRole = !roleValue || card.dataset.role === roleValue;
      const matchesTech = !techValue || card.dataset.tech.includes(techValue);
      const matchesLocation = !locationValue || card.dataset.location === locationValue;
      const matchesExperience = !experienceValue || card.dataset.experience === experienceValue;

      if (matchesSearch && matchesRole && matchesTech && matchesLocation && matchesExperience) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  }

  searchBar.addEventListener("input", filterJobs);
  roleFilter.addEventListener("change", filterJobs);
  techFilter.addEventListener("change", filterJobs);
  locationFilter.addEventListener("change", filterJobs);
  experienceFilter.addEventListener("change", filterJobs);

  resetBtn.addEventListener("click", () => {
    searchBar.value = "";
    roleFilter.value = "";
    techFilter.value = "";
    locationFilter.value = "";
    experienceFilter.value = "";
    filterJobs();
  });

  filterJobs(); // Initial run
});
