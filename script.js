// Strict mode: catches common coding mistakes (like using undeclared variables)
"use strict";
/* ============ EDIT HERE: replace placeholders with your videos ============
   - YouTube: put the video ID only (e.g. "dQw4w9WgXcQ")
   - Direct file: put a full URL ending in .mp4 or .webm
   Entries still containing VIDEO_ID / VIDEO_URL show a placeholder. */
// List of 10 video sources in lesson order (index 0 = lesson 1)
const VIDEO_SOURCES = [
  "videos/java-fundamentals.mp4#t=0",      // Lesson 1: Introduction to Java (starts at 0:00)
  "videos/java-fundamentals.mp4#t=95",     // Lesson 2: Program Structure (1:35)
  "videos/java-fundamentals.mp4#t=240",    // Lesson 3: Variables (4:00)
  "videos/java-fundamentals.mp4#t=410",    // Lesson 4: Data Types
  "videos/java-fundamentals.mp4#t=600",    // Lesson 5: Operators
  "videos/java-fundamentals.mp4#t=780",    // Lesson 6: Input and Output
  "videos/java-fundamentals.mp4#t=960",    // Lesson 7: Type Casting
  "videos/java-fundamentals.mp4#t=1120",   // Lesson 8: Constants and Comments
  "videos/java-fundamentals.mp4#t=1280",   // Lesson 9: Practical Demonstration
  "videos/java-fundamentals.mp4#t=1450"    // Lesson 10: Recap and Conclusion
];

// Shortcut: $("#id") = document.querySelector("#id"), so selecting elements is shorter
const $ = (s) => document.querySelector(s);
// Makes text safe to show in HTML by converting & < > into harmless symbols (so Java code like List<String> displays correctly)
const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// Builds a full Java program: wraps sample lines in a class + main method (and adds the Scanner import when imp is true)
const wrap = (name, body, imp) => (imp ? "import java.util.Scanner;\n\n" : "") +
  `public class ${name} {\n    public static void main(String[] args) {\n` +
  body.split("\n").map((l) => "        " + l).join("\n") + "\n    }\n}";

/* ---------- Content ---------- */
// About cards: [title, description]
const ABOUT = [
  ["What is Java?", "Java is a popular programming language used to write instructions that computers can follow."],
  ["Background", "Java was created at Sun Microsystems and first released in 1995. It is now maintained by Oracle."],
  ["Features", "Java is object-oriented, platform independent, secure, and designed to be readable for beginners."],
  ["Advantages", "Java has a large community, plenty of learning resources, and programs that run on many devices."],
  ["Applications", "Java is used for web applications, Android apps, desktop software, and business systems."],
  ["Why learn it?", "Java teaches core programming ideas such as variables, data types and operators that apply to other languages."]
];

