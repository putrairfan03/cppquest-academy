export interface CheatSection {
  chapter: string;
  title: string;
  items: { syntax: string; meaning: string }[];
}

export const CHEAT_SHEET: CheatSection[] = [
  {
    chapter: 'Ch 1',
    title: 'Program Structure & Compilation',
    items: [
      { syntax: '#include <iostream>', meaning: 'Directive loading cout/cin streams' },
      { syntax: '#define N 5', meaning: 'Preprocessor constant macro' },
      { syntax: 'cout << "Hi" << endl;', meaning: 'Print to console + newline' },
      { syntax: '.cpp → .obj → .exe', meaning: 'Compiler creates .obj; Linker builds .exe' },
    ],
  },
  {
    chapter: 'Ch 2',
    title: 'Data Types, printf & Math',
    items: [
      { syntax: 'int / double / char / bool', meaning: 'Integer, real decimal, character, boolean' },
      { syntax: '%d  %x  %o  %lf  %.4lf  %c  %s', meaning: 'printf format specifiers' },
      { syntax: 'pow(x,2), sqrt(x), fabs(x), sin(x)', meaning: 'Standard C++ math functions' },
      { syntax: 'atoi(str) / atof(str)', meaning: 'Convert string to int / double' },
      { syntax: '(double)a', meaning: 'Explicit typecasting to double' },
    ],
  },
  {
    chapter: 'Ch 3',
    title: 'Loops & Conditional Branching',
    items: [
      { syntax: 'for (i=1; i<=N; i++)', meaning: 'Finite loop (start; end; increment)' },
      { syntax: 'while (cond) { ... }', meaning: 'Pre-test loop (checks before body)' },
      { syntax: 'do { ... } while (cond);', meaning: 'Post-test loop (runs at least once)' },
      { syntax: 'if (x >= -5 && x <= 5)', meaning: 'Logical AND (&&) and OR (||)' },
      { syntax: 'y = ((x<5) ? x*x : 2*x-1);', meaning: 'Compact ternary conditional' },
      { syntax: 'switch(q) { case \'a\': ... break; }', meaning: 'Multi-way branching roundabout' },
    ],
  },
  {
    chapter: 'Ch 4',
    title: 'Arrays, File I/O & Dynamic Memory',
    items: [
      { syntax: 'double v[N+1];  int A[m][n];', meaning: '1D vector and 2D matrix arrays' },
      { syntax: 'strcpy_s(a,b) / strcat_s(a,b) / strlen(a)', meaning: 'C-string copy, append, and length' },
      { syntax: 'ofstream ofp; ofp.open("f.txt");', meaning: 'Write output to text file via <<' },
      { syntax: 'ifstream ifp; ifp.open("f.txt");', meaning: 'Read input from text file via >>' },
      { syntax: 'double *v = new double[N+1]; delete v;', meaning: 'Dynamic heap allocation & cleanup' },
    ],
  },
  {
    chapter: 'Ch 5',
    title: 'Structures & Numerical Studies',
    items: [
      { syntax: 'typedef struct { double x, y; } POINT;', meaning: 'Define a custom structure type' },
      { syntax: 't.p.b.x = 3;', meaning: 'Nested struct member dot-access' },
      { syntax: 'c[i] = (a[i] + b[i]) / 2;', meaning: 'Bisection midpoint root-finder' },
      { syntax: 'tmp=w[i]; w[i]=w[i+1]; w[i+1]=tmp;', meaning: 'Bubble sort element swap' },
    ],
  },
  {
    chapter: 'Ch 6',
    title: 'Classes, Inheritance & Polymorphism',
    items: [
      { syntax: 'class Sphere { private: ... public: ... };', meaning: 'Encapsulate data and member functions' },
      { syntax: 'Sphere::Sphere() / Sphere::~Sphere()', meaning: 'Constructor (init) & Destructor (cleanup)' },
      { syntax: 'void ReadData(); void ReadData(PT p[]);', meaning: 'Function overloading (same name, diff args)' },
      { syntax: 'class B : public A', meaning: 'Derived class B inherits base class A' },
      { syntax: 'virtual double f(double x);', meaning: 'Enables runtime polymorphic override' },
    ],
  },
];
