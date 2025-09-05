// Hide intro after 3 sec
setTimeout(() => {
  document.getElementById("intro").style.opacity = "0";
  setTimeout(() => {
    document.getElementById("intro").style.display = "none";
  }, 1000);
}, 3000);

function buyService(name, price) {
  localStorage.setItem("serviceName", name);
  localStorage.setItem("servicePrice", price);
  window.location.href = "order.html";
}