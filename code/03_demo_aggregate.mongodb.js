use("tasksmgt38")

db.categor.aggregate(
    [
        {
            $match: {
                _id : ObjectId('69eca93932abff3d0106b7f7')
            }
        }        
    ]
)



db.categories.aggregate(
    [
        {
            $match: {
                _id : ObjectId('69eca93932abff3d0106b7f7')
            }
        }        
        ,{
            $project: {
               _id : 1, 
               Name : 1,
               Rank : 1
            }
        }
        //,{
        //     $sort: {
        //         Rank: 1
        //     }
        // },
        // ,{
        //     $skip: 1*3
        // }
        // ,{
        //     $limit: 3
        // }
        
    ]
)






