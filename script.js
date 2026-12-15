// Strict mode: catches common coding mistakes (like using undeclared variables)
"use strict";
/* ============ EDIT HERE: your videos (one entry per lesson, in order) ============
   - local:   path to a file in the videos/ folder, e.g. "videos/Intro_Module_1.mp4"
   - youtube: a full YouTube link (youtu.be/... or youtube.com/watch?v=...) or just the video ID
   On your computer (localhost / opened from a file) the local video plays.
   When deployed (e.g. Vercel) the YouTube video plays.
   If one is missing, the other is used as a fallback. */
const VIDEO_SOURCES = [
  { local: "videos/Intro_Module_1.mp4", youtube: "https://youtu.be/j3s4rfVVD0A" },
  { local: "videos/Module_2.mp4", youtube: "https://youtu.be/YffWyTC1KRk" },
  { local: "videos/Module_3.mp4", youtube: "https://youtu.be/hsUb7V008PQ" },
  { local: "videos/Module_4.mp4", youtube: "https://youtu.be/QUmapGwoHZE" },
  { local: "videos/Module_5.mp4", youtube: "https://youtu.be/oJr--cnoTt0" },
  { local: "videos/Module_6.mp4", youtube: "https://youtu.be/DyDuKoqFYkE" },
  { local: "videos/Module_7.mp4", youtube: "https://youtu.be/Zr8S9sqBZU8" },
  { local: "videos/Module_8.mp4", youtube: "https://youtu.be/nUpCbO0eNZ0" },
  { local: "videos/Module_9.mp4", youtube: "https://youtu.be/5dyRtCyjxCc" },
  { local: "videos/Module_10.mp4", youtube: "https://youtu.be/v6bZbXtQF5c" }
];
// True when running on your own computer (Live Server, npx serve, or opening index.html directly)
const IS_LOCAL = location.protocol === "file:" || ["localhost", "127.0.0.1", ""].includes(location.hostname);
// Picks which source to play for one lesson
function pickSource(entry) {
  if (typeof entry === "string") return entry; // still supports plain strings
  return (IS_LOCAL ? entry.local || entry.youtube : entry.youtube || entry.local) || "VIDEO_ID";
}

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
// Default "typed input" for the examples that use Scanner (index = example number - 1)
const SAMPLE_INPUT = { 6: "18", 9: "Ana\n17\n92.5" };
// Display all code example cards
$("#codeList").innerHTML = EXAMPLES.map((e, i) =>
  `<article class="ex"><span class="topic">${e.topic}</span><h3>Example ${i + 1}: ${e.t}</h3>${codeBlock(i)}<p><strong>Explanation:</strong> ${e.why}</p>${tryPanel(i)}</article>`).join("");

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
  <div class="btns"><button class="btn primary${done.has(i) ? " is-done" : ""}" data-complete="${i}">${done.has(i) ? "✓ Completed (click to undo)" : "Mark as complete"}</button>
  ${done.has(i) ? (i < MODULES.length - 1 ? `<button class="btn next" data-next="${i + 1}">Next module →</button>` : `<a class="btn next" href="#quiz">Take the quiz →</a>`) : ""}</div>`; // the next button only appears once this module is marked complete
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
  if (t.dataset.next) openLesson(+t.dataset.next); // Next module button: opens the following lesson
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
VIDEO_META.push({ t: "Recap and Conclusion", topic: "Review of Modules 1 to 9", d: "Review the main ideas from all Javacademy modules.",
  o: ["Recall the key ideas of each module", "Plan what to practice next"], p: ["Practice the code examples yourself", "Take the quiz to check your understanding"] });
// Index of the video currently selected
let currentVideo = 0;
// Chooses what to show: a placeholder, a direct video file (<video>), or a YouTube embed (<iframe>), depending on the source text
function videoHTML(src) {
  if (/VIDEO_ID|VIDEO_URL/.test(src)) return `<div class="ph"><div><h3 style="color:#fff">Video coming soon</h3><p>This module's video will be available shortly.</p></div></div>`;
  if (/\.(mp4|webm|ogg)(\?.*)?(#.*)?$/i.test(src)) return `<video controls disablepictureinpicture preload="metadata" src="${src}"></video>`; // full URL or local file path like "videos/Intro_Module_1.mp4"
  const m = src.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/); if (m) src = m[1]; // also accepts a full YouTube link
  return `<iframe src="https://www.youtube.com/embed/${encodeURIComponent(src)}?enablejsapi=1&rel=0" title="Javacademy module video" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
}
// Switches to video i without reloading: updates the player, the info text, and highlights the playlist item
function setVideo(i) {
  currentVideo = i; const v = VIDEO_META[i];
  $("#videoPlayer").innerHTML = videoHTML(pickSource(VIDEO_SOURCES[i]));
  $("#videoInfo").innerHTML = `<span class="topic">Module ${i + 1} of ${VIDEO_META.length} · ${v.topic}</span><h3>${v.t}</h3><p>${v.d}</p><h4>Learning objectives</h4>${list(v.o)}<h4>Important points to remember</h4>${list(v.p)}`;
  document.querySelectorAll("#playlist button").forEach((b, j) => b.setAttribute("aria-current", j === i));
  watchForEnd(i);
}
/* ---------- "Up next" card when a lesson video ends (lessons 1-9 only) ---------- */
let ytPlayer = null; // YouTube player object for the current lesson (if it is a YouTube video)
// Loads YouTube's official embed script once (needed to know when a YouTube video ends)
let ytReady = null;
function loadYouTubeAPI() {
  if (!ytReady) ytReady = new Promise((resolve) => {
    if (window.YT && YT.Player) return resolve();
    window.onYouTubeIframeAPIReady = resolve;
    const tag = document.createElement("script"); tag.src = "https://www.youtube.com/iframe_api"; document.head.appendChild(tag);
  });
  return ytReady;
}
// Connects an "ended" listener to whatever player lesson i is using
function watchForEnd(i) {
  ytPlayer = null;
  const box = $("#videoPlayer"), video = box.querySelector("video"), frame = box.querySelector("iframe");
  if (video) video.addEventListener("ended", () => showUpNext(i));
  if (frame) loadYouTubeAPI().then(() => {
    if (currentVideo !== i || !frame.isConnected) return; // user already switched lessons
    ytPlayer = new YT.Player(frame, { events: { onStateChange: (e) => { if (e.data === YT.PlayerState.ENDED) showUpNext(i); } } });
  });
}
// Shows the card over the player, asking the user to continue to the next lesson
function showUpNext(i) {
  if (currentVideo !== i) return;
  const last = i >= VIDEO_META.length - 1, box = $("#videoPlayer");
  box.querySelector(".upnext")?.remove();
  const body = last
    ? `<p class="upnext-done"><span aria-hidden="true">🎉</span> All ${VIDEO_META.length} modules complete</p>
      <p class="upnext-label">Great work</p>
      <h3>You've finished the Javacademy video series</h3>
      <div class="upnext-btns">
        <button class="btn primary" data-act="quiz">Take the quiz →</button>
        <button class="btn ghost" data-act="restart">⟲ Start over from Module 1</button>
        <button class="btn ghost" data-act="again">↻ Watch again</button>
      </div>`
    : `<p class="upnext-done"><span aria-hidden="true">✓</span> Module ${i + 1} complete</p>
      <p class="upnext-label">Up next</p>
      <h3>Module ${i + 2} · ${VIDEO_META[i + 1].t}</h3>
      <div class="upnext-btns">
        <button class="btn primary" data-act="next">▶ Play next module</button>
        <button class="btn ghost" data-act="again">↻ Watch again</button>
      </div>`;
  box.insertAdjacentHTML("beforeend", `<div class="upnext" role="dialog" aria-label="Module complete"><div class="upnext-card">${body}</div></div>`);
  const card = box.querySelector(".upnext");
  card.addEventListener("click", (e) => {
    const act = e.target.closest("button")?.dataset.act; if (!act) return;
    if (act === "next") return setVideo(i + 1);
    if (act === "restart") return setVideo(0);
    if (act === "quiz") { if (document.fullscreenElement) document.exitFullscreen(); card.remove(); $("#quiz").scrollIntoView({ behavior: "smooth" }); return; }
    card.remove(); // watch again
    const video = box.querySelector("video");
    if (video) { video.currentTime = 0; video.play(); } else if (ytPlayer) { ytPlayer.seekTo(0); ytPlayer.playVideo(); }
  });
  card.querySelector(".btn.primary").focus({ preventScroll: true });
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
  const qs = QUIZ[level], box = $("#quizBox");
  const levels = Object.keys(QUIZ), nextLevel = levels[levels.indexOf(level) + 1]; // undefined after the last level
  answered = false; // a new question is shown, so answering is allowed again
  if (qi >= qs.length) {
    box.innerHTML = `<h3>${level} quiz complete</h3><p class="score">${score} / ${qs.length}</p><p>${score === qs.length ? "Perfect score. Great work!" : "Review the lessons and try again."}</p><div class="btns"><button class="btn primary" id="retake">Retake Quiz</button>${nextLevel ? `<button class="btn next" id="nextLevel">Next level: ${nextLevel} →</button>` : ""}</div>${nextLevel ? "" : "<p>You have finished all three levels. Well done!</p>"}`;
    $("#retake").onclick = () => { qi = 0; score = 0; renderQuiz(); };
    if (nextLevel) $("#nextLevel").onclick = () => { level = nextLevel; qi = 0; score = 0; renderQuiz(); }; // go to the next difficulty level
    return;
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
const navBar = document.querySelector(".nav");

// Highlights the section currently being viewed
function onScroll() {
  let cur = secs[0].id;

  // Account for navbar height and section spacing
  const activationLine = navBar.getBoundingClientRect().bottom + 120;

  secs.forEach((s) => {
    if (s.getBoundingClientRect().top <= activationLine) {
      cur = s.id;
    }
  });

  // Keep Our Team (the last section) highlighted when reaching the bottom
  if (window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 4) {
    cur = "team";
  }

  document.querySelectorAll(".menu a").forEach((a) => {
    a.classList.toggle(
      "active",
      a.getAttribute("href") === "#" + cur
    );
  });

  // Back-to-top button
  $("#toTop").hidden = scrollY < 500;
}
// Listen for scrolling (passive: true keeps scrolling smooth)
addEventListener("scroll", onScroll, { passive: true }); onScroll();
$("#toTop").addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
// Initial draw of progress, checklist and module cards
renderProgress();

/* =====================================================================
   MINI JAVA RUNNER
   A small Java interpreter written in plain JavaScript (no libraries, no server).
   It understands the Javacademy lesson subset: class + main, variables
   (int, double, float, char, boolean, String), final constants, operators,
   casting, comments, System.out.print/println and Scanner input.
   It does NOT support loops, if-statements, methods, arrays or objects.
   Steps: tokenize() -> compileJava() (checks the code, builds functions) -> run.
   ===================================================================== */

// Error type used for both compile errors and runtime exceptions
class JavaError extends Error {}
const KW_TYPES = ["int", "double", "float", "char", "boolean", "String"];
const RANK = { char: 1, int: 2, float: 3, double: 4 }; // numeric types, smallest to largest
const isNum = (t) => t in RANK;

// Step 1: turn source text into tokens (words, numbers, strings, symbols). Comments are skipped here.
function tokenize(src) {
  const toks = []; let i = 0, line = 1;
  const bad = (m) => { throw new JavaError(`Compile error (line ${line}): ${m}`); };
  while (i < src.length) {
    const c = src[i];
    if (c === "\n") { line++; i++; continue; }
    if (/\s/.test(c)) { i++; continue; }
    if (src.startsWith("//", i)) { while (i < src.length && src[i] !== "\n") i++; continue; }
    if (src.startsWith("/*", i)) {
      const e = src.indexOf("*/", i + 2); if (e < 0) bad("unclosed comment");
      line += (src.slice(i, e).match(/\n/g) || []).length; i = e + 2; continue;
    }
    if (c === '"' || c === "'") { // string or char literal, with escapes like \n
      let j = i + 1, s = "";
      while (j < src.length && src[j] !== c && src[j] !== "\n") {
        if (src[j] === "\\") {
          j++; const x = { n: "\n", t: "\t", r: "\r", "0": "\0", "\\": "\\", '"': '"', "'": "'" }[src[j]];
          if (x === undefined) bad("illegal escape character"); s += x;
        } else s += src[j];
        j++;
      }
      if (src[j] !== c) bad(c === '"' ? "unclosed string literal" : "unclosed character literal");
      if (c === "'" && s.length !== 1) bad("invalid character literal");
      toks.push({ k: c === '"' ? "str" : "chr", v: s, line }); i = j + 1; continue;
    }
    const rest = src.slice(i); let m;
    if ((m = /^(\d+\.\d*|\.\d+|\d+)([fFdD]?)/.exec(rest))) { toks.push({ k: "num", v: m[1], f: m[2].toLowerCase(), line }); i += m[0].length; continue; }
    if ((m = /^[A-Za-z_$][\w$]*/.exec(rest))) { toks.push({ k: "id", v: m[0], line }); i += m[0].length; continue; }
    if ((m = /^(&&|\|\||==|!=|<=|>=|\+\+|--|\+=|-=|\*=|\/=|%=|[-+*\/%<>=!(){}\[\];,.])/.exec(rest))) { toks.push({ k: "op", v: m[0], line }); i += m[0].length; continue; }
    bad(`illegal character '${c}'`);
  }
  toks.push({ k: "eof", v: "<end of file>", line });
  return toks;
}

// Formats a double the way Java prints it (9.0, 19.99, 1.0E7 ...)
function fmtD(v) {
  if (Number.isNaN(v)) return "NaN";
  if (!Number.isFinite(v)) return v < 0 ? "-Infinity" : "Infinity";
  if (v === 0) return Object.is(v, -0) ? "-0.0" : "0.0";
  const a = Math.abs(v);
  if (a >= 1e7 || a < 1e-3) { let [m, e] = v.toExponential().split("e"); if (!m.includes(".")) m += ".0"; return m + "E" + e.replace("+", ""); }
  const s = String(v); return s.includes(".") ? s : s + ".0";
}
// A float is stored as a 32-bit number; find the shortest decimal that reads back as the same float (so 2.5f prints 2.5)
function shortF(v) {
  if (!Number.isFinite(v)) return v;
  for (let p = 1; p <= 9; p++) { const s = Number(v.toPrecision(p)); if (Math.fround(s) === v) return s; }
  return v;
}
// Converts a value of Java type t into the text Java would print
const str = (t, v) => t === "char" ? String.fromCharCode(v) : t === "double" ? fmtD(v) : t === "float" ? fmtD(shortF(v)) : String(v);

// Numeric cast, following Java's rules (double -> int cuts the decimals, int -> char wraps, etc.)
function castVal(v, from, to) {
  if (to === "double") return v;
  if (to === "float") return Math.fround(v);
  if (to === "int") {
    if (from === "int" || from === "char") return v;
    if (Number.isNaN(v)) return 0;
    return v >= 2147483647 ? 2147483647 : v <= -2147483648 ? -2147483648 : Math.trunc(v);
  }
  return castVal(v, from, "int") & 0xffff; // to char
}

// Step 2: check the program and turn it into functions. Returns a function that runs the program.
function compileJava(src, stdin, emit) {
  const toks = tokenize(src); let p = 0;
  const vars = new Map();   // variable name -> { t: type, final, init, v: value }
  let scannerOK = false;    // becomes true when java.util.Scanner is imported
  const inp = { s: stdin.replace(/\r\n/g, "\n"), p: 0 }; // the "keyboard" text for Scanner

  const peek = (o = 0) => toks[Math.min(p + o, toks.length - 1)];
  const isOp = (v, o = 0) => peek(o).k === "op" && peek(o).v === v;
  const isId = (v, o = 0) => peek(o).k === "id" && peek(o).v === v;
  const err = (m, t = peek()) => { throw new JavaError(`Compile error (line ${t.line}): ${m}`); };
  const rt = (name, msg) => { throw new JavaError(`Exception in thread "main" ${name}${msg ? ": " + msg : ""}`); };
  const expect = (v) => {
    if (peek().v === v && (peek().k === "op" || peek().k === "id")) return toks[p++];
    err(`'${v}' expected`, v === ";" && p > 0 ? toks[p - 1] : peek()); // a missing ; is reported on the previous line, like Java
  };

  // ----- Scanner: reads from the "Program input" box -----
  const readToken = () => {
    let i = inp.p; while (i < inp.s.length && /\s/.test(inp.s[i])) i++;
    if (i >= inp.s.length) rt("java.util.NoSuchElementException");
    let j = i; while (j < inp.s.length && !/\s/.test(inp.s[j])) j++;
    inp.p = j; const tok = inp.s.slice(i, j); emit(tok + "\n"); return tok; // echo, like typing in a console
  };
  const readLine = () => {
    if (inp.p >= inp.s.length) rt("java.util.NoSuchElementException", "No line found");
    const j = inp.s.indexOf("\n", inp.p), end = j < 0 ? inp.s.length : j;
    const line = inp.s.slice(inp.p, end); inp.p = j < 0 ? end : j + 1;
    if (line) emit(line + "\n"); return line;
  };
  const mismatch = (tok) => rt("java.util.InputMismatchException", `For input string: "${tok}"`);
  const SCAN = { // method name -> [result type, how to read it]
    nextInt: ["int", () => { const t = readToken(); if (!/^[+-]?\d+$/.test(t) || Math.abs(+t) > 2147483647) mismatch(t); return +t; }],
    nextDouble: ["double", () => { const t = readToken(); if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(t)) mismatch(t); return parseFloat(t); }],
    nextFloat: ["float", () => { const t = readToken(); if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(t)) mismatch(t); return Math.fround(parseFloat(t)); }],
    nextBoolean: ["boolean", () => { const t = readToken(); if (!/^(true|false)$/i.test(t)) mismatch(t); return t.toLowerCase() === "true"; }],
    next: ["String", readToken],
    nextLine: ["String", readLine]
  };

  // ----- Expression nodes: { t: Java type, f: function that calculates the value, lit: literal value } -----
  const N = (t, f, lit) => ({ t, f, lit });
  const lit = (t, v) => N(t, () => v, v);

  // Assignment conversion: allowed widening (int -> double) is automatic; narrowing (double -> int) is a compile error
  function assignable(node, to, tok) {
    const from = node.t;
    if (from === to) return node.f;
    if (isNum(from) && isNum(to)) {
      if (RANK[from] < RANK[to]) return to === "float" ? () => Math.fround(node.f()) : node.f; // widening
      if (to === "char" && from === "int" && node.lit >= 0 && node.lit <= 65535) return node.f; // char c = 65;
      err(`incompatible types: possible lossy conversion from ${from} to ${to}`, tok);
    }
    err(`incompatible types: ${from} cannot be converted to ${to}`, tok);
  }
  // Explicit cast, e.g. (int) 3.99
  function castNode(node, to, tok) {
    const from = node.t;
    if (from === to) return node;
    if (isNum(from) && isNum(to)) return N(to, () => castVal(node.f(), from, to));
    err(`incompatible types: ${from} cannot be converted to ${to}`, tok);
  }

  // Binary operators with Java's typing rules (int / int stays int, "text" + x joins, && short-circuits ...)
  function binary(op, a, b, tok) {
    const badOp = () => err(`bad operand types for binary operator '${op}'`, tok);
    if (op === "+" && (a.t === "String" || b.t === "String")) return N("String", () => str(a.t, a.f()) + str(b.t, b.f()));
    if (op === "&&" || op === "||") {
      if (a.t !== "boolean" || b.t !== "boolean") badOp();
      return N("boolean", op === "&&" ? () => a.f() && b.f() : () => a.f() || b.f());
    }
    if (op === "==" || op === "!=") {
      if (!((isNum(a.t) && isNum(b.t)) || (a.t === b.t && (a.t === "boolean" || a.t === "String")))) badOp();
      return N("boolean", () => (a.f() === b.f()) === (op === "=="));
    }
    if (!isNum(a.t) || !isNum(b.t)) badOp();
    if (["<", ">", "<=", ">="].includes(op)) {
      const c = { "<": (x, y) => x < y, ">": (x, y) => x > y, "<=": (x, y) => x <= y, ">=": (x, y) => x >= y }[op];
      return N("boolean", () => c(a.f(), b.f()));
    }
    const t = (a.t === "double" || b.t === "double") ? "double" : (a.t === "float" || b.t === "float") ? "float" : "int";
    const fn = { "+": (x, y) => x + y, "-": (x, y) => x - y, "*": (x, y) => x * y, "/": (x, y) => x / y, "%": (x, y) => x % y }[op];
    return N(t, () => {
      const x = a.f(), y = b.f();
      if (t === "int") {
        if ((op === "/" || op === "%") && y === 0) rt("java.lang.ArithmeticException", "/ by zero");
        return (op === "*" ? Math.imul(x, y) : op === "/" ? Math.trunc(x / y) : fn(x, y)) | 0; // |0 keeps 32-bit int overflow like Java
      }
      const r = fn(x, y); return t === "float" ? Math.fround(r) : r;
    });
  }

  // ----- Expression parser: lowest precedence first (||, &&, ==, <, +, *, unary) -----
  const level = (next, ops) => () => {
    let l = next();
    while (peek().k === "op" && ops.includes(peek().v)) { const t = toks[p++]; l = binary(t.v, l, next(), t); }
    return l;
  };
  function unary() {
    const t = peek();
    if (isOp("-") || isOp("+")) {
      p++; const a = unary();
      if (!isNum(a.t)) err(`bad operand type ${a.t} for unary operator '${t.v}'`, t);
      const rtype = a.t === "char" ? "int" : a.t, neg = t.v === "-";
      return N(rtype, neg ? () => (rtype === "int" ? -a.f() | 0 : -a.f()) : a.f, a.lit === undefined ? undefined : neg ? -a.lit : a.lit);
    }
    if (isOp("!")) { p++; const a = unary(); if (a.t !== "boolean") err(`bad operand type ${a.t} for unary operator '!'`, t); return N("boolean", () => !a.f()); }
    if (isOp("(") && peek(1).k === "id" && KW_TYPES.includes(peek(1).v) && isOp(")", 2)) { // cast like (int)
      const ty = peek(1).v; p += 3; return castNode(unary(), ty, t);
    }
    return primary();
  }
  function primary() {
    const t = peek();
    if (isOp("(")) { p++; const e = expr(); expect(")"); return e; }
    if (t.k === "num") {
      p++;
      if (t.f === "f") return lit("float", Math.fround(parseFloat(t.v)));
      if (t.f === "d" || t.v.includes(".")) return lit("double", parseFloat(t.v));
      if (+t.v > 2147483647) err("integer number too large", t);
      return lit("int", +t.v);
    }
    if (t.k === "str") { p++; return lit("String", t.v); }
    if (t.k === "chr") { p++; return lit("char", t.v.charCodeAt(0)); }
    if (t.k === "id") {
      if (t.v === "true" || t.v === "false") { p++; return lit("boolean", t.v === "true"); }
      const info = vars.get(t.v);
      if (!info) err(`cannot find symbol: variable ${t.v}`, t);
      p++;
      if (info.t === "Scanner") { // input.nextInt() etc.
        expect("."); const m = peek(); const s = SCAN[m.v];
        if (!s) err(`cannot find symbol: method ${m.v}()`, m);
        p++; expect("("); expect(")"); return N(s[0], s[1]);
      }
      if (!info.init) err(`variable ${t.v} might not have been initialized`, t);
      return N(info.t, () => info.v);
    }
    err("illegal start of expression", t);
  }
  const expr = level(level(level(level(level(level(unary, ["*", "/", "%"]), ["+", "-"]), ["<", ">", "<=", ">="]), ["==", "!="]), ["&&"]), ["||"]);

  // ----- Statements -----
  function printStmt() {
    p++; expect("."); expect("out"); expect(".");
    const name = peek();
    if (!isId("print") && !isId("println")) err(`cannot find symbol: method ${name.v}() (this runner supports print and println)`, name);
    p++; expect("(");
    const e = isOp(")") ? null : expr();
    expect(")"); expect(";");
    const nl = name.v === "println";
    if (!e && !nl) err("no suitable method found for print(no arguments)", name);
    return () => emit((e ? str(e.t, e.f()) : "") + (nl ? "\n" : ""));
  }
  function declaration(fin) {
    const ty = toks[p++].v;
    if (ty === "Scanner") { // Scanner input = new Scanner(System.in);
      if (!scannerOK) err("cannot find symbol: class Scanner (did you forget: import java.util.Scanner;)", toks[p - 1]);
      const id = peek(); if (id.k !== "id") err("<identifier> expected"); p++;
      if (vars.has(id.v)) err(`variable ${id.v} is already defined`, id);
      for (const w of ["=", "new", "Scanner", "(", "System", ".", "in", ")", ";"]) expect(w);
      vars.set(id.v, { t: "Scanner", init: true }); return () => {};
    }
    const parts = [];
    do {
      const id = peek();
      if (id.k !== "id" || KW_TYPES.includes(id.v)) err("<identifier> expected", id);
      p++;
      if (vars.has(id.v)) err(`variable ${id.v} is already defined`, id);
      const info = { t: ty, final: fin, init: false, v: undefined };
      let init = null;
      if (isOp("=")) { const eq = toks[p++]; init = assignable(expr(), ty, eq); info.init = true; }
      vars.set(id.v, info);
      parts.push(() => { if (init) info.v = init(); });
    } while (isOp(",") && (p++, true));
    expect(";");
    return () => parts.forEach((f) => f());
  }
  function assignment() { // x = 5;  x += 2;
    const name = toks[p++], info = vars.get(name.v);
    if (!info) err(`cannot find symbol: variable ${name.v}`, name);
    const opTok = toks[p++]; const rhs = expr(); expect(";");
    if (info.final && info.init) err(`cannot assign a value to final variable ${name.v}`, name);
    let f;
    if (opTok.v === "=") f = assignable(rhs, info.t, opTok);
    else {
      if (!info.init) err(`variable ${name.v} might not have been initialized`, name);
      f = castNode(binary(opTok.v[0], N(info.t, () => info.v), rhs, opTok), info.t, opTok).f; // x += y means x = (type) (x + y)
    }
    info.init = true;
    return () => { info.v = f(); };
  }
  function increment() { // x++;  x--;
    const name = toks[p++], info = vars.get(name.v), op = toks[p++]; expect(";");
    if (!info) err(`cannot find symbol: variable ${name.v}`, name);
    if (!isNum(info.t)) err(`bad operand type ${info.t} for unary operator '${op.v}'`, op);
    if (info.final) err(`cannot assign a value to final variable ${name.v}`, name);
    if (!info.init) err(`variable ${name.v} might not have been initialized`, name);
    const f = castNode(binary(op.v[0], N(info.t, () => info.v), lit("int", 1), op), info.t, op).f;
    return () => { info.v = f(); };
  }
  function statement() {
    const t = peek();
    if (isOp(";")) { p++; return () => {}; }
    let fin = false; if (isId("final")) { fin = true; p++; }
    const ty = peek();
    if (ty.k === "id" && (KW_TYPES.includes(ty.v) || ty.v === "Scanner")) return declaration(fin);
    if (!fin) {
      if (isId("System")) return printStmt();
      if (t.k === "id" && peek(1).k === "op") {
        if (["=", "+=", "-=", "*=", "/=", "%="].includes(peek(1).v)) return assignment();
        if (peek(1).v === "++" || peek(1).v === "--") return increment();
        if (peek(1).v === "." && isId("close", 2)) { // input.close();
          const v = vars.get(t.v); if (!v || v.t !== "Scanner") err(`cannot find symbol: variable ${t.v}`, t);
          p += 3; expect("("); expect(")"); expect(";"); return () => {};
        }
      }
    }
    err(`unsupported or unrecognized statement near '${t.v}'. This mini runner covers the lesson topics only (no loops, if-statements, methods or objects)`, t);
  }

  // ----- Whole program: imports, class, main method, statements -----
  while (isId("import")) {
    p++; let name = ""; while (!isOp(";") && peek().k !== "eof") name += toks[p++].v;
    expect(";"); if (name === "java.util.Scanner" || name === "java.util.*") scannerOK = true;
  }
  while (isId("public")) p++;
  expect("class"); if (peek().k !== "id") err("<identifier> expected"); p++; expect("{");
  while (isId("public") || isId("static")) p++;
  for (const w of ["void", "main", "("]) expect(w);
  expect("String"); expect("["); expect("]"); if (peek().k !== "id") err("<identifier> expected"); p++;
  expect(")"); expect("{");
  const prog = [];
  while (!isOp("}")) { if (peek().k === "eof") err("reached end of file while parsing"); prog.push(statement()); }
  expect("}"); expect("}");
  if (peek().k !== "eof") err("this runner supports one class with one main method");
  return () => prog.forEach((s) => s());
}

// Compile + run. Returns { out: text printed so far, err: error message or "" }
function runJava(src, stdin) {
  let out = "";
  try { compileJava(src, stdin || "", (s) => (out += s))(); }
  catch (e) { return { out, err: e instanceof JavaError ? e.message : "Internal runner error: " + e.message }; }
  return { out, err: "" };
}

/* ---------- "Try it" panels in the Code Examples section ---------- */
// Builds the edit-and-run panel shown under each example (<details> opens/closes without JavaScript)
function tryPanel(i) {
  return `<details class="try"><summary>▶ Try it: edit and run this code</summary>
    <label for="ed${i}">Java code (you can edit it)</label>
    <textarea id="ed${i}" class="ed" rows="${EXAMPLES[i].code.split("\n").length + 1}" spellcheck="false" autocomplete="off" autocapitalize="off">${esc(EXAMPLES[i].code)}</textarea>
    <label for="in${i}">Program input (what the user types for Scanner, one value per line)</label>
    <textarea id="in${i}" class="inp" rows="3" spellcheck="false">${esc(SAMPLE_INPUT[i] || "")}</textarea>
    <div class="btns"><button class="btn primary small" data-run="${i}">Run</button><button class="btn ghost small" data-reset="${i}">Reset code</button></div>
    <pre class="term" id="out${i}" aria-live="polite">Press Run to see the output.</pre></details>`;
}
// Run and Reset buttons (event delegation, same idea as the other click handlers)
document.addEventListener("click", (e) => {
  const t = e.target;
  if (t.dataset.run !== undefined) {
    const i = +t.dataset.run, r = runJava($("#ed" + i).value, $("#in" + i).value);
    const gap = r.out && !r.out.endsWith("\n") ? "\n" : "";
    $("#out" + i).innerHTML = esc(r.out) + (r.err ? `<span class="err">${esc(gap + r.err)}</span>` : "") || "(the program printed nothing)";
  }
  if (t.dataset.reset !== undefined) {
    const i = +t.dataset.reset;
    $("#ed" + i).value = EXAMPLES[i].code; $("#in" + i).value = SAMPLE_INPUT[i] || "";
    $("#out" + i).textContent = "Press Run to see the output.";
  }
});

/* ---------- Code editor keys: Tab indent + auto-close brackets ---------- */
// Works on every code editor textarea (class "ed"). Esc then Tab leaves the editor (keyboard accessibility).
(() => {
  const INDENT = "    ", PAIRS = { "(": ")", "[": "]", "{": "}", '"': '"', "'": "'" }, CLOSERS = new Set(Object.values(PAIRS));
  let escaped = false; // true after Esc: the next Tab moves focus out instead of indenting
  // Replaces the selection with text (keeps Ctrl+Z working where supported), then places the cursor
  function put(ta, text, cursor = text.length) {
    const s = ta.selectionStart;
    if (!document.execCommand || !document.execCommand("insertText", false, text)) ta.setRangeText(text, s, ta.selectionEnd, "end");
    ta.selectionStart = ta.selectionEnd = s + cursor;
  }
  document.addEventListener("keydown", (e) => {
    const ta = e.target;
    if (!ta.classList || !ta.classList.contains("ed") || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "Escape") { escaped = true; return; }
    if (e.key === "Tab" && escaped) { escaped = false; return; } // let the browser move focus
    escaped = false;
    const v = ta.value, s = ta.selectionStart, end = ta.selectionEnd, before = v[s - 1], after = v[s];
    const lineStart = v.lastIndexOf("\n", s - 1) + 1;

    if (e.key === "Tab") {
      e.preventDefault();
      if (s === end && !e.shiftKey) return put(ta, INDENT);
      // Indent or unindent every selected line
      const blockEnd = end > s && v[end - 1] === "\n" ? end - 1 : end;
      const lines = v.slice(lineStart, blockEnd).split("\n");
      const changed = lines.map((l) => e.shiftKey ? l.replace(new RegExp(`^ {1,${INDENT.length}}|^\\t`), "") : INDENT + l).join("\n");
      ta.selectionStart = lineStart; ta.selectionEnd = blockEnd;
      put(ta, changed);
      ta.selectionStart = lineStart; ta.selectionEnd = lineStart + changed.length;
      return;
    }
    if (s !== end) { // wrap a selection in brackets/quotes
      if (PAIRS[e.key]) { e.preventDefault(); put(ta, e.key + v.slice(s, end) + PAIRS[e.key]); }
      return;
    }
    if (CLOSERS.has(e.key) && after === e.key) { e.preventDefault(); ta.selectionStart = ta.selectionEnd = s + 1; return; } // type over the closer
    if (PAIRS[e.key]) {
      // Don't pair quotes right after a letter/digit (e.g. don't) or a backslash (escapes like \")
      if ((e.key === '"' || e.key === "'") && /[\w\\]/.test(before || "")) return;
      e.preventDefault(); return put(ta, e.key + PAIRS[e.key], 1);
    }
    if (e.key === "Backspace" && before && PAIRS[before] === after) { // delete an empty pair together
      e.preventDefault(); ta.selectionStart = s - 1; ta.selectionEnd = s + 1; return put(ta, "");
    }
    if (e.key === "Enter") { // keep indentation; extra level after "{"
      e.preventDefault();
      const indent = v.slice(lineStart, s).match(/^\s*/)[0];
      if (before === "{" && after === "}") return put(ta, "\n" + indent + INDENT + "\n" + indent, indent.length + INDENT.length + 1);
      return put(ta, "\n" + indent + (before === "{" ? INDENT : ""));
    }
  });
})();
