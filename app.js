let password = document.getElementById('password');
let Power    = document.getElementById('Power');

password.oninput = function() {
  let len = password.value.length;

  if(len < 4) {
    Power.textContent = 'Weak';
    Power.style.color = 'red';
  } else if(len < 8) {
    Power.textContent = 'Medium';
    Power.style.color = 'yellow';
  } else {
    Power.textContent = 'Strong';
    Power.style.color = 'green';
  }
};
