# MongoDB Task Management System - Query & Aggregation Examples

MongoDB learning project with CRUD operations, query operators, and advanced aggregation pipelines for a task management system. Includes examples of joins, grouping, and relational queries.

## 📋 Overview

This project demonstrates MongoDB fundamentals through practical examples of a task management system. It covers everything from basic CRUD operations to complex aggregation pipelines with relational queries.

## 🗂️ Project Structure

```
code/
├── 01_demo_basics.mongodb.js          # Basic insert and find operations
├── 02_demo_query.mongodb.js           # Query operators (comparison & logical)
├── 03_demo_aggregate.mongodb.js       # Aggregation pipeline basics
├── 04_demo_cud.mongodb.js             # Create, Update, Delete operations
├── 05_demo_aggregate.mongodb.js       # Aggregation with joins ($lookup)
└── 06_demo_aggregate.mongodb.js       # Aggregation with grouping ($group)

notes/
└── mongodb_intro.txt                  # MongoDB introduction notes
```

## 📚 Collections

- **categories**: Task categories with rank and metadata
- **priorities**: Priority levels (High, Normal, Low)
- **statuses**: Task statuses (pending, in progress, completed)
- **tasks**: Task documents with relationships to other collections

## 🔍 Key Concepts Covered

### CRUD Operations
- `insertOne()` - Insert single document
- `insertMany()` - Insert multiple documents
- `find()` / `findOne()` - Query documents
- `findOneAndUpdate()` - Update with options
- `deleteOne()` - Delete documents

### Query Operators
- **Comparison**: `$eq`, `$ne`, `$gt`, `$gte`, `$lt`, `$lte`
- **Logical**: `$and`, `$or`
- **Projection**: Select specific fields
- **Sorting & Pagination**: `sort()`, `skip()`, `limit()`

### Aggregation Pipeline
- `$match` - Filter documents
- `$lookup` - Join collections
- `$project` - Shape output documents
- `$group` - Group and aggregate data
- `$sort` - Sort results
- `$skip` / `$limit` - Pagination

## 🚀 Getting Started

1. Ensure MongoDB is running
2. Open MongoDB Compass or MongoDB Shell
3. Navigate to the `code/` directory
4. Execute the `.mongodb.js` files to run queries

## 💡 Example Queries

### Basic Find
```javascript
db.categories.find({ Rank: 99 })
```

### Comparison Operators
```javascript
db.categories.find({ Rank: { $gt: 5 } })
```

### Logical Operators
```javascript
db.categories.find({
    $and: [
        { Rank: { $gte: 2 } },
        { Rank: { $lte: 4 } }
    ]
})
```

### Aggregation with Joins
```javascript
db.tasks.aggregate([
    {
        $lookup: {
            from: "categories",
            localField: "CategoryId",
            foreignField: "_id",
            as: "Category"
        }
    }
])
```

### Grouping and Counting
```javascript
db.tasks.aggregate([
    {
        $group: {
            _id: "$Category.Name",
            Tasks: { $count: {} }
        }
    }
])
```

## 📖 Database

- **Database Name**: `tasksmgt38`
- **Type**: MongoDB

## 🎯 Use Cases

Perfect for:
- Learning MongoDB fundamentals
- Understanding aggregation pipelines
- Building task management applications
- Practicing relational queries in NoSQL

## 📝 Notes

- Most examples are commented out for safe exploration
- Uncomment queries to execute them
- Refer to `notes/mongodb_intro.txt` for additional learning resources

## 🔗 Resources

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Aggregation Pipeline Guide](https://docs.mongodb.com/manual/core/aggregation-pipeline/)
- [Query Operators Reference](https://docs.mongodb.com/manual/reference/operator/query/)

---

Happy learning! 🚀
