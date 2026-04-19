import { useState } from "react";

const lessons = [
  {
    id: 1,
    icon: "📝",
    title: "Scanner — String Input",
    theory: [
      "Scanner is the most popular way to read input in Java. It reads from the keyboard via System.in.",
      "nextLine() reads the full line including spaces.",
      "next() reads only one word — it stops at whitespace.",
      "Always import java.util.Scanner at the top, and call sc.close() when done."
    ],
    code: `import java.util.Scanner;

public class StringInput {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter your full name: ");
        String fullName = sc.nextLine(); // reads full line

        System.out.print("Enter username: ");
        String user = sc.next(); // reads one word

        System.out.println("Hello, " + fullName + "!");
        System.out.println("Username: " + user);

        sc.close(); // always close!
    }
}`,
    quiz: {
      q: "Which method reads a full sentence (with spaces) in Scanner?",
      options: ["sc.next()", "sc.nextLine()", "sc.readLine()", "sc.getString()"],
      answer: 1,
      explain: "nextLine() reads the entire line including spaces. next() stops at the first space."
    }
  },
  {
    id: 2,
    icon: "🔢",
    title: "Scanner — Integer Input",
    theory: [
      "nextInt() reads a whole number (integer). Range: -2,147,483,648 to 2,147,483,647.",
      "If the user types letters instead of a number, Java throws InputMismatchException.",
      "⚠️ Gotcha: after nextInt(), if you call nextLine() next, add an extra sc.nextLine() to consume the leftover newline."
    ],
    code: `import java.util.Scanner;

public class IntInput {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter your age: ");
        int age = sc.nextInt();

        System.out.print("Enter birth year: ");
        int year = sc.nextInt();

        System.out.println("In 10 years you will be " + (age + 10));
        System.out.println("Year 2050 is in " + (2050 - year) + " years.");

        sc.close();
    }
}`,
    quiz: {
      q: "What is the correct Scanner method to read an integer?",
      options: ["sc.readInt()", "sc.getInt()", "sc.nextInt()", "sc.parseInt()"],
      answer: 2,
      explain: "sc.nextInt() is the Scanner method for reading integers. parseInt() exists but belongs to Integer class, not Scanner."
    }
  },
  {
    id: 3,
    icon: "🔣",
    title: "Scanner — Double & Float",
    theory: [
      "nextDouble() reads decimal numbers like 3.14 or 99.99. Use this for high precision.",
      "nextFloat() also reads decimals but with less precision (7 digits vs 15 for double).",
      "In most programs, prefer double over float.",
      "Tip: Use sc.useLocale(Locale.US) to ensure dot (.) is used as decimal separator."
    ],
    code: `import java.util.Scanner;
import java.util.Locale;

public class DoubleInput {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        sc.useLocale(Locale.US);

        System.out.print("Enter price ($): ");
        double price = sc.nextDouble();

        System.out.print("Enter discount (%): ");
        float discount = sc.nextFloat();

        double final_price = price - (price * discount / 100);
        System.out.printf("Final price: $%.2f%n", final_price);

        sc.close();
    }
}`,
    quiz: {
      q: "Which has MORE decimal precision in Java?",
      options: ["float (7 digits)", "double (15 digits)", "Both are the same", "int has more precision"],
      answer: 1,
      explain: "double stores ~15 significant digits while float only stores ~7. Always prefer double unless memory is a concern."
    }
  },
  {
    id: 4,
    icon: "✅",
    title: "Scanner — Boolean & Char",
    theory: [
      "nextBoolean() reads true or false (case-insensitive — TRUE, True, true all work).",
      "⚠️ Java's Scanner has NO nextChar() method!",
      "To read a single character, use sc.next().charAt(0) — read a word, then grab its first character.",
    ],
    code: `import java.util.Scanner;

public class BoolCharInput {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Are you a student? (true/false): ");
        boolean isStudent = sc.nextBoolean();

        // No nextChar() in Java! Use this trick:
        System.out.print("Enter your grade (A/B/C/D/F): ");
        char grade = sc.next().charAt(0);

        System.out.println("Student: " + isStudent);
        System.out.println("Grade: " + grade);

        sc.close();
    }
}`,
    quiz: {
      q: "Java's Scanner has no nextChar(). How do you read a single character?",
      options: ["sc.nextChar()", "sc.readChar()", "sc.next().charAt(0)", "sc.nextLine().toChar()"],
      answer: 2,
      explain: "The trick is sc.next().charAt(0) — read a one-character token, then grab the first character from that string."
    }
  },
  {
    id: 5,
    icon: "🔭",
    title: "Scanner — Long, Byte & Short",
    theory: [
      "Use long with nextLong() for very large numbers (up to 9.2 quintillion).",
      "Use byte with nextByte() for tiny numbers (-128 to 127) — saves memory.",
      "Use short with nextShort() for small numbers (-32768 to 32767).",
      "Rule of thumb: int for most cases, long when int isn't big enough."
    ],
    code: `import java.util.Scanner;

public class OtherNumberTypes {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter world population: ");
        long population = sc.nextLong(); // needs long!

        System.out.print("Enter a tiny number (-128 to 127): ");
        byte small = sc.nextByte();

        System.out.print("Enter a short number: ");
        short medium = sc.nextShort();

        System.out.println("Population: " + population);
        System.out.println("Byte: " + small + ", Short: " + medium);

        sc.close();
    }
}`,
    quiz: {
      q: "You need to store the number 5,000,000,000. Which type do you use?",
      options: ["int", "byte", "short", "long"],
      answer: 3,
      explain: "int maxes out at ~2.1 billion. 5 billion needs long, which goes up to ~9.2 quintillion."
    }
  },
  {
    id: 6,
    icon: "⚡",
    title: "BufferedReader — Fast Input",
    theory: [
      "BufferedReader is significantly faster than Scanner — great for reading large inputs.",
      "It ALWAYS returns String. You must manually convert using Integer.parseInt(), Double.parseDouble(), etc.",
      "Requires handling IOException — add throws IOException to your main method.",
      "Commonly used in competitive programming where speed matters."
    ],
    code: `import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.IOException;

public class BufferedInput {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(
                           new InputStreamReader(System.in));

        System.out.print("Enter name: ");
        String name = br.readLine(); // always returns String

        System.out.print("Enter age: ");
        int age = Integer.parseInt(br.readLine());

        System.out.print("Enter GPA: ");
        double gpa = Double.parseDouble(br.readLine());

        System.out.println(name + " | Age: " + age + " | GPA: " + gpa);
        br.close();
    }
}`,
    quiz: {
      q: "BufferedReader.readLine() always returns what type?",
      options: ["int", "double", "Object", "String"],
      answer: 3,
      explain: "readLine() always returns String. That's why you need Integer.parseInt() or Double.parseDouble() to convert."
    }
  },
  {
    id: 7,
    icon: "💻",
    title: "Command-Line Arguments",
    theory: [
      "Programs can receive inputs from the terminal when launched: java MyApp Alice 25",
      "Arguments arrive as String[] args in your main method.",
      "args[0] is the first argument, args[1] is the second, etc.",
      "Always check args.length before accessing to avoid ArrayIndexOutOfBoundsException."
    ],
    code: `// Run: java CommandLineInput Alice 25 3.8

public class CommandLineInput {
    public static void main(String[] args) {

        if (args.length < 3) {
            System.out.println("Usage: java CommandLineInput <name> <age> <gpa>");
            return;
        }

        String name  = args[0];
        int    age   = Integer.parseInt(args[1]);
        double gpa   = Double.parseDouble(args[2]);

        System.out.println("Name : " + name);
        System.out.println("Age  : " + age);
        System.out.println("GPA  : " + gpa);
    }
}`,
    quiz: {
      q: "What is args[0] when you run: java MyApp Hello 42",
      options: ["MyApp", "Hello", "42", "null"],
      answer: 1,
      explain: "args[0] is the first argument AFTER the class name. So for 'java MyApp Hello 42', args[0]=\"Hello\" and args[1]=\"42\"."
    }
  },
  {
    id: 8,
    icon: "🎯",
    title: "Multiple Inputs on One Line",
    theory: [
      "When input is like '10 20 30' on one line, Scanner can call nextInt() multiple times (it auto-skips spaces).",
      "With BufferedReader, use readLine().split(\" \") to get a String array, then parse each part.",
      "StringTokenizer is the fastest option — popular in competitive programming.",
    ],
    code: `import java.util.*;
import java.io.*;

public class MultiInput {
    public static void main(String[] args) throws IOException {

        // Method 1: Scanner (simple)
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt(), b = sc.nextInt(), c = sc.nextInt();
        System.out.println("Sum = " + (a + b + c));

        // Method 2: BufferedReader + split
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String[] parts = br.readLine().split(" ");
        int x = Integer.parseInt(parts[0]);
        int y = Integer.parseInt(parts[1]);
        System.out.println("Product = " + (x * y));

        // Method 3: StringTokenizer (fastest)
        StringTokenizer st = new StringTokenizer(br.readLine());
        int p = Integer.parseInt(st.nextToken());
        int q = Integer.parseInt(st.nextToken());
        System.out.println("Diff = " + (p - q));
    }
}`,
    quiz: {
      q: "Input is '5 10 15' on one line. Using BufferedReader, how do you split it?",
      options: ['br.readLine().split(",")', 'br.readLine().split(" ")', 'br.split(" ")', 'br.readLine().tokenize()'],
      answer: 1,
      explain: 'split(" ") splits the string by spaces, producing ["5","10","15"]. Then use parseInt() on each element.'
    }
  }
];

