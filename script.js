const uiText = {
  en: {
    brandEyebrow: "JavaScript Practice Game",
    brandSubtitle: "Solve each coding mission in order and help Byte reach the treasure.",
    missionBadge: "MISSION",
    goalLabel: "Goal",
    yourCodeLabel: "YOUR CODE",
    ideTitle: "Mini JavaScript IDE",
    resetButton: "↻ Reset Code",
    runButton: "▶ Run Code",
    keyboardTip: 'Tip: press <kbd>Ctrl</kbd> + <kbd>Enter</kbd> to run',
    missionTargetLabel: "MISSION TARGET",
    targetTitle: "Target Output",
    yourResultLabel: "YOUR RESULT",
    outputTitle: "Output",
    sequenceNote: "🔒 Future levels unlock after you solve the current new level.",
    levelNavHelp: "Completed levels can be opened again.",
    showHint: "💡 Show Hint",
    hideHint: "🙈 Hide Hint",
    nextLevel: 'Next Level <span>→</span>',
    finishQuest: 'Finish Quest <span>→</span>',
    initialOutput: "Run your code to see the result...",
    noOutput: "(no output)",
    requirementOutput: "Concept requirement not met yet.",
    feedbackReadyTitle: "Mission ready!",
    feedbackReadyText: "Edit the code, then run it when you are ready.",
    feedbackAlmostTitle: "Almost there!",
    feedbackSuccessTitle: "Mission complete!",
    feedbackSuccessNext: "Perfect output. The next level is now unlocked.",
    feedbackSuccessReview: "Perfect output. This level is already completed.",
    feedbackSuccessFinal: "Perfect output. The final gate is open!",
    feedbackMismatchTitle: "Output does not match yet.",
    feedbackMismatchText: "Compare your result with the target output. Even spaces and punctuation matter.",
    feedbackErrorTitle: "JavaScript found an error.",
    feedbackErrorText: "Check your syntax, parentheses, quotes, and variable names, then try again.",
    codeResetTitle: "Code reset.",
    codeResetText: "The starter code is back. Try a new solution.",
    solvedResetTitle: "Level already solved.",
    solvedResetText: "You can experiment with the code or continue to another unlocked level.",
    allComplete: "All missions complete!",
    finishEyebrow: "QUEST COMPLETE",
    finishTitle: "You cleared all 6 missions!",
    finishText: "You practiced simple functions, built-in functions, and JavaScript methods.",
    reviewButton: "← Review Levels",
    playAgainButton: "Play Again",
    progress: level => `Level ${level} of 6`,
    levelAria: (level, state) => `Level ${level}: ${state}`,
    stateCurrent: "current",
    stateCompleted: "completed",
    stateAvailable: "available",
    stateLocked: "locked"
  },
  id: {
    brandEyebrow: "Game Latihan JavaScript",
    brandSubtitle: "Selesaikan setiap misi coding secara berurutan dan bantu Byte mencapai harta karun.",
    missionBadge: "MISI",
    goalLabel: "Target",
    yourCodeLabel: "KODE KAMU",
    ideTitle: "Mini IDE JavaScript",
    resetButton: "↻ Reset Kode",
    runButton: "▶ Jalankan Kode",
    keyboardTip: 'Tips: tekan <kbd>Ctrl</kbd> + <kbd>Enter</kbd> untuk menjalankan',
    missionTargetLabel: "TARGET MISI",
    targetTitle: "Output Target",
    yourResultLabel: "HASIL KAMU",
    outputTitle: "Output",
    sequenceNote: "🔒 Level berikutnya terbuka setelah kamu menyelesaikan level baru saat ini.",
    levelNavHelp: "Level yang sudah selesai dapat dibuka kembali.",
    showHint: "💡 Tampilkan Petunjuk",
    hideHint: "🙈 Sembunyikan Petunjuk",
    nextLevel: 'Level Berikutnya <span>→</span>',
    finishQuest: 'Selesaikan Quest <span>→</span>',
    initialOutput: "Jalankan kode untuk melihat hasilnya...",
    noOutput: "(tidak ada output)",
    requirementOutput: "Konsep yang diminta belum digunakan.",
    feedbackReadyTitle: "Misi siap!",
    feedbackReadyText: "Edit kode, lalu jalankan saat kamu sudah siap.",
    feedbackAlmostTitle: "Hampir benar!",
    feedbackSuccessTitle: "Misi selesai!",
    feedbackSuccessNext: "Output tepat. Level berikutnya sekarang terbuka.",
    feedbackSuccessReview: "Output tepat. Level ini sudah pernah kamu selesaikan.",
    feedbackSuccessFinal: "Output tepat. Gerbang terakhir sudah terbuka!",
    feedbackMismatchTitle: "Output belum sama.",
    feedbackMismatchText: "Bandingkan hasilmu dengan output target. Spasi dan tanda baca juga harus sama.",
    feedbackErrorTitle: "JavaScript menemukan error.",
    feedbackErrorText: "Periksa sintaks, tanda kurung, tanda kutip, dan nama variabel, lalu coba lagi.",
    codeResetTitle: "Kode di-reset.",
    codeResetText: "Kode awal sudah dikembalikan. Coba solusi baru.",
    solvedResetTitle: "Level sudah selesai.",
    solvedResetText: "Kamu tetap bisa bereksperimen atau membuka level lain yang sudah tersedia.",
    allComplete: "Semua misi selesai!",
    finishEyebrow: "QUEST SELESAI",
    finishTitle: "Kamu berhasil menyelesaikan semua 6 misi!",
    finishText: "Kamu sudah berlatih function sederhana, built-in function, dan JavaScript method.",
    reviewButton: "← Lihat Level Lagi",
    playAgainButton: "Main Lagi",
    progress: level => `Level ${level} dari 6`,
    levelAria: (level, state) => `Level ${level}: ${state}`,
    stateCurrent: "sedang dibuka",
    stateCompleted: "selesai",
    stateAvailable: "tersedia",
    stateLocked: "terkunci"
  }
};

