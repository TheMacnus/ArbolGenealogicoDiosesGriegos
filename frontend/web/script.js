d3.json("../../backend/data/grafos.json").then(data => {

  const nodes = {};
  data.forEach(d => {
    nodes[d.origen] = nodes[d.origen] || { id: d.origen };
    nodes[d.destino] = nodes[d.destino] || { id: d.destino };
  });

  const links = data.map(d => ({
    source: d.origen,
    target: d.destino,
    tipo: d.tipo
  }));

  const width = document.getElementById("grafico").clientWidth;
  const height = document.getElementById("grafico").clientHeight;

const svg = d3.select("svg")
  .attr("viewBox", [0, 0, width, height]);

const g = svg.append("g");

svg.call(d3.zoom().on("zoom", (event) => {
  g.attr("transform", event.transform);
}));

  const simulation = d3.forceSimulation(Object.values(nodes))
    .force("link", d3.forceLink(links).id(d => d.id).distance(150))
    .force("charge", d3.forceManyBody().strength(-500))
    .force("center", d3.forceCenter(width / 2, height / 2))
    .force("collide", d3.forceCollide(40)) 
    .on("tick", ticked);

  const link = g.append("g")
    .attr("class", "links")
    .selectAll("line")
    .data(links)
    .join("line")
    .attr("stroke-width", 2)
    .attr("stroke-opacity", 0.8)
    .attr("stroke", d => {
      if (d.tipo === "pareja") return "#FFB74D";
      if (d.tipo === "padre") return "#1565c0";
      if (d.tipo === "madre") return "#e91e63";
      return "#999";
    });

  const nodeTypes = {};
  data.forEach(l => {
    if (l.tipo === "padre") nodeTypes[l.origen] = "padre";
    if (l.tipo === "madre") nodeTypes[l.origen] = "madre";
    if (l.tipo === "pareja") {
      nodeTypes[l.origen] = "pareja";
      nodeTypes[l.destino] = "pareja";
    }
  });

  function color(d) {
    const tipo = nodeTypes[d.id];
    if (tipo === "padre") return "#1E88E5";
    if (tipo === "madre") return "#F06292";
    if (tipo === "pareja") return "#FFB74D";
    return "#4caf50";
  }

  function borde(d) {
    const tipo = nodeTypes[d.id];
    if (tipo === "pareja") return "#EF6C00";
    if (tipo === "padre") return "#0D47A1";
    if (tipo === "madre") return "#C2185B";
    return "#388E3C";
  }


const node = g.append("g")
  .attr("class", "nodes")
  .selectAll("g")
  .data(Object.values(nodes))
  .join("g")
  .attr("class", "node")
  .call(d3.drag()
    .on("start", dragstarted)
    .on("drag", dragged)
    .on("end", dragended));

node.append("circle")
  .attr("r", 25)
  .attr("fill", color)
  .attr("stroke", borde)
  .attr("stroke-width", 3)
  .style("cursor", "grab")
  .on("mouseover", function () {
    d3.select(this).transition().duration(200).attr("r", 30);
  })
  .on("mouseout", function () {
    d3.select(this).transition().duration(200).attr("r", 25);
  });

node.append("text")
  .attr("dy", 4)
  .attr("text-anchor", "middle")
  .style("font-size", "13px")
  .style("fill", "#fff")
  .text(d => {
    return d.id.length > 6 ? d.id.substring(0, 6) + "…" : d.id;
  })
  .append("title") 
  .text(d => d.id);

  function ticked() {
    link
      .attr("x1", d => d.source.x = Math.max(40, Math.min(width - 40, d.source.x)))
      .attr("y1", d => d.source.y = Math.max(40, Math.min(height - 40, d.source.y)))
      .attr("x2", d => d.target.x = Math.max(40, Math.min(width - 40, d.target.x)))
      .attr("y2", d => d.target.y = Math.max(40, Math.min(height - 40, d.target.y)));

    node.attr("transform", d => {
      d.x = Math.max(40, Math.min(width - 40, d.x));
      d.y = Math.max(40, Math.min(height - 40, d.y));
      return `translate(${d.x},${d.y})`;
    });
  }

  function dragstarted(event, d) {
    if (!event.active) simulation.alphaTarget(0.3).restart();
    d.fx = d.x;
    d.fy = d.y;
  }

  function dragged(event, d) {
    d.fx = event.x;
    d.fy = event.y;
  }

  function dragended(event, d) {
    if (!event.active) simulation.alphaTarget(0);
    d.fx = null;
    d.fy = null;
  }

  window.addEventListener("resize", () => {
    const newW = document.getElementById("grafico").clientWidth;
    const newH = document.getElementById("grafico").clientHeight;
    svg.attr("viewBox", [0, 0, newW, newH]);
    simulation.force("center", d3.forceCenter(newW / 2, newH / 2));
  });


  node.on("mouseover", function (event, d) {
  link
    .attr("stroke-opacity", l => l.source.id === d.id || l.target.id === d.id ? 1 : 0.1);
  d3.select(this).select("circle").transition().duration(200).attr("r", 30);
})
.on("mouseout", function () {
  link.attr("stroke-opacity", 0.8);
  d3.select(this).select("circle").transition().duration(200).attr("r", 25);
});

const legend = [
  { color: "#1565c0", text: "Padre" },
  { color: "#e91e63", text: "Madre" },
  { color: "#FFB74D", text: "Pareja" },
  { color: "#4caf50", text: "Hijo" }
];

const legendGroup = svg.append("g")
  .attr("transform", `translate(20, ${height - 100})`);

legendGroup.selectAll("rect")
  .data(legend)
  .enter()
  .append("rect")
  .attr("x", 0)
  .attr("y", (d, i) => i * 22)
  .attr("width", 18)
  .attr("height", 18)
  .attr("fill", d => d.color);

legendGroup.selectAll("text")
  .data(legend)
  .enter()
  .append("text")
  .attr("x", 25)
  .attr("y", (d, i) => i * 22 + 13)
  .style("fill", "#fff")
  .style("font-size", "14px")
  .text(d => d.text);



document.getElementById("buscar").addEventListener("click", () => {
  const nombre = document.getElementById("nombre").value.trim().toLowerCase();
  const contenedor = document.getElementById("info");

  if (!nombre) {
    contenedor.innerHTML = "<p>⚠️ Escribe un nombre.</p>";
    return;
  }

  const p = personajes[nombre];
  if (!p) {
    contenedor.innerHTML = `<p>❌ No se encontró información para <b>${nombre}</b>.</p>`;
    return;
  }

  contenedor.innerHTML = `
    <div class="card">
      <h2>${nombre.toUpperCase()}</h2>
      <p><b>Descripción:</b> ${p.caracteristicas}</p>
      <p><b>Padre:</b> ${p.padre}</p>
      <p><b>Madre:</b> ${p.madre}</p>
      <p><b>Hijos:</b> ${p.hijos.join(", ") || "Ninguno"}</p>
      <p><b>Pareja:</b> ${p.pareja}</p>
    </div>
  `;
});



}).catch(error => {
  console.error("Error cargando el JSON:", error);
});
