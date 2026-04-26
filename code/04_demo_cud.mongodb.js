use("tasksmgt38")

//insertOne
//insertMany

// db.categories.find()

// db.priorities.insertMany(
//     [
//         { Name : "High", icon :"high.png", color : "#ff0000" },
//         { Name : "Normal", icon :"normal.png", color : "#00ff00" },
//         { Name : "Low", icon :"low.png", color : "#0000ff" }
//     ]
// )
//  db.priorities.find()

// db.statuses.insertMany(
//     [
//         { Name : "pending", icon :"pending.png", color : "#ff0000" },
//         { Name : "in progress", icon :"progress.png", color : "#00ff00" },
//         { Name : "completed", icon :"completed.png", color : "#0000ff" }
//     ]
// )
// db.statuses.find()


// db.tasks.insertOne(
//     {
//         Title: "task2",
//         Description: "description of task2",
//         DueDate: new Date("2026-2-10"),
//         Progress: 0,
//         Tags: ["important", "2026"],
//         CategoryId: ObjectId('69eca93932abff3d0106b7f3'),
//         StatusId: ObjectId('69ecb35f2a4785eddc68040b'),
//         PriorityId: ObjectId('69ecb348054371271adeadc8')
//     }
// );

// db.tasks.insertMany([
//      {
//         Title: "task1",
//         Description: "description of task1",
//         DueDate: new Date("2026-2-5"),
//         Progress: 100,
//         Tags: ["new", "2026"],
//         CategoryId: ObjectId('69eca93932abff3d0106b7f5'),
//         StatusId: ObjectId('69ecb35f2a4785eddc68040d'),
//         PriorityId: ObjectId('69ecb348054371271adeadc7')
//     },
//     {
//         Title: "task5",
//         Description: "description of task5",
//         DueDate: new Date("2026-2-7"),
//         Progress: 20,
//         Tags: ["important", "2026"],
//         CategoryId: ObjectId('69eca93932abff3d0106b7f4'),
//         StatusId: ObjectId('69ecb35f2a4785eddc68040b'),
//         PriorityId: ObjectId('69ecb348054371271adeadc7')
//     },
//     {
//         Title: "task3",
//         Description: "description of task3",
//         DueDate: new Date("2026-2-5"),
//         Progress: 100,
//         Tags: ["new", "2026"],
//         CategoryId: ObjectId('69eca93932abff3d0106b7f5'),
//         StatusId: ObjectId('69ecb35f2a4785eddc68040d'),
//         PriorityId: ObjectId('69ecb348054371271adeadc7')
//     },
//     {
//         Title: "task4",
//         Description: "description of task4",
//         DueDate: new Date("2026-2-7"),
//         Progress: 20,
//         Tags: ["important", "2026"],
//         CategoryId: ObjectId('69eca93932abff3d0106b7f4'),
//         StatusId: ObjectId('69ecb35f2a4785eddc68040b'),
//         PriorityId: ObjectId('69ecb348054371271adeadc7')
//     }
// ])

// db.categories.findOneAndUpdate(
//     {
//         _id: ObjectId('69eca93932abff3d0106b7f6')
//     }, //query object to find docuement to update
//     { 
//         $set: { // update object - it will be stored in database
//             "Name": "updated-1",
//             "Image": "updated1.png",
//             "Description": "description of updated1 category",
//             "Rank": 11
//         }
//     },
//     { //update options
//         new: true,
//         upsert: false
//     }
// )




//db.tasks.find()

db.categories.deleteOne(
    {
        _id: ObjectId('69eca93932abff3d0106b7f6')
    }, //query object to find docuement to delete
)

db.categories.find()










