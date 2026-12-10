import { Chapter } from '../types';

export const CHAPTERS: Chapter[] = [
  {
    id: 1,
    title: 'Concepts of Programming',
    subtitle: 'Foundations, Streams & Program Blueprint',
    tag: 'CHAPTER 01',
    description:
      'Master procedural vs. object-oriented thinking, the Compile-Link-Go pipeline, pseudocode logic, and the 3-part anatomy of a C++ program.',
    accentFrom: '#e879f9',
    accentTo: '#ec4899',
    missions: [
      {
        id: 'c1-m1',
        chapterId: 1,
        number: 1,
        title: 'First C++ Transmission',
        subtitle: 'cout, << indirection & directives',
        xp: 120,
        badgeName: 'Stream Awakened',
        badgeIcon: '⚡',
        lectureRef: 'Ch 1.1 • Code1A.cpp',
        briefing:
          'Write your first C++ program that includes `<iostream>`, uses `namespace std`, and displays `"Welcome to C++...a language we all hate to love"` using `cout <<` and `endl`.',
        concepts: [
          { title: '#include <iostream>', detail: 'A compiler directive that loads standard input/output stream commands like cout and cin.' },
          { title: 'Statement (;)', detail: 'Every complete C++ instruction must terminate with a semicolon `;`.' },
          { title: 'cout <<', detail: 'Sends text or values to the console via the left indirection operator `<<`.' },
        ],
        starterCode: `#include <iostream>
using namespace std;

void main()
{
    // Display the welcome message from Code 1A using cout
    cout << "TODO" << endl;
    cin.get();
}`,
        solutionCode: `#include <iostream>
using namespace std;

void main()
{
    cout << "Welcome to C++...a language we all hate to love" << endl;
    cin.get();
}`,
        hint: 'Replace "TODO" with "Welcome to C++...a language we all hate to love". Make sure the line ends with a semicolon!',
        expectedPreview: 'Welcome to C++...a language we all hate to love',
        tests: [
          {
            description: 'Uses #include <iostream> directive',
            check: (_out, code) => /#include\s*<iostream>/.test(code),
          },
          {
            description: 'Prints the exact Code 1A welcome message',
            check: (out) => out.includes('Welcome to C++...a language we all hate to love'),
          },
        ],
      },
      {
        id: 'c1-m2',
        chapterId: 1,
        number: 2,
        title: 'Line Control & endl Spacing',
        subtitle: 'Chaining cout streams cleanly',
        xp: 140,
        badgeName: 'Line Sculptor',
        badgeIcon: '✨',
        lectureRef: 'Ch 2.2 • Code2A.cpp',
        briefing:
          'Extend `Code1A` to master line breaks: print `"the first line is fine"` on line 1, combine `"the second line "` and `"continues here "` onto line 2 without an early `endl`, then leave a blank line before `"the third line starts after two spacings"`.',
        concepts: [
          { title: 'No endl = Same Line', detail: 'Consecutive cout statements without endl stay glued on the same output line.' },
          { title: 'Double endl', detail: 'Using `endl << endl` ends the current line and inserts an empty spacer line.' },
        ],
        starterCode: `#include <iostream>
using namespace std;

void main()
{
    cout << "the first line is fine" << endl;
    cout << "the second line ";
    // Complete line 2 and the double-spaced line 3 below
    
    cin.get();
}`,
        solutionCode: `#include <iostream>
using namespace std;

void main()
{
    cout << "the first line is fine" << endl;
    cout << "the second line ";
    cout << "continues here ";
    cout << endl << endl << "the third line starts after two spacings" << endl;
    cin.get();
}`,
        hint: 'Add `cout << "continues here ";` followed by `cout << endl << endl << "the third line starts after two spacings" << endl;`.',
        expectedPreview: `the first line is fine\nthe second line continues here \n\nthe third line starts after two spacings`,
        tests: [
          {
            description: 'Line 1 prints "the first line is fine"',
            check: (out) => out.includes('the first line is fine'),
          },
          {
            description: 'Line 2 joins both strings on one line',
            check: (out) => out.includes('the second line continues here'),
          },
          {
            description: 'Prints the third line after a blank line',
            check: (out) => out.includes('\n\nthe third line starts after two spacings'),
          },
        ],
      },
      {
        id: 'c1-m3',
        chapterId: 1,
        number: 3,
        title: 'Pseudocode Guardrail',
        subtitle: 'Translating Ch 1.4 algorithm to C++',
        xp: 160,
        badgeName: 'Flowchart Decoder',
        badgeIcon: '🧭',
        lectureRef: 'Ch 1.4 • Algorithm & Pseudocode',
        briefing:
          'In Chapter 1.4, our pseudocode checks if denominator `q == 0` before computing `z = p / q`. Complete the guard so that when `q == 0` it prints `"No solution, so abandon the operation"`, otherwise it computes `z = p / q` and prints `"z = "` followed by `z`. Test with `p = 15.0` and `q = 3.0`.',
        concepts: [
          { title: 'Algorithm → Pseudocode → Code', detail: 'Always guard division operations against zero before executing.' },
          { title: 'if / else Branch', detail: 'Translates diamond decision nodes from a flowchart directly into C++.' },
        ],
        starterCode: `#include <iostream>
using namespace std;

void main()
{
    double p = 15.0, q = 3.0, z;
    // Translate the Chapter 1.4 pseudocode check:
    // if q == 0 -> print "No solution, so abandon the operation"
    // else -> compute z = p / q and print "z = " << z
    
    cin.get();
}`,
        solutionCode: `#include <iostream>
using namespace std;

void main()
{
    double p = 15.0, q = 3.0, z;
    if (q == 0)
        cout << "No solution, so abandon the operation" << endl;
    else
    {
        z = p / q;
        cout << "z = " << z << endl;
    }
    cin.get();
}`,
        hint: 'Use `if (q == 0)` to print the abandon message, and in `else` calculate `z = p / q;` and print `cout << "z = " << z << endl;`.',
        expectedPreview: 'z = 5',
        tests: [
          {
            description: 'Includes a zero-denominator check (q == 0)',
            check: (_out, code) => /if\s*\(\s*q\s*==\s*0\s*\)/.test(code),
          },
          {
            description: 'Computes and prints z = 5',
            check: (out) => /z\s*=\s*5/.test(out),
          },
        ],
      },
      {
        id: 'c1-boss',
        chapterId: 1,
        number: 4,
        title: 'BOSS: The 3-Part C++ Architecture',
        subtitle: 'Preprocessing, Class Functions & Main Body',
        xp: 250,
        isBoss: true,
        badgeName: 'Architect of C++',
        badgeIcon: '👑',
        lectureRef: 'Ch 1.6 • Figure 1.4',
        briefing:
          'Recreate Figure 1.4! Define `#define N 5`, declare `class MyClass` with `MyFunction()`, implement `void MyClass::MyFunction()` to loop `i` from `1` to `N` computing `p = 3 * i + 1` and printing `"p is " << p`, then instantiate `MyClass v;` in `main()` and call `v.MyFunction()`.',
        concepts: [
          { title: '1. Pre-Processing Area', detail: 'Includes headers, #define macros, and class declarations.' },
          { title: '2. Functions Area', detail: 'Defines constructor, destructor, and member methods using `Class::Method`.' },
          { title: '3. Main Body', detail: 'Entry point `main()` that creates objects and invokes their methods.' },
        ],
        starterCode: `#include <iostream>
#define N 5
using namespace std;

class MyClass
{
public:
    MyClass();
    ~MyClass();
    void MyFunction();
};

MyClass::MyClass() {}
MyClass::~MyClass() {}

void MyClass::MyFunction()
{
    int p;
    // Loop i from 1 to N, compute p = 3*i + 1, and display "p is " << p
    
}

void main()
{
    MyClass v;
    v.MyFunction();
}`,
        solutionCode: `#include <iostream>
#define N 5
using namespace std;

class MyClass
{
public:
    MyClass();
    ~MyClass();
    void MyFunction();
};

MyClass::MyClass() {}
MyClass::~MyClass() {}

void MyClass::MyFunction()
{
    int p;
    for (int i = 1; i <= N; i++)
    {
        p = 3 * i + 1;
        cout << "p is " << p << endl;
    }
}

void main()
{
    MyClass v;
    v.MyFunction();
}`,
        hint: 'Write `for (int i = 1; i <= N; i++) { p = 3 * i + 1; cout << "p is " << p << endl; }` inside `MyFunction()`.',
        expectedPreview: `p is 4\np is 7\np is 10\np is 13\np is 16`,
        tests: [
          {
            description: 'Defines macro #define N 5',
            check: (_out, code) => /#define\s+N\s+5/.test(code),
          },
          {
            description: 'Outputs all 5 values: 4, 7, 10, 13, 16',
            check: (out) =>
              out.includes('p is 4') &&
              out.includes('p is 7') &&
              out.includes('p is 10') &&
              out.includes('p is 13') &&
              out.includes('p is 16'),
          },
        ],
      },
    ],
  },
  {
    id: 2,
    title: 'Variables, Math & Formatting',
    subtitle: 'Data Types, printf, <cmath> & Macros',
    tag: 'CHAPTER 02',
    description:
      'Command int, double, char, and C-strings; wield printf format specifiers, built-in math libraries, #define equations, and string-to-number conversions.',
    accentFrom: '#f472b6',
    accentTo: '#c026d3',
    missions: [
      {
        id: 'c2-m1',
        chapterId: 2,
        number: 1,
        title: 'Precision & Double Arithmetic',
        subtitle: 'int vs double and setprecision()',
        xp: 150,
        badgeName: 'Precision Crafter',
        badgeIcon: '🎯',
        lectureRef: 'Ch 2.3 • Code2B & Code2C',
        briefing:
          'Declare `double p = 7.5, q = -3.79, r;`. Compute `r = p + q;` and print `"sum = " << r`, then compute `r = p * q;` and print `"product = " << r`. Finally set `r = -7.0592035592632;` and print it with `setprecision(10)`.',
        concepts: [
          { title: 'double vs int', detail: '`double` stores high-precision decimals; `int` truncates fractional parts.' },
          { title: 'setprecision(n)', detail: 'From `<iomanip>`, controls how many significant digits `cout` prints.' },
        ],
        starterCode: `#include <iostream>
#include <iomanip>
using namespace std;

void main()
{
    double p = 7.5, q = -3.79, r;
    // 1. Compute sum r = p + q and print "sum = " << r
    // 2. Compute product r = p * q and print "product = " << r
    // 3. Set r = -7.0592035592632 and print with setprecision(10)
    
    cin.get();
}`,
        solutionCode: `#include <iostream>
#include <iomanip>
using namespace std;

void main()
{
    double p = 7.5, q = -3.79, r;
    r = p + q;
    cout << "sum = " << r << endl;
    r = p * q;
    cout << "product = " << r << endl;
    r = -7.0592035592632;
    cout << setprecision(10) << r << endl;
    cin.get();
}`,
        hint: 'Use `cout << setprecision(10) << r << endl;` for the high-precision display.',
        expectedPreview: `sum = 3.71\nproduct = -28.425\n-7.059203559`,
        tests: [
          { description: 'Outputs sum = 3.71', check: (out) => out.includes('3.71') },
          { description: 'Outputs product = -28.425', check: (out) => out.includes('-28.425') },
          { description: 'Displays high-precision decimal with setprecision', check: (out) => out.includes('-7.059203559') },
        ],
      },
      {
        id: 'c2-m2',
        chapterId: 2,
        number: 2,
        title: 'Formatted Output with printf()',
        subtitle: '%d, %x, %o, %c, %s & %.4lf',
        xp: 170,
        badgeName: 'Formatter Pro',
        badgeIcon: '🖨️',
        lectureRef: 'Ch 2.4 • Code2F.cpp',
        briefing:
          'Use `printf()` to display `int a = 86;` in decimal (`%d`), lowercase hex (`%x`), and octal (`%o`) on one line, then display `double x = -31.4320954;` to 4 decimal places (`%.4lf`).',
        concepts: [
          { title: '%d / %x / %o', detail: 'Displays an integer in base-10 (decimal), base-16 (hex), and base-8 (octal).' },
          { title: '%.4lf', detail: 'Formats a `double` to exactly 4 digits after the decimal point.' },
        ],
        starterCode: `#include <iostream>
using namespace std;

void main()
{
    int a = 86;
    double x = -31.4320954;
    // Print: "dec=86, hex=56, oct=126\n" using printf
    // Print: "x=-31.4321\n" using printf with %.4lf
    
    cin.get();
}`,
        solutionCode: `#include <iostream>
using namespace std;

void main()
{
    int a = 86;
    double x = -31.4320954;
    printf("dec=%d, hex=%x, oct=%o\\n", a, a, a);
    printf("x=%.4lf\\n", x);
    cin.get();
}`,
        hint: 'Pass `a` three times for `%d`, `%x`, and `%o`: `printf("dec=%d, hex=%x, oct=%o\\n", a, a, a);`.',
        expectedPreview: `dec=86, hex=56, oct=126\nx=-31.4321`,
        tests: [
          { description: 'Uses printf() formatting', check: (_out, code) => /printf\s*\(/.test(code) },
          { description: 'Displays decimal 86, hex 56, octal 126', check: (out) => out.includes('86') && out.includes('56') && out.includes('126') },
          { description: 'Rounds x to -31.4321', check: (out) => out.includes('-31.4321') },
        ],
      },
      {
        id: 'c2-m3',
        chapterId: 2,
        number: 3,
        title: 'User-Defined #define Equations',
        subtitle: 'Macros, precedence & math functions',
        xp: 190,
        badgeName: 'Macro Alchemist',
        badgeIcon: '🧪',
        lectureRef: 'Ch 2.6 • Code2H.cpp',
        briefing:
          'Define a macro `#define f(s) ((double)1 - 2*s + 3*s*s)` and `#define g(u, v) (1 + 5*sin(v*u))` in the preprocessing area. In `main()`, evaluate `w = f(3.0)` and print `"f(3) = " << w`, then evaluate `w = g(7.0, 3.0)` and print `"g(7,3) = " << w`.',
        concepts: [
          { title: '#define f(x) (...)', detail: 'Creates a fast global mathematical formula macro in the preprocessing area.' },
          { title: 'Safe Typecasting', detail: 'Cast with `(double)` inside macros so integer literals do not cause integer division.' },
        ],
        starterCode: `#include <iostream>
// Define f(s) and g(u, v) macros here:
#define f(s) ((double)1 - 2*s + 3*s*s)

using namespace std;

void main()
{
    double w;
    // Evaluate f(3.0) and g(7.0, 3.0) and print them
    
    cin.get();
}`,
        solutionCode: `#include <iostream>
#define f(s) ((double)1 - 2*s + 3*s*s)
#define g(u, v) (1 + 5*sin(v*u))
using namespace std;

void main()
{
    double w;
    w = f(3.0);
    cout << "f(3) = " << w << endl;
    w = g(7.0, 3.0);
    cout << "g(7,3) = " << w << endl;
    cin.get();
}`,
        hint: 'Add `#define g(u, v) (1 + 5*sin(v*u))` at the top, then print `f(3.0)` (which equals 22) and `g(7.0, 3.0)` (approx 5.18328).',
        expectedPreview: `f(3) = 22\ng(7,3) = 5.18328`,
        tests: [
          { description: 'Defines both f(s) and g(u,v) macros', check: (_out, code) => /#define\s+f\(/.test(code) && /#define\s+g\(/.test(code) },
          { description: 'Evaluates f(3.0) = 22', check: (out) => out.includes('22') },
          { description: 'Evaluates g(7.0, 3.0) ≈ 5.18328', check: (out) => out.includes('5.183') },
        ],
      },
      {
        id: 'c2-boss',
        chapterId: 2,
        number: 4,
        title: 'BOSS: Interactive String Converter',
        subtitle: 'cin, atoi(), atof() & typecasting',
        xp: 280,
        isBoss: true,
        badgeName: 'Data Transformer',
        badgeIcon: '💎',
        lectureRef: 'Ch 2.6.1 • Code2I.cpp',
        briefing:
          'Build `Code2I.cpp`! Read two text inputs via `cin >> str`, convert the first into `int p` using `atoi(str)` and the second into `double q` using `atof(str)`, then multiply `r = (double)p * q;` and print `"Product = " << r`. Default test input: `3` and `2.5`.',
        concepts: [
          { title: 'atoi(str)', detail: 'Converts a string like "45" into an integer `int`.' },
          { title: 'atof(str)', detail: 'Converts a string like "2.5" into a floating-point `double`.' },
        ],
        defaultInput: '3 2.5',
        starterCode: `#include <iostream>
using namespace std;

void main()
{
    int p;
    double q, r;
    char str[10];
    cin >> str;
    // Convert str to int p with atoi()
    
    cin >> str;
    // Convert str to double q with atof(), multiply r = (double)p * q, and print "Product = " << r
    
    cin.get();
}`,
        solutionCode: `#include <iostream>
using namespace std;

void main()
{
    int p;
    double q, r;
    char str[10];
    cin >> str;
    p = atoi(str);
    cin >> str;
    q = atof(str);
    r = (double)p * q;
    cout << "Product = " << r << endl;
    cin.get();
}`,
        hint: 'Use `p = atoi(str);` after the first `cin >> str;`, then `q = atof(str);`, `r = (double)p * q;`, and `cout << "Product = " << r << endl;`.',
        expectedPreview: 'Product = 7.5',
        tests: [
          { description: 'Uses atoi() and atof()', check: (_out, code) => code.includes('atoi') && code.includes('atof') },
          { description: 'Computes Product = 7.5 for input 3 and 2.5', check: (out) => out.includes('7.5') },
        ],
      },
    ],
  },
  {
    id: 3,
    title: 'Loops & Branching',
    subtitle: 'for, while, Nested Loops, if/else & switch',
    tag: 'CHAPTER 03',
    description:
      'Drive numerical iterations with for, while, and do...while loops, craft nested grids, and steer program flow with if/else, ternary, and switch roundabouts.',
    accentFrom: '#ec4899',
    accentTo: '#f43f5e',
    missions: [
      {
        id: 'c3-m1',
        chapterId: 3,
        number: 1,
        title: 'Iterative Function Table',
        subtitle: 'for loop with dual-variable updates',
        xp: 180,
        badgeName: 'Loop Driver',
        badgeIcon: '🔄',
        lectureRef: 'Ch 3.1.1 • Code3C.cpp',
        briefing:
          'Reproduce `Code3C.cpp`! Define `#define f(a, b) ((double)(3*a - b))`. Start with `x = 1, y = 8` and loop `i` from `0` to `4`. Each iteration compute `z = f(x, y)`, print `x`, `y`, `z`, then update `x += 0.25; y -= 2;`.',
        concepts: [
          { title: '3 Loop Parameters', detail: 'Every loop needs a Start value, an End condition, and an Increment step.' },
          { title: 'Compound Operators', detail: '`x += 0.25` adds 0.25 each step; `y -= 2` subtracts 2 each step.' },
        ],
        starterCode: `#include <iostream>
#define f(a, b) ((double)(3*a - b))
using namespace std;

void main()
{
    int i;
    double x = 1, y = 8, z;
    // Loop i = 0 to 4, compute z = f(x, y), print x, y, z, update x += 0.25 and y -= 2
    
    cin.get();
}`,
        solutionCode: `#include <iostream>
#define f(a, b) ((double)(3*a - b))
using namespace std;

void main()
{
    int i;
    double x = 1, y = 8, z;
    for (i = 0; i <= 4; i++)
    {
        z = f(x, y);
        cout << "x=" << x << "\t y=" << y << "\t z=" << z << endl;
        x += 0.25;
        y -= 2;
    }
    cin.get();
}`,
        hint: 'Inside `for (i = 0; i <= 4; i++)`, compute `z = f(x, y);`, print `x`, `y`, `z`, and update `x += 0.25; y -= 2;`.',
        expectedPreview: `x=1\t y=8\t z=-5\nx=1.25\t y=6\t z=-2.25\nx=1.5\t y=4\t z=0.5\nx=1.75\t y=2\t z=3.25\nx=2\t y=0\t z=6`,
        tests: [
          { description: 'Uses a for loop', check: (_out, code) => /\bfor\s*\(/.test(code) },
          { description: 'Starts at z=-5 and ends at z=6', check: (out) => out.includes('-5') && out.includes('-2.25') && out.includes('3.25') && out.includes('z=6') },
        ],
      },
      {
        id: 'c3-m2',
        chapterId: 3,
        number: 2,
        title: 'Mean Number Accumulator',
        subtitle: 'Interactive cin loop & summation',
        xp: 190,
        badgeName: 'Mean Machine',
        badgeIcon: '📊',
        lectureRef: 'Ch 3.1.4 • Code3G.cpp',
        briefing:
          'Build `Code3G.cpp`! Read `n` (number of inputs), then loop `n` times reading `x` via `cin >> x` and accumulating `sum += x`. Compute `mean = (double)sum / n;` and print `"Mean = " << mean`. Default input: `3 4 2 6`.',
        concepts: [
          { title: 'Accumulator Initialization', detail: 'Always initialize `sum = 0.0` before adding values in a loop!' },
          { title: 'Typecast Division', detail: 'Use `(double)sum / n` to guarantee floating-point accuracy.' },
        ],
        defaultInput: '3 4 2 6',
        starterCode: `#include <iostream>
using namespace std;

void main()
{
    int i, n;
    double x, sum = 0.0, mean;
    cin >> n;
    // Loop i = 1 to n, read x, add to sum, then compute and print Mean
    
    cin.get();
}`,
        solutionCode: `#include <iostream>
using namespace std;

void main()
{
    int i, n;
    double x, sum = 0.0, mean;
    cin >> n;
    for (i = 1; i <= n; i++)
    {
        cin >> x;
        sum += x;
    }
    mean = (double)sum / n;
    cout << "Mean = " << mean << endl;
    cin.get();
}`,
        hint: 'In the loop do `cin >> x; sum += x;`. After the loop compute `mean = (double)sum / n;` and print `"Mean = " << mean`.',
        expectedPreview: 'Mean = 4',
        tests: [
          { description: 'Computes Mean = 4 for inputs (4, 2, 6)', check: (out) => /Mean\s*=\s*4/.test(out) },
        ],
      },
      {
        id: 'c3-m3',
        chapterId: 3,
        number: 3,
        title: 'Nested Loop Coordinate Matrix',
        subtitle: 'Outer i-loop & inner j-loop',
        xp: 210,
        badgeName: 'Grid Weaver',
        badgeIcon: '🕸️',
        lectureRef: 'Ch 3.2 • Code3J.cpp',
        briefing:
          'Implement `Code3J.cpp`! Write an outer loop `for (i = 0; i <= 2; i++)` and inner loop `for (j = 1; j <= 2; j++)`. Inside, compute `x = 5*i - 2*j`, `y = i*j - 3`, `z = x + 2*y`, and display all 6 iterations.',
        concepts: [
          { title: 'Outer & Inner Loops', detail: 'The inner loop finishes a full cycle for every single tick of the outer loop (3 × 2 = 6 total iterations).' },
        ],
        starterCode: `#include <iostream>
using namespace std;

void main()
{
    int i, j, x, y, z;
    // Write nested for loops for i (0..2) and j (1..2)
    
    cin.get();
}`,
        solutionCode: `#include <iostream>
using namespace std;

void main()
{
    int i, j, x, y, z;
    for (i = 0; i <= 2; i++)
    {
        for (j = 1; j <= 2; j++)
        {
            x = 5 * i - 2 * j;
            y = i * j - 3;
            z = x + 2 * y;
            cout << "i=" << i << "\tj=" << j << "\tx=" << x << "\ty=" << y << "\tz=" << z << endl;
        }
    }
    cin.get();
}`,
        hint: 'Use two nested `for` loops: `for (i = 0; i <= 2; i++)` containing `for (j = 1; j <= 2; j++)`.',
        expectedPreview: `i=0\tj=1\tx=-2\ty=-3\tz=-8\n...\ni=2\tj=2\tx=6\ty=1\tz=8`,
        tests: [
          { description: 'Uses nested for loops', check: (_out, code) => (code.match(/\bfor\s*\(/g) || []).length >= 2 },
          { description: 'Produces first (z=-8) and final (z=8) iterations', check: (out) => out.includes('-8') && out.includes('-10') && out.includes('z=8') },
        ],
      },
      {
        id: 'c3-boss',
        chapterId: 3,
        number: 4,
        title: 'BOSS: Switch Roundabout & Ternary',
        subtitle: 'switch/case, break & ternary operator',
        xp: 300,
        isBoss: true,
        badgeName: 'Branch Sovereign',
        badgeIcon: '🚦',
        lectureRef: 'Ch 3.3 • Code3L & Code3N',
        briefing:
          'Combine Chapter 3 branching powers! Read characters with `_getche()` in `while (1)` until `q == \'x\' || q == \'X\'`. Use `switch (q)` to count `\'a\'` (`qa++`), `\'b\'` (`qb++`), and `default` (`qd++`). Print `qa`, `qb`, and use a ternary `((qa >= qb) ? "a wins" : "b wins")` to declare the winner! Default input: `abbsaax`.',
        concepts: [
          { title: 'switch / case / break', detail: 'Multi-way branching roundabout. Always end each case with `break;`!' },
          { title: 'Ternary (cond ? A : B)', detail: 'Compact one-line conditional expression returning A if true, else B.' },
        ],
        defaultInput: 'abbsaax',
        starterCode: `#include <iostream>
#include <conio.h>
using namespace std;

void main()
{
    int qa = 0, qb = 0, qd = 0;
    char q;
    while (1)
    {
        q = _getche();
        if (q == 'x' || q == 'X')
            break;
        // Add switch(q) for 'a', 'b', and default
        
    }
    cout << endl << "a=" << qa << " b=" << qb << " others=" << qd << endl;
    cout << ((qa >= qb) ? "a wins" : "b wins") << endl;
    cin.get();
}`,
        solutionCode: `#include <iostream>
#include <conio.h>
using namespace std;

void main()
{
    int qa = 0, qb = 0, qd = 0;
    char q;
    while (1)
    {
        q = _getche();
        if (q == 'x' || q == 'X')
            break;
        switch (q)
        {
            case 'a': qa++; break;
            case 'b': qb++; break;
            default: qd++; break;
        }
    }
    cout << endl << "a=" << qa << " b=" << qb << " others=" << qd << endl;
    cout << ((qa >= qb) ? "a wins" : "b wins") << endl;
    cin.get();
}`,
        hint: 'Write `switch (q) { case \'a\': qa++; break; case \'b\': qb++; break; default: qd++; break; }`.',
        expectedPreview: `abbsaax\na=3 b=2 others=1\na wins`,
        tests: [
          { description: 'Uses switch/case statement', check: (_out, code) => /\bswitch\s*\(/.test(code) && /\bcase\b/.test(code) },
          { description: 'Counts a=3, b=2, others=1 and outputs "a wins"', check: (out) => out.includes('a=3') && out.includes('b=2') && out.includes('a wins') },
        ],
      },
    ],
  },
  {
    id: 4,
    title: 'Arrays, Strings, File I/O & Heap',
    subtitle: 'Vectors, Matrices, fstream & new/delete',
    tag: 'CHAPTER 04',
    description:
      'Represent mathematical vectors and matrices with 1D/2D arrays, manipulate C-strings, persist tables with ifstream/ofstream, and allocate dynamic heap memory.',
    accentFrom: '#d946ef',
    accentTo: '#a855f7',
    missions: [
      {
        id: 'c4-m1',
        chapterId: 4,
        number: 1,
        title: 'Vector Sum & Dot Product',
        subtitle: '1D arrays & summation accumulators',
        xp: 200,
        badgeName: 'Vector Vanguard',
        badgeIcon: '📐',
        lectureRef: 'Ch 4.1.1 • Code4A.cpp',
        briefing:
          'Implement `Code4A.cpp`! Given `u = [2, -1, 5]` and `v = [3, 4, -1]` (1-indexed), compute `w[i] = u[i] + v[i]` and dot product `z += u[i] * v[i]`. Print each row and `"the dot product is " << z`.',
        concepts: [
          { title: '1-Indexed Numerical Arrays', detail: 'Declaring `u[N + 1]` lets math indices run naturally from `i = 1` to `N`.' },
          { title: 'Dot Product', detail: 'Sum of element-wise products: z = Σ u[i] * v[i], initialized to `z = 0`.' },
        ],
        starterCode: `#include <iostream>
#define N 3
using namespace std;

void main()
{
    int i;
    double z = 0, u[N + 1], v[N + 1], w[N + 1];
    u[1] = 2; u[2] = -1; u[3] = 5;
    v[1] = 3; v[2] = 4; v[3] = -1;
    // Loop i = 1 to N: compute w[i] = u[i] + v[i] and z += u[i] * v[i]
    
    cout << "the dot product is " << z << endl;
    cin.get();
}`,
        solutionCode: `#include <iostream>
#define N 3
using namespace std;

void main()
{
    int i;
    double z = 0, u[N + 1], v[N + 1], w[N + 1];
    u[1] = 2; u[2] = -1; u[3] = 5;
    v[1] = 3; v[2] = 4; v[3] = -1;
    for (i = 1; i <= N; i++)
    {
        w[i] = u[i] + v[i];
        cout << u[i] << "\t" << v[i] << "\t" << w[i] << endl;
        z += u[i] * v[i];
    }
    cout << "the dot product is " << z << endl;
    cin.get();
}`,
        hint: 'Loop `for (i = 1; i <= N; i++)` and update `w[i] = u[i] + v[i];` and `z += u[i] * v[i];`.',
        expectedPreview: `2\t3\t5\n-1\t4\t3\n5\t-1\t4\nthe dot product is -3`,
        tests: [
          { description: 'Computes dot product = -3', check: (out) => out.includes('the dot product is -3') },
          { description: 'Displays summed vector elements 5, 3, 4', check: (out) => out.includes('5') && out.includes('3') && out.includes('4') },
        ],
      },
      {
        id: 'c4-m2',
        chapterId: 4,
        number: 2,
        title: '2D Matrix Multiplication',
        subtitle: 'Triple-nested C = A × B engine',
        xp: 240,
        badgeName: 'Matrix Multiplier',
        badgeIcon: '🧮',
        lectureRef: 'Ch 4.1.3 • Code4E.cpp',
        briefing:
          'Multiply 3×4 matrix `a` by 4×2 matrix `b` into 3×2 matrix `c` using Equation 4.3: `c[i][j] = Σ a[i][k] * b[k][j]`. Print Matrix C row by row!',
        concepts: [
          { title: 'Dimension Rule', detail: 'Columns of A (`p = 4`) must equal rows of B (`p = 4`), producing an `m × n` matrix.' },
          { title: 'Reset Before Sum', detail: 'Always set `c[i][j] = 0;` before the innermost `k` summation loop.' },
        ],
        starterCode: `#include <iostream>
#define m 3
#define n 2
#define p 4
using namespace std;

void main()
{
    int i, j, k;
    int a[m + 1][p + 1], b[p + 1][n + 1], c[m + 1][n + 1];
    a[1][1] = 2;  a[1][2] = -3; a[1][3] = 1;  a[1][4] = 5;
    a[2][1] = -1; a[2][2] = 4;  a[2][3] = -4; a[2][4] = -2;
    a[3][1] = 0;  a[3][2] = -3; a[3][3] = 4;  a[3][4] = 2;
    b[1][1] = 4;  b[1][2] = -1;
    b[2][1] = 3;  b[2][2] = 2;
    b[3][1] = 1;  b[3][2] = -1;
    b[4][1] = -2; b[4][2] = 4;

    cout << "Matrix C:" << endl;
    // Implement triple loop (i=1..m, j=1..n, k=1..p) and print c[i][j]
    
    cin.get();
}`,
        solutionCode: `#include <iostream>
#define m 3
#define n 2
#define p 4
using namespace std;

void main()
{
    int i, j, k;
    int a[m + 1][p + 1], b[p + 1][n + 1], c[m + 1][n + 1];
    a[1][1] = 2;  a[1][2] = -3; a[1][3] = 1;  a[1][4] = 5;
    a[2][1] = -1; a[2][2] = 4;  a[2][3] = -4; a[2][4] = -2;
    a[3][1] = 0;  a[3][2] = -3; a[3][3] = 4;  a[3][4] = 2;
    b[1][1] = 4;  b[1][2] = -1;
    b[2][1] = 3;  b[2][2] = 2;
    b[3][1] = 1;  b[3][2] = -1;
    b[4][1] = -2; b[4][2] = 4;

    cout << "Matrix C:" << endl;
    for (i = 1; i <= m; i++)
    {
        for (j = 1; j <= n; j++)
        {
            c[i][j] = 0;
            for (k = 1; k <= p; k++)
                c[i][j] += a[i][k] * b[k][j];
            cout << c[i][j] << "\t";
        }
        cout << endl;
    }
    cin.get();
}`,
        hint: 'Set `c[i][j] = 0;` then `for (k = 1; k <= p; k++) c[i][j] += a[i][k] * b[k][j];` and print `c[i][j] << "\\t"`.',
        expectedPreview: `Matrix C:\n-10\t11\n8\t5\n-9\t-2`,
        tests: [
          { description: 'Row 1 computes -10 and 11', check: (out) => out.includes('-10') && out.includes('11') },
          { description: 'Row 2 computes 8 and 5', check: (out) => out.includes('8') && out.includes('5') },
          { description: 'Row 3 computes -9 and -2', check: (out) => out.includes('-9') && out.includes('-2') },
        ],
      },
      {
        id: 'c4-m3',
        chapterId: 4,
        number: 3,
        title: 'File I/O Persistence Vault',
        subtitle: 'ofstream write & ifstream verify',
        xp: 230,
        badgeName: 'Stream Archivist',
        badgeIcon: '💾',
        lectureRef: 'Ch 4.3 • Code4G.cpp',
        briefing:
          'Write records (`Ahmad 25`, `Joseph 32`, `Azhar 27`, `Shazli 30`) into `"roster.txt"` using `ofstream`, close the file, then reopen `"roster.txt"` with `ifstream` to read and display all 4 rows! Inspect the created file in the **Virtual Files** tab.',
        concepts: [
          { title: 'ofstream (Output)', detail: 'Creates/overwrites a text file and writes data via `ofp <<`.' },
          { title: 'ifstream (Input)', detail: 'Opens an existing file and extracts tokens via `ifp >>`.' },
        ],
        starterCode: `#include <iostream>
#include <fstream>
using namespace std;

void main()
{
    char name[10][15];
    int i, age[10];
    strcpy_s(name[1], "Ahmad");  age[1] = 25;
    strcpy_s(name[2], "Joseph"); age[2] = 32;
    strcpy_s(name[3], "Azhar");  age[3] = 27;
    strcpy_s(name[4], "Shazli"); age[4] = 30;

    // 1. Open ofstream "roster.txt", write all 4 rows, and close()
    
    // 2. Open ifstream "roster.txt", read back into Name/Age, print, and close()
    
    cin.get();
}`,
        solutionCode: `#include <iostream>
#include <fstream>
using namespace std;

void main()
{
    char name[10][15];
    int i, age[10];
    strcpy_s(name[1], "Ahmad");  age[1] = 25;
    strcpy_s(name[2], "Joseph"); age[2] = 32;
    strcpy_s(name[3], "Azhar");  age[3] = 27;
    strcpy_s(name[4], "Shazli"); age[4] = 30;

    ofstream ofp;
    ofp.open("roster.txt");
    for (i = 1; i <= 4; i++)
        ofp << name[i] << "\t" << age[i] << endl;
    ofp.close();

    char Name[10][15];
    int Age[10];
    ifstream ifp;
    ifp.open("roster.txt");
    for (i = 1; i <= 4; i++)
    {
        ifp >> Name[i] >> Age[i];
        cout << Name[i] << "\t" << Age[i] << endl;
    }
    ifp.close();
    cin.get();
}`,
        hint: 'Use `ofstream ofp; ofp.open("roster.txt");` to write, `ofp.close();`, then `ifstream ifp; ifp.open("roster.txt");` to read and print.',
        expectedPreview: `Ahmad\t25\nJoseph\t32\nAzhar\t27\nShazli\t30`,
        tests: [
          { description: 'Creates virtual file roster.txt', check: (_out, _code, files) => Boolean(files['roster.txt']) },
          { description: 'Reads and outputs all 4 names and ages', check: (out) => out.includes('Ahmad') && out.includes('Joseph') && out.includes('Azhar') && out.includes('Shazli') },
        ],
      },
      {
        id: 'c4-boss',
        chapterId: 4,
        number: 4,
        title: 'BOSS: Dynamic Heap Memory',
        subtitle: 'Pointers, new[], delete & table I/O',
        xp: 320,
        isBoss: true,
        badgeName: 'Heap Commander',
        badgeIcon: '🧠',
        lectureRef: 'Ch 4.4 • Code4I.cpp',
        briefing:
          'Upgrade the Vector Dot Product to **Dynamic Memory Allocation** (`Code4I.cpp`)! Declare `double *u, *v, *w;`, allocate each with `new double[N + 1]`, compute `w[i] = u[i] + v[i]` and `z += u[i] * v[i]`, print `"Dynamic dot product = " << z`, and free memory with `delete`.',
        concepts: [
          { title: 'new double[N+1]', detail: 'Allocates array memory dynamically on the heap only when needed.' },
          { title: 'delete', detail: 'Returns allocated heap memory back to the OS to keep the system healthy.' },
        ],
        starterCode: `#include <iostream>
#define N 3
using namespace std;

void main()
{
    int i;
    double z = 0, *u, *v, *w;
    // Allocate u, v, w using new double[N + 1]
    
    u[1] = 2; u[2] = -1; u[3] = 5;
    v[1] = 3; v[2] = 4; v[3] = -1;
    for (i = 1; i <= N; i++)
    {
        w[i] = u[i] + v[i];
        z += u[i] * v[i];
    }
    cout << "Dynamic dot product = " << z << endl;
    // Free memory using delete
    
    cin.get();
}`,
        solutionCode: `#include <iostream>
#define N 3
using namespace std;

void main()
{
    int i;
    double z = 0, *u, *v, *w;
    u = new double[N + 1];
    v = new double[N + 1];
    w = new double[N + 1];
    u[1] = 2; u[2] = -1; u[3] = 5;
    v[1] = 3; v[2] = 4; v[3] = -1;
    for (i = 1; i <= N; i++)
    {
        w[i] = u[i] + v[i];
        z += u[i] * v[i];
    }
    cout << "Dynamic dot product = " << z << endl;
    delete u, v, w;
    cin.get();
}`,
        hint: 'Add `u = new double[N + 1]; v = new double[N + 1]; w = new double[N + 1];` and `delete u, v, w;` before `cin.get();`.',
        expectedPreview: 'Dynamic dot product = -3',
        tests: [
          { description: 'Allocates arrays with `new double[N + 1]`', check: (_out, code) => (code.match(/new\s+double/g) || []).length >= 3 },
          { description: 'Frees memory with `delete`', check: (_out, code) => /\bdelete\b/.test(code) },
          { description: 'Outputs Dynamic dot product = -3', check: (out) => out.includes('Dynamic dot product = -3') },
        ],
      },
    ],
  },
  {
    id: 5,
    title: 'Structures & Numerical Studies',
    subtitle: 'typedef struct, Bisection, Sorting & Matrices',
    tag: 'CHAPTER 05',
    description:
      'Build hierarchical typedef structs (POINT → LINE → TRIANGLE), and conquer classic numerical algorithms: Bisection Root Finding, Bubble Sort, and Upper Triangular Matrix detection.',
    accentFrom: '#f43f5e',
    accentTo: '#d946ef',
    missions: [
      {
        id: 'c5-m1',
        chapterId: 5,
        number: 1,
        title: 'Euclidean Point Struct',
        subtitle: 'typedef struct & distance matrix',
        xp: 220,
        badgeName: 'Geometry Scout',
        badgeIcon: '📍',
        lectureRef: 'Ch 5.1 • Code5A.cpp',
        briefing:
          'Define `typedef struct { double x, y; } POINT;`, generate 4 points `pt[i].x = 2*i`, `pt[i].y = 3*i - 1` for `i = 1..4`, and compute the Euclidean distance `sqrt(pow(pt[i].x - pt[j].x, 2) + pow(pt[i].y - pt[j].y, 2))` between `(pt[1], pt[2])` and `(pt[1], pt[4])`.',
        concepts: [
          { title: 'typedef struct', detail: 'Groups related variables (like x and y) into one reusable custom data type.' },
          { title: 'Dot Member Access', detail: 'Access fields of a struct array element via `pt[i].x` and `pt[i].y`.' },
        ],
        starterCode: `#include <iostream>
#define n 4
using namespace std;

void main()
{
    int i;
    typedef struct
    {
        double x, y;
    } POINT;

    POINT pt[n + 1];
    for (i = 1; i <= n; i++)
    {
        pt[i].x = (double)2 * i;
        pt[i].y = (double)3 * i - 1;
    }
    // Compute Euclidean distance d12 between pt[1] & pt[2], and d14 between pt[1] & pt[4]
    
    cin.get();
}`,
        solutionCode: `#include <iostream>
#define n 4
using namespace std;

void main()
{
    int i;
    typedef struct
    {
        double x, y;
    } POINT;

    POINT pt[n + 1];
    for (i = 1; i <= n; i++)
    {
        pt[i].x = (double)2 * i;
        pt[i].y = (double)3 * i - 1;
    }
    double d12 = sqrt(pow(pt[1].x - pt[2].x, 2) + pow(pt[1].y - pt[2].y, 2));
    double d14 = sqrt(pow(pt[1].x - pt[4].x, 2) + pow(pt[1].y - pt[4].y, 2));
    cout << "d12 = " << d12 << endl;
    cout << "d14 = " << d14 << endl;
    cin.get();
}`,
        hint: 'Use `sqrt(pow(pt[1].x - pt[2].x, 2) + pow(pt[1].y - pt[2].y, 2))` (≈ 3.60555) and similarly for `pt[4]` (≈ 10.8167).',
        expectedPreview: `d12 = 3.60555\nd14 = 10.8167`,
        tests: [
          { description: 'Uses typedef struct POINT', check: (_out, code) => /typedef\s+struct/.test(code) },
          { description: 'Computes d12 ≈ 3.60555 and d14 ≈ 10.8167', check: (out) => out.includes('3.6055') && out.includes('10.816') },
        ],
      },
      {
        id: 'c5-m2',
        chapterId: 5,
        number: 2,
        title: 'Nested TRIANGLE Hierarchy',
        subtitle: 'POINT → LINE → TRIANGLE',
        xp: 250,
        badgeName: 'Struct Sculptor',
        badgeIcon: '🔺',
        lectureRef: 'Ch 5.1 • Figure 5.1 & Code5B',
        briefing:
          'Build the 3-level nested struct hierarchy (`POINT` inside `LINE` inside `TRIANGLE`) from Example 3! Assign vertices `(3, -1)`, `(7, 0)`, and `(5, -8)` to `TRIANGLE t`, then compute its signed area using the Code5B determinant formula.',
        concepts: [
          { title: 'Hierarchical Trees', detail: 'Structs can nest inside structs: `t.p.b.x` navigates Triangle → Line p → Begin point → x.' },
        ],
        starterCode: `#include <iostream>
using namespace std;

void main()
{
    typedef struct { double x, y; } POINT;
    typedef struct { POINT b, e; } LINE;
    typedef struct { LINE p, q, r; double area; } TRIANGLE;

    TRIANGLE t;
    t.p.b.x = 3; t.p.b.y = -1;
    t.p.e.x = 7; t.p.e.y = 0;
    t.q.b.x = 7; t.q.b.y = 0;
    t.q.e.x = 5; t.q.e.y = -8;
    t.r.b.x = 5; t.r.b.y = -8;
    t.r.e.x = 3; t.r.e.y = -1;

    // Compute t.area using the shoelace formula and print "Area = " << fabs(t.area)
    
    cin.get();
}`,
        solutionCode: `#include <iostream>
using namespace std;

void main()
{
    typedef struct { double x, y; } POINT;
    typedef struct { POINT b, e; } LINE;
    typedef struct { LINE p, q, r; double area; } TRIANGLE;

    TRIANGLE t;
    t.p.b.x = 3; t.p.b.y = -1;
    t.p.e.x = 7; t.p.e.y = 0;
    t.q.b.x = 7; t.q.b.y = 0;
    t.q.e.x = 5; t.q.e.y = -8;
    t.r.b.x = 5; t.r.b.y = -8;
    t.r.e.x = 3; t.r.e.y = -1;

    t.area = 0.5 * (-t.p.e.x * t.p.b.y + t.q.e.x * t.p.b.y + t.p.b.x * t.p.e.y
                    - t.q.e.x * t.p.e.y - t.p.b.x * t.q.e.y + t.p.e.x * t.q.e.y);
    cout << "Area = " << fabs(t.area) << endl;
    cin.get();
}`,
        hint: 'Use `t.area = 0.5 * (-t.p.e.x*t.p.b.y + t.q.e.x*t.p.b.y + t.p.b.x*t.p.e.y - t.q.e.x*t.p.e.y - t.p.b.x*t.q.e.y + t.p.e.x*t.q.e.y);` — the magnitude is 15.',
        expectedPreview: 'Area = 15',
        tests: [
          { description: 'Computes Triangle Area = 15', check: (out) => /Area\s*=\s*15/.test(out) },
        ],
      },
      {
        id: 'c5-m3',
        chapterId: 5,
        number: 3,
        title: 'Upper Triangular Matrix Scanner',
        subtitle: 'File I/O + below-diagonal flag scan',
        xp: 260,
        badgeName: 'Matrix Detective',
        badgeIcon: '🔍',
        lectureRef: 'Ch 5.4 • Code5E.cpp',
        briefing:
          'Read the 4×4 matrix from virtual file `"Code5E.txt"` into `a[N+1][N+1]`. Scan every element below the main diagonal (`i = 2..N`, `j = 1..i-1`). If any entry is non-zero, set `flag = 0` and break. Print `"the matrix is upper triangular"` if `flag` stays `1`.',
        concepts: [
          { title: 'Search Area', detail: 'Lower triangle satisfies `2 <= i <= N` and `1 <= j <= i - 1`.' },
          { title: 'Boolean Flag', detail: 'Start optimistic (`flag = 1`), flip to `0` on the first violation, and exit early with `break`.' },
        ],
        starterCode: `#include <iostream>
#include <fstream>
#define N 4
using namespace std;

void main()
{
    bool flag = 1;
    double a[N + 1][N + 1];
    int i, j;

    ifstream InFile;
    InFile.open("Code5E.txt");
    for (i = 1; i <= N; i++)
        for (j = 1; j <= N; j++)
            InFile >> a[i][j];
    InFile.close();

    // Scan below-diagonal elements (i=2..N, j=1..i-1) and set flag = 0 if a[i][j] != 0
    

    if (flag)
        cout << "the matrix is upper triangular" << endl;
    else
        cout << "the matrix is not upper triangular" << endl;
    cin.get();
}`,
        solutionCode: `#include <iostream>
#include <fstream>
#define N 4
using namespace std;

void main()
{
    bool flag = 1;
    double a[N + 1][N + 1];
    int i, j;

    ifstream InFile;
    InFile.open("Code5E.txt");
    for (i = 1; i <= N; i++)
        for (j = 1; j <= N; j++)
            InFile >> a[i][j];
    InFile.close();

    for (i = 2; i <= N; i++)
    {
        for (j = 1; j <= i - 1; j++)
        {
            if (a[i][j] != 0)
            {
                flag = 0;
                break;
            }
        }
        if (!flag) break;
    }

    if (flag)
        cout << "the matrix is upper triangular" << endl;
    else
        cout << "the matrix is not upper triangular" << endl;
    cin.get();
}`,
        hint: 'Write nested loops `for (i = 2; i <= N; i++)` and `for (j = 1; j <= i - 1; j++)` checking `if (a[i][j] != 0) { flag = 0; break; }`.',
        expectedPreview: 'the matrix is upper triangular',
        tests: [
          { description: 'Reads from Code5E.txt and scans below diagonal', check: (_out, code) => code.includes('Code5E.txt') && /i\s*-\s*1/.test(code) },
          { description: 'Correctly identifies upper triangular matrix', check: (out) => out.includes('the matrix is upper triangular') },
        ],
      },
      {
        id: 'c5-boss',
        chapterId: 5,
        number: 4,
        title: 'BOSS: Bisection Root-Finder',
        subtitle: 'Numerical convergence for f(x) = x³ - x² - 2',
        xp: 360,
        isBoss: true,
        badgeName: 'Root Conqueror',
        badgeIcon: '⚛️',
        lectureRef: 'Ch 5.2 • Code5C.cpp',
        briefing:
          'Conquer Case Study 1 (`Code5C.cpp`)! Find the root of `f(x) = pow(x, 3) - pow(x, 2) - 2` starting on `[1, 2]` with `EPSILON = 0.005`. Each iteration compute midpoint `c[i] = (a[i] + b[i]) / 2`, narrow `[a, b]` based on the sign of `f(a[i]) * f(c[i])`, and stop when `fabs(c[i] - c[i-1]) < EPSILON`!',
        concepts: [
          { title: 'Bisection Theorem', detail: 'If f(a) and f(b) have opposite signs, a root lies in [a, b]. Halving the bracket converges guaranteed!' },
          { title: 'Stopping Criterion', detail: 'Stop when `StopError = fabs(c[i] - c[i - 1]) < EPSILON`.' },
        ],
        starterCode: `#include <iostream>
#include <iomanip>
#define f(x) (pow(x, 3) - pow(x, 2) - 2)
#define N 20
#define EPSILON 0.005
using namespace std;

void main()
{
    double *a, *b, *c;
    a = new double[N + 1];
    b = new double[N + 1];
    c = new double[N + 1];
    a[0] = 1; b[0] = 2;

    for (int i = 0; i <= N; i++)
    {
        c[i] = (a[i] + b[i]) / 2;
        // Update a[i+1], b[i+1] based on sign of f(a[i]) * f(c[i])
        
        if (i > 0)
        {
            double StopError = fabs(c[i] - c[i - 1]);
            cout << "i=" << i << "\tc=" << c[i] << "\terr=" << StopError << endl;
            if (StopError < EPSILON)
            {
                cout << "The root is x=" << c[i] << endl;
                break;
            }
        }
    }
    delete a, b, c;
    cin.get();
}`,
        solutionCode: `#include <iostream>
#include <iomanip>
#define f(x) (pow(x, 3) - pow(x, 2) - 2)
#define N 20
#define EPSILON 0.005
using namespace std;

void main()
{
    double *a, *b, *c;
    a = new double[N + 1];
    b = new double[N + 1];
    c = new double[N + 1];
    a[0] = 1; b[0] = 2;

    for (int i = 0; i <= N; i++)
    {
        c[i] = (a[i] + b[i]) / 2;
        if (f(a[i]) * f(c[i]) > 0)
        {
            a[i + 1] = c[i]; b[i + 1] = b[i];
        }
        else
        {
            b[i + 1] = c[i]; a[i + 1] = a[i];
        }
        if (i > 0)
        {
            double StopError = fabs(c[i] - c[i - 1]);
            cout << "i=" << i << "\tc=" << c[i] << "\terr=" << StopError << endl;
            if (StopError < EPSILON)
            {
                cout << "The root is x=" << c[i] << endl;
                break;
            }
        }
    }
    delete a, b, c;
    cin.get();
}`,
        hint: 'If `f(a[i]) * f(c[i]) > 0`, set `a[i + 1] = c[i]; b[i + 1] = b[i];`, else set `b[i + 1] = c[i]; a[i + 1] = a[i];`.',
        expectedPreview: `i=1\tc=1.75\terr=0.25\n...\ni=7\tc=1.69922\terr=0.00390625\nThe root is x=1.69922`,
        tests: [
          { description: 'Converges to root x ≈ 1.69922 in 7 iterations', check: (out) => out.includes('1.69922') && out.includes('The root is x=') },
        ],
      },
    ],
  },
  {
    id: 6,
    title: 'Classes, Inheritance & Polymorphism',
    subtitle: 'OOP, Encapsulation, Overloading & virtual',
    tag: 'CHAPTER 06',
    description:
      'Enter the full Object-Oriented world of C++: design encapsulated classes with constructors/destructors, pass data modularly, overload methods, inherit base classes, and unlock virtual polymorphism.',
    accentFrom: '#f0abfc',
    accentTo: '#e11d48',
    missions: [
      {
        id: 'c6-m1',
        chapterId: 6,
        number: 1,
        title: 'Class Scope & Constructor Init',
        subtitle: 'Global class members vs local variables',
        xp: 250,
        badgeName: 'Object Smith',
        badgeIcon: '🏗️',
        lectureRef: 'Ch 6.1–6.3 • Code6B.cpp',
        briefing:
          'Implement `Code6B.cpp`! Create `class MyClass` with public `int x, y;`, initialize `x = 5; y = -7;` inside its constructor `MyClass::MyClass()`, display `x + y` in `MyFunction()`, then in `main()` compute `p.x * p.y`, update `p.x = 2; p.y = -9;`, and print the updated product (`-18`).',
        concepts: [
          { title: 'Constructor', detail: 'Same name as the class, no return type; runs automatically at object creation to initialize members.' },
          { title: 'Destructor (~Class)', detail: 'Runs automatically when the object leaves scope to clean up resources.' },
        ],
        starterCode: `#include <iostream>
using namespace std;

class MyClass
{
public:
    int x, y;
    MyClass();
    ~MyClass();
    void MyFunction();
};

MyClass::MyClass()
{
    // Initialize x = 5 and y = -7
    
}
MyClass::~MyClass() {}

void MyClass::MyFunction()
{
    cout << "x+y is " << x + y << endl;
}

void main()
{
    int z;
    MyClass p;
    p.MyFunction();
    z = p.x * p.y;
    cout << "Initial product = " << z << endl;
    // Update p.x = 2, p.y = -9 and print "Updated product = " << z
    
    cin.get();
}`,
        solutionCode: `#include <iostream>
using namespace std;

class MyClass
{
public:
    int x, y;
    MyClass();
    ~MyClass();
    void MyFunction();
};

MyClass::MyClass()
{
    x = 5; y = -7;
}
MyClass::~MyClass() {}

void MyClass::MyFunction()
{
    cout << "x+y is " << x + y << endl;
}

void main()
{
    int z;
    MyClass p;
    p.MyFunction();
    z = p.x * p.y;
    cout << "Initial product = " << z << endl;
    p.x = 2; p.y = -9;
    z = p.x * p.y;
    cout << "Updated product = " << z << endl;
    cin.get();
}`,
        hint: 'Set `x = 5; y = -7;` in `MyClass::MyClass()`, and in `main()` set `p.x = 2; p.y = -9; z = p.x * p.y;` then print it.',
        expectedPreview: `x+y is -2\nInitial product = -35\nUpdated product = -18`,
        tests: [
          { description: 'Constructor sets x=5, y=-7 (x+y = -2, product = -35)', check: (out) => out.includes('-2') && out.includes('-35') },
          { description: 'Updates product to -18', check: (out) => out.includes('-18') },
        ],
      },
      {
        id: 'c6-m2',
        chapterId: 6,
        number: 2,
        title: 'Encapsulated Sphere Engine',
        subtitle: 'private data, parameterized ctor & dtor',
        xp: 280,
        badgeName: 'Sphere Architect',
        badgeIcon: '🔮',
        lectureRef: 'Ch 6.4 • Code6C.cpp',
        briefing:
          'Build `Code6C.cpp`! Implement `class Sphere` with private `r, V, A, x, y, z`, constructor `Sphere(double u, double v, double w)`, destructor printing `"Sphere class destroyed"`, and methods `Radius()`, `Volume()` (`4*PI*r^3/3`), and `SurfaceArea()` (`4*PI*r^2`) for `Sphere s(3, -1, 4);`.',
        concepts: [
          { title: 'private Encapsulation', detail: 'Private variables are only accessible by member functions of the same class.' },
          { title: 'Scope Operator ::', detail: 'Links an out-of-line function definition back to its class: `double Sphere::Volume()`.' },
        ],
        starterCode: `#include <iostream>
#define PI 3.142
using namespace std;

class Sphere
{
private:
    double r, V, A, x, y, z;
public:
    Sphere(double, double, double);
    ~Sphere();
    double Radius(), Volume(), SurfaceArea();
};

Sphere::Sphere(double u, double v, double w) { x = u; y = v; z = w; }
Sphere::~Sphere() { cout << "Sphere class destroyed" << endl; }

double Sphere::Radius()
{
    r = sqrt(x * x + y * y + z * z);
    return r;
}

// Implement Sphere::Volume() and Sphere::SurfaceArea() below:


void main()
{
    Sphere s(3, -1, 4);
    cout << "the radius is " << s.Radius() << endl;
    cout << "the volume is " << s.Volume() << endl;
    cout << "the surface area is " << s.SurfaceArea() << endl;
    cin.get();
}`,
        solutionCode: `#include <iostream>
#define PI 3.142
using namespace std;

class Sphere
{
private:
    double r, V, A, x, y, z;
public:
    Sphere(double, double, double);
    ~Sphere();
    double Radius(), Volume(), SurfaceArea();
};

Sphere::Sphere(double u, double v, double w) { x = u; y = v; z = w; }
Sphere::~Sphere() { cout << "Sphere class destroyed" << endl; }

double Sphere::Radius()
{
    r = sqrt(x * x + y * y + z * z);
    return r;
}

double Sphere::Volume()
{
    V = 4 * PI * r * r * r / 3;
    return V;
}

double Sphere::SurfaceArea()
{
    A = 4 * PI * r * r;
    return A;
}

void main()
{
    Sphere s(3, -1, 4);
    cout << "the radius is " << s.Radius() << endl;
    cout << "the volume is " << s.Volume() << endl;
    cout << "the surface area is " << s.SurfaceArea() << endl;
    cin.get();
}`,
        hint: 'Add `double Sphere::Volume() { V = 4 * PI * r * r * r / 3; return V; }` and `double Sphere::SurfaceArea() { A = 4 * PI * r * r; return A; }`.',
        expectedPreview: `the radius is 5.09902\nthe volume is 555.399\nthe surface area is 326.768\nSphere class destroyed`,
        tests: [
          { description: 'Computes radius ≈ 5.09902', check: (out) => out.includes('5.099') },
          { description: 'Computes volume ≈ 555.399', check: (out) => out.includes('555.39') },
          { description: 'Computes surface area ≈ 326.768', check: (out) => out.includes('326.76') },
          { description: 'Destructor runs automatically on exit', check: (out) => out.includes('Sphere class destroyed') },
        ],
      },
      {
        id: 'c6-m3',
        chapterId: 6,
        number: 3,
        title: 'Autonomous Data Passing',
        subtitle: 'Passing variables & structs between methods',
        xp: 300,
        badgeName: 'Data Courier',
        badgeIcon: '📡',
        lectureRef: 'Ch 6.5 • Code6E.cpp',
        briefing:
          'Implement `Code6E.cpp`! Pass `int A = 5` and `double Y = 3.72` into `s.Compute(A, Y)` returning `(double)a * y`, then pass struct `PT q` (`7.5, -1.89`) into `s.Transfer(q)` to print its coordinates.',
        concepts: [
          { title: 'Autonomy', detail: 'Autonomous functions rely on other functions ONLY for data passed via arguments or `return`.' },
          { title: 'Prototype Matching', detail: 'Sender and receiver must match in parameter data types, order, and structure definitions.' },
        ],
        starterCode: `#include <iostream>
using namespace std;

typedef struct
{
    double x, y;
} PT;

class Circle
{
public:
    Circle() {}
    ~Circle() {}
    double Compute(int, double);
    void Transfer(PT);
};

double Circle::Compute(int a, double y)
{
    // Return (double)a * y
    return 0;
}

void Circle::Transfer(PT p)
{
    cout << "Values from Compute: " << p.x << "," << p.y << endl;
}

void main()
{
    Circle s;
    int A = 5;
    double Y = 3.72, Z;
    PT q;
    Z = s.Compute(A, Y);
    cout << "Z in main() becomes " << Z << endl;
    q.x = 7.5; q.y = -1.89;
    s.Transfer(q);
    cin.get();
}`,
        solutionCode: `#include <iostream>
using namespace std;

typedef struct
{
    double x, y;
} PT;

class Circle
{
public:
    Circle() {}
    ~Circle() {}
    double Compute(int a, double y);
    void Transfer(PT);
};

double Circle::Compute(int a, double y)
{
    return (double)a * y;
}

void Circle::Transfer(PT p)
{
    cout << "Values from Compute: " << p.x << "," << p.y << endl;
}

void main()
{
    Circle s;
    int A = 5;
    double Y = 3.72, Z;
    PT q;
    Z = s.Compute(A, Y);
    cout << "Z in main() becomes " << Z << endl;
    q.x = 7.5; q.y = -1.89;
    s.Transfer(q);
    cin.get();
}`,
        hint: 'Change `return 0;` in `Circle::Compute` to `return (double)a * y;` so `Z` becomes `18.6`.',
        expectedPreview: `Z in main() becomes 18.6\nValues from Compute: 7.5,-1.89`,
        tests: [
          { description: 'Returns Z = 18.6 to main()', check: (out) => out.includes('18.6') },
          { description: 'Transfers PT struct (7.5, -1.89)', check: (out) => out.includes('7.5,-1.89') },
        ],
      },
      {
        id: 'c6-boss',
        chapterId: 6,
        number: 4,
        title: 'FINAL BOSS: Virtual Polymorphism',
        subtitle: 'class B : public A & virtual dispatch',
        xp: 500,
        isBoss: true,
        badgeName: 'C++ Grandmaster',
        badgeIcon: '🏆',
        lectureRef: 'Ch 6.7–6.8 • Code6K & Code6L',
        briefing:
          'The Ultimate OOP Trial (`Code6K` → `Code6L`)! Base `class A` defines `f(x) = x*x` and `g(x)` which calls `f(x)`. Derived `class B : public A` overrides `f(x) = x*x*x`. Right now `m.g(3)` returns `9` (base class). Add the `virtual` keyword to `A::f` so true polymorphism kicks in and `m.g(3)` returns `27` (3³)!',
        concepts: [
          { title: 'Inheritance (`: public A`)', detail: 'Derived class B inherits all public methods from base class A.' },
          { title: 'Without `virtual`', detail: 'Static binding calls `A::f(3) = 9` inside `A::g()`.' },
          { title: 'With `virtual`', detail: 'Dynamic polymorphism dispatches to the derived override `B::f(3) = 27`!' },
        ],
        starterCode: `#include <iostream>
using namespace std;

class A
{
public:
    // Make f(double x) virtual to enable true polymorphism!
    double f(double x);
    double g(double x);
};

double A::f(double x)
{
    return x * x;
}

double A::g(double x)
{
    return f(x);
}

class B : public A
{
public:
    double f(double x);
};

double B::f(double x)
{
    return x * x * x;
}

void main()
{
    B m;
    cout << "the returned value is " << m.g(3) << endl;
    cin.get();
}`,
        solutionCode: `#include <iostream>
using namespace std;

class A
{
public:
    virtual double f(double x);
    double g(double x);
};

double A::f(double x)
{
    return x * x;
}

double A::g(double x)
{
    return f(x);
}

class B : public A
{
public:
    double f(double x);
};

double B::f(double x)
{
    return x * x * x;
}

void main()
{
    B m;
    cout << "the returned value is " << m.g(3) << endl;
    cin.get();
}`,
        hint: 'Change `double f(double x);` inside `class A` to `virtual double f(double x);` and run!',
        expectedPreview: 'the returned value is 27',
        tests: [
          { description: 'Declares virtual double f(double x) in base class A', check: (_out, code) => /virtual\s+double\s+f\s*\(/.test(code) },
          { description: 'Polymorphic dispatch returns 27 (3³)', check: (out) => out.includes('the returned value is 27') },
        ],
      },
    ],
  },
];

export const ALL_MISSIONS = CHAPTERS.flatMap((c) => c.missions);
export const TOTAL_XP = ALL_MISSIONS.reduce((acc, m) => acc + m.xp, 0);

export function getRankInfo(xp: number) {
  const ranks = [
    { level: 1, title: 'Syntax Initiate', minXp: 0 },
    { level: 2, title: 'Stream Apprentice', minXp: 600 },
    { level: 3, title: 'Loop Tactician', minXp: 1500 },
    { level: 4, title: 'Heap Specialist', minXp: 2700 },
    { level: 5, title: 'Numerical Engineer', minXp: 4000 },
    { level: 6, title: 'C++ Grand Architect', minXp: 5200 },
  ];
  let current = ranks[0];
  for (const r of ranks) {
    if (xp >= r.minXp) current = r;
  }
  return current;
}
