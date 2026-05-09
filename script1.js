const loginForm = document.getElementById('loginForm');
const loginPage = document.getElementById('loginPage');
const dashboard = document.getElementById('dashboard');
const logoutBtn = document.getElementById('logoutBtn');
const darkBtn = document.getElementById('darkBtn');
const clock = document.getElementById('clock');
const calendar = document.getElementById('calendar');
const calcDisplay = document.getElementById('calcDisplay');

let darkMode = true;
let calc = '';

// Login
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();

  loginPage.classList.add('hidden');
  dashboard.classList.remove('hidden');
});


// Logout
logoutBtn.addEventListener('click', () => {
  dashboard.classList.add('hidden');
  loginPage.classList.remove('hidden');
});

// Dark Mode
darkBtn.addEventListener('click', () => {
  darkMode = !darkMode;

  if (darkMode) {
    document.body.style.background = 'linear-gradient(to bottom right, #000, #111827, #1f2937)';
    document.body.style.color = 'white';
  } else {
    document.body.style.background = '#f3f4f6';
    document.body.style.color = 'black';
  }
});

// Sidebar Navigation
function showPage(pageId) {
  const pages = document.querySelectorAll('.page');

  pages.forEach((page) => {
    page.classList.remove('active');
  });

  document.getElementById(pageId).classList.add('active');
}

// Clock & Calendar
setInterval(() => {
  const now = new Date();

  clock.innerText = now.toLocaleTimeString();
  calendar.innerText = now.toDateString();
}, 1000);

// Battery
if (navigator.getBattery) {
  navigator.getBattery().then((battery) => {
    const level = Math.floor(battery.level * 100) + '% 🔋';

    document.getElementById('batteryLevel').innerText = level;
    document.getElementById('batteryInfo').innerText = level;
  });
}

// Calculator
function pressCalc(value) {

  if (value === 'C') {
    calc = '';
  }
  else if (value === '=') {
    try {
      calc = eval(calc).toString();
    }
    catch {
      calc = 'Error';
    }
  }
  else {
    calc += value;
  }

  calcDisplay.value = calc;
}

navigator.geolocation.getCurrentPosition((position)=>{
  console.log(position.coords.latitude);
  console.log(position.coords.longitude);
});

navigator.getBattery().then((battery)=>{
  console.log(battery.level * 100);
});