
const subjectsData = {
  'E1': {
    'Sem - 1': {
      'CSE': {
        names: ["Calculus & Linear Algebra", "Basic Electrical and Electronics Engg.", "Problem Solving and Programming Through C", "Engineering Graphics & Computer Drafting", "English-Language communication Skills Lab-I", "Basic Electrical and Electronics Engg. Lab", "Problem Solving and Programming Through C Lab", "", ""],
        credits: [4, 4, 4, 2.5, 2.5, 1.5, 1.5, 0, 0, 0],
        hide: [8, 9]
      },
      'ECE': {
        names: ["Differential Equations and Multivariable Calculus", "Engineering Physics", "Engineering Physics Lab", "Engineering Graphics and Design", "Electrical Technology", "Electrical Technology Lab", "Introduction to Latest Technical Advancements", "Programming & Data Structures", "Programming & Data Structures Lab", "Biology for Engineers"],
        credits: [4, 4, 1.5, 2.5, 4, 1.5, 1, 3, 1.5, 0],
        hide: []
      },
      'EEE': {
        names: ["Differential Equations and Multivariable calculus", "Engineering Physics", "Engineering Physics Lab", "Engineering Graphics & Computer Drafting", "Electrical Technology", "Electrical Technology Lab", "Introduction to Latest Technical Advancements", "Programming & Data Structures", "Programming & Data Structures Lab"],
        credits: [4, 4, 1.5, 2.5, 4, 1.5, 1, 3, 1.5, 0]
      },
      'CIVIL': {
        names: ["Engineering Chemistry", "Differential Equations and Multivariable Calculus", "Basic Programming Language", "Engineering Graphics and Computer Drafting", "Computer Aided Drafting (CAD) Lab", "English Language Communication Skills Lab-I", "C Programming Lab", "Human Values", "", ""],
        credits: [3, 4, 4, 2.5, 1.5, 2.5, 1.5, 0, 0, 0],
        hide: [8, 9]
      },
      'MECH': {
        names: ["Differential Equations and Multivariable Calculus", "English Language Communication Skills Lab - 1", "Engineering Physics", "Basic Electrical and Electronics Engineering", "Engineering Chemistry", "Workshop Practice", "Basic Electrical & Electronics Engineering Lab", "Engineering Physics & Chemistry Lab", ""],
        credits: [4, 2.5, 4, 4, 3, 1.5, 1.5, 1.5, 0, 0],
        hide: [9]
      }
    },
    'Sem - 2': {
      'CSE': {
        names: ["Discrete Mathematics", "Engineering Physics", "Managerial Economics and Finance Analysis", "Object Oriented Programming through Java", "Data Structures", "Engineering Physics Lab", "Object Oriented Programming through Java Lab", "Data Structures Lab", ""],
        credits: [4, 4, 3, 4, 3, 1.5, 1.5, 1.5, 0, 0],
        hide: [9]
      },
      'ECE': {
        names: ["Mathematical Methods", "Object Oriented Programming", "Object Oriented Programming Laboratory", "Computational Lab", "English-Language Communication Skills Lab-1", "Electronic Devices and Circuits", "Electronic Devices and Circuits Lab", "Network Theory", "Signals and Systems", ""],
        credits: [4, 2, 1.5, 1.5, 2.5, 4, 1.5, 4, 4, 0],
        hide: [9]
      },
      'EEE': {
        names: ["Linear Algebra & Numerical Methods", "Digital Logic Design", "Digital Logic Design Lab", "Computational Lab", "English Language communication skills lab 1", "Electronic Devices and Circuits", "Electronic Devices and Circuits Lab", "Network Theory", "Introduction to AI"],
        credits: [4, 4, 1.5, 1.5, 2.5, 4, 1.5, 4, 1, 0]
      },
      'CIVIL': {
        names: ["Advanced Programming Course", "Linear Algebra and Numerical Methods", "Basic Electrical and Electronics Engineering", "Engineering Mechanics", "Engineering Geology", "Advanced Programming Lab", "Workshop", "Environmental Science", "", ""],
        credits: [3, 4, 3, 4, 3, 1.5, 1.5, 0, 0, 0],
        hide: [8, 9]
      },
      'MECH': {
        names: ["Mathematical Methods", "Engineering Mechanics", "Material Science & Metallurgy", "Programming and Data Structures", "Engineering Graphics and Computer Drafting", "Programming and Data Structures Lab", "Material Science and Metallurgy Lab", "", ""],
        credits: [4, 4, 3, 3, 2.5, 1.5, 1.5, 0, 0, 0],
        hide: [8, 9]
      }
    }
  },
  'E2': {
    'Sem - 1': {
      'CSE': {
        names: ["Probability and Statistics", "Digital Logic Design", "Design & Analysis of Algorithms", "Database Management Systems", "Formal Languages & Automata Theory", "Design & Analysis of Algorithms Lab", "Digital Logic Design Lab", "Database Management Systems Lab", ""],
        credits: [4, 3, 4, 3, 3, 1.5, 1.5, 1.5, 0, 0],
        hide: [9]
      },
      'ECE': {
        names: ["Probability & Random Variables", "Internet of Things Lab", "Analog Electronic Circuits", "Analog Electronic Circuits Lab", "Digital Logic Design", "Digital Logic Design Lab", "Digital Signal Processing", "Digital Signal Processing Lab", "Control Systems", ""],
        credits: [3, 1.5, 4, 1.5, 4, 1.5, 4, 1.5, 3, 0],
        hide: [9]
      },
      'EEE': {
        names: ["Probability & Random Variables", "Internet of Things Lab", "Analog Electronic Circuits", "Analog Electronic Circuits Lab", "Object Oriented Programming", "Object Oriented Programming Lab", "Signals & Systems", "Electrical Machines", "Electrical Machines Lab"],
        credits: [3, 1, 4, 1.5, 3, 1, 4, 4, 1.5, 0]
      },
      'CIVIL': {
        names: ["Management Economics and Financial Analysis", "Building Materials and Construction", "Concrete Technology", "Mechanics of Fluids", "Mechanics of Materials", "Surveying", "Mechanics of Materials Lab", "Surveying Lab", "Indian Constitution", ""],
        credits: [3, 3, 3, 3, 4, 4, 1.5, 1.5, 0, 0],
        hide: [9]
      },
      'MECH': {
        names: ["Transform Calculus", "Kinematics of Machinery", "Thermodynamics", "Mechanics of Solids", "Manufacturing Processes", "Mechanics of Solids Lab", "Computer Aided Machine Drawing", "", ""],
        credits: [4, 4, 4, 4, 3, 1.5, 1.5, 0, 0, 0],
        hide: [8, 9]
      }
    },
    'Sem - 2': {
      'CSE': {
        names: ["Introduction to Operation Research", "Computer Organization & Architecture", "Data Science with Python", "Web Technologies", "Compiler Design", "Computer Organization & Architecture Lab", "Data Science with Python Lab", "Web Technologies Lab", ""],
        credits: [3, 3, 3, 3, 3, 1.5, 1.5, 1.5, 0, 0],
        hide: [9]
      },
      'ECE': {
        names: ["Robotics Laboratory", "Communication Systems-1", "Communication Systems-1 Lab", "Digital System Design", "Digital System Design Lab", "Linear Integrated Circuits", "Linear Integrated Circuits Lab", "Electromagnetic Waves & Guided Media", "Foundations to Artificial Intelligence", ""],
        credits: [2.5, 4, 1.5, 3, 1.5, 4, 1.5, 4, 1, 0],
        hide: [9]
      },
      'EEE': {
        names: ["Robotics Laboratory", "Power Systems-I", "Machine Learning", "Control Systems", "Control Systems Lab", "Linear Integrated Circuits", "Linear Integrated Circuits Lab", "Power Electronics", "Power Electronics Lab"],
        credits: [1, 4, 3, 4, 1.5, 4, 1.5, 4, 1.5, 0]
      },
      'CIVIL': {
        names: ["Hydraulics Engineering", "Environmental Engineering-I", "Geo-Technical Engineering-I", "Structural Analysis", "Water Resources Engineering", "Introduction to Probability and Statistics", "Hydraulics Engineering Lab", "Geotechnical Engineering Lab", "", ""],
        credits: [3, 3, 4, 4, 3, 3, 1.5, 1.5, 0, 0],
        hide: [8, 9]
      },
      'MECH': {
        names: ["Design of Machine Elements", "Dynamics of Machinery", "Fluid Mechanics & Hydraulic Machinery", "Metal Cutting and Machine Tools", "Probability and Statistics", "Metal cutting and Machine Tools Lab", "Fluid Mechanics & Hydraulic Machinery Lab", "", ""],
        credits: [4, 4, 4, 4, 3, 1.5, 1.5, 0, 0, 0],
        hide: [8, 9]
      }
    }
  },
  'E3': {
    'Sem - 1': {
      'CSE': {
        names: ["Operating System", "Computer Networks", "Software Engineering", "Cloud Computing / Other Choosen", "Artificial Intelligence & Search methods", "Operating System Lab", "Computer Networks Lab", "Software Engineering Lab", "English-Language communication Skills Lab- II"],
        credits: [3, 3, 3, 3, 3, 1.5, 1.5, 1.5, 1.5, 0]
      },
      'ECE': {
        names: ["Computer Networks", "Computer Organization & Design based on RISC V", "English-Language Communication Skills Lab-2", "Communication Systems-2", "Communication Systems-2 Lab", "Microprocessors Lab", "Radio Frequency & Microwave Engg. Lab", "Mini-Project-I (Socially Relevant Project)", "Product Design & Innovation Lab", "RF & Microwave Engineering"],
        credits: [3, 3, 1.5, 4, 1.5, 1.5, 1.5, 1, 1, 2],
        hide: []
      },
      'EEE': {
        names: ["Digital Signal Processing", "Power Systems-II", "Power Systems Lab", "English Language Communication Skills Lab-2", "Electrical Vehicles", "Electrical Vehicles Lab", "Embedded Systems", "Embedded Systems Lab", "Mini-Project-I (Socially Relevant Project)", "Product Design & Innovation Lab"],
        credits: [3, 4, 1.5, 1.5, 3, 1.5, 3, 1.5, 1, 1],
        show: [10]
      },
      'CIVIL': {
        names: ["Advanced Structural Analysis", "Design of Reinforced Concrete Structures", "Environmental Engineering-II", "Geo-Technical Engineering-II", "English Language Communication Skills Lab-II", "Environmental Engineering Lab", "Concrete Technology Lab", "Computer Applications in Civil Engineering Lab", "Aptitude & Reasoning", ""],
        credits: [4, 4, 3, 3, 1.5, 1.5, 1.5, 1.5, 0, 0],
        hide: [9]
      },
      'MECH': {
        names: ["Heat Transfer", "Robotics & Automation", "Applied Thermodynamics", "Metrology and Mechanical Measurements", "Metrology and Mechanical Measurements Lab", "Heat Transfer Lab", "Applied Thermodynamics Lab", "English Language Communication Skills Lab-II", ""],
        credits: [4, 3, 4, 3, 1.5, 1.5, 1.5, 1.5, 0, 0],
        hide: [9]
      }
    },
    'Sem - 2': {
      'CSE': {
        names: ["Cryptography and Networks Security", "Artificial Intelligence", "Elective II", "Elective III", "Open Elective-I", "English-Language communication Skills Lab-I -III", "Mini Project", "", "Summer Internship"],
        credits: [4, 4, 3, 3, 3, 1.5, 3, 0, 3, 0],
        hide: [8]
      },
      'ECE': {
        names: ["English-Language Communication Skills Lab-3", "Indian Constitution", "Elective-1", "Elective-2", "Open Elective-1", "Open Elective-2", "Mini Project-II", "Career Development Course", "", ""],
        credits: [1.5, 0, 3, 3, 3, 3, 1.5, 0, 0, 0],
        hide: [8, 9]
      },
      'EEE': {
        names: ["English Language Communication skills lab-3", "Elective-1", "Elective-2", "Open Elective-1", "Open Elective-2", "Mini Project-II", "", "", ""],
        credits: [1.5, 3, 3, 3, 3, 1, 0, 0, 0, 0],
        hide: [7, 8, 9]
      },
      'CIVIL': {
        names: ["Building Planning and Drawing", "Design of Steel Structures", "Transportation Engineering-I", "Estimation and Costing", "Professional Elective Course-I", "English Language Communication Skills Lab-III", "Transportation Engineering Lab", "Personality and Professional Development Skills", "Summer Internship", ""],
        credits: [2.5, 4, 3, 3, 3, 1.5, 1.5, 1.5, 3, 0],
        hide: [9]
      },
      'MECH': {
        names: ["Operations Research", "Finite Element Method", "Managerial Economics and Financial Analysis", "Program Elective Course-1", "Program Elective Course-2", "Computer Aided Modeling and Simulation Lab", "English Language Communication Skills Lab-III", "", ""],
        credits: [4, 4, 3, 3, 3, 1.5, 1.5, 0, 0, 0],
        hide: [8, 9]
      }
    }
  },
  'E4': {
    'Sem - 1': {
      'CSE': {
        names: ["Intellectual Property Rights", "Introduction To Internet Of Things", "The Joy Of Computing Using Python", "Project-1", "Summer Internship", "", "", "", ""],
        credits: [3, 3, 3, 6, 3, 0, 0, 0, 0, 0],
        hide: [6, 7, 8, 9]
      },
      'ECE': {
        names: ["Environmental Science", "Intellectual Property Rights", "Electronic Systems Design: Hands-on Circuits and PCB Design with CAD software", "Introduction to Industry 4.0 and Industrial Internet of Things", "Project-1", "Summer Internship Project", "", "", "", ""],
        credits: [0, 3, 3, 3, 4, 3, 0, 0, 0, 0],
        hide: [7, 8, 9]
      },
      'EEE': {
        names: ["Environmental Science", "Intellectual Property Rights", "Electronic Systems Design: Hands-on Circuits and PCB Design with CAD software", "Power Electronics with Wide Band Gap Devices", "Project-1", "Summer Internship Project", "", "", "", ""],
        credits: [0, 3, 3, 3, 4, 3, 0, 0, 0, 0],
        hide: [7, 8, 9]
      },
      'CIVIL': {
        names: ["Professional Elective Course-2/MOOC-1", "Professional Elective Course-3", "Professional Elective Course-4", "Open Elective Course-1", "Project-1", "Seminar", "", "", "", ""],
        credits: [3, 3, 3, 3, 4, 0, 0, 0, 0, 0],
        hide: [6, 7, 8, 9]
      },
      'MECH': {
        names: ["Industrial Safety Engineering", "Metal Additive Manufacturing", "Rapid Manufacturing", "Project", "Summer Internship Project", "", "", "", ""],
        credits: [3, 3, 3, 4, 6, 0, 0, 0, 0, 0],
        hide: []
      }
    },
    'Sem - 2': {
      'CSE': {
names: ["Elective-VI","Open Elective-III","Open Elective-IV","Project-II","Community Service"],
credits: [3,3,3,6,2,0,0,0,0],        
        hide: [6, 7, 8, 9]
      },
      'ECE': {
        names: ["Community Service", "Elective-5", "Open Elective-4", "Project-II & Dissertation", "", "", "", "", "", ""],
        credits: [2, 3, 3, 6, 0, 0, 0, 0, 0, 0],
        hide: [5, 6, 7, 8, 9]
      },
      'EEE': {
        names: ["Community Service", "Elective-5", "Open Elective-4", "Project-II & Dissertation", "", "", "", "", ""],
        credits: [2, 3, 3, 6, 0, 0, 0, 0, 0, 0],
        hide: [5, 6, 7, 8, 9]
      },
      'CIVIL': {
        names: ["Professional Elective Course-5", "Open Elective Course-3/MOOC-2", "Open Elective Course-4", "Project-2", "Community Services", "", "", "", "", ""],
        credits: [3, 3, 3, 5, 2, 0, 0, 0, 0, 0],
        hide: [5, 6, 7, 8, 9]
      },
      'MECH': {
        names: ["Program Elective Course-4", "Open Elective Course-3", "Open Elective Course-4", "Community Service", "Project", "", "", "", ""],
        credits: [3, 3, 3, 2, 6, 0, 0, 0, 0, 0],
        hide: [6, 7, 8, 9]
      }
    }
  }
};


