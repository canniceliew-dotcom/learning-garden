window.PYTHON_LEVEL_2 = {
  "id": "elementary",
  "order": 2,
  "title": { "en": "Elementary", "zh": "初级" },
  "pythonVersion": "3.14",
  "lessons": [
    {
      "id": "l2-conditions", "order": 1, "level": 2,
      "title": { "en": "Make decisions with if", "zh": "使用 if 做判断" },
      "short": { "en": "Conditions", "zh": "条件" },
      "sections": [
        ["Concept", "概念", "An `if` statement runs an indented block only when its condition is true. Add `elif` for another condition and optional `else` for every remaining case.", "`if` 只会在条件为真时运行缩进代码块。使用 `elif` 检查另一个条件，并可用 `else` 处理其余情况。"],
        ["Why it matters", "为什么重要", "Conditions let one program respond differently to scores, stock levels, user choices, and other changing data.", "条件判断让同一个程序可以根据分数、库存、用户选择及其他变化的数据作出不同反应。"],
        ["Syntax", "语法", "Write `if condition:` followed by an indented block. Use `if condition_a and condition_b:` when both conditions must be true. Use `if condition_a or condition_b:` when at least one condition may be true. `elif` and `else` align with the original `if`.", "写下 `if 条件:`，下一行使用缩进代码块。两个条件必须同时成立时，使用 `if 条件A and 条件B:`；只要至少一个条件成立时，使用 `if 条件A or 条件B:`。`elif` 与 `else` 要和原本的 `if` 对齐。"]
      ],
      "rules": ["End each branch header with a colon.", "Use consistent indentation inside every branch.", "Use `and` when every connected condition must be true; use `or` when any one condition is enough."],
      "mistakes": ["Using `=` instead of `==` in a comparison.", "Indenting `elif` or `else` inside the `if` block.", "Using `and` when the intended rule only requires one of the conditions to be true."],
      "knowledgeNotes": [
        {
          "title": { "en": "IndentationError", "zh": "缩进错误" },
          "body": {
            "en": "Python uses indentation to define a code block. An IndentationError occurs when a required line is not indented, or when lines in the same block use inconsistent indentation. Use four spaces consistently, and align elif and else with if.",
            "zh": "Python 使用缩进来划分代码块。当应缩进的代码没有缩进，或同一代码块的缩进层级不一致时，就会出现 IndentationError。建议统一使用 4 个空格，并让 elif、else 与 if 对齐。"
          },
          "code": "score = 80\nif score >= 60:\n    print(\"Pass\")",
          "stdin": "—",
          "result": "Pass"
        }
      ],
      "example": "score = 82\nif score >= 90:\n    grade = \"A\"\nelif score >= 60:\n    grade = \"Pass\"\nelse:\n    grade = \"Retry\"\nprint(grade)",
      "exampleOut": "Pass",
      "explain": { "en": "Python checks branches from top to bottom and runs the first true branch.", "zh": "Python 会从上到下检查，并运行第一个为真的分支。" },
      "syntaxExamples": [
        { "token": "if / elif / else", "label": { "en": "Three-way decision", "zh": "三路判断" }, "code": "x = 0\nif x > 0:\n    print(\"Positive\")\nelif x == 0:\n    print(\"Zero\")\nelse:\n    print(\"Negative\")", "result": "Zero", "mode": "python" },
        { "token": "if / else + and", "label": { "en": "Age and ticket entry check", "zh": "年龄与门票入场检查" }, "code": "age = int(input(\"Enter your age: \"))\nhas_ticket = input(\"Do you have a ticket? (yes/no): \").strip().lower()\n\nif age >= 18 and has_ticket == \"yes\":\n    print(\"Entry allowed\")\nelse:\n    print(\"Entry denied\")", "stdin": "20\nyes", "result": "Entry allowed", "mode": "python" },
        { "token": "if / else + or", "label": { "en": "Order or membership shipping check", "zh": "订单或会员免运费检查" }, "code": "order = float(input(\"Enter order total: \"))\nmember = input(\"Are you a member? \").strip().lower()\n\nif order >= 100 or member == \"yes\":\n    print(\"Free shipping\")\nelse:\n    print(\"Shipping fee applies\")", "stdin": "80\nyes", "result": "Free shipping", "mode": "python" }
      ],
      "exercise": { "en": "Print `Hot` when temperature is 30 or above; otherwise print `Comfortable`.", "zh": "温度为30或以上时输出 `Hot`，否则输出 `Comfortable`。", "starter": "temperature = 32\n# Add your condition", "expected": "Hot", "hints": ["Compare temperature with 30.", "Use `>=`.", "Put `print(\"Hot\")` inside the if block."], "solution": "temperature = 32\nif temperature >= 30:\n    print(\"Hot\")\nelse:\n    print(\"Comfortable\")" },
      "quiz": [
        ["When does an `if` block run?", "`if` 代码块何时运行？", ["When its condition is true", "Every time", "Only after an error"], 0],
        ["What does `elif` provide?", "`elif` 提供什么？", ["Another condition", "A loop", "A comment"], 0],
        ["Is `else` required?", "一定需要 `else` 吗？", ["No, it is optional", "Yes, always", "Only for strings"], 0],
        ["Which symbol tests equality?", "哪个符号检查相等？", ["==", "=", "!"], 0],
        ["What must follow `if condition`?", "`if 条件` 后面必须有什么？", ["A colon", "A comma", "Parentheses"], 0]
      ],
      "vocab": [["branch", "分支", "One possible path through conditional code.", "if / elif / else"], ["condition", "条件", "An expression evaluated as true or false.", "score >= 60"]],
      "sources": ["https://docs.python.org/3.14/tutorial/controlflow.html#if-statements"], "pythonVersion": "3.14"
    },
    {
      "id": "l2-boolean-logic", "order": 2, "level": 2,
      "title": { "en": "Combine conditions", "zh": "组合条件" },
      "short": { "en": "Boolean logic", "zh": "布尔逻辑" },
      "sections": [
        ["Concept", "概念", "Boolean operators combine or reverse conditions: `and` needs both sides to be true, `or` needs at least one, and `not` reverses truth.", "布尔运算符可以组合或反转条件：`and` 要求两边都为真，`or` 只需至少一边为真，`not` 会反转真假。"],
        ["Why it matters", "为什么重要", "Real decisions often depend on several facts, such as age and identification, or stock and delivery availability.", "实际判断通常依赖多个事实，例如年龄与身份证明，或库存与配送情况。"],
        ["Syntax", "语法", "Use `condition_a and condition_b`, `condition_a or condition_b`, or `not condition`.", "使用 `条件A and 条件B`、`条件A or 条件B`，或 `not 条件`。"]
      ],
      "rules": ["Use parentheses when a long condition is hard to read.", "Remember that `not` changes the truth value that follows it."],
      "mistakes": ["Expecting `and` to pass when only one side is true.", "Mixing `and` and `or` without making the intended grouping clear."],
      "example": "age = 25\nhas_id = True\nprint(age >= 18 and has_id)", "exampleOut": "True",
      "explain": { "en": "Both requirements are true, so the combined result is True.", "zh": "两个要求都为真，因此组合结果是 True。" },
      "syntaxExamples": [{ "token": "and / or / not", "label": { "en": "Boolean operators", "zh": "布尔运算符" }, "code": "print(True and not False)\nprint(False or True)", "result": "True\nTrue", "mode": "python" }],
      "exercise": { "en": "Print whether an item can be ordered: stock must be above 0 and the shop must be open.", "zh": "输出商品是否可以订购：库存必须大于0，并且商店必须营业。", "starter": "stock = 3\nshop_open = True\n# Print the combined condition", "expected": "True", "hints": ["Create two comparisons.", "Use `stock > 0`.", "Join it to `shop_open` with `and`."], "solution": "stock = 3\nshop_open = True\nprint(stock > 0 and shop_open)" },
      "quiz": [
        ["When is `A and B` true?", "`A and B` 什么时候为真？", ["When both are true", "When either is true", "When both are false"], 0],
        ["When is `A or B` true?", "`A or B` 什么时候为真？", ["When at least one is true", "Only when both are true", "Never"], 0],
        ["What does `not True` produce?", "`not True` 的结果是什么？", ["False", "True", "None"], 0],
        ["Which is clearest for a long condition?", "较长条件怎样写更清楚？", ["Use parentheses", "Remove spaces", "Use one letter names"], 0],
        ["What is `False or False`?", "`False or False` 是什么？", ["False", "True", "0.5"], 0]
      ],
      "vocab": [["boolean operator", "布尔运算符", "An operator that combines truth values.", "and"], ["negation", "否定", "Reversing a truth value.", "not ready"]],
      "sources": ["https://docs.python.org/3.14/library/stdtypes.html#boolean-operations-and-or-not", "https://docs.python.org/3.14/tutorial/datastructures.html#more-on-conditions"], "pythonVersion": "3.14"
    },
    {
      "id": "l2-for-loops", "order": 3, "level": 2,
      "title": { "en": "Repeat with for", "zh": "使用 for 重复执行" },
      "short": { "en": "For loops", "zh": "for 循环" },
      "sections": [
        ["Concept", "概念", "A `for` loop visits each item in an iterable, such as a list or string, in sequence.", "`for` 循环会依次访问可迭代对象中的每个项目，例如 List 或字符串。"],
        ["Why it matters", "为什么重要", "Loops process many items without copying the same code for every value.", "循环可以处理多个项目，不必为每个值重复编写相同代码。"],
        ["Syntax", "语法", "Use `for item in collection:` followed by an indented loop body.", "使用 `for 项目 in 集合:`，下一行写缩进的循环内容。"]
      ],
      "rules": ["Choose a loop variable that describes one item.", "Do not modify a collection in place while iterating over it unless you understand the consequences."],
      "mistakes": ["Forgetting the colon after the `for` header.", "Using the whole collection name when the loop variable is needed."],
      "example": "names = [\"Ana\", \"Bo\", \"Chen\"]\nfor name in names:\n    print(name)", "exampleOut": "Ana\nBo\nChen",
      "explain": { "en": "The loop variable `name` receives one list item on each iteration.", "zh": "循环变量 `name` 会在每次迭代时取得一个 List 项目。" },
      "syntaxExamples": [{ "token": "for ... in", "label": { "en": "Visit every item", "zh": "访问每个项目" }, "code": "for number in [1, 2, 3]:\n    print(number * 2)", "result": "2\n4\n6", "mode": "python" }],
      "exercise": { "en": "Use a for loop to add 1, 2, 3, and 4, then print the total.", "zh": "使用 for 循环把1、2、3、4相加，然后输出总数。", "starter": "total = 0\nnumbers = [1, 2, 3, 4]\n# Add a loop", "expected": "10", "hints": ["Loop through `numbers`.", "Add each number to `total`.", "Print after the loop, not inside it."], "solution": "total = 0\nnumbers = [1, 2, 3, 4]\nfor number in numbers:\n    total += number\nprint(total)" },
      "quiz": [
        ["What does a Python `for` loop visit?", "Python 的 `for` 循环会访问什么？", ["Each item in an iterable", "Only errors", "Only numbers"], 0],
        ["What is the loop body?", "什么是循环内容？", ["The indented code", "The filename", "The final error line"], 0],
        ["How many times does `for x in [1, 2]` run?", "`for x in [1, 2]` 会运行几次？", ["2", "1", "3"], 0],
        ["Which variable represents one current item?", "哪个变量代表当前的单个项目？", ["The loop variable", "The list itself", "The module name"], 0],
        ["What punctuation ends a for header?", "for 标题以什么符号结尾？", ["Colon", "Comma", "Semicolon"], 0]
      ],
      "vocab": [["iteration", "迭代", "One pass through a loop.", "one visit to an item"], ["iterable", "可迭代对象", "An object that can provide items one by one.", "a list or string"]],
      "sources": ["https://docs.python.org/3.14/tutorial/controlflow.html#for-statements"], "pythonVersion": "3.14"
    },
    {
      "id": "l2-range-enumerate", "order": 4, "level": 2,
      "title": { "en": "Count and number items", "zh": "计数并标记项目" },
      "short": { "en": "Range & enumerate", "zh": "range 与 enumerate" },
      "sections": [
        ["Concept", "概念", "`range()` supplies a sequence of integers for looping. `enumerate()` supplies both an index and the corresponding value.", "`range()` 为循环提供一系列整数；`enumerate()` 会同时提供索引和对应的值。"],
        ["Why it matters", "为什么重要", "These tools make numbered output, controlled repetition, and position-aware processing clearer.", "这些工具让编号输出、控制重复次数及需要位置的处理更清楚。"],
        ["Syntax", "语法", "Use `range(stop)`, `range(start, stop, step)`, or `enumerate(items, start=1)`. The stop value of `range()` is excluded.", "使用 `range(结束)`、`range(开始, 结束, 步长)`，或 `enumerate(项目, start=1)`。`range()` 不包含结束值。"]
      ],
      "rules": ["Remember that the range stop value is excluded.", "Prefer `enumerate()` when you need both position and value."],
      "mistakes": ["Expecting `range(5)` to include 5.", "Using `range(len(items))` when the index is not needed."],
      "example": "names = [\"Ana\", \"Bo\"]\nfor number, name in enumerate(names, start=1):\n    print(number, name)", "exampleOut": "1 Ana\n2 Bo",
      "explain": { "en": "Starting enumerate at 1 creates human-friendly numbering.", "zh": "让 enumerate 从1开始，可以得到较符合日常使用的编号。" },
      "syntaxExamples": [
        { "token": "range(start, stop, step)", "label": { "en": "Build a number pattern", "zh": "建立数字序列" }, "code": "print(list(range(2, 7, 2)))", "result": "[2, 4, 6]", "mode": "python" },
        { "token": "range(stop)", "label": { "en": "Repeat a task three times", "zh": "重复执行任务三次" }, "code": "for attempt in range(3):\n    print(\"Send reminder\")", "result": "Send reminder\nSend reminder\nSend reminder", "mode": "python" },
        { "token": "range(start, stop)", "label": { "en": "Show working days", "zh": "显示工作日编号" }, "code": "for day in range(1, 6):\n    print(f\"Day {day}\")", "result": "Day 1\nDay 2\nDay 3\nDay 4\nDay 5", "mode": "python" },
        { "token": "range(start, stop, -1)", "label": { "en": "Create a countdown", "zh": "建立倒数计时" }, "code": "for seconds in range(3, 0, -1):\n    print(seconds)\nprint(\"Start\")", "result": "3\n2\n1\nStart", "mode": "python" },
        { "token": "range(0, stop, 2)", "label": { "en": "Select even numbers", "zh": "选择偶数" }, "code": "for number in range(0, 9, 2):\n    print(number)", "result": "0\n2\n4\n6\n8", "mode": "python" },
        { "token": "enumerate(items, start=1)", "label": { "en": "Number a work checklist", "zh": "为工作清单编号" }, "code": "tasks = [\"Reply email\", \"Update report\", \"Call client\"]\nfor number, task in enumerate(tasks, start=1):\n    print(f\"{number}. {task}\")", "result": "1. Reply email\n2. Update report\n3. Call client", "mode": "python" },
        { "token": "enumerate(items)", "label": { "en": "Find an item's position", "zh": "找出项目的位置" }, "code": "cities = [\"Penang\", \"Malacca\", \"Johor\"]\nfor index, city in enumerate(cities):\n    if city == \"Malacca\":\n        print(index)", "result": "1", "mode": "python" },
        { "token": "enumerate(items, start=1)", "label": { "en": "Process selected rows", "zh": "处理指定资料行" }, "code": "sales = [120, 85, 210]\nfor row, amount in enumerate(sales, start=1):\n    if amount >= 100:\n        print(f\"Row {row}: {amount}\")", "result": "Row 1: 120\nRow 3: 210", "mode": "python" }
      ],
      "exercise": { "en": "Print 1, 2, and 3 using range().", "zh": "使用 range() 输出1、2、3。", "starter": "# Write a range loop", "expected": "1\n2\n3", "hints": ["The start should be 1.", "The stop value is excluded.", "Use `range(1, 4)`."], "solution": "for number in range(1, 4):\n    print(number)" },
      "quiz": [
        ["What values come from `range(3)`?", "`range(3)` 会产生哪些值？", ["0, 1, 2", "1, 2, 3", "0, 1, 2, 3"], 0],
        ["Is the range stop value included?", "range 的结束值会包含吗？", ["No", "Yes", "Only for strings"], 0],
        ["What does the third range argument control?", "range 的第三个参数控制什么？", ["Step", "Filename", "Type"], 0],
        ["What does enumerate provide?", "enumerate 会提供什么？", ["Index and value", "Only a value", "Only a string"], 0],
        ["Why use `start=1` with enumerate?", "为什么在 enumerate 使用 `start=1`？", ["For numbering from 1", "To skip every item", "To reverse the list"], 0]
      ],
      "vocab": [["range", "整数范围", "An iterable sequence of integers.", "range(1, 4)"], ["enumerate", "枚举", "Pairs each item with an index.", "enumerate(names)"]],
      "sources": ["https://docs.python.org/3.14/tutorial/controlflow.html#the-range-function", "https://docs.python.org/3.14/tutorial/datastructures.html#looping-techniques"], "pythonVersion": "3.14"
    },
    {
      "id": "l2-while-control", "order": 5, "level": 2,
      "title": { "en": "Repeat while a condition is true", "zh": "条件为真时持续循环" },
      "short": { "en": "While & control", "zh": "while 与控制" },
      "sections": [
        ["Concept", "概念", "A `while` loop repeats while its condition remains true. `break` exits the nearest loop, `continue` skips to the next iteration, and `pass` is a placeholder that performs no action.", "`while` 会在条件保持为真时重复运行。`break` 会离开最近的循环，`continue` 会跳到下一次迭代，`pass` 是不执行任何操作的占位语句。"],
        ["Why it matters", "为什么重要", "While loops suit repetition whose length depends on changing state rather than a known collection.", "当重复次数取决于不断变化的状态，而不是已知集合时，while 循环很适合。"],
        ["Syntax", "语法", "Use `while condition:` and update something that can eventually make the condition false. Use `pass` when Python requires a statement but the intended behaviour has not been written yet.", "使用 `while 条件:`，并在循环中更新某个值，让条件最终可以变成假。当 Python 需要一条语句，但相关处理还未编写时，可以使用 `pass` 暂时占位。"]
      ],
      "rules": ["Make sure the condition can eventually become false.", "Use `break` and `continue` only when they make the flow clearer.", "Remember that `pass` does not skip or stop a loop; it only provides an empty placeholder statement."],
      "mistakes": ["Creating an accidental infinite loop.", "Placing the counter update after a `continue` that skips it."],
      "example": "count = 0\nwhile count < 3:\n    count += 1\n    if count == 2:\n        continue\n    print(count)", "exampleOut": "1\n3",
      "explain": { "en": "The counter changes every time; continue skips printing only when the value is 2.", "zh": "计数器每次都会改变；数值为2时，continue 只会跳过输出。" },
      "syntaxExamples": [
        { "token": "while condition", "label": { "en": "Countdown loop", "zh": "倒数循环" }, "code": "number = 3\nwhile number > 0:\n    print(number)\n    number -= 1", "result": "3\n2\n1", "mode": "python" },
        { "token": "while count < limit", "label": { "en": "Track task progress", "zh": "追踪任务进度" }, "code": "completed = 0\nwhile completed < 3:\n    completed += 1\n    print(f\"Completed: {completed}\")", "result": "Completed: 1\nCompleted: 2\nCompleted: 3", "mode": "python" },
        { "token": "while input_is_invalid", "label": { "en": "Validate user input", "zh": "验证用户输入" }, "code": "answer = \"\"\nwhile answer not in [\"yes\", \"no\"]:\n    answer = input(\"Continue? yes/no: \").strip().lower()\nprint(f\"Answer: {answer}\")", "stdin": "yes", "result": "Answer: yes", "mode": "python" },
        { "token": "while True + break", "label": { "en": "Stop after finding a match", "zh": "找到资料后停止" }, "code": "records = [\"pending\", \"approved\", \"closed\"]\nindex = 0\nwhile True:\n    if records[index] == \"approved\":\n        print(f\"Found at {index}\")\n        break\n    index += 1", "result": "Found at 1", "mode": "python" },
        { "token": "continue", "label": { "en": "Skip cancelled orders", "zh": "跳过已取消订单" }, "code": "orders = [\"paid\", \"cancelled\", \"paid\"]\nindex = 0\nwhile index < len(orders):\n    status = orders[index]\n    index += 1\n    if status == \"cancelled\":\n        continue\n    print(\"Process order\")", "result": "Process order\nProcess order", "mode": "python" },
        { "token": "pass", "label": { "en": "Leave a placeholder", "zh": "保留占位语句" }, "code": "count = 0\nwhile count < 3:\n    count += 1\n    if count == 2:\n        pass  # Add special handling later\n    print(count)", "result": "1\n2\n3", "mode": "python" },
        { "token": "while items", "label": { "en": "Process a task queue", "zh": "处理任务队列" }, "code": "tasks = [\"email\", \"report\", \"backup\"]\nwhile tasks:\n    task = tasks.pop(0)\n    print(f\"Doing: {task}\")", "result": "Doing: email\nDoing: report\nDoing: backup", "mode": "python" },
        { "token": "while total < budget", "label": { "en": "Stop at a budget limit", "zh": "达到预算上限时停止" }, "code": "costs = [25, 40, 30]\ntotal = 0\nindex = 0\nwhile index < len(costs) and total + costs[index] <= 70:\n    total += costs[index]\n    index += 1\nprint(f\"Total: {total}\")", "result": "Total: 65", "mode": "python" }
      ],
      "exercise": { "en": "Use a while loop to print 2, 1, then Done.", "zh": "使用 while 循环输出2、1，然后输出 Done。", "starter": "number = 2\n# Add the loop", "expected": "2\n1\nDone", "hints": ["Loop while number is above 0.", "Decrease number inside the loop.", "Print Done after the loop."], "solution": "number = 2\nwhile number > 0:\n    print(number)\n    number -= 1\nprint(\"Done\")" },
      "quiz": [
        ["When does a while loop repeat?", "while 循环何时重复？", ["While its condition is true", "Exactly once", "Only for lists"], 0],
        ["What does `break` do?", "`break` 有什么作用？", ["Exits the nearest loop", "Restarts Python", "Creates a list"], 0],
        ["What does `continue` do?", "`continue` 有什么作用？", ["Moves to the next iteration", "Ends the file", "Returns a value"], 0],
        ["What commonly causes an infinite loop?", "什么通常会造成无限循环？", ["The condition never becomes false", "A clear counter update", "A short list"], 0],
        ["Where should a final Done message go?", "最后的 Done 信息应放在哪里？", ["After the loop", "Inside every iteration", "In the filename"], 0]
      ],
      "vocab": [["infinite loop", "无限循环", "A loop whose condition never becomes false.", "while True"], ["loop control", "循环控制", "Statements that change normal iteration flow.", "break and continue"]],
      "sources": ["https://docs.python.org/3.14/tutorial/introduction.html#first-steps-towards-programming", "https://docs.python.org/3.14/tutorial/controlflow.html#break-and-continue-statements"], "pythonVersion": "3.14"
    },
    {
      "id": "l2-lists", "order": 6, "level": 2,
      "title": { "en": "Work with lists", "zh": "使用 List" },
      "short": { "en": "Lists", "zh": "List" },
      "sections": [
        ["Concept", "概念", "A list is an ordered, mutable collection. Items use zero-based indexes and lists provide methods such as `append()`, `remove()`, and `pop()`.", "List 是有顺序且可修改的集合。项目使用从0开始的索引，并提供 `append()`、`remove()`、`pop()` 等方法。"],
        ["Why it matters", "为什么重要", "Lists hold changing groups such as tasks, rows, filenames, or transaction amounts.", "List 可以保存会变化的项目组，例如任务、数据行、文件名或交易金额。"],
        ["Syntax", "语法", "Create a list with `[item1, item2]` and access an item with `items[index]`. `append(value)` adds an item to the end. `remove(value)` deletes the first matching value. `pop(index)` deletes an item and returns the deleted value; without an index, it removes the last item.", "使用 `[项目1, 项目2]` 建立 List，并用 `items[索引]` 访问项目。`append(值)` 会在 List 末尾添加项目；`remove(值)` 会删除第一个匹配的指定值；`pop(索引)` 会删除项目并返回被删除的值，没有填写索引时会删除最后一个项目。"]
      ],
      "rules": ["The first list index is 0.", "Methods such as append change the existing list."],
      "mistakes": ["Using an index outside the list range.", "Assigning the result of `append()` back to the list; append returns None."],
      "example": "tasks = [\"email\", \"report\"]\ntasks.append(\"backup\")\ntasks.remove(\"email\")\nprint(tasks)", "exampleOut": "['report', 'backup']",
      "explain": { "en": "The list changes in place: one item is added and one is removed.", "zh": "List 会直接改变：先新增一个项目，再移除一个项目。" },
      "syntaxExamples": [
        { "token": "index / slice", "label": { "en": "Read list positions", "zh": "读取 List 位置" }, "code": "numbers = [10, 20, 30]\nprint(numbers[0])\nprint(numbers[1:])", "result": "10\n[20, 30]", "mode": "python" },
        { "token": "append()", "label": { "en": "Add an item to the end", "zh": "在末尾添加项目" }, "code": "fruits = [\"apple\", \"banana\"]\nfruits.append(\"orange\")\nprint(fruits)", "result": "['apple', 'banana', 'orange']", "mode": "python" },
        { "token": "remove()", "label": { "en": "Delete a specified value", "zh": "删除指定的值" }, "code": "fruits = [\"apple\", \"banana\", \"apple\"]\nfruits.remove(\"apple\")\nprint(fruits)", "result": "['banana', 'apple']", "mode": "python" },
        { "token": "pop()", "label": { "en": "Delete and return an item", "zh": "删除并返回项目" }, "code": "fruits = [\"apple\", \"banana\", \"orange\"]\nremoved = fruits.pop()\nprint(removed)\nprint(fruits)", "result": "orange\n['apple', 'banana']", "mode": "python" }
      ],
      "exercise": { "en": "Add green to the colors list, then print its length and last item.", "zh": "把 green 加入 colors List，然后输出长度和最后一个项目。", "starter": "colors = [\"red\", \"blue\"]\n# Add green", "expected": "3\ngreen", "hints": ["Use append().", "Use len() for the size.", "Index -1 reads the last item."], "solution": "colors = [\"red\", \"blue\"]\ncolors.append(\"green\")\nprint(len(colors))\nprint(colors[-1])" },
      "quiz": [
        ["Are lists mutable?", "List 可以修改吗？", ["Yes", "No", "Only empty lists"], 0],
        ["What is the first index?", "第一个索引是什么？", ["0", "1", "-2"], 0],
        ["What does append do?", "append 有什么作用？", ["Adds an item to the end", "Deletes the list", "Sorts a file"], 0],
        ["What does index -1 select?", "索引 -1 会选择什么？", ["The last item", "The first item", "No item"], 0],
        ["What does a slice return?", "切片会返回什么？", ["A new list section", "A loop", "A Boolean only"], 0]
      ],
      "vocab": [["mutable", "可修改", "Able to change after creation.", "list.append()"], ["index", "索引", "A numeric position in a sequence.", "items[0]"]],
      "sources": ["https://docs.python.org/3.14/tutorial/datastructures.html#more-on-lists", "https://docs.python.org/3.14/tutorial/introduction.html#lists"], "pythonVersion": "3.14"
    },
    {
      "id": "l2-tuples", "order": 7, "level": 2,
      "title": { "en": "Keep fixed groups with tuples", "zh": "使用 Tuple 保存固定组合" },
      "short": { "en": "Tuples", "zh": "Tuple" },
      "sections": [
        ["Concept", "概念", "A tuple is an ordered sequence that cannot have its items reassigned. Commas create tuples, and values can be unpacked into variables.", "Tuple 是有顺序、项目不能重新赋值的序列。逗号可以建立 Tuple，并可把其中的值解包到变量。"],
        ["Why it matters", "为什么重要", "Tuples clearly represent fixed records such as coordinates, dimensions, or a returned pair of values.", "Tuple 很适合表示固定记录，例如坐标、尺寸或函数返回的一对值。"],
        ["Syntax", "语法", "Use `(a, b)` for a tuple, `(value,)` for one item, and `x, y = pair` to unpack.", "使用 `(a, b)` 建立 Tuple；单一项目要写 `(值,)`；用 `x, y = pair` 解包。"]
      ],
      "rules": ["A one-item tuple needs a trailing comma.", "Unpacking needs the same number of variables and values."],
      "mistakes": ["Trying to replace a tuple item.", "Writing `(value)` and expecting a one-item tuple."],
      "example": "point = (3, 4)\nx, y = point\nprint(x + y)", "exampleOut": "7",
      "explain": { "en": "Unpacking assigns the first tuple value to x and the second to y.", "zh": "解包会把 Tuple 的第一个值交给 x，第二个值交给 y。" },
      "syntaxExamples": [{ "token": "(value,)", "label": { "en": "One-item tuple", "zh": "单一项目 Tuple" }, "code": "single = (\"Python\",)\nprint(type(single).__name__)\nprint(len(single))", "result": "tuple\n1", "mode": "python" }],
      "exercise": { "en": "Unpack dimensions (5, 6) and print the area.", "zh": "解包尺寸 (5, 6)，然后输出面积。", "starter": "dimensions = (5, 6)\n# Unpack and calculate", "expected": "30", "hints": ["Use two variables on the left.", "Write width, height = dimensions.", "Multiply width by height."], "solution": "dimensions = (5, 6)\nwidth, height = dimensions\nprint(width * height)" },
      "quiz": [
        ["Can tuple items be reassigned?", "Tuple 项目可以重新赋值吗？", ["No", "Yes", "Only strings"], 0],
        ["What creates a one-item tuple?", "怎样建立单一项目 Tuple？", ["A trailing comma", "A colon", "append()"], 0],
        ["What is unpacking?", "什么是解包？", ["Assigning sequence values to variables", "Deleting a file", "Starting a loop"], 0],
        ["Are tuples ordered?", "Tuple 有顺序吗？", ["Yes", "No", "Only when empty"], 0],
        ["Which is a tuple?", "哪个是 Tuple？", ["(1, 2)", "{1: 2}", "{1, 2}"], 0]
      ],
      "vocab": [["immutable", "不可修改", "Unable to reassign items after creation.", "tuple"], ["unpacking", "解包", "Assigning sequence items to separate variables.", "x, y = point"]],
      "sources": ["https://docs.python.org/3.14/tutorial/datastructures.html#tuples-and-sequences"], "pythonVersion": "3.14"
    },
    {
      "id": "l2-sets", "order": 8, "level": 2,
      "title": { "en": "Keep unique values with sets", "zh": "使用 Set 保存唯一值" },
      "short": { "en": "Sets", "zh": "Set" },
      "sections": [
        ["Concept", "概念", "A set is an unordered collection without duplicate elements. It supports membership tests, set operations, and methods that modify the original set.", "Set 是没有重复项目、没有固定顺序的集合。它支持成员检查、集合运算，以及会修改原 Set 的方法。"],
        ["Why it matters", "为什么重要", "Sets quickly remove duplicates, compare groups, and maintain a changing collection of unique values.", "Set 可以快速去除重复值、比较群组，并维护会变化的唯一值集合。"],
        ["Syntax", "语法", "Use `{a, b}` for a populated set and `set()` for an empty set. Use `|` for union, `&` for intersection, `-` for difference, and `^` for symmetric difference. Methods such as `add()` and `update()` change the original set.", "使用 `{a, b}` 建立有内容的 Set，空 Set 必须使用 `set()`。`|` 是并集，`&` 是交集，`-` 是差集，`^` 是对称差集。`add()`、`update()` 等方法会修改原 Set。"]
      ],
      "rules": ["Use set(), not {}, for an empty set.", "Do not depend on set display order.", "Use discard() when a value may not exist; remove() raises KeyError when it is absent.", "Use sorted() only when you need a stable order for display."],
      "mistakes": ["Expecting duplicates to remain.", "Assuming `{}` creates an empty set; it creates a dictionary.", "Expecting pop() to remove a particular item from a multi-item set."],
      "example": "items = {\"apple\", \"banana\", \"apple\"}\nprint(len(items))\nprint(\"apple\" in items)", "exampleOut": "2\nTrue",
      "explain": { "en": "The duplicate apple is stored once, and membership testing returns True.", "zh": "重复的 apple 只会保存一次，成员检查会返回 True。" },
      "syntaxExamples": [
        { "token": "&", "label": { "en": "Set intersection", "zh": "Set 交集" }, "code": "common = {1, 2, 3} & {2, 3, 4}\nprint(sorted(common))", "result": "[2, 3]", "mode": "python" },
        { "token": "|", "label": { "en": "Set union", "zh": "Set 并集" }, "code": "combined = {1, 2, 3} | {2, 3, 4}\nprint(sorted(combined))", "result": "[1, 2, 3, 4]", "mode": "python" },
        { "token": "-", "label": { "en": "Set difference · left only", "zh": "Set 差集 · 只在左边" }, "code": "left_only = {1, 2, 3} - {2, 3, 4}\nprint(sorted(left_only))", "result": "[1]", "mode": "python" }
        ,{ "token": "^", "label": { "en": "Symmetric difference", "zh": "对称差集" }, "code": "different = {1, 2, 3} ^ {2, 3, 4}\nprint(sorted(different))", "result": "[1, 4]", "mode": "python" }
        ,{ "token": "add(x)", "label": { "en": "Add one element", "zh": "加入一个元素" }, "code": "colors = {\"red\", \"blue\"}\ncolors.add(\"green\")\nprint(sorted(colors))", "result": "['blue', 'green', 'red']", "mode": "python" }
        ,{ "token": "remove(x)", "label": { "en": "Remove an existing element", "zh": "删除存在的元素" }, "code": "colors = {\"red\", \"blue\"}\ncolors.remove(\"red\")\nprint(sorted(colors))", "result": "['blue']", "mode": "python" }
        ,{ "token": "discard(x)", "label": { "en": "Remove safely", "zh": "安全删除元素" }, "code": "colors = {\"red\", \"blue\"}\ncolors.discard(\"green\")\nprint(sorted(colors))", "result": "['blue', 'red']", "mode": "python" }
        ,{ "token": "pop()", "label": { "en": "Remove and return an arbitrary element", "zh": "删除并返回任意元素" }, "code": "colors = {\"red\"}\nremoved = colors.pop()\nprint(removed)\nprint(len(colors))", "result": "red\n0", "mode": "python" }
        ,{ "token": "clear()", "label": { "en": "Clear a set", "zh": "清空 Set" }, "code": "colors = {\"red\", \"blue\"}\ncolors.clear()\nprint(len(colors))", "result": "0", "mode": "python" }
        ,{ "token": "update(other)", "label": { "en": "Add all values from another set", "zh": "加入另一组全部元素" }, "code": "colors = {\"red\", \"blue\"}\ncolors.update({\"blue\", \"green\"})\nprint(sorted(colors))", "result": "['blue', 'green', 'red']", "mode": "python" }
        ,{ "token": "intersection_update(other)", "label": { "en": "Keep common values only", "zh": "只保留共有元素" }, "code": "colors = {\"red\", \"blue\", \"green\"}\ncolors.intersection_update({\"blue\", \"green\", \"black\"})\nprint(sorted(colors))", "result": "['blue', 'green']", "mode": "python" }
        ,{ "token": "difference_update(other)", "label": { "en": "Remove matching values", "zh": "删除重复元素" }, "code": "colors = {\"red\", \"blue\", \"green\"}\ncolors.difference_update({\"blue\", \"black\"})\nprint(sorted(colors))", "result": "['green', 'red']", "mode": "python" }
      ],
      "relationMethods": [
        { "token": "issubset(other)", "title": { "en": "Is the left set contained in the other set?", "zh": "左边的 Set 是否完全包含在另一组里面？" }, "meaning": { "en": "Returns True when every element in the left set also exists in `other`.", "zh": "当左边 Set 的全部元素都存在于 `other` 时，返回 True。" }, "code": "required = {\"email\", \"phone\"}\nprovided = {\"name\", \"email\", \"phone\"}\nprint(required.issubset(provided))", "result": "True" },
        { "token": "issuperset(other)", "title": { "en": "Does the left set contain the other set?", "zh": "左边的 Set 是否完整包含另一组？" }, "meaning": { "en": "Returns True when the left set contains every element from `other`.", "zh": "当左边 Set 包含 `other` 的全部元素时，返回 True。" }, "code": "permissions = {\"read\", \"write\", \"share\"}\nneeded = {\"read\", \"write\"}\nprint(permissions.issuperset(needed))", "result": "True" },
        { "token": "isdisjoint(other)", "title": { "en": "Do the two sets have no shared elements?", "zh": "两组是否完全没有共同元素？" }, "meaning": { "en": "Returns True only when the two sets have no element in common.", "zh": "只有在两组完全没有共同元素时，才返回 True。" }, "code": "morning = {\"Ana\", \"Bo\"}\nevening = {\"Chen\", \"Dina\"}\nprint(morning.isdisjoint(evening))", "result": "True" }
      ],
      "exercise": { "en": "Convert the values list to a set and print how many unique values it contains.", "zh": "把 values List 转换成 Set，并输出其中唯一值的数量。", "starter": "values = [1, 1, 2, 3, 3]\n# Create a set", "expected": "3", "hints": ["Pass the list to set().", "Store the result.", "Use len()."], "solution": "values = [1, 1, 2, 3, 3]\nunique_values = set(values)\nprint(len(unique_values))" },
      "quiz": [
        ["Does a set keep duplicates?", "Set 会保留重复值吗？", ["No", "Yes", "Only numbers"], 0],
        ["How do you create an empty set?", "怎样建立空 Set？", ["set()", "{}", "[]"], 0],
        ["Is set order guaranteed?", "Set 顺序有保证吗？", ["No", "Yes", "Only alphabetically"], 0],
        ["Which operator finds intersection?", "哪个运算符计算交集？", ["&", "|", "+"], 0],
        ["What is a common set use?", "Set 常见用途是什么？", ["Removing duplicates", "Keeping repeated positions", "Formatting files"], 0]
      ],
      "vocab": [["unique", "唯一", "Appearing only once in a set.", "duplicates removed"], ["intersection", "交集", "Values shared by both sets.", "a & b"], ["union", "并集", "All values appearing in either set.", "a | b"]],
      "sources": ["https://docs.python.org/3.14/tutorial/datastructures.html#sets"], "pythonVersion": "3.14"
    },
    {
      "id": "l2-dictionaries", "order": 9, "level": 2,
      "title": { "en": "Store key-value data", "zh": "保存键值数据" },
      "short": { "en": "Dictionaries", "zh": "Dictionary" },
      "sections": [
        ["Concept", "概念", "A dictionary maps unique keys to values. Read with `data[key]`, add or update by assignment, and use `get()` when a key may be missing.", "Dictionary 把唯一的 key 对应到 value。使用 `data[key]` 读取，以赋值新增或更新；key 可能不存在时可使用 `get()`。"],
        ["Why it matters", "为什么重要", "Dictionaries represent labelled records such as profiles, settings, product details, and lookup tables.", "Dictionary 可以表示带有标签的记录，例如个人资料、设置、产品详情及查询表。"],
        ["Syntax", "语法", "Use `dict` for the built-in dictionary type and `{}` to create an empty dictionary. Read safely with `get()`, inspect keys or values with `keys()` and `values()`, use `items()` for key-value pairs, and use the built-in `len(data)` function to count those pairs.", "`dict` 是内置字典类型，`{}` 用于创建空字典。使用 `get()` 安全读取，使用 `keys()` 与 `values()` 查看所有键或值，使用 `items()` 查看键值配对，并使用内置函数 `len(data)` 计算 Dictionary 中有多少组 Key-Value 配对。"]
      ],
      "syntaxReference": [
        { "token": "dict", "kind": { "en": "Built-in type", "zh": "内置数据类型" }, "meaning": { "en": "Represents the dictionary type.", "zh": "表示字典类型。" } },
        { "token": "{}", "kind": { "en": "Dictionary syntax", "zh": "字典语法" }, "meaning": { "en": "Creates an empty dictionary.", "zh": "创建空字典。" } },
        { "token": "get()", "kind": { "en": "Dictionary method", "zh": "字典方法" }, "meaning": { "en": "Reads a value by key and can provide a default.", "zh": "根据 Key 读取 Value，并可提供默认值。" } },
        { "token": "keys()", "kind": { "en": "Dictionary method", "zh": "字典方法" }, "meaning": { "en": "Views all keys.", "zh": "查看所有 Keys。" } },
        { "token": "values()", "kind": { "en": "Dictionary method", "zh": "字典方法" }, "meaning": { "en": "Views all values.", "zh": "查看所有 Values。" } },
        { "token": "items()", "kind": { "en": "Dictionary method", "zh": "字典方法" }, "meaning": { "en": "Views all key-value pairs.", "zh": "查看所有 Key-Value 配对。" } },
        { "token": "len(data)", "kind": { "en": "Built-in function", "zh": "内置函数" }, "meaning": { "en": "Counts the number of key-value pairs in a dictionary.", "zh": "计算 Dictionary 里面有多少组 Key-Value 配对。" } }
      ],
      "rules": ["Keys must be unique and immutable.", "Use get() when a missing key is an expected possibility."],
      "mistakes": ["Using a list as a dictionary key.", "Accessing an absent key with brackets and unexpectedly receiving KeyError."],
      "example": "profile = {\"name\": \"Mia\", \"level\": 2}\nprint(profile[\"name\"])\nprint(profile.get(\"score\", 0))", "exampleOut": "Mia\n0",
      "explain": { "en": "Bracket access reads an existing key; get supplies 0 when score is missing.", "zh": "方括号读取存在的 key；score 不存在时，get 会提供默认值0。" },
      "syntaxExamples": [
        { "token": "key: value", "label": { "en": "Add a dictionary pair", "zh": "新增 Dictionary 配对" }, "code": "prices = {\"pen\": 2}\nprices[\"book\"] = 5\nprint(prices)", "result": "{'pen': 2, 'book': 5}", "mode": "python" },
        { "token": "dict / {}", "label": { "en": "Create dictionaries in two ways", "zh": "使用两种方式创建字典" }, "code": "empty = {}\nprofile = dict(name=\"Amy\", role=\"Analyst\")\nprint(type(empty).__name__)\nprint(profile)", "result": "dict\n{'name': 'Amy', 'role': 'Analyst'}", "mode": "python" },
        { "token": "get()", "label": { "en": "Read an optional key safely", "zh": "安全读取可能不存在的 Key" }, "code": "employee = {\"name\": \"Amy\"}\nprint(employee.get(\"name\"))\nprint(employee.get(\"department\", \"Not assigned\"))", "result": "Amy\nNot assigned", "mode": "python" },
        { "token": "keys / values / items", "label": { "en": "Inspect and loop through dictionary data", "zh": "查看并循环读取字典数据" }, "code": "sales = {\"Jan\": 120, \"Feb\": 150}\nprint(list(sales.keys()))\nprint(list(sales.values()))\nfor month, amount in sales.items():\n    print(month, amount)", "result": "['Jan', 'Feb']\n[120, 150]\nJan 120\nFeb 150", "mode": "python" },
        { "token": "len(data)", "label": { "en": "Count dictionary pairs", "zh": "计算 Dictionary 配对数量" }, "code": "data = {\"name\": \"Amy\", \"role\": \"Analyst\", \"level\": 2}\nprint(len(data))", "result": "3", "mode": "python" }
      ],
      "exercise": { "en": "Update apples to 5 in the inventory dictionary and print the value.", "zh": "把 inventory Dictionary 中的 apples 更新为5，然后输出该值。", "starter": "inventory = {\"apples\": 2}\n# Update the value", "expected": "5", "hints": ["Use the apples key in brackets.", "Assign 5.", "Print the same key."], "solution": "inventory = {\"apples\": 2}\ninventory[\"apples\"] = 5\nprint(inventory[\"apples\"])" },
      "quiz": [
        ["What does a dictionary map?", "Dictionary 对应什么？", ["Keys to values", "Only indexes", "Files to errors"], 0],
        ["Must dictionary keys be unique?", "Dictionary key 必须唯一吗？", ["Yes", "No", "Only strings"], 0],
        ["What can get() avoid for a missing key?", "key 不存在时，get() 可以避免什么？", ["KeyError", "SyntaxError", "A loop"], 0],
        ["How do you update a value?", "怎样更新 value？", ["Assign to data[key]", "Use append only", "Rename Python"], 0],
        ["What does items() provide?", "items() 会提供什么？", ["Key-value pairs", "Only values", "Only errors"], 0]
      ],
      "vocab": [["key", "键", "A unique label used to find a dictionary value.", "profile['name']"], ["mapping", "映射", "A relationship from keys to values.", "dict"]],
      "sources": ["https://docs.python.org/3.14/tutorial/datastructures.html#dictionaries", "https://docs.python.org/3.14/tutorial/datastructures.html#looping-techniques"], "pythonVersion": "3.14"
    },
    {
      "id": "l2-functions", "order": 10, "level": 2,
      "title": { "en": "Define reusable functions", "zh": "定义可重复使用的函数" },
      "short": { "en": "Functions", "zh": "函数" },
      "sections": [
        ["Concept", "概念", "A function is a named block of code defined with `def`. Parameters receive input values when the function is called.", "函数是使用 `def` 定义的命名代码块。调用函数时，参数会接收输入值。"],
        ["Why it matters", "为什么重要", "Functions reduce repeated code and give one task a clear name that can be tested and reused.", "函数可以减少重复代码，并为一个任务提供清晰名称，方便测试和重复使用。"],
        ["Syntax", "语法", "Write `def name(parameters):`, indent the body, then call it with `name(arguments)`.", "写下 `def 名称(参数):`，缩进函数内容，然后用 `名称(实参)` 调用。"]
      ],
      "rules": ["Define a function before calling it in top-to-bottom script execution.", "Give a function one clear responsibility."],
      "mistakes": ["Forgetting parentheses when calling a function.", "Confusing a parameter name with the argument value supplied by the caller."],
      "example": "def greet(name):\n    return f\"Hello, {name}\"\n\nprint(greet(\"Sam\"))", "exampleOut": "Hello, Sam",
      "explain": { "en": "The argument Sam becomes the local parameter name, and return sends the created string back.", "zh": "实参 Sam 会成为函数内的参数 name，return 再把建立的字符串送回。" },
      "syntaxExamples": [{ "token": "def", "label": { "en": "Define and call", "zh": "定义与调用" }, "code": "def add(a, b):\n    return a + b\n\nprint(add(2, 3))", "result": "5", "mode": "python" }],
      "exercise": { "en": "Define square(number) and print square(6).", "zh": "定义 square(number)，然后输出 square(6)。", "starter": "# Define square\n# Print square(6)", "expected": "36", "hints": ["Start with def square(number):", "Return number * number.", "Call the function inside print()."], "solution": "def square(number):\n    return number * number\n\nprint(square(6))" },
      "quiz": [
        ["Which keyword defines a function?", "哪个关键字定义函数？", ["def", "for", "class"], 0],
        ["What is a parameter?", "什么是参数？", ["A name receiving an input value", "A file extension", "An error type"], 0],
        ["How is a function called?", "怎样调用函数？", ["Use its name and parentheses", "Use only def", "Use a comment"], 0],
        ["Why use functions?", "为什么使用函数？", ["To reuse organised code", "To remove all variables", "To avoid indentation"], 0],
        ["Where is a function body?", "函数内容在哪里？", ["In the indented block", "In the browser URL", "After every file"], 0]
      ],
      "vocab": [["function", "函数", "A named reusable block of code.", "def greet():"], ["parameter", "参数", "A local name that receives an argument.", "name in greet(name)"]],
      "sources": ["https://docs.python.org/3.14/tutorial/controlflow.html#defining-functions"], "pythonVersion": "3.14"
    },
    {
      "id": "l2-parameters-return", "order": 11, "level": 2,
      "title": { "en": "Use parameters and return values", "zh": "使用参数与返回值" },
      "short": { "en": "Parameters & return", "zh": "参数与 return" },
      "sections": [
        ["Concept", "概念", "Arguments supply values to parameters. A parameter may have a default, keyword arguments name their target, and `return` sends a result to the caller.", "实参会把值提供给参数。参数可以有默认值；关键字实参会写明目标参数；`return` 会把结果送回调用处。"],
        ["Why it matters", "为什么重要", "Flexible parameters let one function handle related cases without duplicated versions.", "灵活的参数让一个函数处理多个相关情况，不必复制多个版本。"],
        ["Syntax", "语法", "Define a default with `def total(price, quantity=1):`. Call by position or by keyword, such as `total(price=5, quantity=3)`.", "使用 `def total(price, quantity=1):` 定义默认值。调用时可以按位置，也可以使用关键字，例如 `total(price=5, quantity=3)`。"]
      ],
      "rules": ["Put required parameters before parameters with defaults.", "A return statement ends that function call and provides its value."],
      "mistakes": ["Placing a positional argument after a keyword argument.", "Printing inside a function when the caller actually needs a returned value."],
      "example": "def total(price, quantity=1):\n    return price * quantity\n\nprint(total(5))\nprint(total(price=5, quantity=3))", "exampleOut": "5\n15",
      "explain": { "en": "The first call uses the default quantity; the second names both arguments explicitly.", "zh": "第一次调用使用默认数量；第二次调用明确写出两个关键字实参。" },
      "syntaxExamples": [{ "token": "return", "label": { "en": "Return a calculated value", "zh": "返回计算结果" }, "code": "def discount(price, rate=0.1):\n    return price * (1 - rate)\n\nprint(discount(100))", "result": "90.0", "mode": "python" }],
      "exercise": { "en": "Define discounted(price, rate=0.1) and print discounted(200).", "zh": "定义 discounted(price, rate=0.1)，然后输出 discounted(200)。", "starter": "# Define discounted with a default rate\n# Print the result for 200", "expected": "180.0", "hints": ["Use rate=0.1 in the parameter list.", "Return price * (1 - rate).", "Call discounted(200)."], "solution": "def discounted(price, rate=0.1):\n    return price * (1 - rate)\n\nprint(discounted(200))" },
      "quiz": [
        ["What is an argument?", "什么是实参？", ["A value supplied in a function call", "A loop condition", "A file"], 0],
        ["What does a default parameter allow?", "默认参数有什么作用？", ["Calling with fewer arguments", "Deleting the function", "Skipping all code"], 0],
        ["What is a keyword argument?", "什么是关键字实参？", ["An argument naming its parameter", "A Python comment", "A list index"], 0],
        ["What does return do?", "return 有什么作用？", ["Sends a value to the caller", "Always prints", "Creates a module"], 0],
        ["What does a function without explicit return produce?", "没有明确 return 的函数会产生什么？", ["None", "Zero", "An empty list"], 0]
      ],
      "vocab": [["argument", "实参", "A value supplied in a function call.", "total(5)"], ["return value", "返回值", "The result sent back by a function.", "return price * quantity"]],
      "sources": ["https://docs.python.org/3.14/tutorial/controlflow.html#defining-functions", "https://docs.python.org/3.14/tutorial/controlflow.html#default-argument-values", "https://docs.python.org/3.14/tutorial/controlflow.html#keyword-arguments"], "pythonVersion": "3.14"
    }
  ]
};
