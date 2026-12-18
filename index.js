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

document.getElementById('startExistingWorkout').addEventListener('click', () => {
    window.location.href = 'ActiveWorkout.html';
});

