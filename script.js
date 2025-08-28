document.getElementById("horasForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const entrada = document.getElementById("entrada").value;
  const salida = document.getElementById("salida").value;

  const payload = {
    attendanceIn: entrada,
    attendanceOut: salida,
    concepts: [
      { id: "HO", name: "HO", start: "08:00", end: "17:59" },
      { id: "HED", name: "HED", start: "18:00", end: "20:59" },
      { id: "HEN", name: "HEN", start: "21:00", end: "05:59" }
    ]
  };

  try {
    const response = await fetch("https://falconcloud.co/site_srv10_ph/site/api/qserv.php/13465-770721", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    // Dibujar gráfico
    const ctx = document.getElementById("grafico").getContext("2d");
    new Chart(ctx, {
      type: "pie",
      data: {
        labels: Object.keys(data),
        datasets: [{
          data: Object.values(data),
          backgroundColor: ["#4CAF50", "#FF9800", "#2196F3"]
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: "bottom" }
        }
      }
    });
  } catch (error) {
    alert("Error al calcular horas: " + error.message);
  }
});
