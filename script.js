var nameBox = document.getElementById("nameBox");
var showName = document.getElementById("showName");

// Task 5: dark mode
if (localStorage.getItem("a8DarkMode") === "true") {
  document.body.classList.add("dark-mode");
}

document.getElementById("darkBtn").addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
  var isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem("a8DarkMode", JSON.stringify(isDark));
});

// Task 2: show saved name on load
var savedName = JSON.parse(localStorage.getItem("a8UserName"));
if (savedName) {
  showName.textContent = "Saved name: " + savedName;
}

// Task 1 and 3: save or update name
document.getElementById("saveBtn").addEventListener("click", function () {
  if (nameBox.value === "") {
    alert("Please enter a name");
    return;
  }
  localStorage.setItem("a8UserName", JSON.stringify(nameBox.value));
  showName.textContent = "Saved name: " + nameBox.value;
  nameBox.value = "";
});

// Task 4: remove name
document.getElementById("removeBtn").addEventListener("click", function () {
  localStorage.removeItem("a8UserName");
  showName.textContent = "";
});

// Task 6: clear everything
document.getElementById("clearBtn").addEventListener("click", function () {
  localStorage.clear();
  showName.textContent = "";
  document.body.classList.remove("dark-mode");
});