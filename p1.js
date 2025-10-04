 // -------------------------------
    // GLOBAL SCOPE
    // -------------------------------
    var students = []; // global student list

    // --------------------------------
    // HOISTING DEMO
    // --------------------------------
    hoistedFunction(); // function declaration hoisting
    function hoistedFunction() {
      console.log("✅ Function Declaration is hoisted!");
    }

    console.log("Hoisted var example:", demoVar); // undefined due to hoisting
    var demoVar = "Now assigned!";


    // --------------------------------
    // FUNCTIONS
    // --------------------------------

    // Function Declaration (hoisting works)
    function addStudent() {
      let roll = document.getElementById("roll").value;   // block scope with let
      const name = document.getElementById("name").value; // block scope with const
      let marks = parseInt(document.getElementById("marks").value);

      if (!roll || !name || isNaN(marks)) {
        alert("Please fill all fields correctly!");
        return;
      }

      // Using push()
      students.push({ roll: roll, name: name, marks: marks });
      document.getElementById("output").textContent = `Student ${name} added!`;
    }

    // Function Expression
    const calculateGrade = function (marks) {
      if (marks >= 90) return "A";
      else if (marks >= 75) return "B";
      else if (marks >= 50) return "C";
      else return "F";
    };

    // Arrow Function
    const calculateAverage = () => {
      return students.reduce((sum, s) => sum + s.marks, 0) / students.length;
    };

    // --------------------------------
    // ARRAY METHODS
    // --------------------------------
    function printResults() {
      let result = "";

      // map() - convert marks to grade
      let graded = students.map(s => {
        return { ...s, grade: calculateGrade(s.marks) };
      });

      // forEach() - print details
      graded.forEach(s => {
        result += `Roll: ${s.roll}, Name: ${s.name}, Marks: ${s.marks}, Grade: ${s.grade}\n`;
      });

      document.getElementById("output").textContent = result || "No students found!";
    }

    function showReports() {
      let result = "";

      // filter() - students who passed
      let passed = students.filter(s => s.marks >= 35);

      // reduce() - calculate class average
      let avg = calculateAverage().toFixed(2);

      // find() - search student by roll
      let searchRoll = prompt("Enter roll number to search:");
      let found = students.find(s => s.roll == searchRoll);

      result += "📊 Reports:\n";
      result += `Total Students: ${students.length}\n`;
      result += `Passed Students: ${passed.length}\n`;
      result += `Class Average: ${avg}\n`;
      result += found
        ? `Found Student → Roll: ${found.roll}, Name: ${found.name}, Marks: ${found.marks}\n`
        : "Student not found!";

      document.getElementById("output").textContent = result;
    }