new Chart(document.querySelector("#graph-inscriptions"), {
  type: "line",
  data: {
    labels: ["Sept.", "Oct.", "Nov.", "Déc."],
    datasets: [{ label: "Inscriptions", data: [32, 45, 28, 19] }]
  },
  options: { responsive: true, maintainAspectRatio: false }
});

new Chart(document.querySelector("#graph-filieres"), {
  type: "doughnut",
  data: {
    labels: ["Web", "Design", "Data", "Réseaux"],
    datasets: [{ label: "Étudiants", data: [48, 32, 26, 18] }]
  },
  options: { responsive: true, maintainAspectRatio: false }
});