if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "login.html";
}

document.getElementById("logoutBtn").addEventListener("click", function() {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "login.html";
});

function openDashboard() {
    window.open(
        "https://ap2.ca.analytics.ibm.com/bi/?perspective=dashboard&pathRef=.my_folders%2FInsurance%2Bdashboard&action=view&mode=dashboard",
        "_blank"
    );
}