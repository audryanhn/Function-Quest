const levels = [
  {
    number: "01",
    title: "Hello, Function!",
    concept: "Define & Call a Function",
    speech: "Build a tiny function, then call it!",
    description:
      "A function can store instructions that we want to run later. This mission uses a simple function with empty parentheses — no parameters needed.",
    goal:
      'Complete sayHello() so it prints "Hello, JavaScript!", then call sayHello().',
    target: "Hello, JavaScript!",
    starter: `function sayHello() {
  // Print the target message here

}

// Call the function here`,
    hint:
      'Put console.log("Hello, JavaScript!"); inside the function, then write sayHello(); below it.',
    requirements: [
      {
        test: code => /function\s+sayHello\s*\(\s*\)/.test(code),
        message: "Define a function named sayHello() with empty parentheses."
      },
      {
        test: code => /sayHello\s*\(\s*\)\s*;?/.test(code.replace(/function\s+sayHello\s*\(\s*\)/, "")),
        message: "Call sayHello() after defining it."
      }
    ]
  },
  {
    number: "02",
    title: "Two-Step Function",
    concept: "Simple Function",
    speech: "One function can run more than one instruction!",
    description:
      "Functions can contain several instructions. Add two output commands inside showSteps(), then call the function once.",
    goal:
      'Make showSteps() print "Open IDE" and then "Run Code" on the next line.',
    target: "Open IDE\nRun Code",
    starter: `function showSteps() {
  // Print: Open IDE
  // Print: Run Code

}

// Call showSteps() here`,
    hint:
      "Use two console.log() lines inside showSteps(), then call showSteps(); once below the function.",
    requirements: [
      {
        test: code => /function\s+showSteps\s*\(\s*\)/.test(code),
        message: "Define showSteps() with empty parentheses."
      },
      {
        test: code => /showSteps\s*\(\s*\)\s*;?/.test(code.replace(/function\s+showSteps\s*\(\s*\)/, "")),
        message: "Call showSteps() after defining it."
      }
    ]
  },
  {
    number: "03",
    title: "Number Converter",
    concept: "Built-in Function: parseInt()",
    speech: "This number is text. Let’s convert it!",
    description:
      "Built-in functions are ready-made tools from JavaScript. Use parseInt() to turn the text \"25\" into a number before adding 5.",
    goal:
      "Use parseInt(scoreText) so the final output becomes 30.",
    target: "30",
    starter: `const scoreText = "25";

// Convert scoreText into a number
const score = 

console.log(score + 5);`,
    hint:
      "Complete the score line with parseInt(scoreText).",
    requirements: [
      {
        test: code => /parseInt\s*\(\s*scoreText\s*\)/.test(code),
        message: "Use parseInt(scoreText) to convert the text into a number."
      }
    ]
  },
  {
    number: "04",
    title: "Number or Not?",
    concept: "Built-in Function: isNaN()",
    speech: "Can JavaScript tell if this is not a number?",
    description:
      "The built-in function isNaN() checks whether a value is not a number. Use it to check the text stored in answer.",
    goal:
      "Use isNaN(answer). Because \"JavaScript\" is not a number, the target output is true.",
    target: "true",
    starter: `const answer = "JavaScript";

// Check whether answer is not a number
console.log();`,
    hint:
      "Put isNaN(answer) inside console.log().",
    requirements: [
      {
        test: code => /isNaN\s*\(\s*answer\s*\)/.test(code),
        message: "Use isNaN(answer) in your code."
      }
    ]
  },
  {
    number: "05",
    title: "Clean the Player Name",
    concept: "String Methods",
    speech: "Methods can change a string step by step!",
    description:
      "Use String methods directly on a string value. First remove the extra spaces with trim(), then change the cleaned text to uppercase with toUpperCase().",
    goal:
      'Change "  naya  " into exactly NAYA. Use the methods on separate lines — no method chaining is required.',
    target: "NAYA",
    starter: `let playerName = "  naya  ";

// Remove the extra spaces
playerName = 

// Change the text to uppercase
playerName = 

console.log(playerName);`,
    hint:
      "First use playerName.trim(), then on the next line use playerName.toUpperCase().",
    requirements: [
      {
        test: code => /playerName\s*\.\s*trim\s*\(\s*\)/.test(code),
        message: "Use playerName.trim() to remove the extra spaces."
      },
      {
        test: code => /playerName\s*\.\s*toUpperCase\s*\(\s*\)/.test(code),
        message: "Use playerName.toUpperCase() to change the text to uppercase."
      }
    ]
  },
  {
    number: "06",
    title: "Decimal Formatter",
    concept: "Number Method: toFixed()",
    speech: "Final mission: make the decimal neat!",
    description:
      "Number methods can format a number. Use toFixed(2) to display exactly two digits after the decimal point.",
    goal:
      "Use price.toFixed(2) so 12.5678 is displayed as 12.57.",
    target: "12.57",
    starter: `const price = 12.5678;

// Show price with exactly 2 decimal places
console.log();`,
    hint:
      "Put price.toFixed(2) inside console.log().",
    requirements: [
      {
        test: code => /price\s*\.\s*toFixed\s*\(\s*2\s*\)/.test(code),
        message: "Use price.toFixed(2) to format the number."
      }
    ]
  }
];

