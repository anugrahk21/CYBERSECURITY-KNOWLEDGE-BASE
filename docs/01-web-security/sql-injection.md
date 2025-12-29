# SQL Injection (SQLi)

**Category:** Web Application Security  
**Severity:** Critical  
**Relates to:** OWASP Top 10

## What is it?
SQL Injection occurs when user inputs are concatenated directly into a database query without sanitization. This allows an attacker to manipulate the SQL statement to view, modify, or delete data they shouldn't access.

> "Essentially, you are tricking the database into running your code instead of the developer's code."

## How it works
Imagine a login query code like this:
```python
query = "SELECT * FROM users WHERE username = '" + user_input + "'"
```

If I enter: `admin' --`

The query becomes:
```sql
SELECT * FROM users WHERE username = 'admin' --'
```
Everything after `--` is a comment, so the password check is effectively removed!

## Types of SQLi

### 1. In-Band (Classic)
The attacker retrieves data through the same channel used to inject code.
*   **Error-based:** Getting the database to output error messages that reveal its structure.
*   **Union-based:** Using the `UNION` operator to combine the results of the original query with results of the injected query.

### 2. Inferential (Blind)
No data is transferred, but we can reconstruct the data by sending payloads and observing the web application's behavior.
*   **Boolean-based:** The page loads differently if the query is true vs false.
*   **Time-based:** Triggering a sleep command (e.g., `SLEEP(5)`) to see if the server waits.

## Common Payloads

| Intent | Payload |
| :--- | :--- |
| **Authentication Bypass** | `' OR '1'='1` |
| **Comment Out Rest** | `' --` (MySQL), `' #` |
| **Test Columns** | `' ORDER BY 1--`, `' ORDER BY 2--` |
| **Extract Version** | `' UNION SELECT @@version--` |

## Remediation (How to fix it)
*   **Primary Defense:** Use **Prepared Statements** (Parameterized Queries). This ensures the database treats input as data, not executable code.
*   **Secondary Defense:** Input Validation and sanitization.
*   **Principle of Least Privilege:** Ensure the database user only has permissions necessary for the task.

## Practice Labs
*   PortSwigger Web Security Academy (SQLi Labs)
*   OWASP Juice Shop
