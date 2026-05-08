const filterButtons = document.querySelectorAll(".filter-btn");
const agentCards = document.querySelectorAll(".agent-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedRole = button.dataset.role;

    filterButtons.forEach((item) => {
      item.classList.toggle("is-active", item === button);
    });

    agentCards.forEach((card) => {
      const matches = selectedRole === "all" || card.dataset.role === selectedRole;
      card.classList.toggle("is-hidden", !matches);
    });
  });
});