let currentLevel = 0;
let levelSolved = false;
let stars = 0;

const els = {
  progressLabel: document.getElementById("progressLabel"),
  starCount: document.getElementById("starCount"),
  progressFill: document.getElementById("progressFill"),
  dots: [...document.querySelectorAll(".level-dot")],
  missionNumber: document.getElementById("missionNumber"),
  levelTitle: document.getElementById("levelTitle"),
  levelConcept: document.getElementById("levelConcept"),
  levelDescription: document.getElementById("levelDescription"),
  levelGoal: document.getElementById("levelGoal"),
  speechBubble: document.getElementById("speechBubble"),
  codeEditor: document.getElementById("codeEditor"),
  targetOutput: document.getElementById("targetOutput"),
  actualOutput: document.getElementById("actualOutput"),
  resultIcon: document.getElementById("resultIcon"),
  feedbackCard: document.getElementById("feedbackCard"),
  feedbackIcon: document.getElementById("feedbackIcon"),
  feedbackTitle: document.getElementById("feedbackTitle"),
  feedbackText: document.getElementById("feedbackText"),
  runButton: document.getElementById("runButton"),
  resetButton: document.getElementById("resetButton"),
  hintButton: document.getElementById("hintButton"),
  hintBox: document.getElementById("hintBox"),
  nextButton: document.getElementById("nextButton"),
  questLayout: document.querySelector(".quest-layout"),
  finishScreen: document.getElementById("finishScreen"),
  playAgainButton: document.getElementById("playAgainButton")
};

function loadLevel(index) {
  const level = levels[index];
  currentLevel = index;
  levelSolved = false;

  els.missionNumber.textContent = level.number;
  els.levelTitle.textContent = level.title;
  els.levelConcept.textContent = level.concept;
  els.levelDescription.textContent = level.description;
  els.levelGoal.textContent = level.goal;
  els.speechBubble.textContent = level.speech;
  els.codeEditor.value = level.starter;
  els.targetOutput.textContent = level.target;

  els.actualOutput.textContent = "Run your code to see the result...";
  els.actualOutput.classList.add("empty-output");
  els.resultIcon.textContent = "⌨️";

  els.hintBox.textContent = level.hint;
  els.hintBox.classList.add("hidden");
  els.hintButton.textContent = "💡 Show Hint";

  els.nextButton.disabled = true;
  els.nextButton.innerHTML =
    index === levels.length - 1 ? 'Finish Quest <span>→</span>' : 'Next Level <span>→</span>';

  setFeedback("neutral", "🧩", "Mission ready!", "Edit the code, then run it when you are ready.");
  updateProgress();
}

function updateProgress() {
  els.progressLabel.textContent = `Level ${currentLevel + 1} of ${levels.length}`;
  els.starCount.textContent = `★ ${stars}`;
  els.progressFill.style.width = `${((currentLevel + 1) / levels.length) * 100}%`;

  els.dots.forEach((dot, index) => {
    dot.classList.remove("active", "done", "locked");

    if (index < currentLevel) {
      dot.classList.add("done");
      dot.textContent = "✓";
    } else if (index === currentLevel) {
      dot.classList.add("active");
      dot.textContent = String(index + 1);
    } else {
      dot.classList.add("locked");
      dot.textContent = "🔒";
    }
  });
}

function setFeedback(type, icon, title, text) {
  els.feedbackCard.className = `feedback-card ${type}`;
  els.feedbackIcon.textContent = icon;
  els.feedbackTitle.textContent = title;
  els.feedbackText.textContent = text;
}

function stringifyLogValue(value) {
  if (typeof value === "string") return value;
  if (typeof value === "undefined") return "undefined";

  try {
    if (typeof value === "object" && value !== null) {
      return JSON.stringify(value);
    }
  } catch (_) {}

  return String(value);
}

