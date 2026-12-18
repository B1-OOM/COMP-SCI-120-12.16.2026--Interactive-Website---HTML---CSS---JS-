// Handles the current time display on the index page
const currentTime =  document.getElementById('currentTime');

function updateCurrentTime() {
    const now = new Date();
    
    currentTime.textContent = now.toLocaleTimeString();
}

setInterval(updateCurrentTime, 1000);

// Handles the navigation to the ActiveWorkout page when buttons are clicked on the index page
document.getElementById('startEmptyWorkout').addEventListener('click', () => {
    window.location.href = 'ActiveWorkout.html';
});
document.getElementById('Motivation').addEventListener('click', () => {
    window.location.href = 'Motivation.html';
});
    

// Handles the total reps calculation when the Calculate Total Reps button is clicked
function calcReps(Sets, Reps) {
    return Sets * Reps;
}

document.getElementById('CalculateTotalReps').addEventListener('click', () => {
    const totalSets = parseInt(document.getElementById('TotalSets').value);
    const repsPerSet = parseInt(document.getElementById('RepsPerSet').value);
    
    if (isNaN(totalSets) || isNaN(repsPerSet)) {
        alert("Please enter valid numbers for both total sets and reps per set.");
        return;
    }
    
    const totalReps = calcReps(totalSets, repsPerSet);
    document.getElementById('TotalRepsOutput').textContent = totalReps;
});