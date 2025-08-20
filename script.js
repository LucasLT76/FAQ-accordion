document.querySelectorAll(".accordion-question").forEach((question) => {
  question.addEventListener("click", () => {
    const parent = question.parentElement;

    // Toggle only the clicked one
    parent.classList.toggle("active");
  });
});
