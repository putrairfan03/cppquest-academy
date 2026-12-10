import { LectureExample } from '../types';

export const LECTURE_EXAMPLES: LectureExample[] = [
  {
    id: 'code1a',
    chapter: 1,
    filename: 'Code1A.cpp',
    title: 'Simplest C++ Program',
    description: 'Introduces #include <iostream>, namespace std, cout <<, and endl.',
    code: `#include <iostream>
using namespace std;

void main()
{
    cout << "Welcome to C++...a language we all hate to love" << endl;
    cin.get();
}`,
  },
  {
    id: 'code2c',
    chapter: 2,
    filename: 'Code2C.cpp',
    title: 'Double Precision & iomanip',
    description: 'Floating-point arithmetic (+, -, *, /) and setprecision(16).',
    code: `#include <iostream>
#include <iomanip>
using namespace std;

void main()
{
    double p, q, r;
    p = 7.5; q = -3.79;
    cout << "p is " << p << ", q is " << q << endl;
    r = p + q; cout << "r is " << r << endl;
    r = p - q; cout << "r is " << r << endl;
    r = p * q; cout << "r is " << r << endl;
    r = p / q; cout << "r is " << r << endl;
    r = -7.05920355926320147284;
    cout << "default decimals: " << r << endl;
    cout << "16 digits: " << setprecision(16) << r << endl;
    cin.get();
}`,
  },
  {
    id: 'code2f',
    chapter: 2,
    filename: 'Code2F.cpp',
    title: 'Formatted Output with printf()',
    description: 'Using %c, %s, %d, %x, %o, %lf, and %.12lf specifiers.',
    code: `#include <iostream>
using namespace std;

void main()
{
    int a = 86;
    double x = -31.43209543119532;
    bool p, q, r;
    char MyChar = 't';
    char MyString[] = "hello world";
    printf("MyChar is %c, while MyString is %s\\n", MyChar, MyString);
    printf("a in decimal is %d, in hexadecimal is %x, in octal is %o\\n", a, a, a);
    printf("x is %lf, also %.12lf in 12 decimal places\\n", x, x);
    p = 1; q = 0; r = 4;
    printf("Boolean number: p=%d, q=%d, r=%d\\n", p, q, r);
    cin.get();
}`,
  },
  {
    id: 'code2h',
    chapter: 2,
    filename: 'Code2H.cpp',
    title: 'User-Defined #define Functions',
    description: 'Global mathematical formulas via preprocessor macros.',
    code: `#include <iostream>
#define f(s) ((double)1-2*s+3*s*s)
#define g(u,v) (1+5*sin(v*u))
using namespace std;

void main()
{
    double x = 2.5, w;
    cout << "x=" << x << endl;
    w = (1 - 3 * sin(x)) / (2 + 5 * cos(3 * x - 1));
    cout << "w=" << w << endl;
    w = f(3.0);
    cout << "w=" << w << endl;
    w = (1 + f(3.0)) / (3 * f(0.0));
    cout << "w=" << w << endl;
    w = g(7.0, 3.0);
    cout << "w=" << w << endl;
    cin.get();
}`,
  },
  {
    id: 'code3h',
    chapter: 3,
    filename: 'Code3H.cpp',
    title: 'Evaluating Functions (for & while)',
    description: 'Side-by-side comparison of for and while iterations with setw(15).',
    code: `#include <iostream>
#include <iomanip>
#define f(t) (1+2*t*exp(-t))
#define g(u,v) (1+u*v*sin(u*v))
using namespace std;

void main()
{
    double x, y, z;
    cout << "x" << setw(15) << "y" << setw(15) << "z" << endl;
    for (x = -1; x <= 1; x += 0.5)
    {
        y = f(x);
        z = y / g(x, y);
        cout << x << setw(15) << y << setw(15) << z << endl;
    }
    cin.get();
}`,
  },
  {
    id: 'code3k',
    chapter: 3,
    filename: 'Code3K.cpp',
    title: 'Triangular Columns (Nested Loop)',
    description: 'Prints sequential numbers in an inverted triangular grid.',
    defaultInput: '6',
    code: `#include <iostream>
using namespace std;

void main()
{
    int i, j, m, k = 1;
    cin >> m;
    for (i = 1; i <= m; i++)
    {
        for (j = i; j <= m; j++)
            cout << k++ << "\t";
        cout << endl;
    }
    cin.get();
}`,
  },
  {
    id: 'code4b',
    chapter: 4,
    filename: 'Code4B.cpp',
    title: 'Summation & Product Series',
    description: 'Evaluates Σ x_i cos(y_i), Σ x_i², and Π y_i sin(x_i) into z.',
    code: `#include <iostream>
using namespace std;

void main()
{
    int i;
    double x[6], y[6], p = 0, q = 0, r = 1, z;
    x[1] = 3; x[2] = 7; x[3] = -1; x[4] = 2; x[5] = 9;
    y[1] = -5; y[2] = 2; y[3] = 8; y[4] = -4; y[5] = 1;
    for (i = 1; i <= 5; i++)
        p += x[i] * cos(y[i]);
    for (i = 1; i <= 3; i++)
        q += pow(x[i], 2);
    for (i = 1; i <= 4; i++)
        r *= y[i] * sin(x[i]);
    z = (1 + 3 * p) / sqrt(7 * q - 5 * r);
    cout << "p=" << p << endl;
    cout << "q=" << q << endl;
    cout << "r=" << r << endl;
    cout << "z=" << z << endl;
    cin.get();
}`,
  },
  {
    id: 'code4h',
    chapter: 4,
    filename: 'Code4H.cpp',
    title: 'Reading a Table from Code4H.txt',
    description: 'Reads a 3×4 matrix + vector directly from the virtual file Code4H.txt.',
    code: `#include <iostream>
#include <fstream>
#define n 3
using namespace std;

void main()
{
    double a[n + 1][n + 1], b[n + 1];
    ifstream ifp;
    ifp.open("Code4H.txt");
    cout << "Data read from Code4H.txt" << endl;
    for (int i = 1; i <= n; i++)
    {
        for (int j = 1; j <= n; j++)
        {
            ifp >> a[i][j];
            cout << a[i][j] << " ";
        }
        ifp >> b[i];
        cout << b[i] << endl;
    }
    ifp.close();
    cin.get();
}`,
  },
  {
    id: 'code5d',
    chapter: 5,
    filename: 'Code5D.cpp',
    title: 'Case Study 2: Bubble Sort',
    description: 'Generates 8 random numbers and sorts them ascending via swapping.',
    code: `#include <iostream>
#include <time.h>
#define N 8
using namespace std;

void main()
{
    int v[N + 1], w[N + 1], tmp, i;
    srand(time(0));
    for (i = 1; i <= N; i++)
    {
        v[i] = 1 + rand() % 100;
        w[i] = v[i];
    }
    for (int k = 1; k <= N; k++)
        for (i = 1; i <= N - 1; i++)
            if (w[i] > w[i + 1])
            {
                tmp = w[i];
                w[i] = w[i + 1];
                w[i + 1] = tmp;
            }
    cout << "Unsorted v[i]:" << endl;
    for (i = 1; i <= N; i++) cout << v[i] << " ";
    cout << endl << "Sorted w[i]:" << endl;
    for (i = 1; i <= N; i++) cout << w[i] << " ";
    cout << endl;
    cin.get();
}`,
  },
  {
    id: 'code6d',
    chapter: 6,
    filename: 'Code6D.cpp',
    title: 'Circle Class + File Input (Data.in)',
    description: 'Reads center and points from Data.in and finds the bounding circle radius.',
    code: `#include <iostream>
#include <fstream>
#define PI 3.142
#define N 4
using namespace std;

typedef struct { double x, y; } PT;

class Circle
{
private:
    PT pt[N + 1], center;
public:
    Circle() {}
    ~Circle() {}
    void Compute(), ReadData();
};

void Circle::ReadData()
{
    ifstream ifp("Data.in");
    ifp >> center.x >> center.y;
    for (int i = 1; i <= N - 1; i++)
        ifp >> pt[i].x >> pt[i].y;
    ifp.close();
}

void Circle::Compute()
{
    double length[N + 1], radius;
    ReadData();
    radius = 0;
    for (int i = 1; i <= N - 1; i++)
    {
        length[i] = sqrt(pow(pt[i].x - center.x, 2) + pow(pt[i].y - center.y, 2));
        cout << "i=" << i << "\tlength=" << length[i] << endl;
        if (radius < length[i]) radius = length[i];
    }
    cout << "radius of the circle is " << radius << endl;
}

void main()
{
    Circle s;
    s.Compute();
    cin.get();
}`,
  },
  {
    id: 'code6l',
    chapter: 6,
    filename: 'Code6L.cpp',
    title: 'Virtual Polymorphism (3³ = 27)',
    description: 'Demonstrates dynamic dispatch via virtual double f(double x).',
    code: `#include <iostream>
using namespace std;

class A
{
public:
    virtual double f(double x);
    double g(double x);
};
double A::f(double x) { return x * x; }
double A::g(double x) { return f(x); }

class B : public A
{
public:
    double f(double x);
};
double B::f(double x) { return x * x * x; }

void main()
{
    B m;
    cout << "the returned value is " << m.g(3) << endl;
    cin.get();
}`,
  },
];
