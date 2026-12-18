//Common variables for buttons on the site to work.
const CurrentExerciseSection = document.getElementById('CurrentExerciseSection');
const EnterNewExerciseSection = document.getElementById('EnterNewExerciseSection');
const ClearInputs = document.querySelectorAll('.ClearInput');
const ExerciseOutput = document.getElementById('SetBuilder');
const WorkoutHistory = document.getElementById('WorkoutHistory');
let TotalReps = document.getElementById('TotalReps');
let SetCounter = 0;
let RepCounter = 0;

//Handles the navigation to the Index page when the End Workout button is clicked on the ActiveWorkout page
document.getElementById('EndWorkout').addEventListener('click', () => {
    window.location.href = 'index.html';
});

//Handles the Start Set button functions.
document.getElementById('StartSet').addEventListener('click', () => {
    const ExerciseName = document.getElementById('ExerciseName').value;
    const MuscleGroup = document.getElementById('MuscleGroup').value;
    if (ExerciseName === "" || MuscleGroup === "") {
        alert("Please fill in both the exercise name and muscle group.");
        return;
    } else if (ExerciseName !== "" && MuscleGroup !== "") {
        CurrentExerciseSection.hidden = !CurrentExerciseSection.hidden;
        ExerciseOutput.textContent += `Exercise: ${ExerciseName} | Muscle Group: ${MuscleGroup}\nSet#: --- Set Type: --- Weight(lbs):`;
        ClearInputs.forEach(input => {
            input.value = "";
        });
        EnterNewExerciseSection.hidden = !EnterNewExerciseSection.hidden;
    }
});

//Handles the End Set button functions.
document.getElementById('EndSet').addEventListener('click', () => {
    CurrentExerciseSection.hidden = !CurrentExerciseSection.hidden;
    ClearInputs.forEach(input => {
        input.value = "";
    });
    ExerciseOutput.textContent = ``;
    EnterNewExerciseSection.hidden = !EnterNewExerciseSection.hidden;
});

//Handles Log Set button functions.
document.getElementById('LogSet').addEventListener('click', () => {
    if (RepCounter === 0) {
        alert("Please add at least one rep before logging the set.");
    } else if (RepCounter > 0) {
        SetCounter++;
        TotalReps += RepCounter;
        RepCounter = 0;
        const newSet = document.createElement('li');
        newSet.textContent = ExerciseOutput.textContent;
        WorkoutHistory.append(newSet);
        ExerciseOutput.textContent = ``;
        CurrentExerciseSection.hidden = !CurrentExerciseSection.hidden;
        EnterNewExerciseSection.hidden = !EnterNewExerciseSection.hidden;
    }
});

//Handles Add Rep button functions.
document.getElementById('AddRep').addEventListener('click', () => {
    let setType = document.getElementById('SetType').value;
    let WeightUsed = document.getElementById('WeightUsed').value;
    let SetType = document.getElementById('SetType').value;
    if (setType === "") {
        alert("Please select a set type.");
    } else if (setType == "Warm-up" && WeightUsed === "") {
        WeightUsed = "Light Weight";
    } else if (setType == "Working" && WeightUsed == "") {
        WeightUsed = "Normal Weight";
    } else if (setType == "Drop-Set" && WeightUsed == "") {
        WeightUsed = "Decreasing Weight";
    } else if (setType == "Failure" && WeightUsed == "") {
        WeightUsed = "Max Weight";
    }
    if (setType !== "") {
        SetCounter++;
        RepCounter++;
        ExerciseOutput.textContent += `\n${SetCounter} | ${SetType} | ${WeightUsed}`;
    }
});

//Updates the counter that show how long you have been working out.
const workoutTime = document.getElementById("WorkoutTime");
const startTime = Date.now();

function updateWorkoutTime() {
  const elapsedSeconds = Math.floor((Date.now() - startTime) / 1000);

  const hours = String(Math.floor(elapsedSeconds / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((elapsedSeconds % 3600) / 60)).padStart(2, "0");
  const seconds = String(elapsedSeconds % 60).padStart(2, "0");

  workoutTime.textContent = `${hours}:${minutes}:${seconds}`;
}

setInterval(updateWorkoutTime, 1000);

//Debug