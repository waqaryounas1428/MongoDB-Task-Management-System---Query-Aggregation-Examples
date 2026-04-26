use("tasksmgt38")


db.tasks.aggregate([
    {
        $lookup: {
            from: "categories",
            localField: "CategoryId",
            foreignField: "_id",
            as: "Category"
        }
    }
    ,{
        $group: {
          _id: "$Category.Name",
          "Tasks": {
            $count: {}
          }
        }
    }
])








