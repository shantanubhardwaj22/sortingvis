let array = [];
let size = 50;
let speed = 50;
let stopFlag = false;

// DOM elements
const barsContainer = document.getElementById("bars");
const sizeSlider = document.getElementById("size");
const speedSlider = document.getElementById("speed");
const generateBtn = document.getElementById("generate");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const algoSelect = document.getElementById("algorithm");

// Utility delay function
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Generate random array
function generateArray() {
  array = [];
  for (let i = 0; i < size; i++) {
    array.push(Math.floor(Math.random() * 300) + 5);
  }
  renderBars();
}

function renderBars(highlight = -1) {
  barsContainer.innerHTML = "";
  array.forEach((val, idx) => {
    const bar = document.createElement("div");
    bar.style.height = `${val}px`;
    bar.className = `w-2 mx-0.5 rounded-t ${idx === highlight ? 'bg-red-500' : 'bg-blue-400'}`;
    barsContainer.appendChild(bar);
  });
}

// Sorting algorithms (async so we can use sleep)
async function bubbleSort() {
  for (let i = 0; i < array.length - 1; i++) {
    for (let j = 0; j < array.length - i - 1; j++) {
      if (stopFlag) return;
      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
      }
      renderBars(j);
      await sleep(speed);
    }
  }
}

async function selectionSort() {
  for (let i = 0; i < array.length; i++) {
    let minIdx = i;
    for (let j = i + 1; j < array.length; j++) {
      if (stopFlag) return;
      if (array[j] < array[minIdx]) minIdx = j;
      renderBars(j);
      await sleep(speed);
    }
    [array[i], array[minIdx]] = [array[minIdx], array[i]];
    renderBars(i);
  }
}

async function insertionSort() {
  for (let i = 1; i < array.length; i++) {
    let key = array[i];
    let j = i - 1;
    while (j >= 0 && array[j] > key) {
      if (stopFlag) return;
      array[j + 1] = array[j];
      j--;
      renderBars(j);
      await sleep(speed);
    }
    array[j + 1] = key;
    renderBars(i);
  }
}

async function mergeSort(start = 0, end = array.length - 1) {
  if (start >= end || stopFlag) return;
  const mid = Math.floor((start + end) / 2);
  await mergeSort(start, mid);
  await mergeSort(mid + 1, end);
  await merge(start, mid, end);
}

async function merge(start, mid, end) {
  const left = array.slice(start, mid + 1);
  const right = array.slice(mid + 1, end + 1);
  let i = 0, j = 0, k = start;
  while (i < left.length && j < right.length) {
    if (stopFlag) return;
    if (left[i] <= right[j]) {
      array[k++] = left[i++];
    } else {
      array[k++] = right[j++];
    }
    renderBars(k);
    await sleep(speed);
  }
  while (i < left.length) array[k++] = left[i++];
  while (j < right.length) array[k++] = right[j++];
}

async function quickSort(start = 0, end = array.length - 1) {
  if (start >= end || stopFlag) return;
  let index = await partition(start, end);
  await quickSort(start, index - 1);
  await quickSort(index + 1, end);
}

async function partition(start, end) {
  const pivot = array[end];
  let i = start - 1;
  for (let j = start; j < end; j++) {
    if (stopFlag) return;
    if (array[j] < pivot) {
      i++;
      [array[i], array[j]] = [array[j], array[i]];
    }
    renderBars(j);
    await sleep(speed);
  }
  [array[i + 1], array[end]] = [array[end], array[i + 1]];
  return i + 1;
}

async function heapSort() {
  const n = array.length;
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) await heapify(n, i);
  for (let i = n - 1; i > 0; i--) {
    if (stopFlag) return;
    [array[0], array[i]] = [array[i], array[0]];
    renderBars(i);
    await sleep(speed);
    await heapify(i, 0);
  }
}

async function heapify(n, i) {
  if (stopFlag) return;
  let largest = i;
  const l = 2 * i + 1;
  const r = 2 * i + 2;
  if (l < n && array[l] > array[largest]) largest = l;
  if (r < n && array[r] > array[largest]) largest = r;
  if (largest !== i) {
    [array[i], array[largest]] = [array[largest], array[i]];
    renderBars(i);
    await sleep(speed);
    await heapify(n, largest);
  }
}

// Event listeners
sizeSlider.addEventListener("input", e => {
  size = e.target.value;
  generateArray();
});
speedSlider.addEventListener("input", e => {
  speed = 205 - e.target.value; // faster at right
});
generateBtn.addEventListener("click", generateArray);

startBtn.addEventListener("click", async () => {
  stopFlag = false;
  const algo = algoSelect.value;
  if (algo === "bubble") await bubbleSort();
  if (algo === "selection") await selectionSort();
  if (algo === "insertion") await insertionSort();
  if (algo === "merge") await mergeSort();
  if (algo === "quick") await quickSort();
  if (algo === "heap") await heapSort();
  renderBars();
});

stopBtn.addEventListener("click", () => stopFlag = true);

// Initialize
generateArray();