// Code examples. Each has: t = title, topic = related lesson, code = Java source, why = explanation, out = expected output
const EXAMPLES = [
  { t: "Hello World", topic: "Introduction to Java",
    code: wrap("HelloWorld", 'System.out.println("Hello, World!");'),
    why: "Every Java program starts at the main method. println() prints text and moves to a new line.", out: "Hello, World!" },
  { t: "Java Program Structure", topic: "Program Structure and Syntax",
    code: wrap("Greeting", '// Each statement ends with a semicolon\nSystem.out.println("Welcome to Java");\nSystem.out.println("Java is case-sensitive");'),
    why: "The class and main method are enclosed in braces { }. Statements end with semicolons.", out: "Welcome to Java\nJava is case-sensitive" },
  { t: "Variable Declaration", topic: "Variables",
    code: wrap("Variables", 'int age = 17;\nString name = "Ana";\nSystem.out.println(name + " is " + age);\nage = 18;\nSystem.out.println(name + " is now " + age);'),
    why: "Variables are declared with a type and a name, given a starting value, and can be changed later.", out: "Ana is 17\nAna is now 18" },
  { t: "Different Data Types", topic: "Data Types",
    code: wrap("DataTypes", 'int count = 5;\ndouble price = 19.99;\nfloat rate = 2.5f;\nchar grade = \'A\';\nboolean passed = true;\nString course = "Java";\nSystem.out.println(count + " " + price + " " + rate);\nSystem.out.println(grade + " " + passed + " " + course);'),
    why: "Each variable uses a data type that fits its value. Float values end with f; char uses single quotes; String uses double quotes.", out: "5 19.99 2.5\nA true Java" },
  { t: "Arithmetic Operations", topic: "Operators",
    code: wrap("Arithmetic", 'int a = 10;\nint b = 3;\nSystem.out.println(a + b);\nSystem.out.println(a - b);\nSystem.out.println(a * b);\nSystem.out.println(a / b);\nSystem.out.println(a % b);'),
    why: "Dividing two ints gives an int (10 / 3 = 3). The % operator gives the remainder.", out: "13\n7\n30\n3\n1" },
  { t: "Comparison and Logical Operators", topic: "Operators",
    code: wrap("Logic", 'int x = 8;\nSystem.out.println(x > 5);\nSystem.out.println(x == 10);\nSystem.out.println(x > 5 && x < 10);\nSystem.out.println(x < 5 || x == 8);\nSystem.out.println(!(x > 5));'),
    why: "Comparison operators produce true or false. && needs both sides true, || needs one, and ! reverses the result.", out: "true\nfalse\ntrue\ntrue\nfalse" },
  { t: "User Input with Scanner", topic: "Input and Output",
    code: wrap("InputDemo", 'Scanner input = new Scanner(System.in);\nSystem.out.print("Enter your age: ");\nint age = input.nextInt();\nSystem.out.println("You are " + age + " years old.");\ninput.close();', true),
    why: "Import Scanner, create a Scanner object, then read a value with nextInt().", out: "Enter your age: 18   (typed by the user)\nYou are 18 years old." },
  { t: "Type Casting", topic: "Type Casting",
    code: wrap("Casting", 'int whole = 9;\ndouble wide = whole;      // widening (implicit)\ndouble pi = 3.99;\nint cut = (int) pi;       // narrowing (explicit)\nSystem.out.println(wide);\nSystem.out.println(cut);'),
    why: "Widening happens automatically. Narrowing needs (type) and drops the decimal part.", out: "9.0\n3" },
  { t: "Constants and Comments", topic: "Constants and Comments",
    code: wrap("ConstantsDemo", '// Single-line comment\n/* Multi-line\n   comment */\n/** Documentation comment */\nfinal double PI = 3.14159;\nSystem.out.println("PI = " + PI);'),
    why: "final makes a value unchangeable. Comments are ignored by Java and explain the code.", out: "PI = 3.14159" },
  { t: "Simple Student Information Program", topic: "Practical Coding Demonstration",
    code: wrap("StudentInfo", 'Scanner input = new Scanner(System.in);\nSystem.out.print("Name: ");\nString name = input.nextLine();\nSystem.out.print("Age: ");\nint age = input.nextInt();\nSystem.out.print("Grade: ");\ndouble grade = input.nextDouble();\nSystem.out.println("--- Student Information ---");\nSystem.out.println("Name: " + name);\nSystem.out.println("Age: " + age);\nSystem.out.println("Grade: " + grade);\ninput.close();', true),
    why: "Combines variables, data types, Scanner input and output into one program.", out: "Name: Ana\nAge: 17\nGrade: 92.5\n--- Student Information ---\nName: Ana\nAge: 17\nGrade: 92.5   (the first three lines are typed by the user)" }
];

