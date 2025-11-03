let dataAlfa, dataBravo, dataCharlie;
let drones = []; //array che contiene gli oggetti dei tre droni(data, col, name, trail)
let step = 0; //time step corrente 
let globalMin = {}, globalMax = {}; //valori minimi e massimi nei tre dataset per x,y,z
let cielo; //sfondo 

let speedFactor = 3;   //velocità di avanzamento
let scaleFactor = 1.2; //grandezza 

function preload() {
  dataAlfa = loadTable("assets/drone_alfa_data.csv", "csv", "header");
  dataBravo = loadTable("assets/drone_bravo_data.csv", "csv", "header");
  dataCharlie = loadTable("assets/drone_charlie_data.csv", "csv", "header");

  cielo = loadImage("cielo.jpg");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  tint(255, 180); // 180 = trasparenza, 0–255
  image(cielo, 0, 0, width, height);
  noTint(); // resetta il tint per il resto
  noStroke();

  textFont("Courier New");

  //array che contiene data, colore e name per ciascun drone 
  drones = [
    { data: dataAlfa, col: "pink", name: "Alfa" },
    { data: dataBravo, col: "purple", name: "Bravo" },
    { data: dataCharlie, col: "blue", name: "Charlie" }
  ];

  for (let d of drones) d.trail = [];
  //per aggiungere a ciascun oggetto drones un array chiamato 
  //trail che contiene le posizioni recenti del drone 

  calculateGlobalBounds(); //mappare i valori di x, y e z su tutto lo schermo
  drawTitle();
  drawLegend(); 

}

function draw() {

  //per ogni frame disegna ogni drone 
  for (let d of drones) {
    drawDroneTrail(d);
  }

  //step viene incrementato ogni volta in base dello
  //speed factor 
  step += speedFactor;
  //se lo step supera il numero totale di step, allora 
  //ritorna a allo step 2 
  if (step > globalMax.steps) {
    step = 2;
    for(let d of drones) d.trail = [];
    tint(255, 180);
    image(cielo, 0, 0, width, height);
    noTint();
    drawTitle(); //funzione per scrivere titolo
    drawLegend(); //funzione per scrivere la legenda 
  } 

}

function drawDroneTrail(drone) {
  //la variabile table, che legge i dati della tabella 
  //è uguale all'array dell'oggetto drone
  let table = drone.data;
  //calcolare la posizione attuale 
  let idx = floor(step); 
  
  if (idx < 2 || idx >= table.getRowCount()) return;

  //per ogni frame idx viene presa la posizione x y e z 
  //di ciascun drone
  let x = float(table.getString(idx, "x_pos"));
  let y = float(table.getString(idx, "y_pos"));
  let z = float(table.getString(idx, "z_pos"));

  //mappare i valori xpos e ypos 
  let mappedX = map(x, globalMin.x, globalMax.x, width * (0.3 - scaleFactor * 0.1), width * (0.7 + scaleFactor * 0.1));
  let mappedY = map(y, globalMin.y, globalMax.y, height * (0.8 + scaleFactor * 0.1), height * (0.2 - scaleFactor * 0.1));

  //pallino dello step
  fill(drone.col); 
  stroke(0);
  ellipse(mappedX, mappedY, 15);
  noStroke();

}

function drawTitle() {
  fill(0);
  textAlign(LEFT, TOP);
  textSize(24);
  text("CHALLENGE 4: ALFA, BRAVO E CHARLIE", 40, 20);
  textSize(14);
  text("Visualizzazione della traiettoria lungo la posizione x e y", 40, 50);
}

function drawLegend() {
  let legendX = width * 0.1;
  let legendY = height * 0.2;

  textAlign(LEFT, TOP);
  fill(0);

  textSize(13);
  for (let i = 0; i < drones.length; i++) {
    let d = drones[i];
    fill(d.col);
    stroke(0);
    ellipse(legendX - 15, legendY + i * 50 + 5, 20);
    fill(0);
    noStroke();
    text(`${d.name}`, legendX + 10, legendY + i * 50);
  }
}

function calculateGlobalBounds() {
  let allX = [], allY = [], allZ = [];
  let maxRows = 0;

  for (let d of drones) {
    let t = d.data;
    maxRows = max(maxRows, t.getRowCount());
    for (let i = 0; i < t.getRowCount(); i++) {
      allX.push(float(t.getString(i, "x_pos")));
      allY.push(float(t.getString(i, "y_pos")));
      allZ.push(float(t.getString(i, "z_pos")));
    }
  }

  globalMin.x = min(allX);
  globalMax.x = max(allX);
  globalMin.y = min(allY);
  globalMax.y = max(allY);
  globalMin.z = min(allZ);
  globalMax.z = max(allZ);
  globalMax.steps = maxRows;
}


