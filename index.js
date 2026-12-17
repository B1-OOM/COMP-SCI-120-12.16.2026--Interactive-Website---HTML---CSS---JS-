const currentTime =  document.getElementById('currentTime');

function updateCurrentTime() {
    const now = new Date();
    
    currentTime.textContent = now.toLocaleTimeString();
}
setInterval(updateCurrentTime, 1000);

document.getElementById('startEmptyWorkout').addEventListener('click', () => {
    window.location.href = 'ActiveWorkout.html';
});

document.getElementById('startExistingWorkout').addEventListener('click', () => {
    window.location.href = 'ActiveWorkout.html';
});