// ============================================
// COLLEGE EVENT MANAGEMENT SYSTEM
// ============================================


// EVENT DATA

const events = [
    "Tech Fest 2026",
    "College Cultural Fest",
    "Annual Sports Meet",
    "AI & ML Workshop",
    "Code Challenge",
    "Career Guidance Seminar"
];


// GET PARTICIPANTS FROM LOCAL STORAGE

let participants =
    JSON.parse(localStorage.getItem("participants")) || [];


// ============================================
// PAGE LOAD
// ============================================

document.addEventListener("DOMContentLoaded", function () {

    displayParticipants();

    updateParticipantCount();

});


// ============================================
// SELECT EVENT
// ============================================

function selectEvent(eventName) {

    const eventSelect =
        document.getElementById("event");

    eventSelect.value = eventName;

    document.getElementById("register")
        .scrollIntoView({
            behavior: "smooth"
        });

}


// ============================================
// REGISTRATION FORM
// ============================================

document.getElementById("registrationForm")
    .addEventListener("submit", function (e) {

        e.preventDefault();


        // GET FORM VALUES

        const name =
            document.getElementById("studentName").value.trim();

        const registerNumber =
            document.getElementById("registerNumber").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const department =
            document.getElementById("department").value;

        const year =
            document.getElementById("year").value;

        const event =
            document.getElementById("event").value;


        // VALIDATION

        if (
            name === "" ||
            registerNumber === "" ||
            email === "" ||
            department === "" ||
            year === "" ||
            event === ""
        ) {

            alert("Please fill all the fields.");

            return;

        }


        // CHECK DUPLICATE REGISTRATION

        const duplicate =
            participants.some(function (participant) {

                return (
                    participant.registerNumber
                        .toLowerCase() ===
                    registerNumber.toLowerCase()
                    &&
                    participant.event === event
                );

            });


        if (duplicate) {

            alert(
                "You are already registered for this event!"
            );

            return;

        }


        // CREATE PARTICIPANT OBJECT

        const participant = {

            id: Date.now(),

            name: name,

            registerNumber: registerNumber,

            email: email,

            department: department,

            year: year,

            event: event

        };


        // ADD PARTICIPANT

        participants.push(participant);


        // SAVE TO LOCAL STORAGE

        localStorage.setItem(
            "participants",
            JSON.stringify(participants)
        );


        // SUCCESS MESSAGE

        alert(
            "Registration successful! 🎉\n\n" +
            "Welcome " + name + "!"
        );


        // RESET FORM

        document.getElementById("registrationForm")
            .reset();


        // UPDATE PARTICIPANTS

        displayParticipants();

        updateParticipantCount();


        // SCROLL TO PARTICIPANTS

        setTimeout(function () {

            document.getElementById("participants")
                .scrollIntoView({
                    behavior: "smooth"
                });

        }, 300);

    });


// ============================================
// DISPLAY PARTICIPANTS
// ============================================

function displayParticipants() {

    const table =
        document.getElementById("participantTable");

    const search =
        document.getElementById("searchParticipant")
            ?.value
            .toLowerCase()
            .trim();


    table.innerHTML = "";


    const filteredParticipants =
        participants.filter(function (participant) {

            return (
                participant.name
                    .toLowerCase()
                    .includes(search || "")
                ||
                participant.registerNumber
                    .toLowerCase()
                    .includes(search || "")
                ||
                participant.event
                    .toLowerCase()
                    .includes(search || "")
                ||
                participant.department
                    .toLowerCase()
                    .includes(search || "")
            );

        });


    // NO PARTICIPANTS

    if (filteredParticipants.length === 0) {

        const row =
            document.createElement("tr");

        row.innerHTML = `
            <td colspan="7"
                style="text-align:center; padding:30px;">
                No participants found.
            </td>
        `;

        table.appendChild(row);

        return;

    }


    // DISPLAY DATA

    filteredParticipants.forEach(function (
        participant,
        index
    ) {

        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>${index + 1}</td>

            <td>
                <strong>${participant.name}</strong>
            </td>

            <td>
                ${participant.registerNumber}
            </td>

            <td>
                ${participant.department}
            </td>

            <td>
                ${participant.year}
            </td>

            <td>
                ${participant.event}
            </td>

            <td>

                <button
                    class="delete-btn"
                    onclick="deleteParticipant(${participant.id})">
                    Delete
                </button>

            </td>

        `;


        table.appendChild(row);

    });

}


// ============================================
// DELETE PARTICIPANT
// ============================================

function deleteParticipant(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this registration?"
        );


    if (!confirmDelete) {
        return;
    }


    participants =
        participants.filter(function (participant) {

            return participant.id !== id;

        });


    localStorage.setItem(
        "participants",
        JSON.stringify(participants)
    );


    displayParticipants();

    updateParticipantCount();

}


// ============================================
// UPDATE PARTICIPANT COUNT
// ============================================

function updateParticipantCount() {

    const count =
        document.getElementById("participantCount");


    if (count) {

        count.innerText =
            participants.length;

    }

}


// ============================================
// CLEAR ALL DATA
// ============================================

// You can use this function from the browser console
// if you want to remove all registrations.

function clearAllParticipants() {

    const confirmation =
        confirm(
            "Delete all participant registrations?"
        );


    if (!confirmation) {
        return;
    }


    participants = [];


    localStorage.removeItem(
        "participants"
    );


    displayParticipants();

    updateParticipantCount();

}


// ============================================
// CONSOLE MESSAGE
// ============================================

console.log(
    "🎓 CampusConnect Event Management System Loaded!"
);