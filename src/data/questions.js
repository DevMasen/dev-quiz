export const QUESTIONS = [
  // --- JavaScript ---
  {
    id: 'js-1',
    languageId: 'javascript',
    difficulty: 'easy',
    question: 'What is the output of typeof NaN in JavaScript?',
    codeSnippet: 'console.log(typeof NaN);',
    options: ['"number"', '"nan"', '"undefined"', '"object"'],
    correctIndex: 0,
    explanation:
      'In JavaScript, NaN (Not-a-Number) is technically a numeric data type representing an unrepresentable value.',
  },
  {
    id: 'js-2',
    languageId: 'javascript',
    difficulty: 'easy',
    question: 'Which method adds one or more elements to the end of an array and returns its new length?',
    codeSnippet: 'const arr = [1, 2];\narr.????(3);',
    options: ['push()', 'pop()', 'shift()', 'unshift()'],
    correctIndex: 0,
    explanation: 'Array.prototype.push() appends elements to the end, while unshift() appends to the beginning.',
  },
  {
    id: 'js-3',
    languageId: 'javascript',
    difficulty: 'medium',
    question: 'What will be printed to the console?',
    codeSnippet: 'console.log([] + []);\nconsole.log([] + {});',
    options: ['"" and "[object Object]"', '"[]" and "[object Object]"', '0 and NaN', 'undefined and null'],
    correctIndex: 0,
    explanation:
      'Empty arrays convert to empty strings "" in string concatenation. [] + {} results in "" + "[object Object]".',
  },
  {
    id: 'js-4',
    languageId: 'javascript',
    difficulty: 'medium',
    question: 'What is the primary difference between let and var?',
    options: [
      'let is block-scoped; var is function-scoped',
      'var is block-scoped; let is function-scoped',
      'let creates immutable constants',
      'var variables cannot be redeclared',
    ],
    correctIndex: 0,
    explanation:
      'let and const adhere to block scoping ({...}), whereas var hoists to the enclosing function or global scope.',
  },
  {
    id: 'js-5',
    languageId: 'javascript',
    difficulty: 'hard',
    question: 'What is the output of the following async code snippet?',
    codeSnippet: `console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');`,
    options: ['1, 4, 3, 2', '1, 2, 3, 4', '1, 4, 2, 3', '1, 3, 4, 2'],
    correctIndex: 0,
    explanation:
      'Synchronous code executes first (1, 4), followed by microtasks from Promise resolution (3), and then macrotasks from setTimeout (2).',
  },

  // --- Python ---
  {
    id: 'py-1',
    languageId: 'python',
    difficulty: 'easy',
    question: 'Which of the following creates an empty set in Python?',
    options: ['set()', '{}', '[]', '()'],
    correctIndex: 0,
    explanation: '{} creates an empty dictionary in Python. To create an empty set, use set().',
  },
  {
    id: 'py-2',
    languageId: 'python',
    difficulty: 'medium',
    question: 'What does this list comprehension produce?',
    codeSnippet: 'nums = [x * 2 for x in range(5) if x % 2 == 0]\nprint(nums)',
    options: ['[0, 4, 8]', '[2, 6, 10]', '[0, 2, 4]', '[0, 1, 2, 3, 4]'],
    correctIndex: 0,
    explanation: 'range(5) produces 0, 1, 2, 3, 4. Even numbers are 0, 2, 4. Multiplying each by 2 yields [0, 4, 8].',
  },
  {
    id: 'py-3',
    languageId: 'python',
    difficulty: 'medium',
    question: 'What is the default return value of a Python function that does not have an explicit return statement?',
    options: ['None', 'False', '0', 'undefined'],
    correctIndex: 0,
    explanation: 'Python functions return None automatically if no return statement is executed.',
  },
  {
    id: 'py-4',
    languageId: 'python',
    difficulty: 'hard',
    question: 'What is the danger of using a mutable default argument in a Python function?',
    codeSnippet: 'def append_to(val, target=[]):\n    target.append(val)\n    return target',
    options: [
      'The default list is created once at definition and shared across subsequent calls',
      'It raises a SyntaxError at compile time',
      'The function can only be invoked once',
      'target is cleared automatically after every invocation',
    ],
    correctIndex: 0,
    explanation:
      'Default arguments are evaluated once when the function definition is executed, leading to unintended shared state across calls.',
  },

  // --- HTML ---
  {
    id: 'html-1',
    languageId: 'html',
    difficulty: 'easy',
    question: 'Which HTML5 element represents self-contained, syndicatable content such as a blog post or news story?',
    options: ['<article>', '<section>', '<aside>', '<main>'],
    correctIndex: 0,
    explanation:
      '<article> is designated for standalone, distributable items, whereas <section> is for generic thematic groupings.',
  },
  {
    id: 'html-2',
    languageId: 'html',
    difficulty: 'easy',
    question: 'Which attribute specifies an alternate text for an image if the image cannot be displayed?',
    options: ['alt', 'title', 'src', 'caption'],
    correctIndex: 0,
    explanation:
      'The alt attribute provides alternative information for screen readers and search engines when images cannot be displayed.',
  },
  {
    id: 'html-3',
    languageId: 'html',
    difficulty: 'medium',
    question: 'What is the purpose of the rel="noopener noreferrer" attribute on links with target="_blank"?',
    options: [
      'Prevents security vulnerabilities and tabs from accessing window.opener',
      'Forces the browser to cache target pages faster',
      'Validates SSL certificates on external websites',
      'Allows iframe embedding inside the new window',
    ],
    correctIndex: 0,
    explanation:
      'noopener prevents the new page from accessing the opening window object via window.opener, protecting against malicious redirects.',
  },

  // --- CSS ---
  {
    id: 'css-1',
    languageId: 'css',
    difficulty: 'easy',
    question: 'In the CSS box model, which layer lies immediately between the content and the border?',
    options: ['Padding', 'Margin', 'Outline', 'Gap'],
    correctIndex: 0,
    explanation:
      'From inside out: Content -> Padding -> Border -> Margin.',
  },
  {
    id: 'css-2',
    languageId: 'css',
    difficulty: 'medium',
    question: 'What is the effect of setting box-sizing: border-box?',
    options: [
      'Width and height include padding and border within the declared size',
      'Padding is rendered outside the element width',
      'Margins are included inside the border boundary',
      'The element behaves strictly as an inline-block',
    ],
    correctIndex: 0,
    explanation:
      'border-box ensures that width and height specify the total dimensions including padding and borders, avoiding layout math overflow.',
  },
  {
    id: 'css-3',
    languageId: 'css',
    difficulty: 'hard',
    question: 'Which CSS selector has the highest specificity score?',
    options: [
      '#nav .menu-item:hover',
      'ul.menu li.active a',
      '.header .nav-item .link',
      'nav > div > span',
    ],
    correctIndex: 0,
    explanation:
      '#nav .menu-item:hover has 1 ID, 1 class, and 1 pseudo-class (1, 2, 0), which beats class-only and tag selectors.',
  },

  // --- SQL ---
  {
    id: 'sql-1',
    languageId: 'sql',
    difficulty: 'easy',
    question: 'Which SQL clause is used to filter records returned by a query?',
    options: ['WHERE', 'ORDER BY', 'GROUP BY', 'LIMIT'],
    correctIndex: 0,
    explanation: 'The WHERE clause filters individual rows before any grouping or aggregation takes place.',
  },
  {
    id: 'sql-2',
    languageId: 'sql',
    difficulty: 'medium',
    question: 'What is the key difference between WHERE and HAVING in SQL?',
    options: [
      'WHERE filters rows before aggregation; HAVING filters groups after aggregation',
      'HAVING filters individual rows; WHERE filters grouped summary rows',
      'WHERE can only be used with JOIN queries',
      'HAVING cannot be used alongside GROUP BY',
    ],
    correctIndex: 0,
    explanation:
      'WHERE applies to rows prior to grouping; HAVING filters aggregate groups (e.g. HAVING COUNT(*) > 5).',
  },
  {
    id: 'sql-3',
    languageId: 'sql',
    difficulty: 'medium',
    question: 'Which JOIN returns all rows from the left table and matched rows from the right table?',
    options: ['LEFT OUTER JOIN', 'INNER JOIN', 'RIGHT OUTER JOIN', 'FULL OUTER JOIN'],
    correctIndex: 0,
    explanation:
      'A LEFT JOIN returns all rows from the left table, with NULLs for unmatched rows from the right table.',
  },

  // --- Go ---
  {
    id: 'go-1',
    languageId: 'go',
    difficulty: 'easy',
    question: 'Which keyword in Go is used to launch a concurrent lightweight thread of execution?',
    options: ['go', 'defer', 'async', 'spawn'],
    correctIndex: 0,
    explanation: 'Prefixing a function call with "go" starts it concurrently as a goroutine.',
  },
  {
    id: 'go-2',
    languageId: 'go',
    difficulty: 'medium',
    question: 'What does the defer statement do in Go?',
    options: [
      'Postpones execution of a function until the surrounding function returns',
      'Spawns a background thread immediately',
      'Catches unhandled runtime panics',
      'Delays execution by a fixed duration of milliseconds',
    ],
    correctIndex: 0,
    explanation:
      'A deferred function call is pushed onto a stack and executed in LIFO order when the surrounding function returns.',
  },

  // --- C / C++ ---
  {
    id: 'c-1',
    languageId: 'c',
    difficulty: 'medium',
    question: 'In C, what is the operator used to access the memory address of a variable?',
    codeSnippet: 'int x = 10;\nint *ptr = ?x;',
    options: ['&', '*', '->', '%'],
    correctIndex: 0,
    explanation: '& is the address-of operator in C, returning the memory address of its operand.',
  },
  {
    id: 'cpp-1',
    languageId: 'cpp',
    difficulty: 'medium',
    question: 'What C++ smart pointer provides exclusive ownership of dynamically allocated memory?',
    options: ['std::unique_ptr', 'std::shared_ptr', 'std::weak_ptr', 'std::auto_ptr'],
    correctIndex: 0,
    explanation:
      'std::unique_ptr enforces sole ownership of an object and automatically deletes it when going out of scope.',
  },

  // --- Java ---
  {
    id: 'java-1',
    languageId: 'java',
    difficulty: 'easy',
    question: 'Which keyword prevents a Java method from being overridden by subclasses?',
    options: ['final', 'static', 'abstract', 'synchronized'],
    correctIndex: 0,
    explanation: 'A final method cannot be overridden by any subclass.',
  },
  {
    id: 'java-2',
    languageId: 'java',
    difficulty: 'medium',
    question: 'What is the time complexity of retrieving a value by key in a standard Java HashMap in the best/average case?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
    correctIndex: 0,
    explanation: 'With a well-distributed hash function, HashMap lookup is average case constant time O(1).',
  },
];

export const getQuestionsByLanguage = (languageId, difficulty = null) => {
  if (!languageId) return [];
  const normalizedLang = languageId.toLowerCase();
  return QUESTIONS.filter(q => {
    const matchesLang = q.languageId.toLowerCase() === normalizedLang;
    if (!matchesLang) return false;
    if (!difficulty || difficulty === 'all') return true;
    return q.difficulty.toLowerCase() === difficulty.toLowerCase();
  });
};
