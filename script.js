
function animateCount(id, target) {
    let count = 0;
    let speed = 20;

    let interval = setInterval(() => {
        count++;
        document.getElementById(id).innerText = count;

        if (count >= target) {
            clearInterval(interval);
        }
    }, speed);
}

// call functions
animateCount("count1", 100);
animateCount("count2", 200);
animateCount("count3", 300);
animateCount("count4", 400);