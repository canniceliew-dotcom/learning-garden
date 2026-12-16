window.PYTHON_REFERENCE_FOUNDATION = {
  "schemaVersion": "1.0.0",
  "pythonVersion": "3.14",
  "records": [
    {
      "id": "keyword-if",
      "term": { "en": "if", "zh": "if 条件关键字" },
      "aliases": ["condition", "branch", "条件", "判断"],
      "category": "keyword",
      "primaryLevel": 1,
      "relatedLevels": [2],
      "summary": {
        "en": "Runs an indented block only when a condition is true.",
        "zh": "只有条件为真时，才运行对应的缩进代码块。"
      },
      "detail": {
        "en": "Use if to choose which code path should run. Add elif for another condition and else for every remaining case.",
        "zh": "使用 if 决定程序要运行哪一条路径；可用 elif 检查其他条件，并用 else 处理其余情况。"
      },
      "syntax": "if condition:\n    statements",
      "example": {
        "code": "score = 75\nif score >= 60:\n    print(\"Pass\")\nelse:\n    print(\"Try again\")",
        "executionMode": "safe",
        "deterministic": true,
        "output": "Pass"
      },
      "mistakes": {
        "en": ["Forgetting the colon after the condition.", "Using inconsistent indentation inside the block."],
        "zh": ["忘记在条件后加冒号。", "代码块内的缩进不一致。"]
      },
      "related": ["exception-type-error"],
      "source": {
        "title": "More Control Flow Tools — if Statements",
        "url": "https://docs.python.org/3.14/tutorial/controlflow.html#if-statements",
        "checkedFor": "3.14"
      },
      "introducedVersion": null,
      "tags": ["decision", "branch", "beginner"],
      "status": "reviewed"
    },
    {
      "id": "keyword-while",
      "term": { "en": "while", "zh": "while 条件循环关键字" },
      "aliases": ["loop control", "conditional loop", "循环控制", "条件循环"],
      "category": "keyword",
      "primaryLevel": 1,
      "relatedLevels": [2],
      "summary": {
        "en": "Keyword → Loop control; repeats a block while a condition is true.",
        "zh": "关键字 → 循环控制，用于条件循环。"
      },
      "detail": {
        "en": "Use while when repetition should continue for as long as a condition remains true. Make sure the loop changes something that can eventually make the condition false.",
        "zh": "当一段代码需要在条件为真期间重复执行时使用 while。循环内必须改变相关状态，让条件最终能够变为假。"
      },
      "syntax": "while condition:\n    statements",
      "example": {
        "code": "count = 1\nwhile count <= 3:\n    print(count)\n    count += 1",
        "executionMode": "safe",
        "deterministic": true,
        "output": "1\n2\n3"
      },
      "mistakes": {
        "en": ["Creating an infinite loop because the condition never becomes false.", "Forgetting the colon or indentation."],
        "zh": ["条件永远不会变为假，造成无限循环。", "忘记冒号或缩进。"]
      },
      "related": ["keyword-break", "keyword-continue", "keyword-if"],
      "source": {
        "title": "Compound statements — The while statement",
        "url": "https://docs.python.org/3.14/reference/compound_stmts.html#the-while-statement",
        "checkedFor": "3.14"
      },
      "introducedVersion": null,
      "tags": ["loop", "condition", "control-flow", "beginner"],
      "status": "reviewed"
    },
    {
      "id": "keyword-break",
      "term": { "en": "break", "zh": "break 结束循环关键字" },
      "aliases": ["loop control", "exit loop", "循环控制", "结束循环"],
      "category": "keyword",
      "primaryLevel": 1,
      "relatedLevels": [2],
      "summary": {
        "en": "Keyword → Loop control; immediately ends the nearest loop.",
        "zh": "关键字 → 立即结束循环。"
      },
      "detail": {
        "en": "Use break inside a for or while loop when a result has been found or continuing is no longer useful. Execution continues after the loop.",
        "zh": "当已经找到结果或不需要继续循环时，在 for 或 while 循环内使用 break；程序会从循环之后继续执行。"
      },
      "syntax": "break",
      "example": {
        "code": "for number in [1, 2, 3, 4]:\n    if number == 3:\n        break\n    print(number)",
        "executionMode": "safe",
        "deterministic": true,
        "output": "1\n2"
      },
      "mistakes": {
        "en": ["Using break outside a loop.", "Expecting break to end every nested loop."],
        "zh": ["在循环外使用 break。", "误以为 break 会结束所有嵌套循环。"]
      },
      "related": ["keyword-while", "keyword-for", "keyword-continue"],
      "source": {
        "title": "Simple statements — The break statement",
        "url": "https://docs.python.org/3.14/reference/simple_stmts.html#the-break-statement",
        "checkedFor": "3.14"
      },
      "introducedVersion": null,
      "tags": ["loop", "exit", "control-flow", "beginner"],
      "status": "reviewed"
    },
    {
      "id": "keyword-continue",
      "term": { "en": "continue", "zh": "continue 跳过本轮关键字" },
      "aliases": ["loop control", "next iteration", "循环控制", "下一轮循环"],
      "category": "keyword",
      "primaryLevel": 1,
      "relatedLevels": [2],
      "summary": {
        "en": "Keyword → Loop control; skips the rest of the current iteration.",
        "zh": "关键字 → 跳过当前循环，进入下一轮。"
      },
      "detail": {
        "en": "Use continue inside a loop to skip the remaining statements for the current item and move directly to the next iteration.",
        "zh": "在循环内使用 continue，可以跳过当前项目剩余的语句，并直接进入下一轮循环。"
      },
      "syntax": "continue",
      "example": {
        "code": "for number in [1, 2, 3, 4]:\n    if number % 2 == 0:\n        continue\n    print(number)",
        "executionMode": "safe",
        "deterministic": true,
        "output": "1\n3"
      },
      "mistakes": {
        "en": ["Using continue outside a loop.", "Skipping an update that a while loop needs in order to finish."],
        "zh": ["在循环外使用 continue。", "跳过 while 循环结束所需的状态更新。"]
      },
      "related": ["keyword-while", "keyword-for", "keyword-break"],
      "source": {
        "title": "Simple statements — The continue statement",
        "url": "https://docs.python.org/3.14/reference/simple_stmts.html#the-continue-statement",
        "checkedFor": "3.14"
      },
      "introducedVersion": null,
      "tags": ["loop", "skip", "control-flow", "beginner"],
      "status": "reviewed"
    },
    {
      "id": "keyword-for",
      "term": { "en": "for", "zh": "for 遍历循环关键字" },
      "aliases": ["loop control", "iteration", "循环控制", "遍历"],
      "category": "keyword",
      "primaryLevel": 1,
      "relatedLevels": [2],
      "summary": {
        "en": "Keyword → Loop control; iterates over an iterable object.",
        "zh": "关键字 → 遍历可迭代对象。"
      },
      "detail": {
        "en": "A for loop takes each item from an iterable, assigns it to the loop variable, and runs the indented block once for that item.",
        "zh": "for 循环会依次取得可迭代对象中的每个项目，赋值给循环变量，并为该项目执行一次缩进代码块。"
      },
      "syntax": "for item in iterable:\n    statements",
      "example": {
        "code": "total = 0\nfor number in [1, 2, 3]:\n    total += number\nprint(total)",
        "executionMode": "safe",
        "deterministic": true,
        "output": "6"
      },
      "mistakes": {
        "en": ["Forgetting the in keyword or final colon.", "Changing a collection while iterating over it without care."],
        "zh": ["忘记 in 关键字或结尾冒号。", "遍历集合时不谨慎地修改该集合。"]
      },
      "related": ["keyword-while", "keyword-break", "keyword-continue"],
      "source": {
        "title": "Compound statements — The for statement",
        "url": "https://docs.python.org/3.14/reference/compound_stmts.html#the-for-statement",
        "checkedFor": "3.14"
      },
      "introducedVersion": null,
      "tags": ["loop", "iterable", "iteration", "beginner"],
      "status": "reviewed"
    },
    {
      "id": "keyword-elif",
      "term": { "en": "elif", "zh": "elif 其他条件关键字" },
      "aliases": ["conditional statement", "else if", "条件判断", "其他条件"],
      "category": "keyword",
      "primaryLevel": 1,
      "relatedLevels": [2],
      "summary": {
        "en": "Keyword → Conditional statement; checks another condition.",
        "zh": "关键字 → 其他条件判断。"
      },
      "detail": {
        "en": "Place elif after if to test another condition only when all earlier conditions were false. An if statement may contain multiple elif branches.",
        "zh": "elif 放在 if 之后，只有当前面的条件都为假时才检查另一个条件；一个 if 语句可以包含多个 elif 分支。"
      },
      "syntax": "if condition_one:\n    statements\nelif condition_two:\n    statements",
      "example": {
        "code": "score = 75\nif score >= 90:\n    print(\"Excellent\")\nelif score >= 60:\n    print(\"Pass\")\nelse:\n    print(\"Try again\")",
        "executionMode": "safe",
        "deterministic": true,
        "output": "Pass"
      },
      "mistakes": {
        "en": ["Writing else if instead of elif.", "Placing elif without a preceding if branch."],
        "zh": ["写成 else if 而不是 elif。", "在没有前置 if 分支时使用 elif。"]
      },
      "related": ["keyword-if", "keyword-else"],
      "source": {
        "title": "Compound statements — The if statement",
        "url": "https://docs.python.org/3.14/reference/compound_stmts.html#the-if-statement",
        "checkedFor": "3.14"
      },
      "introducedVersion": null,
      "tags": ["condition", "branch", "control-flow", "beginner"],
      "status": "reviewed"
    },
    {
      "id": "keyword-else",
      "term": { "en": "else", "zh": "else 其他情况关键字" },
      "aliases": ["conditional statement", "fallback", "条件判断", "其他情况"],
      "category": "keyword",
      "primaryLevel": 1,
      "relatedLevels": [2],
      "summary": {
        "en": "Keyword → Conditional statement; handles every remaining case.",
        "zh": "关键字 → 处理其他情况。"
      },
      "detail": {
        "en": "In an if statement, else runs when no earlier if or elif condition matched. It does not have its own condition.",
        "zh": "在 if 语句中，如果前面的 if 或 elif 条件都不成立，就会运行 else；else 本身不带条件。"
      },
      "syntax": "if condition:\n    statements\nelse:\n    other_statements",
      "example": {
        "code": "number = -1\nif number > 0:\n    print(\"Positive\")\nelse:\n    print(\"Not positive\")",
        "executionMode": "safe",
        "deterministic": true,
        "output": "Not positive"
      },
      "mistakes": {
        "en": ["Adding a condition after else.", "Placing else before its matching if or elif branches are complete."],
        "zh": ["在 else 后面添加条件。", "在对应的 if 或 elif 分支完成前放置 else。"]
      },
      "related": ["keyword-if", "keyword-elif"],
      "source": {
        "title": "Compound statements — The if statement",
        "url": "https://docs.python.org/3.14/reference/compound_stmts.html#the-if-statement",
        "checkedFor": "3.14"
      },
      "introducedVersion": null,
      "tags": ["condition", "fallback", "branch", "beginner"],
      "status": "reviewed"
    },
    {
      "id": "keyword-pass",
      "term": { "en": "pass", "zh": "pass 占位关键字" },
      "aliases": ["placeholder statement", "null operation", "占位语句", "空操作"],
      "category": "keyword",
      "primaryLevel": 1,
      "relatedLevels": [2],
      "summary": {
        "en": "Keyword → Placeholder statement; performs no operation.",
        "zh": "关键字 → 暂时不执行任何操作。"
      },
      "detail": {
        "en": "Use pass where Python syntax requires a statement but no action is needed yet, such as an unfinished function, class, loop, or condition block.",
        "zh": "当 Python 语法要求必须有一条语句，但暂时不需要执行操作时，可使用 pass，例如尚未完成的函数、类、循环或条件代码块。"
      },
      "syntax": "pass",
      "example": {
        "code": "def planned_feature():\n    pass\n\nprint(planned_feature())",
        "executionMode": "safe",
        "deterministic": true,
        "output": "None"
      },
      "mistakes": {
        "en": ["Assuming pass stops or skips a loop like break or continue.", "Leaving pass in production code when real behavior is required."],
        "zh": ["误以为 pass 会像 break 或 continue 一样停止或跳过循环。", "需要实际功能时仍在正式代码中保留 pass。"]
      },
      "related": ["keyword-if", "keyword-for", "keyword-while"],
      "source": {
        "title": "Simple statements — The pass statement",
        "url": "https://docs.python.org/3.14/reference/simple_stmts.html#the-pass-statement",
        "checkedFor": "3.14"
      },
      "introducedVersion": null,
      "tags": ["placeholder", "null-operation", "syntax", "beginner"],
      "status": "reviewed"
    },
    {
      "id": "builtins-print",
      "term": { "en": "print()", "zh": "print() 输出函数" },
      "aliases": ["output", "display", "显示", "输出"],
      "category": "built-in-function",
      "primaryLevel": 1,
      "relatedLevels": [2],
      "summary": {
        "en": "Displays one or more values as text.",
        "zh": "把一个或多个值显示为文本。"
      },
      "detail": {
        "en": "print() converts values to text and writes them to the selected text stream. Beginners usually use it to show results and inspect a program.",
        "zh": "print() 会把值转换为文本并写入指定的文本流。初学时通常用它显示结果或检查程序内容。"
      },
      "syntax": "print(*objects, sep=' ', end='\\n', file=None, flush=False)",
      "parameters": [
        { "name": "objects", "description": { "en": "Values to display.", "zh": "需要显示的一个或多个值。" } },
        { "name": "sep", "description": { "en": "Text placed between multiple values.", "zh": "多个值之间使用的分隔文本。" } },
        { "name": "end", "description": { "en": "Text written after the final value.", "zh": "最后一个值之后写入的文本。" } }
      ],
      "returns": { "en": "Returns None.", "zh": "返回 None。" },
      "example": {
        "code": "name = \"Shirley\"\nprint(\"Hello\", name, sep=\", \")",
        "executionMode": "safe",
        "deterministic": true,
        "output": "Hello, Shirley"
      },
      "mistakes": {
        "en": ["Expecting print() to return the displayed text.", "Forgetting quotation marks around literal text."],
        "zh": ["误以为 print() 会返回已经显示的文本。", "输入固定文字时忘记加引号。"]
      },
      "related": ["type-list", "operator-addition"],
      "source": {
        "title": "Built-in Functions — print()",
        "url": "https://docs.python.org/3.14/library/functions.html#print",
        "checkedFor": "3.14"
      },
      "introducedVersion": null,
      "tags": ["output", "display", "beginner"],
      "status": "verified"
    },
    {
      "id": "string-concatenation",
      "term": { "en": "String concatenation", "zh": "字符串连接" },
      "aliases": ["concatenate strings", "join text", "string addition", "字符串拼接", "连接文字"],
      "category": "string-formatting",
      "primaryLevel": 1,
      "relatedLevels": [2, 3],
      "summary": {
        "en": "Combines two or more strings into one new string.",
        "zh": "把两个或更多字符串组合成一个新的字符串。"
      },
      "detail": {
        "en": "Use + to concatenate a small number of strings. Python does not add spaces automatically, and every value must be a string, so convert numbers with str(). When combining many fragments, collect them and use str.join() instead of repeatedly using +.",
        "zh": "连接少量字符串时可以使用 +。Python 不会自动加入空格，而且每个值都必须是字符串，因此数字需要先用 str() 转换。需要组合大量片段时，应先收集片段，再使用 str.join()，不要重复使用 +。"
      },
      "syntax": "combined = first + separator + second",
      "returns": {
        "en": "A new str object; the original strings are unchanged.",
        "zh": "返回新的 str 对象；原来的字符串不会被修改。"
      },
      "example": {
        "code": "first_name = \"Shirley\"\nlast_name = \"Liew\"\nage = 26\nfull_name = first_name + \" \" + last_name\nmessage = full_name + \" is \" + str(age)\nprint(message)",
        "executionMode": "safe",
        "deterministic": true,
        "output": "Shirley Liew is 26"
      },
      "mistakes": {
        "en": ["Expecting + to insert spaces automatically.", "Concatenating a string and a number without str().", "Repeatedly using + for a large collection of fragments instead of str.join()."],
        "zh": ["误以为 + 会自动加入空格。", "没有使用 str() 就直接连接字符串和数字。", "处理大量片段时重复使用 +，而没有使用 str.join()。"]
      },
      "related": ["operator-addition", "exception-type-error", "builtins-print"],
      "source": {
        "title": "Built-in Types — Common Sequence Operations",
        "url": "https://docs.python.org/3.14/library/stdtypes.html#common-sequence-operations",
        "checkedFor": "3.14"
      },
      "introducedVersion": null,
      "tags": ["string", "concatenation", "plus", "str", "join", "beginner"],
      "status": "verified"
    },
    {
      "id": "type-list",
      "term": { "en": "list", "zh": "list 列表" },
      "aliases": ["array", "sequence", "列表", "集合"],
      "category": "built-in-type",
      "primaryLevel": 2,
      "relatedLevels": [1, 3],
      "summary": {
        "en": "An ordered, mutable collection of values.",
        "zh": "一种有顺序、可以修改的值集合。"
      },
      "detail": {
        "en": "A list keeps items in order and lets you add, remove, replace, index and slice them. Different value types may appear in the same list.",
        "zh": "List 会按顺序保存项目，并允许添加、删除、替换、索引和切片；同一个 List 可以包含不同类型的值。"
      },
      "syntax": "items = [value1, value2, value3]",
      "returns": { "en": "List methods return different values; in-place methods such as append() return None.", "zh": "不同 List 方法的返回值不同；append() 等原地修改方法会返回 None。" },
      "example": {
        "code": "items = [\"pen\", \"book\"]\nitems.append(\"bag\")\nprint(items)\nprint(items[1])",
        "executionMode": "safe",
        "deterministic": true,
        "output": "['pen', 'book', 'bag']\nbook"
      },
      "mistakes": {
        "en": ["Using an index that is outside the list.", "Assigning the result of append() back to the list."],
        "zh": ["使用超出 List 范围的索引。", "把 append() 的返回值重新赋值给原来的 List。"]
      },
      "related": ["builtins-print", "operator-addition"],
      "source": {
        "title": "Built-in Types — Lists",
        "url": "https://docs.python.org/3.14/library/stdtypes.html#lists",
        "checkedFor": "3.14"
      },
      "introducedVersion": null,
      "tags": ["collection", "sequence", "mutable"],
      "status": "verified"
    },
    {
      "id": "operator-addition",
      "term": { "en": "+ addition operator", "zh": "+ 加法运算符" },
      "aliases": ["plus", "concatenation", "加法", "连接"],
      "category": "operator",
      "primaryLevel": 1,
      "relatedLevels": [2, 5],
      "summary": {
        "en": "Adds compatible numbers or joins compatible sequences.",
        "zh": "对兼容的数字执行加法，或连接兼容的序列。"
      },
      "detail": {
        "en": "With numbers, + performs arithmetic addition. Some sequence types, including strings and lists, define + as concatenation. The two operands still need compatible types.",
        "zh": "用于数字时，+ 执行算术加法；字符串和 List 等部分序列类型则把 + 定义为连接操作，但两边仍需要兼容的类型。"
      },
      "syntax": "left + right",
      "example": {
        "code": "print(2 + 3)\nprint(\"Python \" + \"Notes\")",
        "executionMode": "safe",
        "deterministic": true,
        "output": "5\nPython Notes"
      },
      "mistakes": {
        "en": ["Trying to add a number directly to a string.", "Assuming every object supports the + operator."],
        "zh": ["尝试直接把数字和字符串相加。", "误以为所有对象都支持 + 运算符。"]
      },
      "related": ["string-concatenation", "type-list", "exception-type-error"],
      "source": {
        "title": "Expressions — Binary arithmetic operations",
        "url": "https://docs.python.org/3.14/reference/expressions.html#binary-arithmetic-operations",
        "checkedFor": "3.14"
      },
      "introducedVersion": null,
      "tags": ["arithmetic", "concatenation", "beginner"],
      "status": "reviewed"
    },
    {
      "id": "exception-type-error",
      "term": { "en": "TypeError", "zh": "TypeError 类型错误" },
      "aliases": ["wrong type", "incompatible type", "类型错误"],
      "category": "exception",
      "primaryLevel": 1,
      "relatedLevels": [2, 3],
      "summary": {
        "en": "Raised when an operation receives a value of an inappropriate type.",
        "zh": "当操作收到不适合的值类型时引发。"
      },
      "detail": {
        "en": "Read the final traceback line to find the exception name and message, then inspect the operation and the types of the values involved.",
        "zh": "先阅读 traceback 的最后一行，找出异常名称和信息，再检查相关操作以及值的类型。"
      },
      "syntax": "TypeError: message",
      "example": {
        "code": "age = 25\nprint(age + \" years\")",
        "executionMode": "display-only",
        "deterministic": false,
        "note": {
          "en": "This example intentionally raises an error, so it is shown without a Run action. Convert age with str(age) to fix it.",
          "zh": "这个示例会故意引发错误，因此只显示代码而不提供运行按钮。可使用 str(age) 转换后修正。"
        }
      },
      "mistakes": {
        "en": ["Changing the code before reading the final traceback line.", "Confusing a value's content with its type."],
        "zh": ["尚未阅读 traceback 最后一行就立即修改代码。", "把值的内容与值的类型混为一谈。"]
      },
      "related": ["operator-addition", "builtins-print"],
      "source": {
        "title": "Built-in Exceptions — TypeError",
        "url": "https://docs.python.org/3.14/library/exceptions.html#TypeError",
        "checkedFor": "3.14"
      },
      "introducedVersion": null,
      "tags": ["error", "debugging", "type"],
      "status": "reviewed"
    },
    {
      "id": "stdlib-pathlib-path",
      "term": { "en": "pathlib.Path", "zh": "pathlib.Path 文件路径对象" },
      "aliases": ["file path", "folder path", "文件路径", "文件夹路径"],
      "category": "standard-library",
      "primaryLevel": 3,
      "relatedLevels": [4],
      "summary": {
        "en": "Represents filesystem paths as objects.",
        "zh": "使用对象来表示文件系统路径。"
      },
      "detail": {
        "en": "Path objects make path construction and common file operations easier to read than manual string joining. Filesystem results can vary by operating system and working folder.",
        "zh": "Path 对象让路径组合和常见文件操作比手动连接字符串更易读；实际文件系统结果可能因操作系统和当前文件夹而不同。"
      },
      "syntax": "from pathlib import Path\npath = Path('folder') / 'file.txt'",
      "parameters": [
        { "name": "pathsegments", "description": { "en": "One or more strings or path-like objects used to build the path.", "zh": "用于组成路径的一个或多个字符串或路径对象。" } }
      ],
      "example": {
        "code": "from pathlib import Path\nreport = Path(\"reports\") / \"summary.txt\"\nprint(report)",
        "executionMode": "display-only",
        "deterministic": false,
        "note": {
          "en": "Path display and filesystem behavior can vary by operating system, so this reference keeps the example display-only.",
          "zh": "路径显示和文件系统行为可能因操作系统而异，因此这个参考示例只显示而不直接运行。"
        }
      },
      "mistakes": {
        "en": ["Assuming a Path exists merely because the object was created.", "Hard-coding separators instead of composing paths."],
        "zh": ["误以为创建 Path 对象就等于实际路径已经存在。", "直接写死路径分隔符，而不是组合路径。"]
      },
      "related": ["type-list"],
      "source": {
        "title": "pathlib — Object-oriented filesystem paths",
        "url": "https://docs.python.org/3.14/library/pathlib.html#pathlib.Path",
        "checkedFor": "3.14"
      },
      "introducedVersion": "3.4",
      "availability": {
        "en": "Concrete path behavior follows the current operating system.",
        "zh": "具体路径行为会跟随当前操作系统。"
      },
      "tags": ["file", "folder", "path", "standard-library"],
      "status": "reviewed"
    },
    {
      "id": "advanced-async-await",
      "term": { "en": "async / await", "zh": "async / await 异步语法" },
      "aliases": ["coroutine", "asynchronous", "协程", "异步"],
      "category": "advanced-concept",
      "primaryLevel": 5,
      "relatedLevels": [4, 6],
      "summary": {
        "en": "Defines coroutines and pauses them while awaiting other asynchronous work.",
        "zh": "用于定义协程，并在等待其他异步工作时暂停当前协程。"
      },
      "detail": {
        "en": "async def creates a coroutine function. Inside it, await yields control until an awaitable completes, allowing an event loop to make progress on other work.",
        "zh": "async def 会创建协程函数；在函数内部，await 会暂时交回控制权，等待可等待对象完成，让事件循环处理其他工作。"
      },
      "syntax": "async def function():\n    result = await awaitable",
      "example": {
        "code": "import asyncio\n\nasync def greet():\n    await asyncio.sleep(0.1)\n    print(\"Ready\")\n\nasyncio.run(greet())",
        "executionMode": "unsupported",
        "deterministic": true,
        "output": "Ready",
        "note": {
          "en": "The browser runtime may already own an event loop, so this asyncio.run() example is kept non-runnable here.",
          "zh": "浏览器运行环境可能已经拥有事件循环，因此这里不直接运行 asyncio.run() 示例。"
        }
      },
      "mistakes": {
        "en": ["Calling a coroutine without awaiting it.", "Using await outside an async function."],
        "zh": ["调用协程后没有等待它。", "在 async 函数之外使用 await。"]
      },
      "related": ["keyword-if"],
      "source": {
        "title": "Coroutines and Tasks",
        "url": "https://docs.python.org/3.14/library/asyncio-task.html#coroutines",
        "checkedFor": "3.14"
      },
      "introducedVersion": "3.5",
      "availability": {
        "en": "Event-loop integration differs between standard Python and browser runtimes.",
        "zh": "标准 Python 与浏览器运行环境的事件循环整合方式不同。"
      },
      "tags": ["async", "await", "coroutine", "event-loop"],
      "status": "reviewed"
    }
  ]
};
