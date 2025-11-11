### Q1. Write SQL queries to create a table MenuItems with the following:
- item_id INT (Primary Key)
- item_name VARCHAR(50) (Unique)
- price INT (Not Null)
- category VARCHAR(30)

```sql
CREATE TABLE MenuItems
(
    item_id INT PRIMARY KEY,
    item_name VARCHAR(50) UNIQUE NOT NULL,
    price INT NOT NULL,
    category VARCHAR(30)
);
```


### Q2. Write Sql queries for the following operations on MenuItems table.
Inseert three menu items into the table.
Update the price of any item.
Delete one item using item_id.
Find the average price of all items.
Find the sum of all prices.


```sql
INSERT INTO MenuItems VALUES
(41,'Burger', 49, 'Fast Food'),
(42,'Pizza', 78, 'Fast Food'),
(43,'Cherry Pie', 65, 'Deserts');

Update MenuItems set price = 50 where item_id=41;
DELETE FROM MenuItems WHERE item_id=43;
SELECT AVG(price) AS AveragePrice FROM MenuItems;
SELECT SUM(price) AS TotalPrice FROM MenuItems;
FROM MenuItems;
```