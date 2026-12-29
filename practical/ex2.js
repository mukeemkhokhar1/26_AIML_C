//Create a custom EventEmitter using the events module.
// Perform the following operations:
// 1. Create an event named studentPresent.
// 2. Accept student name, roll number, and subject as input.
// 3. When the event is triggered, display the student's attendance details.
// 4. Create another event named studentAbsent.
// 5. Display an appropriate absent notification.
// 6. Create a third event named attendanceSummary to display the total number of present and absent students.




const EventEmitter = require('events');
const readline = require('readline');

const event = new EventEmitter();

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let present = 0;
let absent = 0;
let leave = 0;

// 1. Student Present Event
event.on('studentPresent', (name, roll, subject) => {
    console.log("\nStudent Present!");
    console.log("Name:", name);
    console.log("Roll No:", roll);
    console.log("Subject:", subject);
    present++;
});

// 2. Student Absent Event
event.on('studentAbsent', (name, roll) => {
    console.log("\nStudent Absent!");
    console.log("Name:", name);
    console.log("Roll No:", roll);
    console.log("Notification: Student is not present.");
    absent++;
});

// 3. Student Leave Event
event.on('studentLeave', (name, roll) => {
    console.log("\nStudent is on Leave!");
    console.log("Name:", name);
    console.log("Roll No:", roll);
    leave++;
});

// 4. Attendance Summary Event
event.on('attendanceSummary', () => {
    console.log("\n===== Attendance Summary =====");
    console.log("Present:", present);
    console.log("Absent:", absent);
    console.log("On Leave:", leave);
    console.log("Total Students:", present + absent + leave);
});

// 5. Taking Student Input
function takeInput() {
    rl.question("\nEnter Student Name: ", (name) => {
        rl.question("Enter Roll Number: ", (roll) => {
            rl.question("Enter Subject: ", (subject) => {

                console.log("\n1. Present");
                console.log("2. Absent");
                console.log("3. Leave");

                rl.question("Select Attendance Status: ", (choice) => {

                    // 6. Trigger Events
                    if (choice === '1') {
                        event.emit('studentPresent', name, roll, subject);
                    }
                    else if (choice === '2') {
                        event.emit('studentAbsent', name, roll);
                    }
                    else if (choice === '3') {
                        event.emit('studentLeave', name, roll);
                    }
                    else {
                        console.log("Invalid Choice!");
                    }

                    rl.question("\nAdd another student? (yes/no): ", (ans) => {
                        if (ans.toLowerCase() === 'yes') {
                            takeInput();
                        } else {
                            event.emit('attendanceSummary');
                            rl.close();
                        }
                    });
                });
            });
        });
    });
}

takeInput();