const cheatsheet = [
  { method: "sc.nextLine()",        type: "String",  note: "Full line including spaces" },
  { method: "sc.next()",            type: "String",  note: "One word only" },
  { method: "sc.nextInt()",         type: "int",     note: "Whole number" },
  { method: "sc.nextLong()",        type: "long",    note: "Very large integer" },
  { method: "sc.nextDouble()",      type: "double",  note: "Decimal, high precision" },
  { method: "sc.nextFloat()",       type: "float",   note: "Decimal, lower precision" },
  { method: "sc.nextBoolean()",     type: "boolean", note: "true or false" },
  { method: "sc.nextByte()",        type: "byte",    note: "-128 to 127" },
  { method: "sc.nextShort()",       type: "short",   note: "-32768 to 32767" },
  { method: "sc.next().charAt(0)",  type: "char",    note: "Single character trick" },
  { method: "br.readLine()",        type: "String",  note: "BufferedReader — fast, parse manually" },
  { method: "Integer.parseInt(s)",  type: "int",     note: "String → int conversion" },
  { method: "Double.parseDouble(s)",type: "double",  note: "String → double conversion" },
  { method: "args[i]",              type: "String",  note: "Command-line argument" },
];

const gotchas = [
  "Always import java.util.Scanner before using it.",
  "Java Scanner has NO nextChar(). Use sc.next().charAt(0) instead.",
  "After nextInt() or nextDouble(), add sc.nextLine() before reading a String with nextLine().",
  "BufferedReader always returns String — convert with parseInt / parseDouble.",
  "Command-line args[] are always Strings — parse them to use as numbers.",
  "Always call sc.close() or br.close() when done to free resources.",
];

