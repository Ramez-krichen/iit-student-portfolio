// Contact address
var CONTACT_EMAIL = "ramez2017live.fr@gmail.com";

// Quiz questions and correct answer indexes
var quizQuestions = [
  [
    "How many players may a team have on the field at kick-off?",
    [
      "9",
      "11",
      "12"
    ],
    1
  ],
  [
    "How long is regular playing time, excluding added time?",
    [
      "80 minutes",
      "90 minutes",
      "100 minutes"
    ],
    1
  ],
  [
    "How long is each standard half?",
    [
      "40 minutes",
      "45 minutes",
      "50 minutes"
    ],
    1
  ],
  [
    "What does a yellow card indicate for a player?",
    [
      "A caution",
      "A goal",
      "A substitution"
    ],
    0
  ],
  [
    "What does a red card indicate for a player?",
    [
      "A corner kick",
      "A dismissal",
      "A warning only"
    ],
    1
  ],
  [
    "What restart is normally awarded when the whole ball crosses a touchline?",
    [
      "A throw-in",
      "A penalty kick",
      "A goal kick"
    ],
    0
  ],
  [
    "How must a throw-in be delivered?",
    [
      "With one hand",
      "With both hands from behind and over the head",
      "With the foot"
    ],
    1
  ],
  [
    "How far is the penalty mark from the midpoint between the goalposts?",
    [
      "9 m",
      "11 m",
      "15 m"
    ],
    1
  ],
  [
    "What starts each half of a match?",
    [
      "A corner kick",
      "A kick-off",
      "A throw-in"
    ],
    1
  ],
  [
    "The ball crosses the goal line last touched by an attacker without a goal. What is the restart?",
    [
      "A goal kick",
      "A corner kick",
      "A throw-in"
    ],
    0
  ],
  [
    "The ball crosses the goal line last touched by a defender without a goal. What is the restart?",
    [
      "A throw-in",
      "A corner kick",
      "A goal kick"
    ],
    1
  ],
  [
    "If both teams score the same number of goals, what is the result before any tiebreak?",
    [
      "A draw",
      "A win for the home team",
      "A win for the away team"
    ],
    0
  ]
];

/* Mobile menu */
var menuButton = document.getElementById("menu-button");
var navigation = document.getElementById("nav");
if (menuButton) {
  menuButton.addEventListener("click", function () {
    if (navigation.className == "open") {
      navigation.className = "";
      menuButton.setAttribute("aria-expanded", "false");
    } else {
      navigation.className = "open";
      menuButton.setAttribute("aria-expanded", "true");
    }
  });
}

/* Quiz scoring */
var quizForm = document.getElementById("quiz-form");
if (quizForm) {
  quizForm.onsubmit = function () {
    var score = 0;
    var i, j, answered, radio;
    for (i = 0; i < quizQuestions.length; i++) {
      answered = false;
      for (j = 0; j < quizQuestions[i][1].length; j++) {
        radio = document.getElementById("q" + i + "_" + j);
        if (radio.checked) {
          answered = true;
          if (j == quizQuestions[i][2]) { score++; }
        }
      }
      if (!answered) {
        alert("Please answer every question.");
        return false;
      }
    }
    var total = quizQuestions.length;
    var incorrect = total - score;
    var percentage = Math.round(score * 100 / total);
    document.getElementById("score").textContent = "Your score: " + score + " / " + total + " points";
    document.getElementById("score-detail").textContent =
      "Correct: " + score + " | Incorrect: " + incorrect + " | Success rate: " + percentage + "%";
    var status = document.getElementById("score-status");
    if (score * 100 >= total * 80) {
      status.textContent = "Passed! You reached the 80% pass mark.";
      status.className = "passed";
    } else {
      status.textContent = "Not passed. The pass mark is 80%.";
      status.className = "failed";
    }
    document.getElementById("result").style.display = "block";
    return false;
  };
}

/* Check the contact address before opening the email app */
var contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.onsubmit = function () {
    if (CONTACT_EMAIL == "") {
      alert("The contact email address has not been set yet.");
      return false;
    }
    contactForm.action = "mailto:" + CONTACT_EMAIL;
    return true;
  };
}
