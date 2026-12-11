# Newman results on MongoDB 7.0.24

Case | Actual HTTP | Result
---|---|---
Health | 200 | Pass
Default role | 201 | Pass
Admin | 201 | Pass
Invalid role | 400 | Pass
Missing name | 400 | Pass
Invalid email | 400 | Pass
Short password | 400 | Pass
Missing uppercase | 400 | Pass
Missing lowercase | 400 | Pass
Missing special | 400 | Pass
Age 17 | 400 | Pass
Age 18 | 201 | Pass
Duplicate | 409 | Pass
List | 200 | Pass
Read | 200 | Pass
Missing user | 404 | Pass
Malformed ID | 400 | Pass
Change age | 200 | Pass
Invalid age | 400 | Pass
Email conflict | 409 | Pass
Change password | 200 | Pass
Weak password | 400 | Pass
Empty patch | 400 | Pass
Delete | 200 | Pass
Repeat delete | 404 | Pass
Unknown route | 404 | Pass