function runStudentCode(code) {
  const logs = [];

  const fakeConsole = {
    log: (...args) => {
      logs.push(args.map(stringifyLogValue).join(" "));
    }
  };

  const execute = new Function(
    "console",
    `"use strict";\n${code}`
  );

  execute(fakeConsole);
  return logs.join("\n").trim();
}

function animateFeedback(className) {
  els.feedbackCard.classList.remove("pop", "shake");
  void els.feedbackCard.offsetWidth;
  els.feedbackCard.classList.add(className);
}

function checkRequirements(level, code) {
  for (const requirement of level.requirements) {
    if (!requirement.test(code)) {
      return requirement.message;
    }
  }
  return null;
}

function runCurrentLevel() {
  const level = levels[currentLevel];
  const code = els.codeEditor.value;
  const requirementError = checkRequirements(level, code);

  if (requirementError) {
    els.actualOutput.textContent = "Concept requirement not met yet.";
    els.actualOutput.classList.remove("empty-output");
    els.resultIcon.textContent = "🛠️";
    setFeedback("error", "🛠️", "Almost there!", requirementError);
    animateFeedback("shake");
    return;
  }

  try {
    const output = runStudentCode(code);
    els.actualOutput.textContent = output || "(no output)";
    els.actualOutput.classList.remove("empty-output");

    if (output === level.target) {
      els.resultIcon.textContent = "✅";

      if (!levelSolved) {
        levelSolved = true;
        stars += 1;
      }

      els.starCount.textContent = `★ ${stars}`;
      els.nextButton.disabled = false;

      setFeedback(
        "success",
        "🎉",
        "Mission complete!",
        currentLevel === levels.length - 1
          ? "Perfect output. The final gate is open!"
          : "Perfect output. The next level is now unlocked."
      );
      animateFeedback("pop");
    } else {
      els.resultIcon.textContent = "🔎";
      setFeedback(
        "error",
        "🔎",
        "Output does not match yet.",
        "Compare your result with the target output. Even spaces and punctuation matter."
      );
      animateFeedback("shake");
    }
  } catch (error) {
    els.actualOutput.textContent = `${error.name}: ${error.message}`;
    els.actualOutput.classList.remove("empty-output");
    els.resultIcon.textContent = "⚠️";
    setFeedback(
      "error",
      "⚠️",
      "JavaScript found an error.",
      "Check your syntax, parentheses, quotes, and variable names, then try again."
    );
    animateFeedback("shake");
  }
}

function showFinishScreen() {
  els.questLayout.classList.add("hidden");
  els.finishScreen.classList.remove("hidden");
  els.progressLabel.textContent = "All missions complete!";
  els.progressFill.style.width = "100%";
  els.dots.forEach(dot => {
    dot.classList.remove("active", "locked");
    dot.classList.add("done");
    dot.textContent = "✓";
  });
}

els.runButton.addEventListener("click", runCurrentLevel);

els.codeEditor.addEventListener("keydown", event => {
  if (event.key === "Tab") {
    event.preventDefault();
    const start = els.codeEditor.selectionStart;
    const end = els.codeEditor.selectionEnd;
    const value = els.codeEditor.value;

    els.codeEditor.value = value.slice(0, start) + "  " + value.slice(end);
    els.codeEditor.selectionStart = els.codeEditor.selectionEnd = start + 2;
  }

  if (event.ctrlKey && event.key === "Enter") {
    event.preventDefault();
    runCurrentLevel();
  }
});

els.resetButton.addEventListener("click", () => {
  els.codeEditor.value = levels[currentLevel].starter;
  els.actualOutput.textContent = "Run your code to see the result...";
  els.actualOutput.classList.add("empty-output");
  els.resultIcon.textContent = "⌨️";

  if (!levelSolved) {
    setFeedback("neutral", "🧩", "Code reset.", "The starter code is back. Try a new solution.");
  } else {
    setFeedback(
      "success",
      "✅",
      "Level already solved.",
      "You can experiment with the code or continue to the next level."
    );
  }
});

els.hintButton.addEventListener("click", () => {
  const isHidden = els.hintBox.classList.toggle("hidden");
  els.hintButton.textContent = isHidden ? "💡 Show Hint" : "🙈 Hide Hint";
});

els.nextButton.addEventListener("click", () => {
  if (!levelSolved) return;

  if (currentLevel < levels.length - 1) {
    loadLevel(currentLevel + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    showFinishScreen();
  }
});

els.playAgainButton.addEventListener("click", () => {
  stars = 0;
  els.finishScreen.classList.add("hidden");
  els.questLayout.classList.remove("hidden");
  loadLevel(0);
  window.scrollTo({ top: 0, behavior: "smooth" });
});

loadLevel(0);
