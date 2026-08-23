// ====================
// MongoDB Assignment
// Collection: students
// ====================


// Task 1: Insert Queries

// 1. Insert one student
db.students.insertOne({
    name: "Rahim",
    age: 22,
    department: "CSE",
    cgpa: 3.75
});

// 2. Insert multiple students
db.students.insertMany([
    {
        name: "Karim",
        age: 21,
        department: "EEE",
        cgpa: 3.60
    },
    {
        name: "Sumit",
        age: 23,
        department: "CSE",
        cgpa: 3.85
    },
    {
        name: "Nadia",
        age: 20,
        department: "BBA",
        cgpa: 3.40
    },
    {
        name: "Sadia",
        age: 22,
        department: "CSE",
        cgpa: 3.50
    }
]);


// ====================
// Task 2: Find Queries
// ====================

// 1. Show all students
db.students.find();

// 2. Find one student by name
db.students.findOne({
    name: "Rahim"
});

// 3. Show only name and department
db.students.find(
    {},
    {
        _id: 0,
        name: 1,
        department: 1
    }
);


// ====================
// Task 3: Filter Queries
// ====================

// 1. Age greater than 20
db.students.find({
    age: { $gt: 20 }
});

// 2. Department is CSE
db.students.find({
    department: "CSE"
});

// 3. CGPA greater than or equal to 3.50
db.students.find({
    cgpa: { $gte: 3.50 }
});


// ====================
// Task 4: Sort & Limit
// ====================

// 1. Sort by CGPA - highest first
db.students.find().sort({
    cgpa: -1
});

// 2. Show first 3 students
db.students.find().limit(3);


// ====================
// Task 5: Update Queries
// ====================

// 1. Update department
db.students.updateOne(
    { name: "Karim" },
    { $set: { department: "CSE" } }
);

// 2. Increase CGPA
db.students.updateOne(
    { name: "Nadia" },
    { $inc: { cgpa: 0.10 } }
);


// ====================
// Task 6: Delete Queries
// ====================

// Delete one student
db.students.deleteOne({
    name: "Sadia"
});


// ====================
// Task 7: Practice Commands
// ====================

// 1. Count total students
db.students.countDocuments();

// 2. Show unique departments
db.students.distinct("department");