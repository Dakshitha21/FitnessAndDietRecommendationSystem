function navigateToResult() {
    // Collect inputs
    const age = document.getElementById("age").value;
    const gender = document.getElementById("gender").value;
    const weight = document.getElementById("weight").value;
    const height = document.getElementById("height").value;
    const goal = document.getElementById("goal").value;
    const diet = document.getElementById("diet").value;

    // Store data in localStorage for access on result page
    localStorage.setItem("age", age);
    localStorage.setItem("gender", gender);
    localStorage.setItem("weight", weight);
    localStorage.setItem("height", height);
    localStorage.setItem("goal", goal);
    localStorage.setItem("diet", diet);

    // Redirect to result page
    window.location.href = "result.html";
}

function displayResults() {
    // Retrieve data from localStorage
    const age = localStorage.getItem("age");
    const gender = localStorage.getItem("gender");
    const weight = parseFloat(localStorage.getItem("weight"));
    const height = localStorage.getItem("height");
    const goal = localStorage.getItem("goal");
    const diet = localStorage.getItem("diet");

    // Calculate diet and workout plan
    let protein, carbs, fats;
    let dietPlan = "";
    let workouts = "";
    let workoutLink = "";

    if (goal === "muscle_gain") {
        protein = weight * 2;
        carbs = weight * 4;
        fats = weight * 1;
        dietPlan = `Daily Intake: Protein: ${protein}g, Carbs: ${carbs}g, Fats: ${fats}g`;
        workouts = "Workouts: <a href='muscle.html' id='muscleWorkouts'>Squats, high intensity, Chest, Back & Biceps, Triceps</a> (3 sets of 10 reps each)";
    } else if (goal === "weight_loss") {
        protein = weight * 1.5;
        carbs = weight * 2;
        fats = weight * 0.5;
        dietPlan = `Daily Intake: Protein: ${protein}g, Carbs: ${carbs}g, Fats: ${fats}g`;
        workouts = "Workouts: <a href='weight.html' id='weightWorkouts'>Cardio (30 mins), Push-ups, Planks (3 sets)</a>";
    } else {
        protein = weight * 1.8;
        carbs = weight * 3;
        fats = weight * 0.8;
        dietPlan = `Daily Intake: Protein: ${protein}g, Carbs: ${carbs}g, Fats: ${fats}g`;
        workouts = "Workouts: <a href='yoga.html' id='yogaWorkouts'>Yoga, Light Strength Training</a>";
    }

    // Display results
    document.getElementById("result").children[0].innerText = `Age: ${age}`;
    document.getElementById("result").children[1].innerText = `Gender: ${gender}`;
    document.getElementById("result").children[2].innerText = `Weight: ${weight} kg`;
    document.getElementById("result").children[3].innerText = `Height: ${height} cm`;
    document.getElementById("result").children[4].innerText = `Fitness Goal: ${goal}`;
    document.getElementById("result").children[5].innerText = `Dietary Preferences: ${diet}`;
    document.getElementById("dietPlan").innerText = dietPlan;
    document.getElementById("workoutPlan").innerHTML = workouts;

    // Create Pie Chart for Macronutrient Breakdown
    const ctx = document.getElementById('dietChart').getContext('2d');
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Protein (g)', 'Carbs (g)', 'Fats (g)'],
            datasets: [{
                data: [protein, carbs, fats],
                backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        font: {
                            size: 14
                        }
                    }
                }
            },
            layout: {
                padding: 20
            }
        }
    });
}

// Call displayResults on the result page
if (window.location.href.includes("result.html")) {
    displayResults();
}