// Only redirect if on a non-canonical production domain (e.g., github pages)
// and not on localhost
if (window.location.hostname === "sreecharan-desu.github.io") {
    window.location.replace("https://gradelite.sreecharandesu.in");
}

window.scrollTo(0, 0);

function generateEffect() {
    if (typeof confetti !== "function") return;
    const mobile = window.matchMedia("(max-width: 600px)").matches;
    const duration = mobile ? 1800 : 3000;
    const perSide = mobile ? 3 : 10;
    const every = mobile ? 3 : 1;
    const opts = mobile ? { spread: 60, startVelocity: 35, scalar: 0.8, ticks: 120 } : { spread: 100 };
    const end = Date.now() + duration;
    let n = 0;
    (function frame() {
        if (n++ % every === 0) {
            confetti({ ...opts, particleCount: perSide, angle: 60, origin: { x: 0 } });
            confetti({ ...opts, particleCount: perSide, angle: 120, origin: { x: 1 } });
        }
        if (Date.now() < end) requestAnimationFrame(frame);
    }());
}

const subjects = [];
for (let i = 1; i <= 10; i++) subjects.push(document.getElementById(`Subject${i}`));

function validate() {
    document.getElementById("h2").style.display = document.getElementById("subjects").style.display = "block";
    document.getElementById("h2").style.opacity = document.getElementById("subjects").style.opacity = 1;
    document.getElementById("h2").style.transition = document.getElementById("subjects").style.transition = "0.4s ease-in-out";

    // Reset: hide all subject rows initially
    for (let i = 1; i <= 10; i++) {
        document.getElementById(i).style.display = "none";
    }

    const branch = document.getElementById("branch").value,
          year   = document.getElementById("year").value,
          sem    = document.getElementById("sem").value;

    document.getElementById("h2").innerHTML = `${branch} · ${year} · ${sem.replace(" - ", " ")}`;

    const data = subjectsData?.[year]?.[sem]?.[branch];

    if (data) {
        // Fill subjects dynamically
        subjects.forEach((sub, i) => {
            if (data.names[i]) {
                sub.innerHTML = data.names[i];
                document.getElementById(i + 1).style.display = ""; // show this row
            } else {
                sub.innerHTML = "";
            }
        });

        // Assign credits
        data.credits.forEach((cred, i) => window[`subject${i + 1}_credits`] = cred);

        // Apply hide/show overrides
        if (data.hide) data.hide.forEach(i => document.getElementById(i).style.display = "none");
        if (data.show) data.show.forEach(i => document.getElementById(i).style.display = "");

        document.getElementById("subjects").scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
        alert("Please Enter a Valid Input");
        document.getElementById("h2").style.display = document.getElementById("subjects").style.display = "none";
        document.getElementById("h2").style.opacity = document.getElementById("subjects").style.opacity = 0;
        location.href = "/";
    }
}

