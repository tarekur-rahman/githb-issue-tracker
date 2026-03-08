1. var, let, const?
var is outdated and function-scoped. Use let for variables that change and const for those that don't. Both are block-scoped (safer).

2. Spread Operator (...)?
It "unpacks" elements. It’s used to easily copy or merge arrays and objects without mutating the original data.

3. map, filter, forEach?
forEach just loops. map returns a new transformed array. filter returns a new array containing only items that pass a test.

4. Arrow Function?
A concise syntax () => {} that simplifies code and automatically binds the surrounding this context.

5. Template Literals?
Strings using backticks (`) instead of quotes, allowing multi-line text and embedded variables via ${expression}.