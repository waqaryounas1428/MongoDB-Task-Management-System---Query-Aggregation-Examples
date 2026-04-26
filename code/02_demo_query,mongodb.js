use("tasksmgt38")

// *** Comparision Operators ***
//$eq       equals to
//$ne       not equals to
//$gt       greater then
//$gte       greater then equals to
//$lt       less then
//$lte       less then

// db.categories.find(
//     { Name :  { $eq: "learning" }  }
// )


// db.categories.find(
//     { Name :  { $ne: "learning" }  }
// )

// db.categories.find(
//     { Rank :  { $gt: 5  }  }
// )


// *** Logical Operators ***
// $and
// $or

// db.categories.find(
//     {
//         $and: [
//             { Rank : { $gte: 2 } },
//             { Rank : { $lte: 4 } }
//         ]
//     }
// )

// db.categories.find(
//     {
//         $or: [
//             { Rank : { $lt: 2 } },
//             { Rank : { $gt: 4 } }
//         ]
//     }
// )

// db.categories.find()
//     .projection( { _id : 0, Name : 1 , Rank : 1 } )
//     .sort( { Rank : 1 } )
    // .skip(1*3)
    // .limit(3)
    
    
        
    


