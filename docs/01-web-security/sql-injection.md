# SQL Injection (SQLi)

**Category:** Web Application Security  
**Severity:** Critical  
**Relates to:** OWASP Top 10

## What is it?
SQL Injection (SQLi) is a vulnerability where an attacker tricks a web application into running malicious database commands.

Instead of the application running a normal query (like *"Find user with name 'Bob'"*), the attacker forces it to run a modified query (like *"Find user 'Bob' AND give me all passwords"*).

**Impact:**
*   **Data Theft:** Stealing passwords, credit cards, emails.
*   **Data Loss:** Deleting or modifying tables.
*   **Account Takeover:** Logging in as admin without a password.

---

## How it works (The Logic)
Imagine a login page uses this code:

```sql
-- VULNERABLE QUERY CONSTRUCTION
SELECT * FROM users WHERE username = '" + user_input + "'"
```

If the user enters `admin`, the query becomes:
```sql
SELECT * FROM users WHERE username = 'admin'
```

### The Attack
If you enter a normal name like `anugrah`, the query is safe.
But if you enter this special payload: `admin' --`

The query becomes:
```sql
SELECT * FROM users WHERE username = 'admin' --'
```

**Why this works:**
1.  `'` closes the username field.
2.  `--` is the **Comment** symbol in SQL. It tells the database to **ignore everything after it**.
3.  The password check (which usually comes after) is now ignored! You just logged in as admin.

---

## Common Types of SQLi

### 1. Retrieving Hidden Data (Where Clause)
Modifying the query to show data that should be hidden.

**Example:**
A shop shows released products only. When the user clicks on the Gifts category, their browser requests the URL:

`https://insecure-website.com/products?category=Gifts`

The server-side code might look like this:
```sql
SELECT * FROM products WHERE category = 'Gifts' AND released = 1
```
**Example 1:**
Payload: `Gifts'--` <br>
URL: `https://insecure-website.com/products?category=Gifts'--` <br>
Result:

```sql
SELECT * FROM products WHERE category = 'Gifts' --' AND released = 1 --'
```

**Example 2:**
Payload: `Gifts' OR 1=1 --` <br>
URL: `https://insecure-website.com/products?category=Gifts'+OR+1=1--` <br>
Result:

```sql
SELECT * FROM products WHERE category = 'Gifts' OR 1=1 --' AND released = 1
```

Since `1=1` is **always true**, the database returns **ALL** products, even unreleased ones.

### 2. Subverting Logic (Login Bypass)
This is where you can change a query to interfere with the application's logic.
As shown above, using `--` to comment out password checks. <br>
**Payload:** `administrator'--` <br>
URL: `https://insecure-website.com/login?username=administrator'--`

### 3. UNION Attacks (Combining Tables)
This is where you can retrieve data from different database tables.
Using the `UNION` keyword to join results from two different tables. This allows you to dump an entire `users` table into the visible product list.

**Example:**
Payload: `' UNION SELECT username, password FROM users--`

Result:

```sql
SELECT * FROM users WHERE category = 'Gifts' UNION SELECT username, password FROM users--'  
```

### 4. Blind SQLi (The Invisible Attack)
It is where the results of a query you control are not returned in the application's responses.
Sometimes the website doesn't show you the error or the data. It just says "Success" or "Fail".
*   **Boolean-Based:** You ask "Is the first letter of the password 'A'?" (`AND substring(password,1,1)='A'`). If the page loads normally, yes. If it crashes/changes, no.
*   **Time-Based:** You tell the DB to sleep. `admin' AND SLEEP(5)--`. If the page takes 5 seconds to load, you know you are injected.

---

## Where to Look? (Entry Points)
It's not just login forms! Check ANY input that might talk to a database:
*   **URL Parameters:** `?id=1`, `?category=Gifts`
*   **POST Data:** Login forms, contact forms.
*   **Headers:** `User-Agent`, `Referer` (sometimes logged to DBs).
*   **Cookies:** Session IDs.

---

## Remediation (How to Fix It)

**Do NOT** just try to filter out `'` or `OR`. Hackers will bypass that.

### The Gold Standard: Prepared Statements
Use "Parameterized Queries". This separates the **Code** from the **Data**.

**Vulnerable (String Concatenation):**
```js
const query = "SELECT * FROM products WHERE category = '" + input + "'";
```

**Secure (Prepared Statement):**
```js
// The ? is a placeholder. The DB treats input strictly as text, never as code.
// (Example using a generic DB library)
const query = "SELECT * FROM products WHERE category = ?";
db.execute(query, [input]); 
```

---

## Cheatsheet & Payloads

| Intent | Payload |
| :--- | :--- |
| **Logic Test** | `' OR 1=1 --` |
| **Comment (MySQL)** | `-- ` (notice the space) or `#` |
| **Comment (PostgreSQL)** | `--` |
| **Version Check** | `' UNION SELECT @@version --` |
| **List Tables** | `' UNION SELECT table_name FROM information_schema.tables --` |

## Practice Labs
*   **PortSwigger Academy:** [All SQLi Labs](https://portswigger.net/web-security/sql-injection)
*   **OWASP Juice Shop**