// Learning modules. t = title, d = description, ex = indexes of EXAMPLES shown in the lesson, o = objectives, c = concepts, s = simple explanation, p = points to remember
const MODULES = [
  { t: "Introduction to Java", d: "Understand what Java is and where it is used.", ex: [0],
    o: ["Explain what Java is", "Name common uses of Java"],
    c: ["Java is a popular programming language", "It is used for web, mobile, desktop and business software"],
    s: "Java lets you give a computer clear step-by-step instructions.", p: ["Java is beginner-friendly", "Learning Java builds a base for other languages"] },
  { t: "Java Program Structure and Syntax", d: "Learn the parts of a basic Java program.", ex: [1],
    o: ["Describe a Java class and the main method", "Use semicolons, braces and System.out.println()"],
    c: ["Class structure", "Main method", "Statements and semicolons", "Braces { }", "Case sensitivity"],
    s: "A program lives inside a class. Execution begins in the main method.", p: ["Statements end with ;", "Java is case-sensitive: Main and main are different"] },
  { t: "Variables", d: "Store and change values in your program.", ex: [2],
    o: ["Declare and initialize variables", "Change a variable's value"],
    c: ["Definition of a variable", "Declaration", "Initialization", "Assigning and changing values", "Meaningful names"],
    s: "A variable is a named place that holds a value.", p: ["Declare the type first", "Choose names like studentAge, not x"] },
  { t: "Data Types", d: "Choose the right type for each value.", ex: [3],
    o: ["Use int, double, float, char, boolean and String", "Tell primitive and reference types apart"],
    c: ["int", "double", "float", "char", "boolean", "String", "Primitive vs reference types"],
    s: "A data type tells Java what kind of value a variable can hold.", p: ["int, double, float, char and boolean are primitive", "String is a reference type"] },
  { t: "Operators", d: "Calculate, compare and combine values.", ex: [4, 5],
    o: ["Use arithmetic operators", "Use comparison and logical operators"],
    c: ["Arithmetic: + - * / %", "Comparison: == != > < >= <=", "Logical: && || !"],
    s: "Operators perform actions on values. Comparisons and logical operators give true or false.", p: ["= assigns, == compares", "int division drops the decimal part"] },
  { t: "Input and Output", d: "Show information and read what the user types.", ex: [6],
    o: ["Use print() and println()", "Read input with the Scanner class"],
    c: ["System.out.print()", "System.out.println()", "Scanner class", "nextInt(), nextDouble(), nextFloat(), next(), nextLine()"],
    s: "print() stays on the same line; println() moves to the next line. Scanner reads input.", p: ["Import java.util.Scanner", "next() reads one word; nextLine() reads a full line"] },
  { t: "Type Casting", d: "Convert a value from one data type to another.", ex: [7],
    o: ["Explain widening and narrowing", "Write an explicit cast"],
    c: ["Widening conversion (implicit casting)", "Narrowing conversion (explicit casting)"],
    s: "Small to large types convert automatically. Large to small needs a cast, and data may be lost.", p: ["(int) 3.99 gives 3", "Narrowing can lose information"] },
  { t: "Constants and Comments", d: "Protect fixed values and document your code.", ex: [8],
    o: ["Create a constant with final", "Write the three kinds of comments"],
    c: ["Constants", "The final keyword", "Single-line comments //", "Multi-line comments /* */", "Documentation comments /** */"],
    s: "A final variable cannot be changed after it is set. Comments help people read the code.", p: ["Name constants in UPPERCASE", "Comments are ignored by Java"] },
  { t: "Practical Java Coding Demonstration", d: "Build a simple student information program.", ex: [9],
    o: ["Combine variables and data types", "Receive input and display information"],
    c: ["Variables and data types", "Scanner input", "Displaying results"],
    s: "This program asks for a student's name, age and grade, then prints a summary.", p: ["Plan the variables first", "Test with sample input"] }
];

// Glossary terms: [term, definition, example]
const GLOSSARY = [
  ["Class", "A container that holds the code of a Java program.", "public class Hello { }"],
  ["Main Method", "The place where a Java program starts running.", "public static void main(String[] args)"],
  ["Statement", "One instruction, usually ending with a semicolon.", "int age = 17;"],
  ["Variable", "A named place that stores a value.", "int age = 17;"],
  ["Data Type", "Describes the kind of value a variable can hold.", "int, double, String"],
  ["Primitive Data Type", "A basic built-in type such as int, double, float, char or boolean.", "char grade = 'A';"],
  ["Reference Data Type", "A type that refers to an object, such as String.", 'String name = "Ana";'],
  ["Operator", "A symbol that performs an action on values.", "+  -  ==  &&"],
  ["Arithmetic Operator", "Performs math: + - * / %.", "10 % 3 gives 1"],
  ["Comparison Operator", "Compares two values and gives true or false.", "x > 5"],
  ["Logical Operator", "Combines true/false values: && || !.", "x > 5 && x < 10"],
  ["Scanner", "A class used to read input from the user.", "Scanner input = new Scanner(System.in);"],
  ["Input", "Data the user gives to a program.", "input.nextInt()"],
  ["Output", "Information a program shows to the user.", 'System.out.println("Hi");'],
  ["Type Casting", "Converting a value from one data type to another.", "(int) 3.99"],
  ["Widening Conversion", "Converting a smaller type to a larger one. It happens automatically.", "double d = 9;"],
  ["Narrowing Conversion", "Converting a larger type to a smaller one. It needs an explicit cast.", "int i = (int) 3.99;"],
  ["Constant", "A value that cannot change; declared with final.", "final double PI = 3.14159;"],
  ["Comment", "Text ignored by Java that explains the code.", "// note"]
];

