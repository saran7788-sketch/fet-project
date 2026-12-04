let pledges = [];
const form = document.getElementById("pledgeForm");
const pledgeList = document.getElementById("pledgeList");
form.addEventListener("submit", function(event) {
    event.preventDefault();
    const name = document.getElementById("userName").value.trim();
    const action = document.getElementById("ecoAction").value;
    const newPledge = {
        userName: name,
        ecoAction: action
    };
    pledges.push(newPledge);
    displayPledges();
    form.reset();
});
function displayPledges() {
    pledgeList.innerHTML = "";
    pledges.forEach(function(pledge) {
        const div = document.createElement("div");
        div.className = "pledge-item";
        const heading = document.createElement("h3");
        heading.textContent = "🌱 " + pledge.userName;
        const paragraph = document.createElement("p");
        paragraph.textContent =
            "I promise to " + pledge.ecoAction;
        div.appendChild(heading);
        div.appendChild(paragraph);
        pledgeList.appendChild(div);
    });
}