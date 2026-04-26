use("tasksmgt38")


db.tasks.aggregate([
    {
        $match: {

        }
    }
    , {
        $lookup: {
            from: "categories",
            localField: "CategoryId",
            foreignField: "_id",
            as: "Category"
        }
    }
    , {
        $lookup: {
            from: "priorities",
            localField: "PriorityId",
            foreignField: "_id",
            as: "Priority"
        }
    }
    , {
        $lookup: {
            from: "statuses",
            localField: "StatusId",
            foreignField: "_id",
            as: "Status"
        }
    }
    ,{
        $project: {
          Tags : 0,
          Description : 0,
          CategoryId : 0,
          StatusId: 0,
          PriorityId: 0,
          "Category._id" : 0,
          "Status._id" : 0,
          "Priority._id" : 0
        }
    }
])








