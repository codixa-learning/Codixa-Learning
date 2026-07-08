document.getElementById("sign").addEventListener("click", function() {
    alert("🎉 Sign up successful! Welcome to Codixa. Happy learning!");
    });

const TODAY = new Date();
const MS_IN_A_DAY = 1000 * 60 * 60 * 24;

const courseNames = [
    "HTML",
    "JavaScript",
    "Bootstrap",
    "Css"
];

const courseStatuses = [
    "Open Now",
    "Coming Soon",
    "Open Now",
    "Closed"
];

const courseLaunchDates = [
    "2026-07-01",
    "2026-08-15",
    "2026-07-06",
    "2026-06-20"
];
function daysLeft(dateString) {
    const launchDate = new Date(dateString);
    return Math.round((launchDate - TODAY) / MS_IN_A_DAY);
}

function daysLabel(days) {
    if (days > 0) {
        return `${days} days left`;
    } else if (days === 0) {
        return "Launching today";
    } else {
        return `Launched ${Math.abs(days)} days ago`;
    }
}

function filterByStatus(status) {
    const result = [];

    for (let i = 0; i < courseStatuses.length; i++) {
        if (courseStatuses[i] === status) {
            result.push(courseNames[i]);
        }
    }

    return result;
}

console.log("========== ALL COURSES ==========");

for (let i = 0; i < courseNames.length; i++) {
    console.log(
        `${courseNames[i]} | ${courseStatuses[i]} | ${daysLabel(daysLeft(courseLaunchDates[i]))}`
    );
}

console.log("Open Courses:", filterByStatus("Open Now"));

const statusElements = document.querySelectorAll(".courseStatus");
const dayElements = document.querySelectorAll(".daysLeft");

for (let i = 0; i < courseNames.length; i++) {
    statusElements[i].textContent = courseStatuses[i];
    dayElements[i].textContent = daysLabel(daysLeft(courseLaunchDates[i]));
    switch (courseStatuses[i]) {

        case "Open Now":
            statusElements[i].classList.add("open-now");
            break;
        case "Coming Soon":
            statusElements[i].classList.add("coming-soon");
            break;
        case "Open Soon":
            statusElements[i].classList.add("open-soon");
            break;
        case "Closed":
            statusElements[i].classList.add("closed");
            break;
    }
}