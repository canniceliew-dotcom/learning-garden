window.PYTHON_SYMBOL_REFERENCE = {
  "schemaVersion": "1.0.0",
  "pythonVersion": "3.14",
  "title": { "en": "Python Symbols, Operators & Syntax Reference", "zh": "Python 符号、运算符与语法参考" },
  "records": [
    {
      "id": "symbols-brackets-parentheses", "term": { "en": "Brackets and Parentheses", "zh": "括号与方括号" },
      "aliases": ["()", "[]", "{}", "parentheses", "brackets", "braces", "圆括号", "方括号", "花括号"], "category": "delimiter-syntax", "primaryLevel": 1, "relatedLevels": [2],
      "summary": { "en": "Use (), [] and {} for calls, grouping, collections, indexing and comprehensions.", "zh": "使用 ()、[] 与 {} 进行调用、分组、建立集合、索引及推导式。" },
      "detail": { "en": "Parentheses can call functions, group expressions, define parameters and help form tuples. Square brackets create lists, index or slice values and form list comprehensions. Braces create dictionaries, sets and comprehensions, and delimit expressions in f-strings. A comma makes (10,) a one-item tuple; (10) is only the integer expression 10. Empty {} is a dictionary, so use set() for an empty set.", "zh": "圆括号可调用函数、组合表达式、定义参数并协助建立元组；方括号可建立列表、索引或切片，也可用于列表推导式；花括号可建立字典、集合及推导式，也用于 f-string 表达式。逗号使 (10,) 成为单元素元组；(10) 仍只是整数表达式 10。空的 {} 是字典，空集合必须用 set()。" },
      "items": [
        { "symbol": "()", "en": "Parentheses / Round brackets", "zh": "圆括号", "use": { "en": "Function calls and definitions, grouping, tuples, and grouped Boolean or comparison expressions.", "zh": "函数调用与定义、表达式分组、元组，以及组合布尔或比较表达式。" } },
        { "symbol": "[]", "en": "Square brackets", "zh": "方括号", "use": { "en": "Lists, indexing, slicing, dictionary-key access and list comprehensions.", "zh": "列表、索引、切片、按键访问字典值，以及列表推导式。" } },
        { "symbol": "{}", "en": "Braces / Curly brackets", "zh": "花括号", "use": { "en": "Dictionaries, sets, comprehensions and f-string replacement fields.", "zh": "字典、集合、推导式及 f-string 替换字段。" } }
      ],
      "syntax": "print(\"Hello\")\n(2 + 3) * 4\n(10,)\nfruits[0:2]\n{x: x * 2 for x in range(3)}\nf\"{amount:.2f}\"",
      "example": { "code": "fruits = [\"Apple\", \"Pear\", \"Mango\"]\npoint = (10,)\nprofile = {\"name\": \"Amy\"}\nprint(fruits[0:2])\nprint(point)\nprint(profile[\"name\"])", "executionMode": "safe", "deterministic": true, "output": "['Apple', 'Pear']\n(10,)\nAmy" },
      "mistakes": { "en": ["Using {} for an empty set; it creates an empty dictionary.", "Writing (10) and expecting a tuple; the trailing comma is required."], "zh": ["使用 {} 建立空集合；它实际会建立空字典。", "写成 (10) 却以为是元组；单元素元组必须有结尾逗号。"] },
      "related": ["symbols-slicing", "symbols-functions-annotations", "symbols-confused"], "source": { "title": "Expressions — Atoms and displays", "url": "https://docs.python.org/3.14/reference/expressions.html#atoms", "checkedFor": "3.14" }, "introducedVersion": null, "tags": ["brackets", "collections", "indexing", "beginner"], "status": "verified"
    },
    {
      "id": "symbols-strings-comments", "term": { "en": "Quotation Marks and String Symbols", "zh": "引号与字符串符号" },
      "aliases": ["quotes", "strings", "#", "raw string", "f-string", "引号", "注释"], "category": "string-formatting", "primaryLevel": 1, "relatedLevels": [2, 3],
      "summary": { "en": "Create strings, comments, multiline text, raw strings and formatted strings.", "zh": "建立字符串、注释、多行文本、原始字符串与格式化字符串。" },
      "detail": { "en": "Single and double quotes both create strings; choose one that reduces escaping and always close it with the matching quote. Triple quotes can span lines and conventionally form docstrings. A # outside a string starts a comment, but # inside quotes is text. Common escapes include newline, tab, backslash, escaped single quote and escaped double quote. Raw strings reduce backslash processing. F-strings evaluate {variable} or {expression:format_spec}.", "zh": "单引号与双引号都可建立字符串；选择较少需要转义的一种，并使用相同引号结束。三引号可以跨行，通常也用于文档字符串。字符串外的 # 开始注释，但引号内的 # 只是文字。常见转义包括换行、Tab、反斜线，以及转义后的单引号与双引号。原始字符串可减少反斜线转义；f-string 会计算 {变量} 或 {表达式:格式规格}。" },
      "items": [
        { "symbol": "'...'", "en": "Single quotes", "zh": "单引号", "use": { "en": "A common string delimiter.", "zh": "常用字符串定界符。" } },
        { "symbol": "\"...\"", "en": "Double quotes", "zh": "双引号", "use": { "en": "A common string delimiter with the same basic meaning as single quotes.", "zh": "与单引号基本作用相同的常用字符串定界符。" } },
        { "symbol": "'''...'''", "en": "Triple single quotes", "zh": "三单引号", "use": { "en": "Multiline strings and docstrings.", "zh": "多行字符串与文档字符串。" } },
        { "symbol": "\"\"\"...\"\"\"", "en": "Triple double quotes", "zh": "三双引号", "use": { "en": "Multiline strings and the conventional docstring style.", "zh": "多行字符串及常见的文档字符串形式。" } },
        { "symbol": "#", "en": "Hash / Number sign", "zh": "注释符号", "use": { "en": "Starts a comment when it is outside a string literal.", "zh": "位于字符串外时开始一行注释。" } }
      ],
      "syntax": "text = 'Hello'\npath = r\"C:\\Users\\Amy\"\nprice = f\"{amount:.2f}\"\n# This is a comment",
      "example": { "code": "name = \"Amy\"\nmessage = 'Hello'\nprint(name, message)\nprint(f\"{12.5:.2f}\")", "executionMode": "safe", "deterministic": true, "output": "Amy Hello\n12.50" },
      "mistakes": { "en": ["Opening with a double quote and closing with a single quote raises SyntaxError.", "Assuming # begins a comment when it is inside a string."], "zh": ["用双引号开始却用单引号结束会引发 SyntaxError。", "误以为字符串内部的 # 也会开始注释。"] },
      "related": ["symbols-important-syntax", "symbols-confused"], "source": { "title": "Lexical analysis — String and bytes literals", "url": "https://docs.python.org/3.14/reference/lexical_analysis.html#string-and-bytes-literals", "checkedFor": "3.14" }, "introducedVersion": null, "tags": ["string", "comment", "escape", "f-string"], "status": "verified"
    },
    {
      "id": "symbols-separators-punctuation", "term": { "en": "Separators and Punctuation", "zh": "分隔符与标点" },
      "aliases": [":", ",", ".", ";", "...", "colon", "comma", "dot", "ellipsis", "冒号", "逗号", "点号"], "category": "delimiter-syntax", "primaryLevel": 1, "relatedLevels": [2, 3],
      "summary": { "en": "Colons, commas, dots, semicolons and ellipsis organize Python syntax.", "zh": "冒号、逗号、点号、分号与省略号共同组织 Python 语法。" },
      "detail": { "en": "A colon starts a suite after if, for, while, def, class, try or with; it also appears in slices, dictionaries, annotations and f-string format specifications. A comma separates items, arguments and parameters, and is what forms tuple syntax. A dot accesses attributes or appears in a floating-point number. A semicolon can separate simple statements on one line, though separate lines are clearer. The ... token is the Ellipsis literal; it does not make Python skip code automatically.", "zh": "冒号可在 if、for、while、def、class、try 或 with 后开始代码块，也用于切片、字典、类型注解及 f-string 格式规格。逗号分隔项目、参数与实参，并构成元组语法。点号用于访问属性，也可出现在浮点数中。分号能在同一行分隔简单语句，但通常每行一个语句更易读。... 是 Ellipsis 字面量，不会自动让 Python 跳过代码。" },
      "items": [
        { "symbol": ":", "en": "Colon", "zh": "冒号", "use": { "en": "Blocks, slices, dictionary pairs, annotations and format specifications.", "zh": "代码块、切片、字典键值对、注解及格式规格。" } },
        { "symbol": ",", "en": "Comma", "zh": "逗号", "use": { "en": "Separates items, parameters and arguments; creates tuple syntax.", "zh": "分隔项目、参数及实参；构成元组语法。" } },
        { "symbol": ".", "en": "Dot / Period", "zh": "点号", "use": { "en": "Attribute and method access, or the decimal point in a number.", "zh": "访问属性与方法，或作为数字的小数点。" } },
        { "symbol": ";", "en": "Semicolon", "zh": "分号", "use": { "en": "Separates simple statements on one line; usually avoid for readability.", "zh": "在同一行分隔简单语句；通常为可读性而避免使用。" } },
        { "symbol": "...", "en": "Ellipsis", "zh": "省略号", "use": { "en": "The Ellipsis literal, sometimes used as an explicit placeholder.", "zh": "Ellipsis 字面量，有时用作明确的占位符。" } }
      ],
      "syntax": "if ready:\n    print(\"Go\")\nvalues[1:4]\nprofile = {\"name\": \"Amy\"}\nfruits.append(\"Apple\")",
      "example": { "code": "values = [10, 20, 30, 40]\nprint(values[1:3])\nprint(type(...).__name__)\nx = 1; y = 2\nprint(x + y)", "executionMode": "safe", "deterministic": true, "output": "[20, 30]\nellipsis\n3" },
      "mistakes": { "en": ["Forgetting the colon before an indented suite.", "Treating ... as an instruction that automatically skips unfinished code."], "zh": ["在缩进代码块前忘记冒号。", "把 ... 误当成会自动跳过未完成代码的指令。"] },
      "related": ["symbols-slicing", "symbols-functions-annotations"], "source": { "title": "Lexical analysis — Operators and delimiters", "url": "https://docs.python.org/3.14/reference/lexical_analysis.html#operators-and-delimiters", "checkedFor": "3.14" }, "introducedVersion": null, "tags": ["punctuation", "delimiter", "ellipsis"], "status": "verified"
    },
    {
      "id": "symbols-arithmetic", "term": { "en": "Arithmetic Operators", "zh": "算术运算符" },
      "aliases": ["+", "-", "*", "/", "//", "%", "**", "math", "arithmetic", "算术"], "category": "operator", "primaryLevel": 1, "relatedLevels": [2],
      "summary": { "en": "Calculate with addition, subtraction, multiplication, division, remainder and powers.", "zh": "使用加、减、乘、除、余数及幂运算进行计算。" },
      "detail": { "en": "/ performs true division, while // performs floor division and rounds down toward negative infinity, not simply toward zero. * multiplies; ** raises a value to a power. Unary + keeps a numeric sign and unary - negates it.", "zh": "/ 执行真除法；// 执行向下取整除法，结果向负无穷方向取整，而不只是趋近零。* 是乘法，** 是幂运算；一元 + 保留数值符号，一元 - 取相反数。" },
      "items": [
        { "symbol": "+", "en": "Addition / Unary plus", "zh": "加法 / 一元正号", "use": { "en": "Adds values or marks a positive numeric expression.", "zh": "相加数值，或标记正数表达式。" } },
        { "symbol": "-", "en": "Subtraction / Unary minus", "zh": "减法 / 一元负号", "use": { "en": "Subtracts values or negates a numeric expression.", "zh": "相减数值，或将数值表达式取负。" } },
        { "symbol": "*", "en": "Multiplication", "zh": "乘法", "use": { "en": "Multiplies numbers; it also repeats some sequences.", "zh": "数字相乘；也可重复某些序列。" } },
        { "symbol": "/", "en": "True division", "zh": "真除法", "use": { "en": "Divides and returns a floating-point result for ordinary numbers.", "zh": "执行除法；普通数字通常返回浮点结果。" } },
        { "symbol": "//", "en": "Floor division", "zh": "向下取整除法", "use": { "en": "Divides and rounds the quotient down toward negative infinity.", "zh": "相除后把商向负无穷方向取整。" } },
        { "symbol": "%", "en": "Modulo / Remainder", "zh": "取模 / 余数", "use": { "en": "Returns the remainder paired with floor division.", "zh": "返回与向下取整除法配套的余数。" } },
        { "symbol": "**", "en": "Exponentiation", "zh": "幂运算", "use": { "en": "Raises the left value to the power on the right.", "zh": "计算左值的右值次幂。" } }
      ],
      "syntax": "a + b\na - b\na * b\na / b\na // b\na % b\na ** b\n-value",
      "example": { "code": "print(2 + 3)\nprint(7 / 2)\nprint(7 // 2)\nprint(7 % 2)\nprint(2 ** 3)\nprint(-7 // 2)", "executionMode": "safe", "deterministic": true, "output": "5\n3.5\n3\n1\n8\n-4" },
      "mistakes": { "en": ["Confusing / with //.", "Assuming // truncates toward zero for negative values.", "Using ^ when exponentiation requires **."], "zh": ["混淆 / 与 //。", "误以为负数的 // 会向零截断。", "误用 ^ 计算幂；Python 幂运算应使用 **。"] },
      "related": ["symbols-assignment", "symbols-bitwise-sets", "symbols-confused"], "source": { "title": "Expressions — Binary arithmetic operations", "url": "https://docs.python.org/3.14/reference/expressions.html#binary-arithmetic-operations", "checkedFor": "3.14" }, "introducedVersion": null, "tags": ["arithmetic", "division", "modulo", "power"], "status": "verified"
    },
    {
      "id": "symbols-assignment", "term": { "en": "Assignment Operators", "zh": "赋值运算符" },
      "aliases": ["=", "+=", "-=", "*=", "/=", "//=", "%=", "**=", "&=", "|=", "^=", ">>=", "<<=", ":=", "walrus", "赋值"], "category": "operator", "primaryLevel": 1, "relatedLevels": [2, 3],
      "summary": { "en": "Bind names, update values and optionally assign inside an expression.", "zh": "绑定名称、更新数值，并可在特定表达式中进行赋值。" },
      "detail": { "en": "= assigns a value; it does not compare. Augmented assignment combines an operation with assignment. The := assignment expression, called the walrus operator, was added in Python 3.8 and is an advanced convenience rather than essential beginner syntax.", "zh": "= 用于赋值，不是比较。增强赋值把运算与赋值结合。:= 称为赋值表达式或海象运算符，自 Python 3.8 加入，属于较高级的便利语法，并非初学必需。" },
      "items": [
        { "symbol": "=", "en": "Assignment", "zh": "赋值", "use": { "en": "Binds a name or target to a value.", "zh": "把名称或目标绑定到一个值。" } },
        { "symbol": "+= -= *= /=", "en": "Arithmetic augmented assignment", "zh": "算术增强赋值", "use": { "en": "Updates a target using an arithmetic operation.", "zh": "用算术运算更新目标。" } },
        { "symbol": "//= %= **=", "en": "Floor, modulo and power assignment", "zh": "整除、取模及幂赋值", "use": { "en": "Updates a target with floor division, modulo or exponentiation.", "zh": "用向下取整除法、取模或幂运算更新目标。" } },
        { "symbol": "&= |= ^=", "en": "Bitwise augmented assignment", "zh": "位运算增强赋值", "use": { "en": "Updates a target with bitwise AND, OR or XOR.", "zh": "用按位与、或、异或更新目标。" } },
        { "symbol": ">>= <<=", "en": "Shift augmented assignment", "zh": "移位增强赋值", "use": { "en": "Updates an integer by shifting its bits.", "zh": "通过移位更新整数。" } },
        { "symbol": ":=", "en": "Assignment expression / Walrus", "zh": "赋值表达式 / 海象运算符", "use": { "en": "Assigns a value as part of a larger expression; Python 3.8+.", "zh": "在更大表达式中同时赋值；需要 Python 3.8+。" } }
      ],
      "syntax": "target = value\ntarget += value\nif (length := len(items)) > 3:\n    print(length)",
      "example": { "code": "x = 10\nx += 5\nprint(x)\nitems = [1, 2, 3, 4]\nif (count := len(items)) > 3:\n    print(count)", "executionMode": "safe", "deterministic": true, "output": "15\n4" },
      "mistakes": { "en": ["Using = when a condition needs ==.", "Overusing := where a normal assignment is clearer."], "zh": ["条件判断需要 == 时误用 =。", "在普通赋值更清楚时过度使用 :=。"] },
      "related": ["symbols-comparison", "symbols-bitwise-sets", "symbols-confused"], "source": { "title": "Simple statements — Assignment statements", "url": "https://docs.python.org/3.14/reference/simple_stmts.html#assignment-statements", "checkedFor": "3.14" }, "introducedVersion": null, "tags": ["assignment", "augmented", "walrus"], "status": "verified"
    },
    {
      "id": "symbols-comparison", "term": { "en": "Comparison Operators", "zh": "比较运算符" },
      "aliases": ["==", "!=", "<", ">", "<=", ">=", "equality", "comparison", "比较"], "category": "operator", "primaryLevel": 1, "relatedLevels": [2],
      "summary": { "en": "Compare values and produce True or False.", "zh": "比较数值并产生 True 或 False。" },
      "detail": { "en": "== and != test value equality or inequality. <, >, <= and >= test ordering when the values support it. Equality == is different from identity is: equality compares values, while identity asks whether two references point to the same object.", "zh": "== 与 != 检查值是否相等或不等；<、>、<= 与 >= 在数值支持排序时比较大小。相等 == 不同于身份 is：相等比较值，身份则检查两个引用是否指向同一对象。" },
      "items": [
        { "symbol": "==", "en": "Equal to", "zh": "等于", "use": { "en": "Tests whether values compare equal.", "zh": "检查两个值是否相等。" } },
        { "symbol": "!=", "en": "Not equal to", "zh": "不等于", "use": { "en": "Tests whether values are unequal.", "zh": "检查两个值是否不相等。" } },
        { "symbol": "< >", "en": "Less than / Greater than", "zh": "小于 / 大于", "use": { "en": "Tests strict ordering.", "zh": "进行严格大小比较。" } },
        { "symbol": "<= >=", "en": "Less/Greater than or equal", "zh": "小于等于 / 大于等于", "use": { "en": "Tests inclusive ordering.", "zh": "进行包含等于的大小比较。" } }
      ],
      "syntax": "left == right\nleft != right\nleft < right\nleft >= right",
      "example": { "code": "print(10 == 10)\nprint(10 != 5)\nprint(3 < 7)\nprint(\"Amy\" == \"Amy\")", "executionMode": "safe", "deterministic": true, "output": "True\nTrue\nTrue\nTrue" },
      "mistakes": { "en": ["Using = instead of == for equality.", "Using is as a normal value-comparison replacement for ==."], "zh": ["用 = 代替 == 检查相等。", "把 is 当作普通值比较的 == 替代品。"] },
      "related": ["symbols-assignment", "symbols-logical-membership-identity", "symbols-confused"], "source": { "title": "Built-in types — Comparisons", "url": "https://docs.python.org/3.14/library/stdtypes.html#comparisons", "checkedFor": "3.14" }, "introducedVersion": null, "tags": ["comparison", "boolean", "equality"], "status": "verified"
    },
    {
      "id": "symbols-logical-membership-identity", "term": { "en": "Logical, Membership and Identity Operators", "zh": "逻辑、成员与身份运算符" },
      "aliases": ["and", "or", "not", "in", "not in", "is", "is not", "logical", "membership", "identity", "逻辑", "成员", "身份"], "category": "operator", "primaryLevel": 2, "relatedLevels": [1, 3],
      "summary": { "en": "Combine conditions, test membership and check object identity.", "zh": "组合条件、检查成员关系，并判断对象身份。" },
      "detail": { "en": "and, or and not form logical conditions. in and not in test strings, lists, tuples, sets and dictionary keys. is and is not test object identity. Use is None for the singleton None, but normally use == for ordinary value comparison.", "zh": "and、or 与 not 组成逻辑条件；in 与 not in 可检查字符串、列表、元组、集合及字典键；is 与 is not 检查对象身份。判断单例 None 时使用 is None，但普通值比较通常应使用 ==。" },
      "items": [
        { "symbol": "and", "en": "Logical AND", "zh": "逻辑与", "use": { "en": "Requires both conditions to be truthy.", "zh": "要求两个条件都为真值。" } },
        { "symbol": "or", "en": "Logical OR", "zh": "逻辑或", "use": { "en": "Requires at least one condition to be truthy.", "zh": "至少一个条件为真值即可。" } },
        { "symbol": "not", "en": "Logical NOT", "zh": "逻辑非", "use": { "en": "Negates a truth test.", "zh": "反转真假判断。" } },
        { "symbol": "in / not in", "en": "Membership / Negated membership", "zh": "成员 / 非成员", "use": { "en": "Checks whether a value is or is not present.", "zh": "检查某值是否存在或不存在。" } },
        { "symbol": "is / is not", "en": "Identity / Negated identity", "zh": "身份 / 非身份", "use": { "en": "Checks whether references identify the same object.", "zh": "检查引用是否指向同一对象。" } }
      ],
      "syntax": "condition_a and condition_b\nitem in collection\nvalue is None",
      "example": { "code": "print(3 in [1, 2, 3])\nprint(5 not in [1, 2, 3])\nprint(10 == 10)\nprint(None is None)", "executionMode": "safe", "deterministic": true, "output": "True\nTrue\nTrue\nTrue" },
      "mistakes": { "en": ["Using & where logical and is intended.", "Using is instead of == for ordinary strings or numbers."], "zh": ["需要逻辑 and 时误用 &。", "比较普通字符串或数字时误用 is 代替 ==。"] },
      "related": ["symbols-comparison", "symbols-bitwise-sets", "symbols-confused"], "source": { "title": "Built-in types — Boolean operations and comparisons", "url": "https://docs.python.org/3.14/library/stdtypes.html#boolean-operations-and-or-not", "checkedFor": "3.14" }, "introducedVersion": null, "tags": ["logical", "membership", "identity", "none"], "status": "verified"
    },
    {
      "id": "symbols-bitwise-sets", "term": { "en": "Bitwise and Set Operators", "zh": "位运算与集合运算符" },
      "aliases": ["&", "|", "^", "~", "<<", ">>", "set difference", "intersection", "union", "symmetric difference", "差集", "交集", "并集"], "category": "operator", "primaryLevel": 2, "relatedLevels": [3],
      "summary": { "en": "The same symbols can operate on integer bits or combine sets.", "zh": "同一组符号可操作整数位，也可组合集合。" },
      "detail": { "en": "With integers, &, | and ^ perform bitwise AND, OR and XOR; ~ inverts bits, while << and >> shift bits. With sets, & means intersection, | union, ^ symmetric difference, and - directional difference. A - B means elements in A but not B; B - A means elements in B but not A.", "zh": "用于整数时，&、| 与 ^ 分别执行按位与、或及异或；~ 反转位，<< 与 >> 移位。用于集合时，& 是交集、| 是并集、^ 是对称差集，而 - 是有方向的差集。A - B 表示 A 中有而 B 中没有的元素；B - A 则相反。" },
      "items": [
        { "symbol": "&", "en": "Bitwise AND / Set intersection", "zh": "按位与 / 集合交集", "use": { "en": "Combines integer bits with AND, or keeps elements present in both sets.", "zh": "对整数位执行与，或保留两个集合共有元素。" } },
        { "symbol": "|", "en": "Bitwise OR / Set union", "zh": "按位或 / 集合并集", "use": { "en": "Combines integer bits with OR, or keeps every element from either set.", "zh": "对整数位执行或，或保留任一集合中的全部元素。" } },
        { "symbol": "^", "en": "Bitwise XOR / Symmetric difference", "zh": "按位异或 / 对称差集", "use": { "en": "Keeps differing bits, or elements present in exactly one set.", "zh": "保留不同的位，或只存在于其中一个集合的元素。" } },
        { "symbol": "-", "en": "Subtraction / Set difference", "zh": "减法 / 集合差集", "use": { "en": "With sets, keeps elements in the left set but not the right set.", "zh": "用于集合时，保留左边有、右边没有的元素。" } },
        { "symbol": "~", "en": "Bitwise inversion", "zh": "按位取反", "use": { "en": "Inverts an integer's bits using Python's integer model.", "zh": "按照 Python 整数模型反转整数的位。" } },
        { "symbol": "<< / >>", "en": "Left / Right shift", "zh": "左移 / 右移", "use": { "en": "Shifts integer bits left or right.", "zh": "把整数位向左或向右移动。" } }
      ],
      "syntax": "integer_a & integer_b\nset_a & set_b\nset_a | set_b\nset_a - set_b\nset_a ^ set_b",
      "example": { "code": "A = {1, 2, 3}\nB = {2, 3, 4}\nprint(sorted(A & B))\nprint(sorted(A | B))\nprint(sorted(A - B))\nprint(sorted(B - A))\nprint(sorted(A ^ B))", "executionMode": "safe", "deterministic": true, "output": "[2, 3]\n[1, 2, 3, 4]\n[1]\n[4]\n[1, 4]" },
      "mistakes": { "en": ["Assuming & always means set intersection; with integers it is bitwise AND.", "Forgetting that set difference is directional."], "zh": ["误以为 & 永远是集合交集；用于整数时它是按位与。", "忘记集合差集具有方向性。"] },
      "related": ["symbols-arithmetic", "symbols-logical-membership-identity", "symbols-confused"], "source": { "title": "Built-in types — Set types", "url": "https://docs.python.org/3.14/library/stdtypes.html#set-types-set-frozenset", "checkedFor": "3.14" }, "introducedVersion": null, "tags": ["bitwise", "set", "difference", "intersection", "union"], "status": "verified"
    },
    {
      "id": "symbols-important-syntax", "term": { "en": "Other Important Syntax Symbols", "zh": "其他重要语法符号" },
      "aliases": ["->", "*", "**", "@", "_", "backslash", "!", "indentation", "newline", "decorator", "unpacking", "缩进"], "category": "delimiter-syntax", "primaryLevel": 2, "relatedLevels": [3, 4],
      "summary": { "en": "Annotations, unpacking, decorators, underscores, backslashes and indentation have contextual meanings.", "zh": "注解、解包、装饰器、下划线、反斜线与缩进会依上下文产生不同含义。" },
      "detail": { "en": "-> introduces a return annotation. * multiplies, unpacks iterables and marks parameter boundaries; ** exponentiates or unpacks mappings. @ introduces decorators and can mean matrix multiplication. _ is valid in identifiers and often signals an intentionally unused value. Backslash appears in escapes and explicit line continuation. ! alone is not Python logical negation; use not, while != means not equal. Indentation and newlines define statement structure.", "zh": "-> 引入返回类型注解。* 可表示乘法、可迭代对象解包或参数边界；** 可表示幂运算或映射解包。@ 可引入装饰器，也可表示矩阵乘法。_ 可用于标识符，常表示有意不使用的值。反斜线用于转义及显式续行。单独的 ! 不是 Python 逻辑非；逻辑非应使用 not，而 != 表示不等于。缩进与换行共同定义语句结构。" },
      "items": [
        { "symbol": "->", "en": "Return annotation arrow", "zh": "返回注解箭头", "use": { "en": "Annotates a function's expected return type.", "zh": "标注函数预期的返回类型。" } },
        { "symbol": "* / **", "en": "Star / Double star", "zh": "星号 / 双星号", "use": { "en": "Arithmetic, iterable or mapping unpacking, and parameter conventions.", "zh": "算术、可迭代对象或映射解包，以及参数规则。" } },
        { "symbol": "@", "en": "At sign", "zh": "艾特符号", "use": { "en": "Decorator prefix or matrix multiplication operator.", "zh": "装饰器前缀或矩阵乘法运算符。" } },
        { "symbol": "_", "en": "Underscore", "zh": "下划线", "use": { "en": "Part of identifiers and conventions such as an unused placeholder.", "zh": "用于标识符及未使用占位值等约定。" } },
        { "symbol": "\\", "en": "Backslash", "zh": "反斜线", "use": { "en": "String escapes and explicit line continuation.", "zh": "字符串转义及显式续行。" } },
        { "symbol": "!", "en": "Exclamation mark", "zh": "感叹号", "use": { "en": "Not a standalone logical-negation operator; appears in != and formatting conversions.", "zh": "不是独立的逻辑非运算符；可出现在 != 及格式转换语法中。" } },
        { "symbol": "indent / newline", "en": "Indentation / Newline", "zh": "缩进 / 换行", "use": { "en": "Defines suites and statement boundaries.", "zh": "定义代码块及语句边界。" } }
      ],
      "syntax": "def total(*values: int) -> int:\n    return sum(values)\n\nfirst, *rest = [1, 2, 3]\nmerged = {**left, **right}",
      "example": { "code": "def total(*values: int) -> int:\n    return sum(values)\n\nfirst, *rest = [1, 2, 3]\nprint(total(first, *rest))\nprint(rest)", "executionMode": "safe", "deterministic": true, "output": "6\n[2, 3]" },
      "mistakes": { "en": ["Using !value instead of not value.", "Mixing tabs and spaces for indentation.", "Using a backslash for line continuation when parentheses would be clearer."], "zh": ["使用 !value 代替 not value。", "缩进时混用 Tab 与空格。", "可用括号自然续行时仍使用反斜线。"] },
      "related": ["symbols-functions-annotations", "symbols-strings-comments"], "source": { "title": "Lexical analysis — Line structure", "url": "https://docs.python.org/3.14/reference/lexical_analysis.html#line-structure", "checkedFor": "3.14" }, "introducedVersion": null, "tags": ["annotation", "unpacking", "decorator", "indentation"], "status": "verified"
    },
    {
      "id": "symbols-slicing", "term": { "en": "Slicing Syntax", "zh": "切片语法" },
      "aliases": ["sequence[start:stop:step]", "slice", "negative index", "reverse", "切片", "负索引", "反转"], "category": "delimiter-syntax", "primaryLevel": 1, "relatedLevels": [2, 3],
      "summary": { "en": "Select part of a sequence with inclusive start, exclusive stop and an optional step.", "zh": "使用包含起点、不包含终点及可选步长来选取序列的一部分。" },
      "detail": { "en": "In sequence[start:stop:step], start is included and stop is excluded. Step controls interval and direction. Any field may be omitted. Negative indices count from the end, and a negative step can reverse a sequence.", "zh": "在 sequence[start:stop:step] 中，start 包含在结果内，stop 不包含；step 控制间隔与方向。三个部分都可以省略。负索引从末尾计算，负步长可以反转序列。" },
      "items": [
        { "symbol": "start", "en": "Inclusive start", "zh": "包含的起点", "use": { "en": "The first selected index; omitted means the natural beginning for the step.", "zh": "第一个选中的索引；省略时按步长方向从自然起点开始。" } },
        { "symbol": "stop", "en": "Exclusive stop", "zh": "不包含的终点", "use": { "en": "Selection stops before this index.", "zh": "选择会在这个索引之前停止。" } },
        { "symbol": "step", "en": "Step", "zh": "步长", "use": { "en": "Controls interval and direction; it cannot be zero.", "zh": "控制间隔及方向；不能为零。" } }
      ],
      "syntax": "sequence[start:stop:step]",
      "example": { "code": "values = [10, 20, 30, 40, 50]\nprint(values[1:4])\nprint(values[:3])\nprint(values[::2])\nprint(values[::-1])", "executionMode": "safe", "deterministic": true, "output": "[20, 30, 40]\n[10, 20, 30]\n[10, 30, 50]\n[50, 40, 30, 20, 10]" },
      "mistakes": { "en": ["Expecting the stop index to be included.", "Using a zero step, which raises ValueError.", "Forgetting that negative-step defaults run from the end."], "zh": ["误以为 stop 索引会包含在结果中。", "使用步长 0，这会引发 ValueError。", "忘记负步长默认从末尾方向开始。"] },
      "related": ["symbols-brackets-parentheses", "symbols-separators-punctuation"], "source": { "title": "Expressions — Slicings", "url": "https://docs.python.org/3.14/reference/expressions.html#slicings", "checkedFor": "3.14" }, "introducedVersion": null, "tags": ["slice", "sequence", "index", "reverse"], "status": "verified"
    },
    {
      "id": "symbols-functions-annotations", "term": { "en": "Function and Type Annotation Syntax", "zh": "函数与类型注解语法" },
      "aliases": ["def", "parameters", "arguments", "return", "annotation", "->", "函数", "参数", "返回", "注解"], "category": "function-concept", "primaryLevel": 2, "relatedLevels": [1, 3],
      "summary": { "en": "Read punctuation in function definitions, calls, parameters, arguments and annotations.", "zh": "理解函数定义、调用、参数、实参与注解中的标点。" },
      "detail": { "en": "Parentheses hold parameters in a definition and arguments in a call. Commas separate them. The header ends with a colon. A colon after a parameter name introduces its annotation; -> introduces the return annotation. return is a keyword, not a symbol. Type annotations record intended types but do not enforce runtime types by themselves.", "zh": "定义中的圆括号包含参数，调用中的圆括号包含实参，逗号负责分隔。函数头以冒号结束；参数名称后的冒号引入参数注解，-> 引入返回注解。return 是关键字，不是符号。类型注解记录预期类型，但本身不会在运行时强制类型。" },
      "items": [
        { "symbol": "def name(...):", "en": "Function definition header", "zh": "函数定义头", "use": { "en": "Defines a function and starts its indented body.", "zh": "定义函数并开始缩进函数体。" } },
        { "symbol": "name(...) ", "en": "Function call", "zh": "函数调用", "use": { "en": "Calls a function with zero or more arguments.", "zh": "使用零个或多个实参调用函数。" } },
        { "symbol": "name: Type", "en": "Parameter annotation", "zh": "参数注解", "use": { "en": "Records an intended parameter type.", "zh": "记录参数的预期类型。" } },
        { "symbol": "-> Type", "en": "Return annotation", "zh": "返回注解", "use": { "en": "Records an intended return type.", "zh": "记录预期返回类型。" } }
      ],
      "syntax": "def function(parameter: Type) -> ReturnType:\n    return value\n\nfunction(argument)",
      "example": { "code": "def add(a: int, b: int) -> int:\n    return a + b\n\nprint(add(2, 3))", "executionMode": "safe", "deterministic": true, "output": "5" },
      "mistakes": { "en": ["Forgetting the colon after the function header.", "Assuming annotations automatically reject other runtime types.", "Confusing return with print()."], "zh": ["忘记函数头后的冒号。", "误以为注解会自动拒绝其他运行时类型。", "混淆 return 与 print()。"] },
      "related": ["symbols-brackets-parentheses", "symbols-important-syntax", "symbols-confused"], "source": { "title": "Compound statements — Function definitions", "url": "https://docs.python.org/3.14/reference/compound_stmts.html#function-definitions", "checkedFor": "3.14" }, "introducedVersion": null, "tags": ["function", "parameter", "argument", "annotation"], "status": "verified"
    },
    {
      "id": "symbols-confused", "term": { "en": "Commonly Confused Symbols", "zh": "常见易混淆符号" },
      "aliases": ["= vs ==", "== vs is", "/ vs //", "* vs **", "break continue", "return print", "{} set()", "易混淆"], "category": "tooling-practice", "primaryLevel": 1, "relatedLevels": [2, 3],
      "summary": { "en": "Side-by-side comparisons prevent common beginner mistakes.", "zh": "通过并列比较避免常见的初学错误。" },
      "detail": { "en": "Read each pair in context. Some symbols look similar but do different jobs; some keywords or functions are not punctuation at all.", "zh": "请结合上下文理解每一组。某些符号外形相近但作用不同；部分关键字或函数根本不是标点符号。" },
      "items": [
        { "symbol": "= vs ==", "en": "Assignment vs equality", "zh": "赋值 vs 相等比较", "use": { "en": "= binds a value; == compares values.", "zh": "= 绑定数值；== 比较数值。" } },
        { "symbol": "== vs is", "en": "Equality vs identity", "zh": "相等 vs 身份", "use": { "en": "== compares values; is checks whether references identify the same object.", "zh": "== 比较值；is 检查引用是否指向同一对象。" } },
        { "symbol": "/ vs //", "en": "True vs floor division", "zh": "真除法 vs 向下取整除法", "use": { "en": "/ returns a quotient; // floors the quotient.", "zh": "/ 返回商；// 将商向下取整。" } },
        { "symbol": "* vs **", "en": "Multiplication vs exponentiation", "zh": "乘法 vs 幂运算", "use": { "en": "* multiplies; ** raises to a power.", "zh": "* 相乘；** 计算幂。" } },
        { "symbol": "() vs [] vs {}", "en": "Calls/grouping/tuples vs lists vs dictionaries/sets", "zh": "调用/分组/元组 vs 列表 vs 字典/集合", "use": { "en": "Their meaning depends on the surrounding expression.", "zh": "具体意义取决于所在表达式。" } },
        { "symbol": ": vs ;", "en": "Syntax separator vs same-line statement separator", "zh": "语法分隔 vs 同行语句分隔", "use": { "en": ": has many structural roles; ; separates simple statements on one line.", "zh": ": 有多种结构作用；; 在同一行分隔简单语句。" } },
        { "symbol": "'...' vs \"...\"", "en": "String delimiters", "zh": "字符串定界符", "use": { "en": "Both create strings; match the opening and closing quote.", "zh": "两者都建立字符串；起止引号必须匹配。" } },
        { "symbol": "& vs and", "en": "Bitwise/set vs logical AND", "zh": "位/集合与 vs 逻辑与", "use": { "en": "& operates on bits or sets; and combines truth tests.", "zh": "& 操作位或集合；and 组合真假条件。" } },
        { "symbol": "| vs or", "en": "Bitwise/set vs logical OR", "zh": "位/集合或 vs 逻辑或", "use": { "en": "| operates on bits or sets; or combines truth tests.", "zh": "| 操作位或集合；or 组合真假条件。" } },
        { "symbol": "break vs continue", "en": "End loop vs skip iteration", "zh": "结束循环 vs 跳过本轮", "use": { "en": "Both are loop-control keywords, not punctuation symbols.", "zh": "两者都是循环控制关键字，并非标点符号。" } },
        { "symbol": "return vs print()", "en": "Return value vs display value", "zh": "返回值 vs 显示值", "use": { "en": "return sends a value to the caller; print() writes a representation to output.", "zh": "return 把值交给调用者；print() 把内容显示到输出。" } },
        { "symbol": "{} vs set()", "en": "Empty dictionary vs empty set", "zh": "空字典 vs 空集合", "use": { "en": "{} is an empty dict; set() is an empty set.", "zh": "{} 是空字典；set() 是空集合。" } }
      ],
      "syntax": "x = 10\nprint(x == 10)\nprint(7 / 2, 7 // 2)\nprint({} == dict())\nprint(set())",
      "example": { "code": "x = 10\nprint(x == 10)\nprint(7 / 2)\nprint(7 // 2)\nprint(2 * 3)\nprint(2 ** 3)\nprint(type({}).__name__)\nprint(type(set()).__name__)", "executionMode": "safe", "deterministic": true, "output": "True\n3.5\n3\n6\n8\ndict\nset" },
      "mistakes": { "en": ["Choosing a symbol by appearance instead of its role in context.", "Calling break, continue or return punctuation symbols."], "zh": ["只凭外形选择符号，而不考虑上下文作用。", "把 break、continue 或 return 称为标点符号。"] },
      "related": ["symbols-assignment", "symbols-comparison", "symbols-brackets-parentheses", "symbols-bitwise-sets"], "source": { "title": "Python language reference — Expressions", "url": "https://docs.python.org/3.14/reference/expressions.html", "checkedFor": "3.14" }, "introducedVersion": null, "tags": ["comparison", "mistake", "beginner", "reference"], "status": "verified"
    }
  ]
};