// Quiz questions grouped by level. Each: [question, [4 options], index of correct option, explanation]
const QUIZ = {
  Beginner: [
    ["Which statement prints text and then moves to a new line?", ["System.out.print()", "System.out.println()", "System.in.println()", "Scanner.println()"], 1, "println() prints the text and then starts a new line."],
    ["What do most Java statements end with?", ["A colon", "A period", "A semicolon", "A comma"], 2, "Statements end with a semicolon (;)."],
    ["Which data type stores true or false?", ["int", "char", "String", "boolean"], 3, "boolean holds true or false."]
  ],
  Intermediate: [
    ["Which keyword creates a constant?", ["static", "final", "const", "fixed"], 1, "final means the value cannot be changed after it is set."],
    ["Which Scanner method reads a whole line of text?", ["next()", "nextInt()", "nextLine()", "nextFloat()"], 2, "nextLine() reads the entire line."],
    ["What is 10 / 3 when both are int values?", ["3.33", "3", "4", "1"], 1, "Integer division drops the decimal part."],
    ["In Java, are Main and main the same name?", ["Yes", "Only inside a class", "Only in comments", "No, Java is case-sensitive"], 3, "Java is case-sensitive, so they are different."]
  ],
  Advanced: [
    ["What is the value of (int) 3.99?", ["4", "3", "3.0", "Error"], 1, "Casting to int drops the decimal part, giving 3."],
    ["Which is a widening conversion?", ["double to int", "int to double", "String to int", "double to char"], 1, "A smaller type (int) converts to a larger one (double) automatically."],
    ["If x = 12, what does x > 5 && x < 10 give?", ["true", "false", "12", "Error"], 1, "x < 10 is false, and && needs both sides to be true."]
  ]
};

/* ---------- Helpers ---------- */
// Colors Java code: finds comments, strings, keywords and numbers and wraps them in spans styled by .c .s .k .n in style.css
function highlight(code) {
  const kw = "public|class|static|void|int|double|float|char|boolean|final|new|import|true|false|String";
  const re = new RegExp(`(\\/\\*[\\s\\S]*?\\*\\/|\\/\\/.*|"(?:[^"\\\\]|\\\\.)*"|'[^']*')|\\b(${kw})\\b|\\b(\\d+\\.?\\d*f?)\\b`, "g");
  return esc(code).replace(re, (m, a, b, c) =>
    a ? `<span class="${a[0] === "/" ? "c" : "s"}">${a}</span>` : b ? `<span class="k">${b}</span>` : `<span class="n">${c}</span>`);
}
// Builds the HTML for one code example: code box + Copy Code button + expected output
function codeBlock(i) {
  return `<div class="code"><div class="code-bar"><span>${EXAMPLES[i].t}.java</span><button class="copy" data-copy="${i}">Copy Code</button></div><pre><code>${highlight(EXAMPLES[i].code)}</code></pre></div>
  <p><strong>Expected output:</strong></p><div class="out">${esc(EXAMPLES[i].out)}</div>`;
}
// Turns an array of text into an HTML bullet list
const list = (a) => "<ul>" + a.map((x) => `<li>${esc(x)}</li>`).join("") + "</ul>";
// done = set of completed module numbers, loaded from localStorage when the page opens (try/catch avoids errors if storage is blocked)
let done = new Set();
try { done = new Set(JSON.parse(localStorage.getItem("javaDone") || "[]")); } catch (e) {}
// Saves the completed modules to localStorage so progress remains after refresh
const saveDone = () => { try { localStorage.setItem("javaDone", JSON.stringify([...done])); } catch (e) {} };

