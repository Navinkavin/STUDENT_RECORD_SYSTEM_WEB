// Get the operation dropdown
const operation = document.getElementById("operation");

// Get the input fields section
const inputFields = document.getElementById("inputFields");

// Display input fields based on selected operation
operation.addEventListener("change", function () {

    const choice = operation.value;

    // Clear previous input fields
    inputFields.innerHTML = "";

    // Add Student
    if (choice === "1") {

        inputFields.innerHTML = `
            <h3>Add Student Details</h3>

            <label>Enter Student Name:</label>
            <input type="text" id="studentName" placeholder="Student Name">

            <label>Enter Student Marks:</label>
            <input type="number" id="studentMarks" placeholder="Student Marks">
        `;
    }

    // View Students
    else if (choice === "2") {

        inputFields.innerHTML = `
            <p>No additional inputs required.</p>
        `;
    }

    // Search Student
    else if (choice === "3") {

        inputFields.innerHTML = `
            <h3>Search Student Details</h3>

            <label>Enter Roll Number:</label>
            <input type="text" id="rollNumber" placeholder="Roll Number">
        `;
    }

    // Update Student
    else if (choice === "4") {

        inputFields.innerHTML = `
            <h3>Update Student Details</h3>

            <label>Enter Roll Number:</label>
            <input type="text" id="rollNumber" placeholder="Roll Number">
        `;
    }

    // Delete Student
    else if (choice === "5") {

        inputFields.innerHTML = `
            <h3>Delete Student Details</h3>

            <label>Enter Roll Number:</label>
            <input type="text" id="rollNumber" placeholder="Roll Number">

            <label>Confirm Delete:</label>
            <select id="confirmDelete">
                <option value="No">No</option>
                <option value="Yes">Yes</option>
            </select>
        `;
    }

    // Calculate Average
    else if (choice === "6") {

        inputFields.innerHTML = `
            <p>No additional inputs required.</p>
        `;
    }

    // Reports
    else if (choice === "7") {

        inputFields.innerHTML = `
            <h3>Student Reports</h3>

            <label>Select Report:</label>

            <select id="reportChoice">
                <option value="">-- Select Report --</option>
                <option value="1">Student Joining and Leaving History</option>
                <option value="2">Students Starting With a Letter</option>
                <option value="3">Back to Main Menu</option>
            </select>

            <div id="letterField"></div>
        `;

        // Show starting letter only for report 2
        document.getElementById("reportChoice")
            .addEventListener("change", function () {

                const letterField =
                    document.getElementById("letterField");

                if (this.value === "2") {

                    letterField.innerHTML = `
                        <label>Enter Starting Letter:</label>
                        <input type="text" id="startingLetter"
                               placeholder="Starting Letter"
                               maxlength="1">
                    `;
                }

                else {
                    letterField.innerHTML = "";
                }
            });
    }

    // Exit
    else if (choice === "8") {

        inputFields.innerHTML = `
            <p>Thank you for using Student Record System!</p>
        `;
    }

});