const levels = [
  {
    number: "01",
    target: "Hello!",
    starter: {
      en: `function sayHello() {
  // Print "Hello!" here

}

// Call the function here`,
      id: `function sayHello() {
  // Tampilkan "Hello!" di sini

}

// Panggil function di sini`
    },
    text: {
      en: {
        title: "Create Your First Function",
        concept: "Define & Call Function",
        speech: "Build a tiny function, then call it!",
        description: "A function can store instructions that we want to use. Complete the function and then call it.",
        goal: 'Define sayHello() with console.log("Hello!"), then call sayHello().',
        hint: 'Put console.log("Hello!") inside the curly braces, then write sayHello(); underneath.',
        requirements: [
          "Define a function named sayHello() with empty parentheses.",
          "Call sayHello() after the function is defined."
        ]
      },
      id: {
        title: "Buat Function Pertamamu",
        concept: "Membuat & Memanggil Function",
        speech: "Buat function kecil, lalu panggil!",
        description: "Function dapat menyimpan instruksi yang ingin kita jalankan. Lengkapi function lalu panggil function tersebut.",
        goal: 'Buat sayHello() yang menjalankan console.log("Hello!"), lalu panggil sayHello().',
        hint: 'Tulis console.log("Hello!") di dalam kurung kurawal, lalu tulis sayHello(); di bawah function.',
        requirements: [
          "Buat function bernama sayHello() dengan tanda kurung kosong.",
          "Panggil sayHello() setelah function dibuat."
        ]
      }
    },
    tests: [
      code => /function\s+sayHello\s*\(\s*\)\s*\{/.test(code),
      code => /\bsayHello\s*\(\s*\)\s*;?/.test(code.replace(/function\s+sayHello\s*\(\s*\)/, ""))
    ]
  },
  {
    number: "02",
    target: "Ready!\nGo!",
    starter: {
      en: `function startGame() {
  // Print "Ready!"
  // Print "Go!"
}

// Call startGame() here`,
      id: `function startGame() {
  // Tampilkan "Ready!"
  // Tampilkan "Go!"
}

// Panggil startGame() di sini`
    },
    text: {
      en: {
        title: "Two Instructions",
        concept: "Simple Function",
        speech: "One function can run more than one instruction!",
        description: "This time the function should run two console.log() instructions in order.",
        goal: 'Make startGame() print "Ready!" and then "Go!", then call the function.',
        hint: 'Use two console.log() lines inside startGame(), then call startGame();.',
        requirements: [
          "Keep startGame() as a function with empty parentheses.",
          "Call startGame() after the function is defined."
        ]
      },
      id: {
        title: "Dua Instruksi",
        concept: "Function Sederhana",
        speech: "Satu function bisa menjalankan lebih dari satu instruksi!",
        description: "Kali ini function harus menjalankan dua console.log() secara berurutan.",
        goal: 'Buat startGame() menampilkan "Ready!" lalu "Go!", kemudian panggil function tersebut.',
        hint: 'Gunakan dua baris console.log() di dalam startGame(), lalu panggil startGame();.',
        requirements: [
          "Gunakan startGame() sebagai function dengan tanda kurung kosong.",
          "Panggil startGame() setelah function dibuat."
        ]
      }
    },
    tests: [
      code => /function\s+startGame\s*\(\s*\)\s*\{/.test(code),
      code => /\bstartGame\s*\(\s*\)\s*;?/.test(code.replace(/function\s+startGame\s*\(\s*\)/, ""))
    ]
  },
  {
    number: "03",
    target: "25",
    starter: {
      en: `const scoreText = "25";

// Convert scoreText into a number
const score =

console.log(score);`,
      id: `const scoreText = "25";

// Ubah scoreText menjadi number
const score =

console.log(score);`
    },
    text: {
      en: {
        title: "Number Rescue",
        concept: "Built-in Function: parseInt()",
        speech: "This number is still text. Rescue it!",
        description: "parseInt() is a built-in function that can convert number-like text into an integer.",
        goal: "Use parseInt() to convert scoreText, then print the result.",
        hint: "Place scoreText inside parseInt( ).",
        requirements: [
          "Use the built-in function parseInt()."
        ]
      },
      id: {
        title: "Selamatkan Angka",
        concept: "Built-in Function: parseInt()",
        speech: "Angka ini masih berupa teks. Ubah dulu!",
        description: "parseInt() adalah built-in function yang dapat mengubah teks angka menjadi bilangan bulat.",
        goal: "Gunakan parseInt() untuk mengubah scoreText, lalu tampilkan hasilnya.",
        hint: "Masukkan scoreText ke dalam parseInt( ).",
        requirements: [
          "Gunakan built-in function parseInt()."
        ]
      }
    },
    tests: [
      code => /\bparseInt\s*\(\s*scoreText\s*\)/.test(code)
    ]
  },
  {
    number: "04",
    target: "true",
    starter: {
      en: `const answer = "JavaScript";

// Check whether answer is not a number
console.log();`,
      id: `const answer = "JavaScript";

// Cek apakah answer bukan sebuah number
console.log();`
    },
    text: {
      en: {
        title: "Is It a Number?",
        concept: "Built-in Function: isNaN()",
        speech: "Let JavaScript check the value for you!",
        description: "isNaN() is a built-in function that checks whether a value is Not-a-Number.",
        goal: "Use isNaN(answer) inside console.log(). The target output is true.",
        hint: "Write isNaN(answer) between the parentheses of console.log().",
        requirements: [
          "Use the built-in function isNaN() with answer."
        ]
      },
      id: {
        title: "Apakah Ini Angka?",
        concept: "Built-in Function: isNaN()",
        speech: "Biarkan JavaScript mengecek nilainya!",
        description: "isNaN() adalah built-in function untuk mengecek apakah sebuah nilai bukan angka.",
        goal: "Gunakan isNaN(answer) di dalam console.log(). Output target adalah true.",
        hint: "Tulis isNaN(answer) di antara tanda kurung console.log().",
        requirements: [
          "Gunakan built-in function isNaN() dengan answer."
        ]
      }
    },
    tests: [
      code => /\bisNaN\s*\(\s*answer\s*\)/.test(code)
    ]
  },
  {
    number: "05",
    target: "HELLO",
    starter: {
      en: `const word = "hello";

// Make word uppercase
const result =

console.log(result);`,
      id: `const word = "hello";

// Ubah word menjadi huruf besar
const result =

console.log(result);`
    },
    text: {
      en: {
        title: "Uppercase Power",
        concept: "String Method: toUpperCase()",
        speech: "Use a method to transform the word!",
        description: "A JavaScript method can be called from a value using dot notation. Here we will use a String method.",
        goal: "Use word.toUpperCase() so the output becomes HELLO.",
        hint: "After word, add a dot and call toUpperCase().",
        requirements: [
          "Use the toUpperCase() method on word."
        ]
      },
      id: {
        title: "Kekuatan Huruf Besar",
        concept: "String Method: toUpperCase()",
        speech: "Gunakan method untuk mengubah kata!",
        description: "JavaScript method dapat dipanggil dari sebuah nilai menggunakan tanda titik. Di sini kita akan memakai String method.",
        goal: "Gunakan word.toUpperCase() agar output menjadi HELLO.",
        hint: "Setelah word, tambahkan tanda titik lalu panggil toUpperCase().",
        requirements: [
          "Gunakan method toUpperCase() pada word."
        ]
      }
    },
    tests: [
      code => /\bword\s*\.\s*toUpperCase\s*\(\s*\)/.test(code)
    ]
  },
  {
    number: "06",
    target: "12.57",
    starter: {
      en: `const price = 12.5678;

// Show only 2 digits after the decimal
const result =

console.log(result);`,
      id: `const price = 12.5678;

// Tampilkan hanya 2 angka setelah desimal
const result =

console.log(result);`
    },
    text: {
      en: {
        title: "Neat Decimal",
        concept: "Number Method: toFixed()",
        speech: "Final mission: tidy up this decimal number!",
        description: "The toFixed() method can format a number with a chosen number of digits after the decimal point.",
        goal: "Use price.toFixed(2) so the output becomes 12.57.",
        hint: "Call toFixed(2) after price using dot notation.",
        requirements: [
          "Use the toFixed(2) method on price."
        ]
      },
      id: {
        title: "Rapikan Desimal",
        concept: "Number Method: toFixed()",
        speech: "Misi terakhir: rapikan angka desimal ini!",
        description: "Method toFixed() dapat memformat angka dengan jumlah digit tertentu setelah tanda desimal.",
        goal: "Gunakan price.toFixed(2) agar output menjadi 12.57.",
        hint: "Panggil toFixed(2) setelah price menggunakan tanda titik.",
        requirements: [
          "Gunakan method toFixed(2) pada price."
        ]
      }
    },
    tests: [
      code => /\bprice\s*\.\s*toFixed\s*\(\s*2\s*\)/.test(code)
    ]
  }
];

let currentLevel = 0;
let maxUnlocked = 0;
let language = "en";
const solvedLevels = new Set();
const savedCode = Array(levels.length).fill(null);

const els = {
  brandEyebrow: document.getElementById("brandEyebrow"),
  brandSubtitle: document.getElementById("brandSubtitle"),
  langEn: document.getElementById("langEn"),
  langId: document.getElementById("langId"),
  progressLabel: document.getElementById("progressLabel"),
  starCount: document.getElementById("starCount"),
  progressFill: document.getElementById("progressFill"),
  dots: [...document.querySelectorAll(".level-dot")],
  levelNavHelp: document.getElementById("levelNavHelp"),
  missionBadge: document.getElementById("missionBadge"),
  missionNumber: document.getElementById("missionNumber"),
  levelTitle: document.getElementById("levelTitle"),
  levelConcept: document.getElementById("levelConcept"),
  levelDescription: document.getElementById("levelDescription"),
  levelGoal: document.getElementById("levelGoal"),
  goalLabel: document.getElementById("goalLabel"),
  speechBubble: document.getElementById("speechBubble"),
  yourCodeLabel: document.getElementById("yourCodeLabel"),
  ideTitle: document.getElementById("ideTitle"),
  codeEditor: document.getElementById("codeEditor"),
  targetOutput: document.getElementById("targetOutput"),
  actualOutput: document.getElementById("actualOutput"),
  resultIcon: document.getElementById("resultIcon"),
  missionTargetLabel: document.getElementById("missionTargetLabel"),
  targetTitle: document.getElementById("targetTitle"),
  yourResultLabel: document.getElementById("yourResultLabel"),
  outputTitle: document.getElementById("outputTitle"),
  feedbackCard: document.getElementById("feedbackCard"),
  feedbackIcon: document.getElementById("feedbackIcon"),
  feedbackTitle: document.getElementById("feedbackTitle"),
  feedbackText: document.getElementById("feedbackText"),
  runButton: document.getElementById("runButton"),
  resetButton: document.getElementById("resetButton"),
  hintButton: document.getElementById("hintButton"),
  hintBox: document.getElementById("hintBox"),
  keyboardTip: document.getElementById("keyboardTip"),
  sequenceNote: document.getElementById("sequenceNote"),
  nextButton: document.getElementById("nextButton"),
  questLayout: document.querySelector(".quest-layout"),
  finishScreen: document.getElementById("finishScreen"),
  finishEyebrow: document.getElementById("finishEyebrow"),
  finishTitle: document.getElementById("finishTitle"),
  finishText: document.getElementById("finishText"),
  reviewButton: document.getElementById("reviewButton"),
  playAgainButton: document.getElementById("playAgainButton")
};

function t() {
  return uiText[language];
}

function levelText(index = currentLevel) {
  return levels[index].text[language];
}

function saveCurrentCode() {
  if (!els.codeEditor.value) return;
  savedCode[currentLevel] = els.codeEditor.value;
}

function starterFor(index) {
  return levels[index].starter[language];
}

function applyLanguage(nextLanguage) {
  const oldLanguage = language;
  const oldStarter = levels[currentLevel].starter[oldLanguage];
  const editorWasStarter = els.codeEditor.value === oldStarter;

  language = nextLanguage;
  document.documentElement.lang = language === "id" ? "id" : "en";

  els.langEn.classList.toggle("active", language === "en");
  els.langId.classList.toggle("active", language === "id");
  els.langEn.setAttribute("aria-pressed", String(language === "en"));
  els.langId.setAttribute("aria-pressed", String(language === "id"));

  const text = t();
  els.brandEyebrow.textContent = text.brandEyebrow;
  els.brandSubtitle.textContent = text.brandSubtitle;
  els.missionBadge.textContent = text.missionBadge;
  els.goalLabel.textContent = text.goalLabel;
  els.yourCodeLabel.textContent = text.yourCodeLabel;
  els.ideTitle.textContent = text.ideTitle;
  els.resetButton.textContent = text.resetButton;
  els.runButton.textContent = text.runButton;
  els.keyboardTip.innerHTML = text.keyboardTip;
  els.missionTargetLabel.textContent = text.missionTargetLabel;
  els.targetTitle.textContent = text.targetTitle;
  els.yourResultLabel.textContent = text.yourResultLabel;
  els.outputTitle.textContent = text.outputTitle;
  els.sequenceNote.textContent = text.sequenceNote;
  els.levelNavHelp.textContent = text.levelNavHelp;
  els.finishEyebrow.textContent = text.finishEyebrow;
  els.finishTitle.textContent = text.finishTitle;
  els.finishText.textContent = text.finishText;
  els.reviewButton.textContent = text.reviewButton;
  els.playAgainButton.textContent = text.playAgainButton;

  if (editorWasStarter) {
    els.codeEditor.value = starterFor(currentLevel);
    savedCode[currentLevel] = els.codeEditor.value;
  }

  renderLevelTextOnly();
  updateProgress();
  if (!els.finishScreen.classList.contains("hidden")) {
    els.progressLabel.textContent = t().allComplete;
    els.progressFill.style.width = "100%";
  }
  updateNextButton();
  setReadyFeedback();
  localStorage.setItem("functionQuestLanguage", language);
}

function renderLevelTextOnly() {
  const level = levels[currentLevel];
  const text = levelText();

  els.missionNumber.textContent = level.number;
  els.levelTitle.textContent = text.title;
  els.levelConcept.textContent = text.concept;
  els.levelDescription.textContent = text.description;
  els.levelGoal.textContent = text.goal;
  els.speechBubble.textContent = text.speech;
  els.targetOutput.textContent = level.target;
  els.hintBox.textContent = text.hint;

  const hintVisible = !els.hintBox.classList.contains("hidden");
  els.hintButton.textContent = hintVisible ? t().hideHint : t().showHint;
}

function loadLevel(index, { preserveCurrent = true } = {}) {
  if (index > maxUnlocked) return;

  if (preserveCurrent) {
    saveCurrentCode();
  }

  currentLevel = index;
  els.finishScreen.classList.add("hidden");
  els.questLayout.classList.remove("hidden");

  renderLevelTextOnly();

  if (savedCode[index] === null) {
    savedCode[index] = starterFor(index);
  }
  els.codeEditor.value = savedCode[index];

  els.actualOutput.textContent = t().initialOutput;
  els.actualOutput.classList.add("empty-output");
  els.resultIcon.textContent = "⌨️";

  els.hintBox.classList.add("hidden");
  els.hintButton.textContent = t().showHint;

  setReadyFeedback();
  updateProgress();
  updateNextButton();
}

function updateProgress() {
  const text = t();
  els.progressLabel.textContent = text.progress(currentLevel + 1);
  els.starCount.textContent = `★ ${solvedLevels.size}`;
  els.progressFill.style.width = `${((Math.max(maxUnlocked, currentLevel) + 1) / levels.length) * 100}%`;

  els.dots.forEach((dot, index) => {
    dot.classList.remove("active", "done", "locked", "available");

    let stateText;

    if (index === currentLevel) {
      dot.classList.add("active");
      dot.disabled = false;
      dot.textContent = solvedLevels.has(index) ? "✓" : String(index + 1);
      stateText = text.stateCurrent;
    } else if (solvedLevels.has(index)) {
      dot.classList.add("done");
      dot.disabled = false;
      dot.textContent = "✓";
      stateText = text.stateCompleted;
    } else if (index <= maxUnlocked) {
      dot.classList.add("available");
      dot.disabled = false;
      dot.textContent = String(index + 1);
      stateText = text.stateAvailable;
    } else {
      dot.classList.add("locked");
      dot.disabled = true;
      dot.textContent = "🔒";
      stateText = text.stateLocked;
    }

    dot.setAttribute("aria-label", text.levelAria(index + 1, stateText));
  });
}

function updateNextButton() {
  const solved = solvedLevels.has(currentLevel);

  if (currentLevel === levels.length - 1) {
    els.nextButton.innerHTML = t().finishQuest;
    els.nextButton.disabled = !solved;
    return;
  }

  els.nextButton.innerHTML = t().nextLevel;
  els.nextButton.disabled = !solved;
}

function setFeedback(type, icon, title, text) {
  els.feedbackCard.className = `feedback-card ${type}`;
  els.feedbackIcon.textContent = icon;
  els.feedbackTitle.textContent = title;
  els.feedbackText.textContent = text;
}

function setReadyFeedback() {
  const text = t();

  if (solvedLevels.has(currentLevel)) {
    setFeedback("success", "✅", text.solvedResetTitle, text.solvedResetText);
  } else {
    setFeedback("neutral", "🧩", text.feedbackReadyTitle, text.feedbackReadyText);
  }
}

function stringifyLogValue(value) {
  if (typeof value === "string") return value;
  if (typeof value === "undefined") return "undefined";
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
    "window",
    "document",
    "localStorage",
    "sessionStorage",
    "fetch",
    "XMLHttpRequest",
    `"use strict";\n${code}`
  );

  execute(fakeConsole, undefined, undefined, undefined, undefined, undefined, undefined);
  return logs.join("\n").trim();
}

function animateFeedback(className) {
  els.feedbackCard.classList.remove("pop", "shake");
  void els.feedbackCard.offsetWidth;
  els.feedbackCard.classList.add(className);
}

function checkRequirements(level, code) {
  const localizedRequirements = level.text[language].requirements;

  for (let i = 0; i < level.tests.length; i += 1) {
    if (!level.tests[i](code)) {
      return localizedRequirements[i];
    }
  }

  return null;
}

function runCurrentLevel() {
  const level = levels[currentLevel];
  const code = els.codeEditor.value;
  savedCode[currentLevel] = code;

  const requirementError = checkRequirements(level, code);

  if (requirementError) {
    els.actualOutput.textContent = t().requirementOutput;
    els.actualOutput.classList.remove("empty-output");
    els.resultIcon.textContent = "🛠️";
    setFeedback("error", "🛠️", t().feedbackAlmostTitle, requirementError);
    animateFeedback("shake");
    return;
  }

  try {
    const output = runStudentCode(code);
    els.actualOutput.textContent = output || t().noOutput;
    els.actualOutput.classList.remove("empty-output");

    if (output === level.target) {
      const wasSolved = solvedLevels.has(currentLevel);

      solvedLevels.add(currentLevel);

      if (currentLevel < levels.length - 1) {
        maxUnlocked = Math.max(maxUnlocked, currentLevel + 1);
      }

      els.resultIcon.textContent = "✅";

      let successText;
      if (currentLevel === levels.length - 1) {
        successText = t().feedbackSuccessFinal;
      } else if (wasSolved) {
        successText = t().feedbackSuccessReview;
      } else {
        successText = t().feedbackSuccessNext;
      }

      setFeedback("success", "🎉", t().feedbackSuccessTitle, successText);
      animateFeedback("pop");
      updateProgress();
      updateNextButton();
    } else {
      els.resultIcon.textContent = "🔎";
      setFeedback("error", "🔎", t().feedbackMismatchTitle, t().feedbackMismatchText);
      animateFeedback("shake");
    }
  } catch (error) {
    els.actualOutput.textContent = `${error.name}: ${error.message}`;
    els.actualOutput.classList.remove("empty-output");
    els.resultIcon.textContent = "⚠️";
    setFeedback("error", "⚠️", t().feedbackErrorTitle, t().feedbackErrorText);
    animateFeedback("shake");
  }
}

function showFinishScreen() {
  if (solvedLevels.size !== levels.length) return;

  saveCurrentCode();
  els.questLayout.classList.add("hidden");
  els.finishScreen.classList.remove("hidden");
  updateProgress();
  els.progressLabel.textContent = t().allComplete;
  els.progressFill.style.width = "100%";
}

els.runButton.addEventListener("click", runCurrentLevel);

els.codeEditor.addEventListener("input", () => {
  savedCode[currentLevel] = els.codeEditor.value;
});

els.codeEditor.addEventListener("keydown", event => {
  if (event.key === "Tab") {
    event.preventDefault();
    const start = els.codeEditor.selectionStart;
    const end = els.codeEditor.selectionEnd;
    const value = els.codeEditor.value;

    els.codeEditor.value = value.slice(0, start) + "  " + value.slice(end);
    els.codeEditor.selectionStart = els.codeEditor.selectionEnd = start + 2;
    savedCode[currentLevel] = els.codeEditor.value;
  }

  if (event.ctrlKey && event.key === "Enter") {
    event.preventDefault();
    runCurrentLevel();
  }
});

els.resetButton.addEventListener("click", () => {
  els.codeEditor.value = starterFor(currentLevel);
  savedCode[currentLevel] = els.codeEditor.value;
  els.actualOutput.textContent = t().initialOutput;
  els.actualOutput.classList.add("empty-output");
  els.resultIcon.textContent = "⌨️";

  if (solvedLevels.has(currentLevel)) {
    setFeedback("success", "✅", t().solvedResetTitle, t().solvedResetText);
  } else {
    setFeedback("neutral", "🧩", t().codeResetTitle, t().codeResetText);
  }
});

els.hintButton.addEventListener("click", () => {
  const isHidden = els.hintBox.classList.toggle("hidden");
  els.hintButton.textContent = isHidden ? t().showHint : t().hideHint;
});

els.nextButton.addEventListener("click", () => {
  if (!solvedLevels.has(currentLevel)) return;

  if (currentLevel < levels.length - 1) {
    loadLevel(currentLevel + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    showFinishScreen();
  }
});

els.dots.forEach(dot => {
  dot.addEventListener("click", () => {
    const index = Number(dot.dataset.level);
    if (Number.isNaN(index) || index > maxUnlocked) return;

    loadLevel(index);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

els.langEn.addEventListener("click", () => applyLanguage("en"));
els.langId.addEventListener("click", () => applyLanguage("id"));

els.reviewButton.addEventListener("click", () => {
  loadLevel(0);
  window.scrollTo({ top: 0, behavior: "smooth" });
});

els.playAgainButton.addEventListener("click", () => {
  solvedLevels.clear();
  maxUnlocked = 0;
  savedCode.fill(null);
  els.finishScreen.classList.add("hidden");
  els.questLayout.classList.remove("hidden");
  loadLevel(0, { preserveCurrent: false });
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const savedLanguage = localStorage.getItem("functionQuestLanguage");
language = savedLanguage === "id" ? "id" : "en";
applyLanguage(language);
loadLevel(0, { preserveCurrent: false });