/* ---------- Render: about, examples, glossary ---------- */
// Display the About cards
$("#aboutGrid").innerHTML = ABOUT.map(([h, p]) => `<div class="card"><h3>${h}</h3><p>${p}</p></div>`).join("");
// Display all code example cards
$("#codeList").innerHTML = EXAMPLES.map((e, i) =>
  `<article class="ex"><span class="topic">${e.topic}</span><h3>Example ${i + 1}: ${e.t}</h3>${codeBlock(i)}<p><strong>Explanation:</strong> ${e.why}</p></article>`).join("");

// Shows glossary cards that match the search text (q); shows a "no terms" message when nothing matches
function renderGloss(q = "") {
  const f = GLOSSARY.filter(([t, d]) => (t + " " + d).toLowerCase().includes(q.toLowerCase()));
  $("#glossList").innerHTML = f.map(([t, d, ex]) =>
    `<div class="gcard"><h3>${t}</h3><p>${d}</p><code>${esc(ex)}</code></div>`).join("");
  $("#glossEmpty").hidden = f.length > 0;
}
// Show the full glossary when the page loads
renderGloss();
// Re-filter the glossary every time the user types in the search box
$("#glossSearch").addEventListener("input", (e) => renderGloss(e.target.value.trim()));

/* ---------- Modules, lessons, progress ---------- */
// Draws the module cards; completed modules get the green "Completed" style
function renderModules() {
  $("#moduleGrid").innerHTML = MODULES.map((m, i) =>
    `<div class="mcard ${done.has(i) ? "done" : ""}"><h3>Module ${i + 1}: ${m.t}</h3><p>${m.d}</p>${done.has(i) ? '<span class="badge">✓ Completed</span>' : ""}<button class="btn primary small" data-lesson="${i}">View Lesson</button></div>`).join("");
}
// Fills the lesson panel for module i, then scrolls to it
function openLesson(i) {
  const m = MODULES[i], p = $("#lessonPanel");
  p.innerHTML = `<h2>Module ${i + 1}: ${m.t}</h2><p>${m.d}</p>
  <h3>Learning objectives</h3>${list(m.o)}<h3>Important concepts</h3>${list(m.c)}
  <h3>Simple explanation</h3><p>${m.s}</p><h3>Code example${m.ex.length > 1 ? "s" : ""}</h3>${m.ex.map(codeBlock).join("")}
  <h3>Important points to remember</h3>${list(m.p)}
  <button class="btn primary" data-complete="${i}">${done.has(i) ? "Mark as not complete" : "Mark as complete"}</button>`;
  p.scrollIntoView({ behavior: "smooth", block: "start" }); p.focus({ preventScroll: true });
}
// Updates percentage, progress bar, checklist and module cards from the done set
function renderProgress() {
  const pct = Math.round((done.size / MODULES.length) * 100);
  $("#progressText").textContent = pct + "%"; $("#barFill").style.width = pct + "%"; $("#bar").setAttribute("aria-valuenow", pct);
  $("#checklist").innerHTML = MODULES.map((m, i) =>
    `<li><input type="checkbox" id="chk${i}" data-chk="${i}" ${done.has(i) ? "checked" : ""}><label for="chk${i}">Module ${i + 1}: ${m.t}</label></li>`).join("");
  renderModules();
}
// Fills the "What You Will Learn" list using each module's first objective
$("#outcomes").innerHTML = MODULES.map((m) => `<li>${m.o[0]}.</li>`).join("");
// Marks a module complete or not complete, saves it, and refreshes the display
function toggleDone(i) { done.has(i) ? done.delete(i) : done.add(i); saveDone(); renderProgress(); }
// Reset progress button: clears all completed modules and the lesson panel
$("#resetProgress").addEventListener("click", () => { done.clear(); saveDone(); renderProgress(); $("#lessonPanel").innerHTML = '<p class="muted">Select a module above to open its lesson here.</p>'; });

