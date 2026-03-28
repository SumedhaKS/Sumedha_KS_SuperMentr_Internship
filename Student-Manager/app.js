const students = [];
const subjects = ['Math', 'Science', 'English', 'History', 'CS'];

function calculateAverage(marks) {
    const total = marks.reduce((sum, mark) => sum + mark, 0);
    return (total / marks.length).toFixed(1);
}

function getGrade(avg) {
    if (avg >= 85) return { grade: 'A', cls: 'grade-A' };
    if (avg >= 70) return { grade: 'B', cls: 'grade-B' };
    if (avg >= 55) return { grade: 'C', cls: 'grade-C' };
    return { grade: 'D', cls: 'grade-D' };
}

function addStudent() {
    const name = document.getElementById('studentName').value.trim();
    const markIds = ['mark1', 'mark2', 'mark3', 'mark4', 'mark5'];
    const markValues = markIds.map(id => document.getElementById(id).value);
    const errorMsg = document.getElementById('errorMsg');

    if (!name) {
        errorMsg.textContent = 'Please enter a student name.';
        return;
    }

    if (markValues.some(v => v === '')) {
        errorMsg.textContent = 'Please enter marks for all 5 subjects.';
        return;
    }

    const marks = markValues.map(Number);

    if (marks.some(m => isNaN(m) || m < 0 || m > 100)) {
        errorMsg.textContent = 'All marks must be numbers between 0 and 100.';
        return;
    }

    errorMsg.textContent = '';

    const student = {
        name,
        marks,
        average: calculateAverage(marks)
    };

    students.push(student);

    // Reset form
    document.getElementById('studentName').value = '';
    markIds.forEach(id => document.getElementById(id).value = '');

    renderAll();
}

function deleteStudent(index) {
    students.splice(index, 1);
    renderAll();
}

function renderAll() {
    renderStats();
    renderStudentList();
}

function renderStats() {
    const statsSection = document.getElementById('statsSection');

    if (students.length === 0) {
        statsSection.style.display = 'none';
        return;
    }

    statsSection.style.display = 'flex';

    const allAvgs = students.map(s => parseFloat(s.average));
    const classAvg = (allAvgs.reduce((a, b) => a + b, 0) / allAvgs.length).toFixed(1);
    const top = students.reduce((a, b) => parseFloat(a.average) > parseFloat(b.average) ? a : b);

    document.getElementById('totalStudents').textContent = students.length;
    document.getElementById('classAverage').textContent = classAvg;
    document.getElementById('topPerformer').textContent = top.name;
}

function renderStudentList() {
    const list = document.getElementById('studentList');

    if (students.length === 0) {
        list.innerHTML = '';
        return;
    }

    list.innerHTML = students.map((student, index) => {
        const { grade, cls } = getGrade(parseFloat(student.average));
        const badgesHTML = student.marks.map((m, i) =>
            `<span class="badge">${subjects[i]}: ${m}</span>`
        ).join('');

        return `
            <div class="student-card">
                <div>
                    <div class="student-name">${student.name}</div>
                    <div class="subject-marks">${badgesHTML}</div>
                </div>
                <div style="display:flex;align-items:center;">
                    <div class="avg-block">
                        <div class="avg-number ${cls}">${student.average}</div>
                        <div class="avg-grade">Grade ${grade}</div>
                    </div>
                    <button class="delete-btn" onclick="deleteStudent(${index})">Remove</button>
                </div>
            </div>
        `;
    }).join('');
}

// Seed sample data
students.push({ name: 'Alice Johnson', marks: [92, 88, 95, 78, 90], average: calculateAverage([92, 88, 95, 78, 90]) });
students.push({ name: 'Bob Smith', marks: [74, 68, 80, 72, 66], average: calculateAverage([74, 68, 80, 72, 66]) });
students.push({ name: 'Carol White', marks: [55, 60, 58, 62, 50], average: calculateAverage([55, 60, 58, 62, 50]) });
renderAll();