let currentGpa = 0;

function calc_gpa() {
    let Total_Credits_Obtained = 0, Total_credits = 0;

    for (let i = 1; i <= 10; i++) {
        // Skip hidden subjects
        if (document.getElementById(i).style.display === "none") continue;

        const grade = parseFloat(document.getElementById(`subject${i}`).value) || 0;
        const credit = window[`subject${i}_credits`] || 0;

        Total_Credits_Obtained += grade * credit;
        Total_credits += credit;
    }

    const Gpa = Total_Credits_Obtained / Total_credits;
    
    if (Gpa >= 9) generateEffect();
    document.getElementById("result").innerHTML =
    document.getElementById("mobile-result").innerHTML = `<span class="result-label">SGPA</span><span class="result-value">${Gpa.toFixed(2)}</span>`;

    // Generate Breakdown Table
    let tableHTML = `
        <table class="breakdown-table">
            <thead>
                <tr>
                    <th>Subject</th>
                    <th>Grade</th>
                    <th>Credits</th>
                    <th>Points</th>
                </tr>
            </thead>
            <tbody>
    `;

    for (let i = 1; i <= 10; i++) {
        if (document.getElementById(i).style.display === "none") continue;

        const subName = document.getElementById(`Subject${i}`).innerHTML.replace('# ', '');
        const gradeVal = parseFloat(document.getElementById(`subject${i}`).value) || 0;
        const credit = window[`subject${i}_credits`] || 0;
        const points = gradeVal * credit;
        
        let gradeLetter = "-";
        if (gradeVal === 10) gradeLetter = "Ex";
        else if (gradeVal === 9) gradeLetter = "A";
        else if (gradeVal === 8) gradeLetter = "B";
        else if (gradeVal === 7) gradeLetter = "C";
        else if (gradeVal === 6) gradeLetter = "D";
        else if (gradeVal === 5) gradeLetter = "E";
        else gradeLetter = "F";

        tableHTML += `
            <tr>
                <td class="name">${subName}</td>
                <td>${gradeLetter} (${gradeVal})</td>
                <td>${credit}</td>
                <td>${points.toFixed(1)}</td>
            </tr>
        `;
    }

    tableHTML += `
            <tr class="total-row">
                <td colspan="2" style="text-align: right;">Total</td>
                <td>${Total_credits}</td>
                <td>${Total_Credits_Obtained.toFixed(1)}</td>
            </tr>
            </tbody>
        </table>
        
        <div class="formula">
            <span>SGPA</span><span class="eq">=</span>
            <span class="frac"><span>Total points</span><span>Total credits</span></span><span class="eq">=</span>
            <span class="frac"><span>${Total_Credits_Obtained.toFixed(1)}</span><span>${Total_credits}</span></span><span class="eq">=</span>
            <strong>${Gpa.toFixed(2)}</strong>
        </div>
    `;

    document.getElementById("breakdown-table-wrapper").innerHTML = tableHTML;
    document.getElementById("breakdown-container").style.display = "block";


    // Silent submission
    const branch = document.getElementById("branch").value;
    const year = document.getElementById("year").value;
    const sem = document.getElementById("sem").value;
    
    // Use an IIFE or separate async call to not block UI
    (async () => {
        try {
            await fetch('/api/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ branch, year, sem, gpa: Gpa })
            });
        } catch (e) {
            console.error("Silent submit failed", e);
        }
    })();
}







// Visitor counter (self-hosted, /api/visits)
(async function trackVisit() {
    const el = document.getElementById("visits");
    if (!el) return;
    let newVisitor = false, counted = false;
    try {
        newVisitor = !localStorage.getItem("gl_visitor");
        counted = !!sessionStorage.getItem("gl_counted");
    } catch (e) {}
    try {
        const res = counted
            ? await fetch("/api/visits")
            : await fetch("/api/visits", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ newVisitor })
            });
        if (!res.ok) return;
        const { visitors } = await res.json();
        try {
            localStorage.setItem("gl_visitor", "1");
            sessionStorage.setItem("gl_counted", "1");
        } catch (e) {}
        if (typeof visitors === "number" && visitors > 0) {
            el.innerHTML = `${visitors.toLocaleString("en-IN")} visitors`;
            el.hidden = false;
        }
    } catch (e) {
        console.error("Visit counter failed", e);
    }
})();