// One click listener for the whole page (event delegation): handles View Lesson, Mark complete, and Copy Code buttons using their data-* attributes
document.addEventListener("click", (e) => {
  const t = e.target;
  if (t.dataset.lesson) openLesson(+t.dataset.lesson);
  if (t.dataset.complete) { const i = +t.dataset.complete; toggleDone(i); openLessonSilent(i); }
  if (t.dataset.copy) copyCode(EXAMPLES[+t.dataset.copy].code, t);
});
// Handles clicking a checkbox in the progress checklist
document.addEventListener("change", (e) => { if (e.target.dataset.chk) toggleDone(+e.target.dataset.chk); });
// Re-draws the lesson (to update the button text) but keeps the current scroll position
function openLessonSilent(i) { const y = scrollY; openLesson(i); scrollTo(0, y); }
// Copies code to the clipboard and briefly changes the button to "Copied!". Uses a fallback method when the Clipboard API is unavailable (e.g. opening the file locally)
function copyCode(text, btn) {
  const ok = () => { btn.textContent = "Copied!"; setTimeout(() => (btn.textContent = "Copy Code"), 1500); };
  const fallback = () => { const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); ok(); } catch (x) { btn.textContent = "Press Ctrl+C"; } ta.remove(); };
  navigator.clipboard && window.isSecureContext ? navigator.clipboard.writeText(text).then(ok, fallback) : fallback();
}

/* ---------- Videos ---------- */
// Video info for lessons 1-9 reuses the matching module content, keeping videos and lessons consistent
const VIDEO_META = MODULES.map((m, i) => ({ t: `${m.t}`, topic: m.t, d: m.d, o: m.o, p: m.p }));
// Lesson 10: Recap and Conclusion
VIDEO_META.push({ t: "Recap and Conclusion", topic: "Review of Modules 1 to 9", d: "Review the main ideas from all Java Fundamentals lessons.",
  o: ["Recall the key ideas of each module", "Plan what to practice next"], p: ["Practice the code examples yourself", "Take the quiz to check your understanding"] });
