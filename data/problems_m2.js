// Lời giải chi tiết toàn bộ 20 bài của Module 2: Loop
window.MARISA_SOLUTIONS_M2 = {
  '499': {
    viTitle: 'In các số từ l đến r',
    difficulty: 'Dễ',
    complexity: 'O(r - l)',
    tags: ['Vòng lặp for'],
    summary: 'Cho hai số nguyên <code>l, r</code>. In ra tất cả các số nguyên từ <code>l</code> đến <code>r</code>.',
    input: 'Một dòng chứa hai số nguyên <code>l, r</code>.',
    output: 'Các số nguyên từ <code>l</code> đến <code>r</code>, cách nhau bởi 1 dấu cách.',
    constraints: '<code>1 ≤ l ≤ r ≤ 100</code>',
    samples: [{ input: '2 5', output: '2 3 4 5' }],
    hint: '<p>Dùng vòng lặp <code>for (int i = l; i &lt;= r; i++)</code>.</p>',
    explanation: '<p>Khởi tạo <code>i = l</code>, lặp cho tới khi <code>i &gt; r</code>, mỗi bước tăng <code>i</code> thêm 1 và in <code>i</code> kèm dấu cách.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int l, r;
    cin >> l >> r;
    for (int i = l; i <= r; i++) {
        cout << i << ' ';
    }
    cout << '\\n';
    return 0;
}`
  },

  '314': {
    viTitle: 'In số chẵn giảm dần',
    difficulty: 'Dễ',
    complexity: 'O(n)',
    tags: ['Vòng lặp for'],
    summary: 'In tất cả các số nguyên dương chẵn không vượt quá <code>n</code> theo thứ tự <strong>giảm dần</strong>.',
    input: 'Một dòng chứa số nguyên <code>n</code>.',
    output: 'Các số chẵn dương ≤ <code>n</code> theo thứ tự giảm dần, cách nhau 1 dấu cách.',
    constraints: '<code>2 ≤ n ≤ 1000</code>',
    samples: [{ input: '7', output: '6 4 2' }],
    hint: '<p>Nếu <code>n</code> lẻ thì bắt đầu từ <code>n - 1</code>. Mỗi bước giảm đi 2 cho tới khi còn <code>&gt;= 2</code>.</p>',
    explanation: '<p>Ta đưa điểm bắt đầu về số chẵn lớn nhất ≤ <code>n</code> bằng <code>if (n % 2 == 1) n--;</code>, sau đó lặp <code>for (int i = n; i &gt;= 2; i -= 2)</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    if (n % 2 == 1) n--;
    for (int i = n; i >= 2; i -= 2) {
        cout << i << ' ';
    }
    cout << '\\n';
    return 0;
}`
  },

  '542': {
    viTitle: 'Tính giai thừa n!',
    difficulty: 'Dễ',
    complexity: 'O(n)',
    tags: ['Vòng lặp for', 'long long'],
    summary: 'Cho số nguyên <code>n</code>. Tính <code>n! = 1 × 2 × ... × n</code>.',
    input: 'Một dòng chứa số nguyên <code>n</code>.',
    output: 'Giá trị của <code>n!</code>.',
    constraints: '<code>1 ≤ n ≤ 15</code>',
    samples: [{ input: '4', output: '24' }],
    hint: '<p><code>15! = 1,307,674,368,000</code> vượt quá kiểu <code>int</code> (~2×10<sup>9</sup>) — bắt buộc dùng <code>long long</code>!</p>',
    explanation: '<p>Khởi tạo <code>long long ans = 1;</code> rồi nhân dồn <code>ans *= i</code> với <code>i</code> từ 1 đến <code>n</code>.</p>',
    pitfall: 'Dùng kiểu <code>int</code> sẽ bị tràn số từ <code>13!</code> trở đi.',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long ans = 1;
    for (int i = 1; i <= n; i++) {
        ans *= i;
    }
    cout << ans << '\\n';
    return 0;
}`
  },

  '16': {
    viTitle: 'Tam giác sao ngược',
    difficulty: 'Dễ',
    complexity: 'O(a²)',
    tags: ['Vòng lặp lồng nhau'],
    summary: 'Cho số nguyên <code>a</code>. In tam giác vuông ngược bằng ký tự <code>*</code> với dòng đầu có <code>a</code> sao, dòng tiếp theo <code>a - 1</code> sao, ..., dòng cuối <code>1</code> sao.',
    input: 'Một số nguyên <code>a</code>.',
    output: '<code>a</code> dòng ký tự <code>*</code> không có dấu cách.',
    constraints: '<code>1 ≤ a ≤ 1000</code>',
    samples: [{ input: '5', output: '*****\n****\n***\n**\n*' }],
    hint: '<p>Dùng 2 vòng lặp: vòng ngoài <code>i</code> chạy từ <code>a</code> về <code>1</code>, vòng trong in đúng <code>i</code> dấu <code>*</code>.</p>',
    explanation: '<p>Hoặc ngắn gọn hơn trong C++: <code>string(i, \'*\')</code> tạo ngay một chuỗi gồm <code>i</code> ký tự <code>*</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int a;
    cin >> a;
    for (int i = a; i >= 1; i--) {
        for (int j = 0; j < i; j++) {
            cout << '*';
        }
        cout << '\\n';
    }
    return 0;
}`
  },

  '402': {
    viTitle: 'Gấp giấy',
    difficulty: 'Dễ',
    complexity: 'O(log n)',
    tags: ['while', 'long long'],
    summary: 'Một tờ giấy ban đầu dày <code>1 cm</code>. Mỗi lần gấp đôi, độ dày tăng gấp 2 lần. Tìm số lần gấp ít nhất để tờ giấy dày ≥ <code>n cm</code>.',
    input: 'Một dòng chứa số nguyên <code>n</code>.',
    output: 'Số lần gấp tối thiểu.',
    constraints: '<code>1 ≤ n ≤ 10<sup>18</sup></code>',
    samples: [{ input: '7', output: '3', note: '1 → 2 → 4 → 8 (≥ 7) sau 3 lần gấp.' }],
    hint: '<p>Bắt đầu với <code>thickness = 1, folds = 0</code>. Lặp <code>while (thickness &lt; n)</code> thì nhân đôi độ dày.</p>',
    explanation: '<p>Vì <code>2<sup>60</sup> &gt; 10<sup>18</sup></code>, vòng lặp chỉ chạy tối đa 60 bước! Dùng <code>long long</code> cho an toàn (khi <code>thickness &lt; n ≤ 10<sup>18</sup></code>, nhân 2 tối đa lên <code>~2×10<sup>18</sup></code>, vẫn vừa <code>long long</code>).</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;
    cin >> n;
    long long thickness = 1;
    int folds = 0;
    while (thickness < n) {
        thickness *= 2;
        folds++;
    }
    cout << folds << '\\n';
    return 0;
}`
  },

  '315': {
    viTitle: 'Rút gọn phân số',
    difficulty: 'Dễ',
    complexity: 'O(log(min(a, b)))',
    tags: ['GCD', 'Số học'],
    summary: 'Cho phân số <code>a / b</code>. Hãy tìm dạng tối giản của nó.',
    input: 'Một dòng chứa hai số nguyên <code>a, b</code>.',
    output: 'Tử số và mẫu số sau khi rút gọn, cách nhau 1 dấu cách.',
    constraints: '<code>1 ≤ a, b ≤ 10<sup>6</sup></code>',
    samples: [{ input: '6 9', output: '2 3' }],
    hint: '<p>Chia cả tử và mẫu cho ước chung lớn nhất <code>g = gcd(a, b)</code>.</p>',
    explanation: '<p>Tìm <code>g</code> bằng thuật toán Euclid (hoặc hàm có sẵn <code>gcd(a, b)</code> trong C++17), rồi in <code>a / g</code> và <code>b / g</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    long long a, b;
    cin >> a >> b;
    long long g = gcd(a, b);
    cout << a / g << ' ' << b / g << '\\n';
    return 0;
}`
  },

  '316': {
    viTitle: 'Liệt kê các ước dương',
    difficulty: 'Dễ',
    complexity: 'O(√n)',
    tags: ['Ước số', 'O(√n)'],
    summary: 'Cho số nguyên dương <code>n</code>. In ra tất cả các ước dương của <code>n</code> theo thứ tự tăng dần.',
    input: 'Một dòng chứa số nguyên <code>n</code>.',
    output: 'Các ước dương của <code>n</code> tăng dần, cách nhau 1 dấu cách.',
    constraints: '<code>1 ≤ n ≤ 10<sup>6</sup></code>',
    samples: [{ input: '12', output: '1 2 3 4 6 12' }],
    hint: '<p>Duyệt <code>i</code> từ <code>1</code> đến <code>√n</code>. Nếu <code>n % i == 0</code> thì cả <code>i</code> và <code>n / i</code> đều là ước!</p>',
    explanation: '<p>Lưu các ước nhỏ <code>i</code> vào một mảng <code>small</code> và ước lớn <code>n / i</code> (nếu khác <code>i</code>) vào mảng <code>large</code>. Sau đó in <code>small</code> xuôi và <code>large</code> ngược để có thứ tự tăng dần mà không cần <code>sort</code>.</p>',
    pitfall: 'Tránh in trùng ước <code>√n</code> khi <code>n</code> là số chính phương (VD: <code>n = 9</code> thì <code>i = 3</code> và <code>n / i = 3</code>).',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;
    cin >> n;
    vector<long long> small_d, large_d;
    for (long long i = 1; i * i <= n; i++) {
        if (n % i == 0) {
            small_d.push_back(i);
            if (i != n / i) large_d.push_back(n / i);
        }
    }
    for (long long x : small_d) cout << x << ' ';
    for (int i = (int)large_d.size() - 1; i >= 0; i--) cout << large_d[i] << ' ';
    cout << '\\n';
    return 0;
}`
  },

  '24': {
    viTitle: 'Lũy thừa lấy dư a^b mod c',
    difficulty: 'Dễ',
    complexity: 'O(b)',
    tags: ['Vòng lặp for', 'Modulo'],
    summary: 'Cho 3 số nguyên <code>a, b, c</code>. Tính <code>a<sup>b</sup> % c</code>.',
    input: 'Một dòng gồm 3 số nguyên <code>a, b, c</code>.',
    output: 'Một số nguyên là kết quả <code>a<sup>b</sup> % c</code>.',
    constraints: '<code>1 ≤ a, b, c ≤ 1000</code>',
    samples: [{ input: '3 5 10', output: '3' }],
    hint: '<p>Không được tính <code>a<sup>b</sup></code> trực tiếp vì sẽ tràn số! Hãy lấy dư <code>% c</code> sau mỗi lần nhân.</p>',
    explanation: '<p>Theo tính chất đồng dư: <code>(x * y) % c = ((x % c) * (y % c)) % c</code>. Khởi tạo <code>ans = 1 % c</code> rồi lặp <code>b</code> lần: <code>ans = (ans * a) % c</code>.</p>',
    pitfall: 'Dùng hàm <code>pow(a, b)</code> sẽ sai ngay vì <code>1000<sup>1000</sup></code> tràn mọi kiểu số cơ bản.',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    long long a, b, c;
    cin >> a >> b >> c;
    long long ans = 1 % c;
    for (int i = 0; i < b; i++) {
        ans = (ans * a) % c;
    }
    cout << ans << '\\n';
    return 0;
}`
  },

  '18': {
    viTitle: 'Kiểm tra số nguyên tố',
    difficulty: 'Dễ',
    complexity: 'O(√n)',
    tags: ['Số nguyên tố', 'O(√n)'],
    summary: 'Cho số nguyên dương <code>n</code>. Kiểm tra xem <code>n</code> có phải là số nguyên tố hay không.',
    input: 'Một số nguyên <code>n</code>.',
    output: '<code>YES</code> nếu <code>n</code> là số nguyên tố, ngược lại <code>NO</code>.',
    constraints: '<code>1 ≤ n ≤ 10<sup>6</sup></code>',
    samples: [{ input: '7', output: 'YES' }],
    hint: '<p>Nhớ xử lý riêng <code>n &lt; 2</code> (1 không phải số nguyên tố!). Sau đó thử chia cho các số <code>i</code> với <code>2 ≤ i ≤ √n</code>.</p>',
    explanation: '<p>Nếu <code>n</code> có ước khác 1 và chính nó, chắc chắn phải có ít nhất một ước ≤ <code>√n</code>. Vì vậy chỉ cần lặp <code>i * i &lt;= n</code>.</p>',
    pitfall: 'Quên loại <code>n = 1</code> là lỗi phổ biến nhất ở bài này!',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;
    cin >> n;
    if (n < 2) {
        cout << "NO\\n";
        return 0;
    }
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            cout << "NO\\n";
            return 0;
        }
    }
    cout << "YES\\n";
    return 0;
}`
  },

  '19': {
    viTitle: 'Tổng các chữ số của n',
    difficulty: 'Dễ',
    complexity: 'O(log n)',
    tags: ['while', 'Tách chữ số', 'long long'],
    summary: 'Cho số nguyên <code>n</code> (có thể âm!). Tính tổng tất cả các chữ số của <code>n</code>.',
    input: 'Một số nguyên <code>n</code>.',
    output: 'Tổng các chữ số của <code>n</code>.',
    constraints: '<code>-10<sup>18</sup> ≤ n ≤ 10<sup>18</sup></code>',
    samples: [{ input: '3218', output: '14' }],
    hint: '<p>Đừng quên <code>n</code> có thể âm! Hãy lấy trị tuyệt đối (hoặc đọc như <code>string</code>) trước khi tách chữ số.</p>',
    explanation: '<p>Dùng <code>if (n &lt; 0) n = -n;</code> (an toàn với <code>-10<sup>18</sup></code> trong <code>long long</code>), sau đó lặp <code>sum += n % 10; n /= 10;</code> cho đến khi <code>n == 0</code>.</p>',
    pitfall: 'Nếu để nguyên <code>n</code> âm thì <code>n % 10</code> trong C++ sẽ ra số âm!',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;
    cin >> n;
    if (n < 0) n = -n;
    long long sum = 0;
    while (n > 0) {
        sum += n % 10;
        n /= 10;
    }
    cout << sum << '\\n';
    return 0;
}`
  },

  '20': {
    viTitle: 'Số Fibonacci thứ n',
    difficulty: 'Dễ',
    complexity: 'O(n)',
    tags: ['Vòng lặp for', 'long long', 'Fibonacci'],
    summary: 'In ra số Fibonacci thứ <code>n</code>, với <code>F<sub>0</sub> = 0, F<sub>1</sub> = 1, F<sub>n</sub> = F<sub>n-1</sub> + F<sub>n-2</sub></code>.',
    input: 'Một số nguyên <code>n</code>.',
    output: 'Giá trị <code>F<sub>n</sub></code>.',
    constraints: '<code>1 ≤ n ≤ 80</code>',
    samples: [{ input: '4', output: '3' }],
    hint: '<p><code>F<sub>80</sub> ≈ 2.34 × 10<sup>16</sup></code> — bắt buộc dùng <code>long long</code>! Không dùng đệ quy ngây thơ vì sẽ bị TLE.</p>',
    explanation: '<p>Chỉ cần giữ 2 biến <code>f0 = 0, f1 = 1</code>, lặp từ 2 đến <code>n</code> để tính số tiếp theo <code>f2 = f0 + f1</code> rồi dịch chuyển <code>f0 = f1; f1 = f2;</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    if (n == 0) {
        cout << 0 << '\\n';
        return 0;
    }
    long long f0 = 0, f1 = 1;
    for (int i = 2; i <= n; i++) {
        long long f2 = f0 + f1;
        f0 = f1;
        f1 = f2;
    }
    cout << f1 << '\\n';
    return 0;
}`
  },

  '22': {
    viTitle: 'Đọc số tới khi gặp 0 và in n^5',
    difficulty: 'Dễ',
    complexity: 'O(số lượng số)',
    tags: ['while', 'long long'],
    summary: 'Đọc liên tiếp các số nguyên <code>n</code>. Nếu <code>n != 0</code> thì in <code>n<sup>5</sup></code> trên một dòng; gặp <code>0</code> thì dừng chương trình.',
    input: 'Danh sách các số nguyên, kết thúc bằng số <code>0</code>.',
    output: 'Mỗi dòng in <code>n<sup>5</sup></code> tương ứng (không in gì cho số 0).',
    constraints: '<code>-1000 ≤ n ≤ 1000</code>, tối đa 1000 số.',
    samples: [{ input: '4\n3\n12\n321\n0', output: '1024\n243\n248832\n3408200705601' }],
    hint: '<p>Dùng <code>while (cin &gt;&gt; n &amp;&amp; n != 0)</code>. Chú ý <code>1000<sup>5</sup> = 10<sup>15</sup></code> nên phải dùng <code>long long</code>.</p>',
    explanation: '<p>Tính <code>n * n * n * n * n</code> trong kiểu <code>long long</code> hoàn toàn chính xác, kể cả khi <code>n</code> âm (số âm mũ 5 vẫn giữ dấu âm).</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;
    while (cin >> n && n != 0) {
        cout << n * n * n * n * n << '\\n';
    }
    return 0;
}`
  },

  '23': {
    viTitle: 'Tìm giá trị lớn nhất và nhỏ nhất',
    difficulty: 'Dễ',
    complexity: 'O(n)',
    tags: ['Vòng lặp for', 'min / max'],
    summary: 'Cho dãy gồm <code>n</code> số nguyên. Hãy tìm giá trị lớn nhất và nhỏ nhất của dãy.',
    input: 'Dòng 1 là <code>n</code>; dòng 2 là <code>n</code> số nguyên <code>A<sub>i</sub></code>.',
    output: 'In <code>max min</code> cách nhau 1 dấu cách.',
    constraints: '<code>1 ≤ n ≤ 1000</code>, <code>|A<sub>i</sub>| ≤ 1000</code>',
    samples: [{ input: '5\n1 0 3 -2 999', output: '999 -2' }],
    hint: '<p>Khởi tạo <code>mx</code> và <code>mn</code> bằng chính <strong>phần tử đầu tiên</strong> của dãy, đừng khởi tạo bằng 0!</p>',
    explanation: '<p>Nếu cả dãy toàn số âm mà khởi tạo <code>mx = 0</code> thì kết quả sẽ sai thành 0. Khởi tạo bằng phần tử đầu tiên luôn an toàn 100%.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long x;
    cin >> x;
    long long mx = x, mn = x;
    for (int i = 1; i < n; i++) {
        cin >> x;
        mx = max(mx, x);
        mn = min(mn, x);
    }
    cout << mx << ' ' << mn << '\\n';
    return 0;
}`
  },

  '517': {
    viTitle: 'Đảo ngược tổng a + b',
    difficulty: 'Dễ',
    complexity: 'O(log(a + b))',
    tags: ['while', 'Đảo ngược số'],
    summary: 'Cho hai số nguyên <code>a, b</code>. Tính tổng <code>s = a + b</code> rồi in ra số đảo ngược của <code>s</code> (không có chữ số 0 ở đầu).',
    input: 'Một dòng chứa <code>a, b</code>.',
    output: 'Số nguyên là dạng đảo ngược của <code>a + b</code>.',
    constraints: '<code>1 ≤ a, b ≤ 10<sup>9</sup></code>',
    samples: [{ input: '1000 230', output: '321' }],
    hint: '<p>Dùng công thức <code>rev = rev * 10 + s % 10; s /= 10;</code> — cách này tự động bỏ mọi chữ số 0 ở đầu!</p>',
    explanation: '<p>Vì <code>a + b ≤ 2×10<sup>9</sup></code>, dùng <code>long long</code> cho an toàn (tránh tràn khi đảo ngược một số kiểu <code>1999999999</code> thành <code>9999999991</code>).</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    long long a, b;
    cin >> a >> b;
    long long s = a + b, rev = 0;
    while (s > 0) {
        rev = rev * 10 + (s % 10);
        s /= 10;
    }
    cout << rev << '\\n';
    return 0;
}`
  },

  '401': {
    viTitle: 'Đổi cuống nấm lấy nấm mới',
    difficulty: 'Dễ',
    complexity: 'O(n / k)',
    tags: ['Mô phỏng', 'while'],
    summary: 'Cứ <code>k</code> cuống nấm đổi được <code>1</code> cây nấm mới. Bắt đầu có <code>n</code> cây nấm, mỗi ngày ăn 1 cây. Hỏi ăn được tối đa bao nhiêu ngày?',
    input: 'Một dòng chứa 2 số nguyên <code>n, k</code>.',
    output: 'Tổng số ngày ăn nấm.',
    constraints: '<code>1 ≤ n ≤ 10<sup>5</sup></code>, <code>2 ≤ k ≤ 10<sup>5</sup></code>',
    samples: [{ input: '10 3', output: '14', note: 'Ăn 10 (10 cuống) → đổi 3 còn 1 cuống → ăn 3 (4 cuống) → đổi 1 còn 1 cuống → ăn 1 (2 cuống, hết). Tổng = 14.' }],
    hint: '<p>Ban đầu chắc chắn ăn được <code>n</code> ngày và có <code>stems = n</code> cuống. Khi <code>stems &gt;= k</code> thì đổi được <code>extra = stems / k</code> cây nấm mới.</p>',
    explanation: '<p>Mỗi lần đổi: cộng <code>extra</code> vào <code>days</code>, cập nhật số cuống còn lại là <code>stems = stems % k + extra</code> (cuống dư + cuống của nấm mới vừa ăn).</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n, k;
    cin >> n >> k;
    long long days = n, stems = n;
    while (stems >= k) {
        long long extra = stems / k;
        days += extra;
        stems = stems % k + extra;
    }
    cout << days << '\\n';
    return 0;
}`
  },

  '42': {
    viTitle: 'Đếm số chữ số 0 tận cùng của n!',
    difficulty: 'Trung bình',
    complexity: 'O(log₅ n)',
    tags: ['Số học', 'Công thức Legendre'],
    summary: 'Đếm xem <code>n!</code> có bao nhiêu chữ số <code>0</code> liên tiếp ở tận cùng bên phải.',
    input: 'Một số nguyên <code>n</code>.',
    output: 'Số lượng chữ số <code>0</code> tận cùng của <code>n!</code>.',
    constraints: '<code>1 ≤ n ≤ 1000</code>',
    samples: [{ input: '10', output: '2', note: '10! = 3628800 có 2 chữ số 0 tận cùng.' }],
    hint: '<p>Mỗi chữ số 0 tận cùng được tạo bởi một cặp thừa số <code>2 × 5</code>. Vì thừa số 2 luôn nhiều hơn thừa số 5, ta chỉ cần đếm xem <code>n!</code> có bao nhiêu thừa số <code>5</code>!</p>',
    explanation: '<p>Theo công thức Legendre: số mũ của 5 trong <code>n!</code> là <code>⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + ...</code>. Cách này không cần tính <code>n!</code> (vốn lớn khổng lồ).</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;
    cin >> n;
    long long ans = 0;
    while (n > 0) {
        n /= 5;
        ans += n;
    }
    cout << ans << '\\n';
    return 0;
}`
  },

  '312': {
    viTitle: 'Đổi số thập phân sang nhị phân',
    difficulty: 'Dễ',
    complexity: 'O(log n)',
    tags: ['Hệ cơ số', 'while'],
    summary: 'Cho số nguyên dương <code>n</code> ở hệ thập phân. In ra biểu diễn nhị phân của <code>n</code> (không có số 0 ở đầu).',
    input: 'Một số nguyên <code>n</code>.',
    output: 'Chuỗi nhị phân tương ứng.',
    constraints: '<code>1 ≤ n ≤ 10<sup>9</sup></code>',
    samples: [{ input: '6', output: '110' }],
    hint: '<p>Chia liên tiếp <code>n</code> cho 2, lưu các số dư <code>n % 2</code>, rồi in theo thứ tự ngược lại.</p>',
    explanation: '<p>Nối <code>char(\'0\' + n % 2)</code> vào xâu <code>bin</code>, sau đó gọi <code>reverse(bin.begin(), bin.end())</code>. (Nếu gặp <code>n == 0</code> thì in thẳng <code>0</code>.)</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;
    cin >> n;
    if (n == 0) {
        cout << 0 << '\\n';
        return 0;
    }
    string bin;
    while (n > 0) {
        bin.push_back(char('0' + (n % 2)));
        n /= 2;
    }
    reverse(bin.begin(), bin.end());
    cout << bin << '\\n';
    return 0;
}`
  },

  '313': {
    viTitle: 'Đổi số nhị phân sang thập phân',
    difficulty: 'Dễ',
    complexity: 'O(|s|)',
    tags: ['Hệ cơ số', 'String'],
    summary: 'Cho một số nguyên dương <code>n</code> ở dạng nhị phân. Hãy đổi sang hệ thập phân.',
    input: 'Một dòng chứa chuỗi nhị phân (giá trị thập phân đảm bảo ≤ <code>2<sup>31</sup> - 1</code>).',
    output: 'Giá trị ở hệ thập phân.',
    constraints: 'Giá trị thập phân dương ≤ <code>2<sup>31</sup> - 1</code>.',
    samples: [{ input: '110', output: '6' }],
    hint: '<p>Đọc chuỗi nhị phân như <code>string</code>. Duyệt từ trái sang phải, mỗi bước cập nhật <code>val = val * 2 + (c - \'0\')</code>.</p>',
    explanation: '<p>Cách đọc bằng <code>string</code> tránh bị tràn kiểu số nguyên khi chuỗi nhị phân dài tới 31 chữ số!</p>',
    pitfall: 'Đọc số nhị phân bằng <code>int</code> hoặc <code>long long</code> sẽ bị tràn ngay khi chuỗi dài > 19 bit!',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    long long val = 0;
    for (char c : s) {
        val = val * 2 + (c - '0');
    }
    cout << val << '\\n';
    return 0;
}`
  },

  '417': {
    viTitle: 'Chữ số thập phân thứ k của a / b',
    difficulty: 'Trung bình',
    complexity: 'O(k)',
    tags: ['Mô phỏng chia tay', 'Modulo'],
    summary: 'Cho 3 số nguyên dương <code>a, b, k</code>. Tìm chữ số thứ <code>k</code> sau dấu phẩy thập phân của phép chia <code>a / b</code>.',
    input: 'Một dòng chứa 3 số nguyên <code>a, b, k</code>.',
    output: 'Một chữ số duy nhất (0–9).',
    constraints: '<code>1 ≤ a, b, k ≤ 10<sup>5</sup></code>',
    samples: [{ input: '22 7 5', output: '5', note: '22/7 = 3.142857... → chữ số thứ 5 sau dấu phẩy là 5.' }],
    hint: '<p>Không thể dùng <code>double</code> vì <code>k</code> lên tới <code>10<sup>5</sup></code>! Hãy mô phỏng phép đặt tính chia tay lớp 4.</p>',
    explanation: '<p>Lấy phần dư ban đầu <code>rem = a % b</code>. Lặp <code>k</code> lần: nhân phần dư với 10 (<code>rem *= 10</code>), chữ số thập phân tiếp theo chính là <code>digit = rem / b</code>, và phần dư mới là <code>rem %= b</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    long long a, b, k;
    cin >> a >> b >> k;
    long long rem = a % b;
    int digit = 0;
    for (int i = 0; i < k; i++) {
        rem *= 10;
        digit = rem / b;
        rem %= b;
    }
    cout << digit << '\\n';
    return 0;
}`
  },

  '425': {
    viTitle: 'Đếm bộ 4 số nguyên dương tăng dần có tổng n',
    difficulty: 'Trung bình',
    complexity: 'O(n³)',
    tags: ['Vòng lặp lồng nhau', 'Duyệt vét cạn'],
    summary: 'Cho số nguyên dương <code>n</code>. Đếm số bộ 4 số nguyên dương <code>x₁ &lt; x₂ &lt; x₃ &lt; x₄</code> sao cho <code>x₁ + x₂ + x₃ + x₄ = n</code>.',
    input: 'Một dòng chứa số nguyên dương <code>n</code>.',
    output: 'Số lượng bộ 4 số thỏa mãn.',
    constraints: '<code>1 ≤ n ≤ 50</code>',
    samples: [{ input: '10', output: '1', note: 'Chỉ có bộ duy nhất (1, 2, 3, 4).' }],
    hint: '<p>Khi đã chọn <code>x₁, x₂, x₃</code> thì <code>x₄ = n - x₁ - x₂ - x₃</code> được xác định duy nhất! Chỉ cần kiểm tra <code>x₄ &gt; x₃</code>.</p>',
    explanation: '<p>Dùng 3 vòng lặp lồng nhau với <code>x₁ &lt; x₂ &lt; x₃ &lt; n</code>. Vì <code>n ≤ 50</code>, số phép lặp rất nhỏ (chỉ vài chục nghìn bước), chạy gần như tức thì.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long cnt = 0;
    for (int x1 = 1; x1 < n; x1++) {
        for (int x2 = x1 + 1; x2 < n; x2++) {
            for (int x3 = x2 + 1; x3 < n; x3++) {
                int x4 = n - x1 - x2 - x3;
                if (x4 > x3) cnt++;
            }
        }
    }
    cout << cnt << '\\n';
    return 0;
}`
  }
};