export default function App() {
  const [page, setPage]             = useState("learn");      // "learn" | "sheet"
  const [lessonIdx, setLessonIdx]   = useState(0);
  const [selected, setSelected]     = useState(null);
  const [revealed, setRevealed]     = useState(false);
  const [score, setScore]           = useState(0);
  const [done, setDone]             = useState({});           // lessonIdx → true

  const lesson = lessons[lessonIdx];

  function pickLesson(i) {
    setLessonIdx(i);
    setSelected(null);
    setRevealed(false);
  }

  function choose(i) {
    if (revealed) return;
    setSelected(i);
    setRevealed(true);
    if (i === lesson.quiz.answer && !done[lessonIdx]) {
      setScore(s => s + 1);
      setDone(d => ({ ...d, [lessonIdx]: true }));
    }
  }

  const correct = revealed && selected === lesson.quiz.answer;

  // ── colours ──────────────────────────────────────────────────────────────
  const bg     = "#0b0f1a";
  const panel  = "#111827";
  const border = "#1f2d40";
  const accent = "#38bdf8";
  const gold   = "#fbbf24";
  const green  = "#34d399";
  const red    = "#f87171";
  const muted  = "#6b8aa8";
  const text   = "#cbd5e1";
  const bright = "#f1f5f9";

  const mono = "'Courier New', Courier, monospace";
  const sans = "'Georgia', serif";

  // ── tiny helpers ─────────────────────────────────────────────────────────
  const Pill = ({ children, color = accent }) => (
    <span style={{
      background: "#0f1e2d", border: `1px solid ${color}`,
      borderRadius: 5, padding: "2px 9px",
      fontFamily: mono, fontSize: 12, color
    }}>{children}</span>
  );

  const NavBtn = ({ label, active, onClick }) => (
    <button onClick={onClick} style={{
      padding: "7px 18px", borderRadius: 6, cursor: "pointer", fontSize: 12,
      fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase",
      border: active ? "none" : `1px solid ${border}`,
      background: active ? accent : "transparent",
      color: active ? "#000" : muted, transition: "all .2s"
    }}>{label}</button>
  );

  // ── CHEATSHEET ────────────────────────────────────────────────────────────
  if (page === "sheet") return (
    <div style={{ minHeight: "100vh", background: bg, color: text, fontFamily: sans, padding: 24 }}>
      {/* header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 24 }}>
        <div>
          <div style={{ fontFamily: mono, fontSize: 11, color: accent, letterSpacing: 4, marginBottom: 4 }}>☕ JAVA INPUTS</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: bright }}>Quick Reference Cheatsheet</div>
        </div>
        <NavBtn label="← Back to Lessons" onClick={() => setPage("learn")} />
      </div>

      {/* table */}
      <div style={{ overflowX: "auto", marginBottom: 28 }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr>
              {["Method", "Returns", "Notes"].map(h => (
                <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontFamily: mono,
                  color: accent, borderBottom: `2px solid ${border}`, background: "#0d1625" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {cheatsheet.map((r, i) => (
              <tr key={i} style={{ background: i % 2 === 0 ? "#0d1420" : "#0b1118" }}>
                <td style={{ padding: "10px 16px", fontFamily: mono, color: gold, borderBottom: `1px solid ${border}` }}>{r.method}</td>
                <td style={{ padding: "10px 16px", fontFamily: mono, color: green, borderBottom: `1px solid ${border}` }}>{r.type}</td>
                <td style={{ padding: "10px 16px", color: text, borderBottom: `1px solid ${border}` }}>{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* gotchas */}
      <div style={{ background: panel, border: `1px solid ${border}`, borderRadius: 12, padding: "18px 22px" }}>
        <div style={{ fontFamily: mono, fontSize: 11, color: gold, letterSpacing: 3, marginBottom: 12 }}>⚠️ COMMON GOTCHAS</div>
        {gotchas.map((g, i) => (
          <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8, fontSize: 13, color: text }}>
            <span style={{ color: red, minWidth: 18 }}>{i + 1}.</span>{g}
          </div>
        ))}
      </div>
    </div>
  );

  // ── LEARN PAGE ────────────────────────────────────────────────────────────
  return (
    <div style={{ minHeight: "100vh", background: bg, color: text, fontFamily: sans, display: "flex", flexDirection: "column" }}>

      {/* ── top bar ── */}
      <div style={{
        background: "#0d1625", borderBottom: `1px solid ${border}`,
        padding: "14px 20px", display: "flex", alignItems: "center",
        justifyContent: "space-between", flexWrap: "wrap", gap: 10
      }}>
        <div>
          <div style={{ fontFamily: mono, fontSize: 10, color: accent, letterSpacing: 4 }}>☕ JAVA MASTERY</div>
          <div style={{ fontSize: 19, fontWeight: 700, color: bright, marginTop: 2 }}>Taking Inputs in Java</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{
            background: "#0d2137", border: `1px solid #1e4a7a`,
            borderRadius: 20, padding: "5px 14px", fontFamily: mono, fontSize: 12, color: accent
          }}>🏆 {score} / {lessons.length}</span>
          <NavBtn label="📋 Cheatsheet" onClick={() => setPage("sheet")} />
        </div>
      </div>

      {/* ── body ── */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>

        {/* sidebar */}
        <div style={{
          width: 210, background: "#0d1420", borderRight: `1px solid ${border}`,
          padding: "14px 0", overflowY: "auto", flexShrink: 0
        }}>
          <div style={{ fontFamily: mono, fontSize: 10, color: accent, letterSpacing: 3, padding: "0 14px 10px", textTransform: "uppercase" }}>
            Lessons
          </div>
          {lessons.map((l, i) => (
            <button key={i} onClick={() => pickLesson(i)} style={{
              display: "flex", alignItems: "center", gap: 9,
              width: "100%", padding: "9px 14px", cursor: "pointer", border: "none",
              background: lessonIdx === i ? "#0d2137" : "transparent",
              borderLeft: `3px solid ${lessonIdx === i ? accent : "transparent"}`,
              textAlign: "left", transition: "all .15s"
            }}>
              <span style={{ fontSize: 15 }}>{l.icon}</span>
              <span style={{ fontSize: 12, color: lessonIdx === i ? bright : muted, fontWeight: lessonIdx === i ? 700 : 400, lineHeight: 1.35, flex: 1 }}>
                {l.title}
              </span>
              {done[i] && <span style={{ color: green, fontSize: 13 }}>✓</span>}
            </button>
          ))}
        </div>

        {/* main */}
        <div style={{ flex: 1, overflowY: "auto", padding: "22px 24px" }}>

          {/* lesson heading */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
            <span style={{ fontSize: 26 }}>{lesson.icon}</span>
            <div>
              <div style={{ fontFamily: mono, fontSize: 10, color: accent, letterSpacing: 3 }}>LESSON {lesson.id} / {lessons.length}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: bright }}>{lesson.title}</div>
            </div>
          </div>

          {/* theory */}
          <div style={{ background: panel, border: `1px solid ${border}`, borderRadius: 10, padding: "16px 20px", marginBottom: 18 }}>
            <div style={{ fontFamily: mono, fontSize: 10, color: accent, letterSpacing: 3, marginBottom: 10 }}>📖 THEORY</div>
            {lesson.theory.map((t, i) => (
              <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8, fontSize: 14, color: text, lineHeight: 1.7 }}>
                <span style={{ color: accent, minWidth: 16 }}>▸</span>{t}
              </div>
            ))}
          </div>

          {/* code block */}
          <div style={{ marginBottom: 18, border: `1px solid ${border}`, borderRadius: 10, overflow: "hidden" }}>
            <div style={{
              background: "#0d2137", padding: "8px 14px",
              display: "flex", alignItems: "center", gap: 7, borderBottom: `1px solid ${border}`
            }}>
              {["#ff5f57","#febc2e","#28c840"].map(c => (
                <span key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c, display: "inline-block" }} />
              ))}
              <span style={{ fontFamily: mono, fontSize: 11, color: muted, marginLeft: 8 }}>
                {lesson.title.replace(/[^a-zA-Z0-9]/g,"")}.java
              </span>
            </div>
            <pre style={{
              margin: 0, padding: "18px 20px", background: "#080d16",
              overflowX: "auto", fontSize: 13, lineHeight: 1.75, fontFamily: mono, color: "#9ab"
            }}>
              {lesson.code.split("\n").map((line, li) => {
                // simple tokenizer for colour
                const tokens = line.split(/(\s+|[(){}[\],;."])/);
                const kw   = new Set(["import","public","class","static","void","new","if","return","throws","throws","int","long","double","float","boolean","char","byte","short","String"]);
                const builtins = new Set(["System","Scanner","BufferedReader","InputStreamReader","IOException","Locale","StringTokenizer","Integer","Double"]);
                return (
                  <div key={li}>
                    {tokens.map((tok, ti) => {
                      const t = tok.trim();
                      let c = "#9ab";
                      if (line.trimStart().startsWith("//")) c = "#4a6a7a";
                      else if (kw.has(t))      c = "#c084fc";
                      else if (builtins.has(t)) c = "#38bdf8";
                      else if (t.startsWith('"') || t.endsWith('"')) c = "#fb923c";
                      else if (!isNaN(t) && t !== "") c = "#34d399";
                      return <span key={ti} style={{ color: c }}>{tok}</span>;
                    })}
                  </div>
                );
              })}
            </pre>
          </div>

          {/* quiz */}
          <div style={{ background: panel, border: `1px solid ${border}`, borderRadius: 10, padding: "18px 20px", marginBottom: 22 }}>
            <div style={{ fontFamily: mono, fontSize: 10, color: gold, letterSpacing: 3, marginBottom: 12 }}>🎯 PRACTICE QUIZ</div>
            <div style={{ fontSize: 15, color: bright, marginBottom: 14, lineHeight: 1.6 }}>{lesson.quiz.q}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {lesson.quiz.options.map((opt, i) => {
                let bg2 = "#0b1118", bord = border, col = text;
                if (revealed) {
                  if (i === lesson.quiz.answer)     { bg2 = "#052015"; bord = green; col = green; }
                  else if (i === selected)           { bg2 = "#1a0808"; bord = red;   col = red;   }
                }
                return (
                  <button key={i} onClick={() => choose(i)} style={{
                    display: "flex", alignItems: "center", gap: 10,
                    background: bg2, border: `1px solid ${bord}`, borderRadius: 8,
                    padding: "11px 14px", textAlign: "left", cursor: revealed ? "default" : "pointer",
                    color: col, fontFamily: mono, fontSize: 13, transition: "all .2s"
                  }}>
                    <span style={{
                      minWidth: 22, height: 22, borderRadius: "50%", background: bord,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 10, color: "#fff", fontWeight: 700, flexShrink: 0
                    }}>
                      {revealed && i === lesson.quiz.answer ? "✓" : revealed && i === selected ? "✗" : String.fromCharCode(65+i)}
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>
            {revealed && (
              <div style={{
                marginTop: 12, padding: "11px 14px", fontSize: 13, lineHeight: 1.6,
                background: correct ? "#042010" : "#180606",
                border: `1px solid ${correct ? green : red}`,
                borderRadius: 8, color: correct ? green : red
              }}>
                {correct ? "✅ Correct! " : "❌ Not quite — "}
                <span style={{ color: text }}>{lesson.quiz.explain}</span>
              </div>
            )}
          </div>

          {/* prev / next */}
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
            <button onClick={() => pickLesson(Math.max(0, lessonIdx-1))} disabled={lessonIdx === 0} style={{
              padding: "9px 20px", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: lessonIdx === 0 ? "not-allowed" : "pointer",
              background: "transparent", border: `1px solid ${lessonIdx === 0 ? border : accent}`,
              color: lessonIdx === 0 ? muted : accent
            }}>← Previous</button>
            <button onClick={() => pickLesson(Math.min(lessons.length-1, lessonIdx+1))} disabled={lessonIdx === lessons.length-1} style={{
              padding: "9px 20px", borderRadius: 8, fontSize: 13, fontWeight: 700,
              cursor: lessonIdx === lessons.length-1 ? "not-allowed" : "pointer",
              background: lessonIdx === lessons.length-1 ? "#0d1420" : accent,
              border: "none", color: lessonIdx === lessons.length-1 ? muted : "#000"
            }}>Next →</button>
          </div>

        </div>
      </div>
    </div>
  );
}