// Index of the video currently selected
let currentVideo = 0;
// Chooses what to show: a placeholder, a direct video file (<video>), or a YouTube embed (<iframe>), depending on the source text
function videoHTML(src) {
  if (/VIDEO_ID|VIDEO_URL/.test(src)) return `<div class="ph"><div><h3 style="color:#fff">Video placeholder</h3><p>Replace <code>${src}</code> in <code>VIDEO_SOURCES</code> (script.js) with your video.</p></div></div>`;
  if (/\.(mp4|webm|ogg)(\?.*)?(#.*)?$/i.test(src)) return `<video controls preload="metadata" src="${src}"></video>`; // full URL or local file path like "videos/lesson1.mp4"
  const m = src.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/); if (m) src = m[1]; // also accepts a full YouTube link
  return `<iframe src="https://www.youtube.com/embed/${encodeURIComponent(src)}" title="Java lesson video" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
}
// Switches to video i without reloading: updates the player, the info text, and highlights the playlist item
function setVideo(i) {
  currentVideo = i; const v = VIDEO_META[i];
  $("#videoPlayer").innerHTML = videoHTML(VIDEO_SOURCES[i]);
  $("#videoInfo").innerHTML = `<span class="topic">Lesson ${i + 1} of ${VIDEO_META.length} · ${v.topic}</span><h3>${v.t}</h3><p>${v.d}</p><h4>Learning objectives</h4>${list(v.o)}<h4>Important points to remember</h4>${list(v.p)}`;
  document.querySelectorAll("#playlist button").forEach((b, j) => b.setAttribute("aria-current", j === i));
}
// Build the playlist buttons
$("#playlist").innerHTML = VIDEO_META.map((v, i) => `<li><button data-video="${i}">${i + 1}. ${v.t}</button></li>`).join("");
// Clicking a playlist button loads that video
$("#playlist").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) setVideo(+b.dataset.video); });
// Start with lesson 1 selected
setVideo(0);

/* ---------- Quiz ---------- */
// Quiz state: level = chosen difficulty, qi = current question number, score = correct answers, answered = true once the current question has been answered (prevents double-scoring)
let level = "Beginner", qi = 0, score = 0, answered = false;
// Create the difficulty buttons
$("#levelTabs").innerHTML = Object.keys(QUIZ).map((l) => `<button role="tab" data-level="${l}">${l}</button>`).join("");
// Choosing a level restarts the quiz at question 1 with score 0
$("#levelTabs").addEventListener("click", (e) => { if (e.target.dataset.level) { level = e.target.dataset.level; qi = 0; score = 0; renderQuiz(); } });
// Shows the current question, or the final score and Retake button once all questions are done
function renderQuiz() {
  document.querySelectorAll("#levelTabs button").forEach((b) => b.setAttribute("aria-selected", b.dataset.level === level));
  const qs = QUIZ[level], box = $("#quizBox"); answered = false;
  if (qi >= qs.length) {
    box.innerHTML = `<h3>${level} quiz complete</h3><p class="score">${score} / ${qs.length}</p><p>${score === qs.length ? "Perfect score. Great work!" : "Review the lessons and try again."}</p><button class="btn primary" id="retake">Retake Quiz</button>`;
    $("#retake").onclick = () => { qi = 0; score = 0; renderQuiz(); }; return;
  }
  const [q, opts] = qs[qi];
  box.innerHTML = `<p class="muted">Question ${qi + 1} of ${qs.length}</p><h3>${esc(q)}</h3><div class="opts">${opts.map((o, i) => `<button class="opt" data-opt="${i}">${esc(o)}</button>`).join("")}</div><div id="fb"></div>`;
  box.querySelectorAll(".opt").forEach((b) => (b.onclick = () => answer(+b.dataset.opt)));
}
// Checks the chosen option: locks the buttons, marks correct/wrong, adds 1 to the score if right, and shows feedback and the Next button
function answer(i) {
  if (answered) return; answered = true;
  const [, opts, right, why] = QUIZ[level][qi];
  document.querySelectorAll(".opt").forEach((b, j) => { b.disabled = true; if (j === right) b.classList.add("right"); else if (j === i) b.classList.add("wrong"); });
  if (i === right) score++;
  $("#fb").innerHTML = `<div class="fb"><strong>${i === right ? "Correct!" : "Incorrect."}</strong> Correct answer: ${esc(opts[right])}. ${why}</div><button class="btn primary small" id="next">${qi + 1 === QUIZ[level].length ? "See score" : "Next question"}</button>`;
  $("#next").onclick = () => { qi++; renderQuiz(); };
}
// Show the first quiz question when the page loads
renderQuiz();

/* ---------- Nav, scroll spy, back to top ---------- */
// Mobile menu: the hamburger toggles the "open" class and aria-expanded (for accessibility)
const burger = $("#burger"), menu = $("#menu");
burger.addEventListener("click", () => burger.setAttribute("aria-expanded", menu.classList.toggle("open")));
// Close the mobile menu after a link is tapped
menu.addEventListener("click", (e) => { if (e.target.tagName === "A") { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } });
// All page sections, used to work out which one is on screen
const secs = [...document.querySelectorAll("main section[id], footer[id]")];
// Runs on scroll: highlights the nav link of the section in view and shows/hides the back-to-top button
function onScroll() {
  let cur = secs[0].id;
  secs.forEach((s) => { if (s.getBoundingClientRect().top <= 100) cur = s.id; });
  if (innerHeight + scrollY >= document.body.scrollHeight - 4) cur = "contact";
  if (cur === "glossary" || cur === "progress") cur = cur === "glossary" ? "examples" : "quiz";
  document.querySelectorAll(".menu a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
  // Back-to-top button scrolls smoothly to the top
  $("#toTop").hidden = scrollY < 500;
}
// Listen for scrolling (passive: true keeps scrolling smooth)
addEventListener("scroll", onScroll, { passive: true }); onScroll();
$("#toTop").addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
// Initial draw of progress, checklist and module cards
renderProgress();
