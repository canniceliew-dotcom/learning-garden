window.PYTHON_CURRICULUM = {
  "schemaVersion": 1,
  "pythonVersion": "3.14",
  "levels": [
    {
      "id": "beginner",
      "order": 1,
      "title": {
        "en": "Beginner",
        "zh": "初学者"
      },
      "lessons": [
        {
          "id": "install-check",
          "order": 1,
          "level": 1,
          "title": {
            "en": "Install and check Python",
            "zh": "安装并检查 Python"
          },
          "short": {
            "en": "Install",
            "zh": "安装"
          },
          "sections": [
            [
              "Concept",
              "概念",
              "Python must be installed before the PC terminal can run Python commands. On current Windows systems, the Python Install Manager can manage one or more Python runtimes.",
              "电脑终端要运行 Python 命令，必须先安装 Python。在目前的 Windows 系统中，可以使用 Python Install Manager 管理一个或多个 Python 运行版本。"
            ],
            [
              "Why it matters",
              "为什么重要",
              "Checking the version confirms that Windows can find Python and tells you which language version your code will use.",
              "检查版本可以确认 Windows 找得到 Python，也能知道代码正在使用哪个语言版本。"
            ],
            [
              "Syntax",
              "语法",
              "Open a terminal and run `python --version`. You can also use `py list` to see runtimes managed on Windows.",
              "打开终端并运行 `python --version`。在 Windows 中，也可以用 `py list` 查看已经管理的运行版本。"
            ]
          ],
          "rules": [
            "Type terminal commands without Python prompt symbols such as `>>>`.",
            "Record the major and minor version, such as Python 3.14."
          ],
          "mistakes": [
            "Typing `python --version` inside a Python script instead of the terminal.",
            "Assuming Python is missing before checking both `python` and `py`."
          ],
          "example": "import sys\nprint(f\"Python {sys.version_info.major}.{sys.version_info.minor} is ready\")",
          "exampleOut": "Python 3.14 is ready",
          "explain": {
            "en": "The `sys` module lets this example read the running Python version. Your PC currently reports Python 3.14.6.",
            "zh": "这个示例通过 `sys` 模块读取正在运行的 Python 版本。你的电脑目前显示 Python 3.14.6。"
          },
          "syntaxExamples": [
            {
              "token": "$",
              "label": { "en": "Check the Python version", "zh": "检查 Python 版本" },
              "code": "python --version",
              "result": "Python 3.14.x",
              "mode": "terminal"
            },
            {
              "token": "py",
              "label": { "en": "List managed runtimes", "zh": "列出已管理的运行版本" },
              "code": "py list",
              "result": "Installed Python runtimes are listed",
              "mode": "terminal"
            }
          ],
          "exercise": {
            "en": "Print the message `Python setup checked`.",
            "zh": "输出信息 `Python setup checked`。",
            "starter": "print(\"Python setup checked\")",
            "expected": "Python setup checked",
            "hints": [
              "This practice uses `print()`.",
              "The message is text, so it needs quotes.",
              "Use `print(\"Python setup checked\")`."
            ],
            "solution": "print(\"Python setup checked\")"
          },
          "quiz": [
            [
              "Where should you run `python --version`?",
              "应该在哪里运行 `python --version`？",
              [
                "In the terminal",
                "Inside an Excel cell",
                "Inside a quoted string"
              ],
              0
            ],
            [
              "What does a version check confirm?",
              "检查版本可以确认什么？",
              [
                "Windows can find Python",
                "Every program has no errors",
                "The internet is always connected"
              ],
              0
            ],
            [
              "Which command shows the default Python version?",
              "哪个命令会显示默认 Python 版本？",
              [
                "python --version",
                "python = version",
                "print --python"
              ],
              0
            ],
            [
              "What does `py list` help show on Windows?",
              "Windows 中的 `py list` 可以显示什么？",
              [
                "Available Python runtimes",
                "Excel worksheets",
                "Python variables in a script"
              ],
              0
            ],
            [
              "Which part of `3.14.6` is the major version?",
              "`3.14.6` 中哪一部分是主版本？",
              [
                "3",
                "14",
                "6"
              ],
              0
            ]
          ],
          "vocab": [
            [
              "runtime",
              "运行版本",
              "The installed Python program that executes code.",
              "Python 3.14"
            ],
            [
              "version",
              "版本",
              "A numbered release of Python.",
              "3.14.6"
            ],
            [
              "terminal",
              "终端",
              "A text window for running commands.",
              "python --version"
            ]
          ],
          "sources": [
            "https://docs.python.org/3.14/using/windows.html#installation",
            "https://docs.python.org/3.14/using/windows.html#basic-use"
          ],
          "pythonVersion": "3.14"
        },
        {
          "id": "interpreter-files",
          "order": 2,
          "level": 1,
          "title": {
            "en": "Interpreter and Python files",
            "zh": "解释器与 Python 文件"
          },
          "short": {
            "en": "Run code",
            "zh": "运行代码"
          },
          "sections": [
            [
              "Concept",
              "概念",
              "The Python interpreter reads and runs Python instructions. You can try one instruction interactively or save several instructions in a `.py` file.",
              "Python 解释器会读取并运行 Python 指令。你可以互动式地尝试一条指令，也可以把多条指令保存到 `.py` 文件。"
            ],
            [
              "Why it matters",
              "为什么重要",
              "Interactive mode is useful for quick experiments. A script file is better when you want to save, rerun, or improve a program.",
              "互动模式适合快速试验。想保存、重复运行或改进程序时，脚本文件会更合适。"
            ],
            [
              "Syntax",
              "语法",
              "Run `python` to enter interactive mode. Save code as `report.py`, then run it with `python report.py`.",
              "运行 `python` 进入互动模式。把代码保存为 `report.py`，再使用 `python report.py` 运行。"
            ]
          ],
          "rules": [
            "A Python source file normally ends in `.py`.",
            "Run a saved script from the folder that contains it, or provide its path."
          ],
          "mistakes": [
            "Saving a script as `report.py.txt` because file extensions are hidden.",
            "Typing the interactive prompt symbols `>>>` into the saved file."
          ],
          "example": "file_name = \"monthly_report.py\"\nprint(f\"Run {file_name} with Python\")",
          "exampleOut": "Run monthly_report.py with Python",
          "explain": {
            "en": "The example stores a typical Python filename and prints a reminder. The `.py` ending identifies a Python source file.",
            "zh": "示例保存了一个常见的 Python 文件名并显示提示。`.py` 结尾表示它是 Python 源代码文件。"
          },
          "syntaxExamples": [
            {
              "token": ">>>",
              "label": { "en": "Enter interactive mode", "zh": "进入互动模式" },
              "code": "python",
              "result": ">>>",
              "mode": "terminal"
            },
            {
              "token": ".py",
              "label": { "en": "Run a Python file", "zh": "运行 Python 文件" },
              "code": "# report.py\nprint(\"Monthly report ready\")\n\n> python report.py",
              "result": "Monthly report ready",
              "mode": "terminal"
            }
          ],
          "exercise": {
            "en": "Print the filename `first_script.py`.",
            "zh": "输出文件名 `first_script.py`。",
            "starter": "file_name = \"first_script.py\"\nprint(file_name)",
            "expected": "first_script.py",
            "hints": [
              "A filename is text.",
              "Store it in `file_name`.",
              "Print the variable without quotes."
            ],
            "solution": "file_name = \"first_script.py\"\nprint(file_name)"
          },
          "quiz": [
            [
              "What runs Python instructions?",
              "什么会运行 Python 指令？",
              [
                "The Python interpreter",
                "A spreadsheet formula",
                "A picture viewer"
              ],
              0
            ],
            [
              "Which filename is a Python source file?",
              "哪个文件名是 Python 源代码文件？",
              [
                "report.py",
                "report.xlsx",
                "report.jpg"
              ],
              0
            ],
            [
              "Which command runs a saved file named `report.py`?",
              "哪个命令会运行 `report.py`？",
              [
                "python report.py",
                "print report.py",
                "report.py = python"
              ],
              0
            ],
            [
              "When is interactive mode useful?",
              "互动模式适合什么情况？",
              [
                "Quick experiments",
                "Saving a large workbook",
                "Changing a file extension"
              ],
              0
            ],
            [
              "Should `>>>` be copied into a `.py` file?",
              "应该把 `>>>` 复制到 `.py` 文件吗？",
              [
                "No",
                "Yes, before every line",
                "Only after print"
              ],
              0
            ]
          ],
          "vocab": [
            [
              "interpreter",
              "解释器",
              "The program that reads and runs Python code.",
              "python"
            ],
            [
              "script",
              "脚本",
              "Python instructions saved in a file.",
              "report.py"
            ],
            [
              "interactive mode",
              "互动模式",
              "A mode that runs one instruction at a time.",
              ">>> print(2 + 3)"
            ]
          ],
          "sources": [
            "https://docs.python.org/3.14/tutorial/interpreter.html",
            "https://docs.python.org/3.14/using/windows.html#basic-use"
          ],
          "pythonVersion": "3.14"
        },
        {
          "id": "basics",
          "order": 3,
          "level": 1,
          "title": {
            "en": "Print output",
            "zh": "输出内容"
          },
          "short": {
            "en": "Print",
            "zh": "输出"
          },
          "sections": [
            [
              "Concept",
              "概念",
              "`print()` asks Python to show information on the screen. The information can be text, a number, or a calculation result.",
              "`print()` 会让 Python 在屏幕上显示资料。资料可以是文字、数字或计算结果。"
            ],
            [
              "Why it matters",
              "为什么重要",
              "Visible output lets you confirm what a program did. It is also a simple way to inspect values while learning and debugging.",
              "看得到输出结果，才能确认程序做了什么。学习和检查错误时，也可以用它查看数值。"
            ],
            [
              "Syntax",
              "语法",
              "Write `print(...)`. Put text between matching quotes, but write variable names and calculations without quotes.",
              "写成 `print(...)`。文字放在成对引号内；变量名称和计算式不用引号。"
            ]
          ],
          "rules": [
            "Python uses the lowercase name `print`.",
            "Text needs matching quotes; numbers do not."
          ],
          "mistakes": [
            "Writing `Print` with a capital letter.",
            "Forgetting a closing quote or parenthesis."
          ],
          "example": "print(\"Invoice report ready\")\nprint(3 + 4)",
          "exampleOut": "Invoice report ready\n7",
          "explain": {
            "en": "The first line shows text. The second line calculates 3 + 4 before showing the answer.",
            "zh": "第一行显示文字。第二行先计算 3 + 4，再显示答案。"
          },
          "syntaxExamples": [
            {
              "token": "print",
              "label": { "en": "Print quoted text", "zh": "输出引号中的文字" },
              "code": "print(\"Hello, Python\")",
              "result": "Hello, Python"
            },
            {
              "token": "name",
              "label": { "en": "Print a variable without quotes", "zh": "不加引号输出变量" },
              "code": "message = \"Ready\"\nprint(message)",
              "result": "Ready"
            },
            {
              "token": "3 + 4",
              "label": { "en": "Print a calculation without quotes", "zh": "不加引号输出计算结果" },
              "code": "print(3 + 4)",
              "result": "7"
            }
          ],
          "exercise": {
            "en": "Print the words: Report complete",
            "zh": "输出文字：Report complete",
            "starter": "print(\"Report complete\")",
            "expected": "Report complete",
            "hints": [
              "Use `print()`.",
              "Put the words inside matching quotes.",
              "Complete: `print(\"Report complete\")`."
            ],
            "solution": "print(\"Report complete\")"
          },
          "quiz": [
            [
              "What does `print()` do?",
              "`print()` 会做什么？",
              [
                "Shows output",
                "Stores a variable",
                "Installs Python"
              ],
              0
            ],
            [
              "Which value is text?",
              "哪一个数值是文字？",
              [
                "\"Total\"",
                "Total",
                "3 + 4"
              ],
              0
            ],
            [
              "Which spelling is correct?",
              "哪个拼写正确？",
              [
                "print",
                "Print",
                "PRINT"
              ],
              0
            ],
            [
              "What surrounds a text value?",
              "文字要用什么包围？",
              [
                "Matching quotes",
                "Square brackets",
                "A colon"
              ],
              0
            ],
            [
              "What will `print(2 + 3)` show?",
              "`print(2 + 3)` 会显示什么？",
              [
                "5",
                "23",
                "An error"
              ],
              0
            ]
          ],
          "vocab": [
            [
              "print",
              "输出",
              "Show a value on the screen.",
              "print(\"Ready\")"
            ],
            [
              "output",
              "输出结果",
              "Information produced by a program.",
              "Ready"
            ]
          ],
          "sources": [
            "https://docs.python.org/3.14/builtins/functions.html#print"
          ],
          "pythonVersion": "3.14"
        },
        {
          "id": "variables",
          "order": 4,
          "level": 1,
          "title": {
            "en": "Variables",
            "zh": "变量"
          },
          "short": {
            "en": "Variables",
            "zh": "变量"
          },
          "sections": [
            [
              "Concept",
              "概念",
              "A variable is a name connected to a value. It is similar to giving an Excel cell a meaningful label.",
              "变量是连接到某个数值的名称。它类似于给 Excel 单元格一个有意义的标签。"
            ],
            [
              "Why it matters",
              "为什么重要",
              "A good variable name lets you reuse information and makes a calculation easier to read.",
              "清楚的变量名称可以重复使用资料，也能让计算更容易阅读。"
            ],
            [
              "Syntax",
              "语法",
              "Use one equals sign to assign a value: `invoice_count = 12`.",
              "使用一个等号来赋值：`invoice_count = 12`。"
            ]
          ],
          "rules": [
            "Start a name with a letter or underscore, not a number.",
            "Use meaningful lowercase names with underscores between words."
          ],
          "mistakes": [
            "Putting spaces inside a variable name.",
            "Adding quotes when you want the stored value instead of the name as text."
          ],
          "example": "invoice_count = 12\nprint(invoice_count)\nprint(invoice_count + 3)",
          "exampleOut": "12\n15",
          "explain": {
            "en": "The name keeps the number 12. Python reads the stored value whenever the name appears.",
            "zh": "这个名称保存数字 12。每次出现这个名称时，Python 都会读取已保存的数值。"
          },
          "syntaxExamples": [
            {
              "token": "=",
              "label": { "en": "Assign a value", "zh": "赋值" },
              "code": "invoice_count = 12\nprint(invoice_count)",
              "result": "12"
            }
          ],
          "exercise": {
            "en": "Create `report_month` with the number 6, then print it.",
            "zh": "创建变量 `report_month`，保存数字 6，然后输出它。",
            "starter": "report_month = 6\nprint(report_month)",
            "expected": "6",
            "hints": [
              "Create the variable before printing it.",
              "Use `report_month = 6`.",
              "Print the variable name without quotes."
            ],
            "solution": "report_month = 6\nprint(report_month)"
          },
          "quiz": [
            [
              "What is a variable?",
              "变量是什么？",
              [
                "A name connected to a value",
                "A type of keyboard",
                "An error message"
              ],
              0
            ],
            [
              "Which name is valid?",
              "哪个名称有效？",
              [
                "invoice_total",
                "invoice total",
                "2total"
              ],
              0
            ],
            [
              "What does `x = 5` do?",
              "`x = 5` 会做什么？",
              [
                "Connects x to 5",
                "Compares x with 5",
                "Prints x"
              ],
              0
            ],
            [
              "How do you use the value stored in a variable?",
              "怎样使用变量储存的数值？",
              [
                "Write the variable name",
                "Always put the name in quotes",
                "Add a colon"
              ],
              0
            ],
            [
              "What is the output of `a = 2; print(a + 1)`?",
              "`a = 2; print(a + 1)` 的输出是什么？",
              [
                "3",
                "21",
                "a + 1"
              ],
              0
            ]
          ],
          "vocab": [
            [
              "variable",
              "变量",
              "A name connected to a stored value.",
              "total = 120"
            ],
            [
              "assign",
              "赋值",
              "Connect a name to a value.",
              "month = 6"
            ]
          ],
          "sources": [
            "https://docs.python.org/3.14/tutorial/introduction.html#using-python-as-a-calculator"
          ],
          "pythonVersion": "3.14"
        },
        {
          "id": "numbers-operators",
          "order": 5,
          "level": 1,
          "title": {
            "en": "Numbers and operators",
            "zh": "数字与运算符"
          },
          "short": {
            "en": "Numbers",
            "zh": "数字"
          },
          "sections": [
            [
              "Concept",
              "概念",
              "Python can calculate with whole numbers and decimal numbers. Operators are symbols that tell Python which calculation to perform.",
              "Python 可以使用整数和小数进行计算。运算符是告诉 Python 要进行哪一种计算的符号。"
            ],
            [
              "Why it matters",
              "为什么重要",
              "Calculations are central to totals, rates, differences, percentages, and many future Excel automation tasks.",
              "合计、比率、差额、百分比以及未来的 Excel 自动化工作，都离不开计算。"
            ],
            [
              "Syntax",
              "语法",
              "Use `+`, `-`, `*`, and `/` for basic arithmetic. Use `**` for powers, `//` for floor division, and `%` for the remainder.",
              "基础运算使用 `+`、`-`、`*` 和 `/`。`**` 表示次方，`//` 表示向下取整除法，`%` 表示余数。"
            ]
          ],
          "rules": [
            "Multiplication and division are calculated before addition and subtraction.",
            "Use parentheses when you want part of a calculation to happen first."
          ],
          "mistakes": [
            "Using `x` instead of `*` for multiplication.",
            "Expecting `/` to return a whole number when the result is exact."
          ],
          "example": "subtotal = 120\ntax = subtotal * 0.08\nprint(subtotal + tax)",
          "exampleOut": "129.6",
          "explain": {
            "en": "Start with the seven arithmetic operators below. Each example shows the Python expression and the Result it produces. The final practical example combines multiplication and addition.",
            "zh": "先认识下面七个算术运算符。每个示例都会显示 Python 表达式及其 Result。最后的实际例子会结合乘法和加法。"
          },
          "operatorExamples": [
            [
              "+",
              "Addition",
              "加法",
              "10 + 3",
              "13"
            ],
            [
              "-",
              "Subtraction",
              "减法",
              "10 - 3",
              "7"
            ],
            [
              "*",
              "Multiplication",
              "乘法",
              "10 * 3",
              "30"
            ],
            [
              "/",
              "Division",
              "除法",
              "10 / 3",
              "3.3333333333333335"
            ],
            [
              "**",
              "Exponentiation",
              "乘方",
              "2 ** 3",
              "8"
            ],
            [
              "//",
              "Floor division",
              "向下取整除法",
              "10 // 3",
              "3"
            ],
            [
              "%",
              "Modulus",
              "取余数",
              "10 % 3",
              "1"
            ]
          ],
          "exercise": {
            "en": "Calculate 5 items at 12 dollars each and print the total.",
            "zh": "计算 5 件商品、每件 12 元的总额，并输出结果。",
            "starter": "items = 5\nprice = 12\nprint(items * price)",
            "expected": "60",
            "hints": [
              "Store the quantity and price separately.",
              "Multiplication uses `*`.",
              "Print `items * price`."
            ],
            "solution": "items = 5\nprice = 12\nprint(items * price)"
          },
          "quiz": [
            [
              "Which symbol multiplies numbers?",
              "哪个符号用于乘法？",
              [
                "*",
                "x",
                "#"
              ],
              0
            ],
            [
              "What is `10 - 3`?",
              "`10 - 3` 等于多少？",
              [
                "7",
                "13",
                "103"
              ],
              0
            ],
            [
              "What is `2 ** 3`?",
              "`2 ** 3` 等于多少？",
              [
                "8",
                "6",
                "23"
              ],
              0
            ],
            [
              "Which part runs first in `(2 + 3) * 4`?",
              "`(2 + 3) * 4` 中哪一部分先计算？",
              [
                "2 + 3",
                "3 * 4",
                "Nothing"
              ],
              0
            ],
            [
              "What type of result does `/` normally return?",
              "`/` 通常返回哪一种结果？",
              [
                "A float",
                "Always a string",
                "Always a Boolean"
              ],
              0
            ]
          ],
          "vocab": [
            [
              "operator",
              "运算符",
              "A symbol that performs an operation.",
              "+"
            ],
            [
              "arithmetic",
              "算术",
              "Number calculations such as addition and multiplication.",
              "5 * 12"
            ],
            [
              "expression",
              "表达式",
              "Code that produces a value.",
              "subtotal * 0.08"
            ]
          ],
          "sources": [
            "https://docs.python.org/3.14/tutorial/introduction.html#numbers"
          ],
          "pythonVersion": "3.14"
        },
        {
          "id": "strings",
          "order": 6,
          "level": 1,
          "title": {
            "en": "Strings",
            "zh": "字符串"
          },
          "short": {
            "en": "Strings",
            "zh": "字符串"
          },
          "sections": [
            [
              "Concept",
              "概念",
              "A string is text stored between matching single or double quotes. Each character has a position that Python can access.",
              "字符串是放在成对单引号或双引号之间的文字。每个字符都有一个可以由 Python 读取的位置。"
            ],
            [
              "Why it matters",
              "为什么重要",
              "Names, file paths, report labels, email subjects, and imported worksheet values are often strings.",
              "姓名、文件路径、报表标签、电邮标题和从工作表导入的数值，经常都是字符串。"
            ],
            [
              "Syntax",
              "语法",
              "Create text with quotes, join strings with `+`, repeat with `*`, and read a character with an index such as `name[0]`.",
              "使用引号建立文字，用 `+` 连接字符串，用 `*` 重复字符串，并用 `name[0]` 这样的索引读取字符。"
            ]
          ],
          "rules": [
            "String indexes start at 0, so the first character uses index 0.",
            "A string cannot be changed character by character after it is created."
          ],
          "mistakes": [
            "Using mismatched opening and closing quotes.",
            "Trying to join a string and a number without converting the number."
          ],
          "example": "department = \"Finance\"\nmessage = department + \" report\"\nprint(message)\nprint(department[0])",
          "exampleOut": "Finance report\nF",
          "explain": {
            "en": "The plus sign joins two strings. Index 0 reads the first character of `Finance`.",
            "zh": "加号会连接两个字符串。索引 0 会读取 `Finance` 的第一个字符。"
          },
          "syntaxExamples": [
            {
              "token": "\" \"",
              "label": { "en": "Create text with quotes", "zh": "使用引号建立文字" },
              "code": "name = \"Shirley\"\nprint(name)",
              "result": "Shirley"
            },
            {
              "token": "+",
              "label": { "en": "Join strings", "zh": "连接字符串" },
              "code": "print(\"Python\" + \" notes\")",
              "result": "Python notes"
            },
            {
              "token": "*",
              "label": { "en": "Repeat a string", "zh": "重复字符串" },
              "code": "print(\"Ha\" * 3)",
              "result": "HaHaHa"
            },
            {
              "token": "[0]",
              "label": { "en": "Read a character by index", "zh": "使用索引读取字符" },
              "code": "name = \"Finance\"\nprint(name[0])",
              "result": "F"
            }
          ],
          "exercise": {
            "en": "Join `Monthly` and ` Report` and print `Monthly Report`.",
            "zh": "连接 `Monthly` 和 ` Report`，并输出 `Monthly Report`。",
            "starter": "first = \"Monthly\"\nsecond = \" Report\"\nprint(first + second)",
            "expected": "Monthly Report",
            "hints": [
              "Both values are strings.",
              "The second string already starts with a space.",
              "Join them with `first + second`."
            ],
            "solution": "first = \"Monthly\"\nsecond = \" Report\"\nprint(first + second)"
          },
          "quiz": [
            [
              "What is a Python string?",
              "Python 字符串是什么？",
              [
                "Text between matching quotes",
                "Only a whole number",
                "A terminal command"
              ],
              0
            ],
            [
              "Which operator joins two strings?",
              "哪个运算符会连接两个字符串？",
              [
                "+",
                "/",
                "//"
              ],
              0
            ],
            [
              "What is the first index of a string?",
              "字符串的第一个索引是多少？",
              [
                "0",
                "1",
                "-2"
              ],
              0
            ],
            [
              "What does `\"Hi\" * 2` produce?",
              "`\"Hi\" * 2` 会产生什么？",
              [
                "HiHi",
                "Hi2",
                "An empty string"
              ],
              0
            ],
            [
              "Which expression reads the first letter of `name`?",
              "哪个表达式会读取 `name` 的第一个字母？",
              [
                "name[0]",
                "name[1]",
                "name(first)"
              ],
              0
            ]
          ],
          "vocab": [
            [
              "string",
              "字符串",
              "A sequence of text characters.",
              "\"Finance\""
            ],
            [
              "index",
              "索引",
              "A position inside a sequence, starting at 0.",
              "name[0]"
            ],
            [
              "concatenate",
              "连接",
              "Join strings together.",
              "first + second"
            ]
          ],
          "sources": [
            "https://docs.python.org/3.14/tutorial/introduction.html#text"
          ],
          "pythonVersion": "3.14"
        },
        {
          "id": "types",
          "order": 7,
          "level": 1,
          "title": {
            "en": "Data types and conversion",
            "zh": "数据类型与转换"
          },
          "short": {
            "en": "Types",
            "zh": "类型"
          },
          "sections": [
            [
              "Concept",
              "概念",
              "A data type describes the kind of value Python is handling, such as text, a whole number, or a decimal number.",
              "数据类型说明 Python 正在处理哪一种数值，例如文字、整数或小数。"
            ],
            [
              "Why it matters",
              "为什么重要",
              "The type controls which operations make sense. Python can add two numbers, but it will not silently mix text and a number.",
              "类型决定哪些操作是合理的。Python 可以把两个数字相加，但不会自动把文字和数字混合。"
            ],
            [
              "Syntax",
              "语法",
              "Use `type(value)` to inspect a value. Use `int()`, `float()`, or `str()` to create a converted value when the content is suitable.",
              "使用 `type(value)` 查看数值类型。内容合适时，可以使用 `int()`、`float()` 或 `str()` 建立转换后的数值。"
            ]
          ],
          "rules": [
            "`\"12\"` is text, while `12` is an integer.",
            "Conversion creates a new value; it does not automatically change the original variable.",
            "`float()` accepts a number or text written in a valid numeric format and returns a floating-point number.",
            "Some decimal fractions cannot be represented exactly by a binary floating-point number."
          ],
          "mistakes": [
            "Trying to add text and a number directly.",
            "Trying to convert text such as `\"twelve\"` with `int()` or `float()`.",
            "Expecting `float(original_value)` to change the original variable automatically."
          ],
          "example": "items_text = \"8\"\nitems = int(items_text)\nprint(items + 2)\nprint(type(items).__name__)",
          "exampleOut": "10\nint",
          "explain": {
            "en": "The quoted digits start as text. `int()` creates an integer, so Python can add 2 to it.",
            "zh": "带引号的数字最初是文字。`int()` 会建立一个整数，因此 Python 可以把它加上 2。"
          },
          "syntaxExamples": [
            {
              "token": "type",
              "label": { "en": "Inspect a value type", "zh": "检查数值类型" },
              "code": "value = 8\nprint(type(value).__name__)",
              "result": "int"
            },
            {
              "token": "int",
              "label": { "en": "Convert text to an integer", "zh": "把文字转换为整数" },
              "code": "print(int(\"12\") + 1)",
              "result": "13"
            },
            {
              "token": "float()",
              "label": { "en": "Convert numeric text to a float", "zh": "把数字格式的文字转换为浮点数" },
              "code": "value = float(\"2.5\")\nprint(value)\nprint(type(value).__name__)",
              "result": "2.5\nfloat"
            },
            {
              "token": "float()",
              "label": { "en": "Convert an integer to a float", "zh": "把整数转换为浮点数" },
              "code": "print(float(8))",
              "result": "8.0"
            },
            {
              "token": "float()",
              "label": { "en": "Use a converted float in a calculation", "zh": "使用转换后的浮点数进行计算" },
              "code": "price = float(\"12.50\")\nquantity = 2\nprint(price * quantity)",
              "result": "25.0"
            },
            {
              "token": "str",
              "label": { "en": "Convert a number to text", "zh": "把数字转换为文字" },
              "code": "invoice = 24\nprint(\"Invoice \" + str(invoice))",
              "result": "Invoice 24"
            }
          ],
          "knowledgeNotes": [
            {
              "title": {
                "en": "float() converts a number or numeric text to a floating-point number",
                "zh": "float() 把数字或数字格式的文字转换为浮点数"
              },
              "body": {
                "en": "float() is a built-in function. It returns a floating-point number from a number or a string written in a valid numeric format. Use it when a calculation needs a decimal value, including numeric text returned by input(). Text such as \"twelve\" cannot be converted and raises ValueError.",
                "zh": "float() 是一个内置函数，用于把数字或符合数字格式的字符串转换为浮点数，也就是可以带小数点的数字。当计算需要小数值时可以使用它，包括转换 input() 返回的数字文字。像 \"twelve\" 这样的文字不能转换，并会引发 ValueError。"
              },
              "code": "price = float(input(\"Price: \"))\nprint(price)\nprint(type(price).__name__)",
              "stdin": "12.50\n",
              "result": "12.5\nfloat",
              "runtimeOut": "Price: 12.5\nfloat"
            }
          ],
          "exercise": {
            "en": "Convert the text `45` to an integer, add 5, and print the result.",
            "zh": "把文字 `45` 转换成整数，加上 5，再输出结果。",
            "starter": "amount_text = \"45\"\namount = int(amount_text)\nprint(amount + 5)",
            "expected": "50",
            "hints": [
              "The original value is text.",
              "Use `int(amount_text)`.",
              "Print `amount + 5`."
            ],
            "solution": "amount_text = \"45\"\namount = int(amount_text)\nprint(amount + 5)"
          },
          "quiz": [
            [
              "Which value is an integer?",
              "哪个数值是整数？",
              [
                "8",
                "\"8\"",
                "8.0"
              ],
              0
            ],
            [
              "What type is `\"hello\"`?",
              "`\"hello\"` 是什么类型？",
              [
                "str",
                "int",
                "float"
              ],
              0
            ],
            [
              "What type is `2.5`?",
              "`2.5` 是什么类型？",
              [
                "float",
                "str",
                "bool"
              ],
              0
            ],
            [
              "Why use `type()`?",
              "为什么使用 `type()`？",
              [
                "To inspect a value's type",
                "To save a file",
                "To create a loop"
              ],
              0
            ],
            [
              "Which value is text?",
              "哪个数值是文字？",
              [
                "\"6\"",
                "6",
                "6.0"
              ],
              0
            ]
          ],
          "vocab": [
            [
              "data type",
              "数据类型",
              "The category of a value.",
              "type(3)"
            ],
            [
              "integer",
              "整数",
              "A whole number.",
              "items = 8"
            ],
            [
              "float",
              "浮点数",
              "A number with a decimal point.",
              "rate = 0.08"
            ]
          ],
          "sources": [
            "https://docs.python.org/3.14/builtins/functions.html#type",
            "https://docs.python.org/3.14/builtins/functions.html#float",
            "https://docs.python.org/3.14/tutorial/introduction.html#numbers"
          ],
          "pythonVersion": "3.14"
        },
        {
          "id": "user-input",
          "order": 8,
          "level": 1,
          "title": {
            "en": "User input",
            "zh": "用户输入"
          },
          "short": {
            "en": "Input",
            "zh": "输入"
          },
          "sections": [
            [
              "Concept",
              "概念",
              "`input()` pauses a program, shows an optional prompt, and waits for the user to type a response.",
              "`input()` 会暂停程序，显示可选提示，并等待用户输入回答。"
            ],
            [
              "Why it matters",
              "为什么重要",
              "Input lets one program work with different names, dates, quantities, or file paths without editing the code each time.",
              "输入功能让同一个程序可以处理不同的姓名、日期、数量或文件路径，而不需要每次修改代码。"
            ],
            [
              "Syntax",
              "语法",
              "Use `answer = input(\"Prompt: \")`. The returned value is always a string; convert it before doing number calculations.",
              "使用 `answer = input(\"提示：\")`。返回的数值一定是字符串；进行数字计算前要先转换。"
            ]
          ],
          "rules": [
            "`input()` returns a string, even when the user types digits.",
            "Convert numeric input with `int()` or `float()` before calculating."
          ],
          "mistakes": [
            "Trying to add 1 directly to the string returned by `input()`.",
            "Forgetting that the program waits until the user submits a response."
          ],
          "example": "name = input(\"Name: \")\nprint(f\"Welcome, {name}\")",
          "exampleInput": "Shirley\n",
          "exampleOut": "Name: Welcome, Shirley",
          "explain": {
            "en": "The prompt appears first. Python stores the typed name as text and inserts it into the welcome message.",
            "zh": "程序先显示提示。Python 把输入的姓名储存为文字，再放进欢迎信息。"
          },
          "syntaxExamples": [
            {
              "token": "input",
              "label": { "en": "Read text input", "zh": "读取文字输入" },
              "code": "name = input(\"Name: \")\nprint(f\"Welcome, {name}\")",
              "result": "Name: Welcome, Shirley",
              "stdin": "Shirley\n"
            },
            {
              "token": "int",
              "label": { "en": "Convert input before calculating", "zh": "计算前转换输入内容" },
              "code": "age_text = input(\"Age: \")\nage = int(age_text)\nprint(age + 1)",
              "result": "Age: 21",
              "stdin": "20\n"
            }
          ],
          "knowledgeNotes": [
            {
              "title": {
                "en": "One important rule about input()",
                "zh": "input() 有一个重要规则"
              },
              "body": {
                "en": "Whether the user enters a number or text, input() returns the value as a str by default. Each time the program runs, the user can enter a different name without changing the code. To use an entered age in a calculation, convert it with int().",
                "zh": "无论用户输入的是数字还是文字，input() 默认都会将输入结果作为 str（字符串）返回。每次运行程序时，用户都可以输入不同的名字，不需要修改代码。如果想用输入的年龄进行数学计算，可以使用 int() 进行转换。"
              },
              "code": "age = int(input(\"Age: \"))\nprint(age + 1)",
              "stdin": "25\n",
              "result": "26",
              "runtimeOut": "Age: 26"
            }
          ],
          "exercise": {
            "en": "Ask for an item count, convert it to an integer, add 5, and print the new total. Test input: 10.",
            "zh": "询问商品数量，把它转换成整数，加上 5，再输出新总数。测试输入：10。",
            "starter": "items = int(input(\"Items: \"))\nprint(items + 5)",
            "expected": "Items: 15",
            "hints": [
              "`input()` returns text.",
              "Wrap the input call with `int()`.",
              "Use `int(input(\"Items: \"))`, then add 5."
            ],
            "solution": "items = int(input(\"Items: \"))\nprint(items + 5)",
            "solutionInput": "10\n"
          },
          "quiz": [
            [
              "What does `input()` do?",
              "`input()` 会做什么？",
              [
                "Waits for a user response",
                "Deletes a variable",
                "Installs a package"
              ],
              0
            ],
            [
              "What type does `input()` return?",
              "`input()` 返回什么类型？",
              [
                "str",
                "Always int",
                "Always float"
              ],
              0
            ],
            [
              "How do you prepare whole-number input for arithmetic?",
              "怎样把整数输入用于计算？",
              [
                "Convert it with int()",
                "Put more quotes around it",
                "Use print()"
              ],
              0
            ],
            [
              "What is the text inside `input(\"Age: \")` called?",
              "`input(\"Age: \")` 中的文字叫什么？",
              [
                "A prompt",
                "A loop",
                "A module"
              ],
              0
            ],
            [
              "If the user types `12`, what does plain `input()` initially return?",
              "如果用户输入 `12`，普通 `input()` 最初返回什么？",
              [
                "The string \"12\"",
                "The integer 12",
                "The float 12.0"
              ],
              0
            ]
          ],
          "vocab": [
            [
              "input",
              "输入",
              "Information supplied by a user.",
              "input(\"Name: \")"
            ],
            [
              "prompt",
              "提示",
              "Text that tells the user what to enter.",
              "Name:"
            ],
            [
              "convert",
              "转换",
              "Change a value from one type to another.",
              "int(\"10\")"
            ]
          ],
          "sources": [
            "https://docs.python.org/3.14/builtins/functions.html#input",
            "https://docs.python.org/3.14/builtins/functions.html#int"
          ],
          "pythonVersion": "3.14"
        },
        {
          "id": "comparisons-booleans",
          "order": 9,
          "level": 1,
          "title": {
            "en": "Comparisons and Boolean values",
            "zh": "比较与布尔值"
          },
          "short": {
            "en": "Compare",
            "zh": "比较"
          },
          "sections": [
            [
              "Concept",
              "概念",
              "A comparison asks a yes-or-no question about values. Python represents the result with the Boolean values `True` or `False`.",
              "比较就是对数值提出一个是或否的问题。Python 会使用布尔值 `True` 或 `False` 表示结果。"
            ],
            [
              "Why it matters",
              "为什么重要",
              "Comparisons are the foundation for decisions. In the next level, `if` statements will use Boolean results to choose what code runs.",
              "比较是程序作出判断的基础。下一个等级的 `if` 语句会根据布尔结果决定运行哪些代码。"
            ],
            [
              "Syntax",
              "语法",
              "Use `==` for equality, `!=` for not equal, and `<`, `<=`, `>`, or `>=` for ordering comparisons.",
              "相等使用 `==`，不相等使用 `!=`，顺序比较使用 `<`、`<=`、`>` 或 `>=`。"
            ]
          ],
          "rules": [
            "`=` assigns a value; `==` compares two values.",
            "Boolean values are spelled `True` and `False` with capital first letters."
          ],
          "mistakes": [
            "Using one equals sign when you intend to compare values.",
            "Writing Boolean values as quoted text when a real Boolean is needed."
          ],
          "example": "target = 100\nactual = 108\nprint(actual >= target)\nprint(actual == target)",
          "exampleOut": "True\nFalse",
          "explain": {
            "en": "The actual value reached at least 100, but it is not exactly equal to 100.",
            "zh": "实际数值至少达到 100，但它并不刚好等于 100。"
          },
          "syntaxExamples": [
            {
              "token": "==",
              "label": { "en": "Equal to", "zh": "等于" },
              "code": "print(5 == 5)",
              "result": "True"
            },
            {
              "token": "!=",
              "label": { "en": "Not equal to", "zh": "不等于" },
              "code": "print(5 != 3)",
              "result": "True"
            },
            {
              "token": "<",
              "label": { "en": "Less than", "zh": "小于" },
              "code": "print(3 < 5)",
              "result": "True"
            },
            {
              "token": "<=",
              "label": { "en": "Less than or equal to", "zh": "小于或等于" },
              "code": "print(5 <= 5)",
              "result": "True"
            },
            {
              "token": ">",
              "label": { "en": "Greater than", "zh": "大于" },
              "code": "print(8 > 5)",
              "result": "True"
            },
            {
              "token": ">=",
              "label": { "en": "Greater than or equal to", "zh": "大于或等于" },
              "code": "print(8 >= 8)",
              "result": "True"
            }
          ],
          "exercise": {
            "en": "Set `balance = 50` and print whether it is greater than 20.",
            "zh": "设置 `balance = 50`，并输出它是否大于 20。",
            "starter": "balance = 50\nprint(balance > 20)",
            "expected": "True",
            "hints": [
              "This is a comparison.",
              "The greater-than operator is `>`.",
              "Print `balance > 20`."
            ],
            "solution": "balance = 50\nprint(balance > 20)"
          },
          "quiz": [
            [
              "What can a comparison produce?",
              "比较可以产生什么结果？",
              [
                "True or False",
                "Only text",
                "A new Python installation"
              ],
              0
            ],
            [
              "Which operator checks equality?",
              "哪个运算符检查相等？",
              [
                "==",
                "=",
                "=>"
              ],
              0
            ],
            [
              "What does `5 != 3` produce?",
              "`5 != 3` 会产生什么？",
              [
                "True",
                "False",
                "5"
              ],
              0
            ],
            [
              "Which spelling is a Boolean value?",
              "哪个拼写是布尔值？",
              [
                "False",
                "false",
                "\"False\""
              ],
              0
            ],
            [
              "What is the result of `10 <= 10`?",
              "`10 <= 10` 的结果是什么？",
              [
                "True",
                "False",
                "20"
              ],
              0
            ]
          ],
          "vocab": [
            [
              "comparison",
              "比较",
              "A question about the relationship between values.",
              "actual >= target"
            ],
            [
              "Boolean",
              "布尔值",
              "A value that is either True or False.",
              "True"
            ],
            [
              "equality",
              "相等",
              "A comparison asking whether two values are the same.",
              "a == b"
            ]
          ],
          "sources": [
            "https://docs.python.org/3.14/library/stdtypes.html#truth-value-testing",
            "https://docs.python.org/3.14/reference/expressions.html#comparisons"
          ],
          "pythonVersion": "3.14"
        },
        {
          "id": "fstrings",
          "order": 10,
          "level": 1,
          "title": {
            "en": "F-strings",
            "zh": "F 字符串"
          },
          "short": {
            "en": "F-strings",
            "zh": "F 字符串"
          },
          "sections": [
            [
              "Concept",
              "概念",
              "An f-string creates readable text that includes values from variables or expressions.",
              "F 字符串可以建立容易阅读的文字，并把变量或表达式的数值放进去。"
            ],
            [
              "Why it matters",
              "为什么重要",
              "F-strings make report labels, confirmations, and automation messages easier to write and understand.",
              "F 字符串让报表标签、确认信息和自动化提示更容易编写和理解。"
            ],
            [
              "Syntax",
              "语法",
              "Put `f` before the opening quote and put a variable or expression inside braces: `f\"Total: {total}\"`.",
              "在开头引号前加 `f`，把变量或表达式放在花括号内：`f\"Total: {total}\"`。"
            ]
          ],
          "rules": [
            "The `f` comes directly before the opening quote.",
            "Use curly braces around the value to insert."
          ],
          "mistakes": [
            "Using parentheses instead of curly braces.",
            "Forgetting the `f` before the opening quote."
          ],
          "example": "employee = \"Mina\"\namount = 240\nprint(f\"{employee} submitted ${amount}\")",
          "exampleOut": "Mina submitted $240",
          "explain": {
            "en": "Python replaces each expression inside braces with its current value.",
            "zh": "Python 会把每个花括号中的表达式替换成它目前的数值。"
          },
          "syntaxExamples": [
            {
              "token": "f{ }",
              "label": { "en": "Insert a variable", "zh": "插入变量" },
              "code": "name = \"Mina\"\nprint(f\"Hello, {name}\")",
              "result": "Hello, Mina"
            },
            {
              "token": "f{x}",
              "label": { "en": "Insert an expression", "zh": "插入表达式" },
              "code": "price = 12\nquantity = 3\nprint(f\"Total: {price * quantity}\")",
              "result": "Total: 36"
            }
          ],
          "exercise": {
            "en": "Create `total = 45` and print `Total: 45` using an f-string.",
            "zh": "创建 `total = 45`，并使用 F 字符串输出 `Total: 45`。",
            "starter": "total = 45\nprint(f\"Total: {total}\")",
            "expected": "Total: 45",
            "hints": [
              "Store 45 in `total` first.",
              "Start the text with `f\"`.",
              "Put `total` inside `{}`."
            ],
            "solution": "total = 45\nprint(f\"Total: {total}\")"
          },
          "quiz": [
            [
              "What starts an f-string?",
              "F 字符串怎样开始？",
              [
                "f before the quote",
                "A colon",
                "A plus sign"
              ],
              0
            ],
            [
              "Where does a variable go in an f-string?",
              "F 字符串中的变量放在哪里？",
              [
                "Inside {}",
                "Inside []",
                "Inside ()"
              ],
              0
            ],
            [
              "Why use an f-string?",
              "为什么使用 F 字符串？",
              [
                "To combine text and values",
                "To delete a variable",
                "To install a package"
              ],
              0
            ],
            [
              "Which f-string is valid?",
              "哪个 F 字符串有效？",
              [
                "f\"Total: {x}\"",
                "\"Total: (x)\"",
                "f(Total: x)"
              ],
              0
            ],
            [
              "What replaces `{name}` in an f-string?",
              "F 字符串中的 `{name}` 会被什么替换？",
              [
                "The value connected to name",
                "The letters name",
                "Nothing"
              ],
              0
            ]
          ],
          "vocab": [
            [
              "f-string",
              "F 字符串",
              "Text that can include expressions.",
              "f\"Total: {total}\""
            ],
            [
              "curly braces",
              "花括号",
              "Braces around an inserted expression.",
              "{total}"
            ]
          ],
          "sources": [
            "https://docs.python.org/3.14/tutorial/inputoutput.html#formatted-string-literals"
          ],
          "pythonVersion": "3.14"
        },
        {
          "id": "simple-errors",
          "order": 11,
          "level": 1,
          "title": {
            "en": "Read simple errors",
            "zh": "阅读简单错误"
          },
          "short": {
            "en": "Errors",
            "zh": "错误"
          },
          "sections": [
            [
              "Concept",
              "概念",
              "An error message tells you what kind of problem stopped the program and where Python noticed it. Errors are information, not a sign that you cannot code.",
              "错误信息会说明哪一种问题停止了程序，以及 Python 在哪里发现问题。错误是资料，不代表你不会编程。"
            ],
            [
              "Why it matters",
              "为什么重要",
              "Reading the final error line helps you focus on the error type and message before checking the indicated code line.",
              "阅读最后一行错误信息，可以先找出错误类型和说明，再检查指出的代码行。"
            ],
            [
              "Syntax",
              "语法",
              "A `SyntaxError` means Python could not understand the written code. A `NameError` often means a name was never defined. A `TypeError` means an operation received an unsuitable type. An `AttributeError` means an object does not have the method or attribute you tried to use. A `ZeroDivisionError` happens when a number is divided by zero. A `ValueError` means the type is acceptable, but the supplied value cannot be used, such as `int(\"hello\")`.",
              "`SyntaxError` 表示 Python 无法理解所写代码；`NameError` 通常表示名称尚未定义；`TypeError` 表示操作收到不合适的数据类型；`AttributeError` 表示对象没有你尝试使用的属性或方法；`ZeroDivisionError` 会在数字除以零时出现；`ValueError` 表示数据类型可以接受，但提供的值无法使用，例如 `int(\"hello\")`。"
            ]
          ],
          "rules": [
            "Start with the final line of a traceback, then inspect the referenced code line.",
            "Fix one clear problem and run the code again; do not change many unrelated lines at once.",
            "Before dividing or converting user input, check whether the value is suitable for the operation.",
            "Check an object's type and spelling before calling a method; for example, strings have `upper()` but integers do not."
          ],
          "mistakes": [
            "Reading only the word `Error` and ignoring the message after it.",
            "Assuming the first visible line is always the line that needs changing.",
            "Assuming every string can be converted to a number, or that every divisor is safe to use.",
            "Calling a method that belongs to a different data type, such as using `append()` on a string."
          ],
          "example": "error_type = \"NameError\"\nmessage = \"name 'totl' is not defined\"\nprint(error_type)\nprint(message)",
          "exampleOut": "NameError\nname 'totl' is not defined",
          "explain": {
            "en": "This sample separates an error type from its message. The misspelled name `totl` is the clue to compare with the intended variable name.",
            "zh": "这个示例把错误类型和说明分开。拼错的名称 `totl` 就是线索，应与原本想使用的变量名称比较。"
          },
          "syntaxExamples": [
            {
              "token": "Syntax",
              "label": { "en": "SyntaxError example", "zh": "SyntaxError 示例" },
              "code": "if True print(\"Hello\")",
              "result": "SyntaxError",
              "mode": "python-error"
            },
            {
              "token": "Name",
              "label": { "en": "NameError example", "zh": "NameError 示例" },
              "code": "print(total)",
              "result": "NameError",
              "mode": "python-error"
            },
            {
              "token": "Type",
              "label": { "en": "TypeError example", "zh": "TypeError 示例" },
              "code": "print(\"5\" + 2)",
              "result": "TypeError",
              "mode": "python-error"
            },
            {
              "token": "Attribute",
              "label": { "en": "AttributeError example", "zh": "AttributeError 示例" },
              "code": "number = 42\nnumber.upper()",
              "result": "AttributeError: 'int' object has no attribute 'upper'",
              "mode": "python-error"
            },
            {
              "token": "Zero division",
              "label": { "en": "ZeroDivisionError example", "zh": "ZeroDivisionError 示例" },
              "code": "print(10 / 0)",
              "result": "ZeroDivisionError",
              "mode": "python-error"
            },
            {
              "token": "Value",
              "label": { "en": "ValueError example", "zh": "ValueError 示例" },
              "code": "age = int(\"hello\")",
              "result": "ValueError",
              "mode": "python-error"
            }
          ],
          "exercise": {
            "en": "Correct the variable-name mistake so the code prints 20.",
            "zh": "修正变量名称错误，让代码输出 20。",
            "starter": "total = 20\nprint(totl)",
            "expected": "20",
            "hints": [
              "Compare the name on each line.",
              "One name is missing the letter `a`.",
              "Change `totl` to `total`."
            ],
            "solution": "total = 20\nprint(total)"
          },
          "quiz": [
            [
              "What causes `ZeroDivisionError`?",
              "什么情况会造成 `ZeroDivisionError`？",
              [
                "Dividing a number by zero",
                "Printing a valid string",
                "Giving a variable a name"
              ],
              0
            ],
            [
              "What does `SyntaxError` mean?",
              "`SyntaxError` 表示什么？",
              [
                "Python could not understand the written code",
                "Python was not installed",
                "The calculation was always correct"
              ],
              0
            ],
            [
              "What commonly causes `NameError`?",
              "什么情况通常会造成 `NameError`？",
              [
                "Using an undefined or misspelled name",
                "Printing a valid string",
                "Adding two integers"
              ],
              0
            ],
            [
              "What does `TypeError` usually indicate?",
              "`TypeError` 通常表示什么？",
              [
                "An operation received an unsuitable type",
                "A file has a `.py` ending",
                "A variable has a clear name"
              ],
              0
            ],
            [
              "Which operation can raise `ValueError`?",
              "哪个操作可能造成 `ValueError`？",
              [
                "Converting `\"hello\"` with `int()`",
                "Adding 2 and 3",
                "Printing `\"hello\"`"
              ],
              0
            ]
          ],
          "vocab": [
            [
              "error message",
              "错误信息",
              "Text describing why a program stopped.",
              "NameError: name 'totl' is not defined"
            ],
            [
              "traceback",
              "错误追踪",
              "The report showing the path to an exception.",
              "Traceback (most recent call last)"
            ],
            [
              "debug",
              "调试",
              "Find and correct problems in code.",
              "Fix `totl` to `total`"
            ],
            [
              "ZeroDivisionError",
              "除以零错误",
              "Raised when a number is divided by zero.",
              "10 / 0"
            ],
            [
              "ValueError",
              "值错误",
              "Raised when a value is unsuitable for an otherwise valid operation.",
              "int(\"hello\")"
            ],
            [
              "AttributeError",
              "属性错误",
              "Raised when an object does not provide the requested attribute or method.",
              "42.upper()"
            ]
          ],
          "sources": [
            "https://docs.python.org/3.14/tutorial/errors.html#syntax-errors",
            "https://docs.python.org/3.14/tutorial/errors.html#exceptions"
          ],
          "pythonVersion": "3.14"
        }
      ]
    }
  ]
};
