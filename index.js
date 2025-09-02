const date = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const tasks = [];
const price = [5, 5, 5, 6, 8, 9, 6, 4, 7, 8, 8, 10];

const vBarData = [
  {
    x: date,
    y: price,

    type: "bar",
    marker: { color: "blue" },
  },
];

const hBarData = [
  {
    x: date,
    y: price,
    type: "bar",
    orientation: "h",
    marker: { color: "green" },
  },
];

const pieData = [
  {
    labels: date,
    values: price,
    type: "pie",
  },
];

const donutData = [
  {
    labels: date,
    values: price,
    type: "pie",
    hole: 0.7,
  },
];

const lineData1 = [
  {
    x: date,
    y: price,
    type: "line",
    marker: { color: "red" },
  },
];

const lineData2 = [
  {
    x: date,
    y: price,
    mode: "lines",
    marker: { color: "purple" },
  },
];

const layout = {
  autosize: true,
  title: "Tasks completed per month",
  xaxis: {
    title: "Month",
    showline: true,
    linewidth: 1,
    linecolor: "black",
    mirror: "allticks", // Mirrors the axis line on the opposite side
  },
  yaxis: {
    title: "Price",
    showline: true,
    linewidth: 1,
    linecolor: "black",
    mirror: "allticks",
  },
  //   margin: { l: 15, r: 25, t: 30, b: 25 },
};

var config = { responsive: true };

for (i = 0; i < 12; i++) {
  tasks.push(generateRandoms(10, 100));
}

function generateRandoms(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.table(tasks);

Plotly.newPlot(vBarChart, vBarData, layout, config);
Plotly.newPlot(hBarChart, hBarData, layout, config);
Plotly.newPlot(pieChart, pieData, layout, config);
Plotly.newPlot(donutChart, donutData, layout, config);
Plotly.newPlot(lineChart1, lineData1, layout, config);
Plotly.newPlot(lineChart2, lineData2, layout, config);
