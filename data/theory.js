// Lý thuyết C++ chi tiết, dễ hiểu cho toàn bộ 6 chuyên đề của MarisaOJ Level 0
window.MARISA_THEORY = {
  '1': {
    subtitle: 'Từ chương trình "Hello World" đầu tiên đến làm chủ kiểu dữ liệu, toán tử, nhập xuất số thực và câu lệnh rẽ nhánh.',
    blocks: [
      {
        type: 'card',
        children: [
          { type: 'h2', text: '1. Cấu trúc một chương trình C++ chuẩn' },
          { type: 'p', html: 'Mọi bài lập trình thi đấu C++ đều có thể bắt đầu từ khung chương trình ngắn gọn sau:' },
          {
            type: 'code',
            label: 'Khung chương trình cơ bản',
            code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    cout << "Hello Marisa!" << '\\n';
    return 0;
}`
          },
          {
            type: 'ul',
            items: [
              '<code>#include &lt;bits/stdc++.h&gt;</code>: khai báo tất cả thư viện chuẩn C++ (hay dùng trong thi đấu để không bị thiếu thư viện).',
              '<code>using namespace std;</code>: giúp viết ngắn <code>cin</code>, <code>cout</code>, <code>string</code> thay vì <code>std::cin</code>, <code>std::cout</code>.',
              '<code>int main() { ... }</code>: điểm bắt đầu chạy của chương trình. Kết thúc bằng <code>return 0;</code>.',
              'Mỗi câu lệnh trong C++ kết thúc bằng dấu chấm phẩy <code>;</code>.'
            ]
          }
        ]
      },
      {
        type: 'card',
        children: [
          { type: 'h2', text: '2. Biến & Các kiểu dữ liệu hay dùng' },
          {
            type: 'table',
            headers: ['Kiểu', 'Ý nghĩa', 'Phạm vi / Lưu ý'],
            rows: [
              ['<code>int</code>', 'Số nguyên 32-bit', 'Khoảng -2×10<sup>9</sup> đến 2×10<sup>9</sup>'],
              ['<code>long long</code>', 'Số nguyên 64-bit', 'Khoảng -9×10<sup>18</sup> đến 9×10<sup>18</sup> (dùng khi tổng/tích lớn)'],
              ['<code>double</code>', 'Số thực dấu phẩy động', 'Độ chính xác ~15 chữ số thập phân'],
              ['<code>char</code>', 'Một ký tự đơn', 'Đặt trong dấu nháy đơn: <code>\'a\'</code>, <code>\'+\'</code>'],
              ['<code>bool</code>', 'Giá trị logic', 'Chỉ có <code>true</code> (đúng) hoặc <code>false</code> (sai)'],
              ['<code>string</code>', 'Chuỗi ký tự', 'Đặt trong dấu nháy kép: <code>"Marisa"</code>']
            ]
          },
          {
            type: 'callout',
            variant: 'warn',
            title: 'Bẫy tràn số (Overflow)',
            html: 'Nếu <code>int a = 100000, b = 100000;</code> thì <code>a * b</code> sẽ bị tràn trước khi gán vào <code>long long</code>. Hãy khai báo <code>long long a, b;</code> hoặc viết <code>1LL * a * b</code>.'
          }
        ]
      },
      {
        type: 'card',
        children: [
          { type: 'h2', text: '3. Nhập / Xuất (cin, cout) và định dạng số thực' },
          {
            type: 'code',
            label: 'Nhập xuất cơ bản & in số thực',
            code: `long long a, b;
cin >> a >> b;                       // Đọc 2 số nguyên
cout << a + b << '\\n';               // In tổng và xuống dòng

// Chia lấy số thực và in đúng 2 chữ số sau dấu phẩy
cout << fixed << setprecision(2) << (double)a / b << '\\n';

// Đọc cả dòng có dấu cách
string s;
getline(cin >> ws, s);
cout << s << '\\n';`
          },
          {
            type: 'ul',
            items: [
              '<code>a / b</code> khi cả hai là số nguyên sẽ là <strong>phép chia lấy phần nguyên</strong> (VD: <code>7 / 2 = 3</code>).',
              'Muốn chia ra số thực, ép kiểu ít nhất 1 toán hạng: <code>(double)a / b</code>.',
              '<code>a % b</code> là <strong>phép chia lấy dư</strong> (chỉ dùng cho số nguyên). VD: <code>7 % 2 = 1</code>.',
              'Dùng <code>\\n</code> thay vì <code>endl</code> để chương trình in nhanh hơn.'
            ]
          }
        ]
      },
      {
        type: 'card',
        children: [
          { type: 'h2', text: '4. Toán tử so sánh, logic & câu lệnh điều kiện' },
          {
            type: 'table',
            headers: ['Toán tử', 'Ý nghĩa', 'Ví dụ'],
            rows: [
              ['<code>==</code> / <code>!=</code>', 'Bằng / Khác', '<code>a == b</code>'],
              ['<code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code>', 'Nhỏ hơn, lớn hơn...', '<code>x &gt;= 0</code>'],
              ['<code>&amp;&amp;</code>', 'VÀ (cả hai cùng đúng)', '<code>a &gt; 0 &amp;&amp; b &gt; 0</code>'],
              ['<code>||</code>', 'HOẶC (ít nhất một đúng)', '<code>ch == \'a\' || ch == \'e\'</code>'],
              ['<code>!</code>', 'PHỦ ĐỊNH', '<code>!(a == b)</code>']
            ]
          },
          {
            type: 'code',
            label: 'if / else if / else & switch',
            code: `if (x > 0) {
    cout << "Duong\\n";
} else if (x < 0) {
    cout << "Am\\n";
} else {
    cout << "Bang khong\\n";
}

// Toán tử 3 ngôi gọn nhẹ:
int mx = (a > b ? a : b);`
          }
        ]
      },
      {
        type: 'card',
        children: [
          { type: 'h2', text: '5. Mẹo toán học & ký tự cho Level 0 (Module 1)' },
          {
            type: 'ul',
            items: [
              '<strong>Kiểm tra số chính phương <code>n</code>:</strong> <code>long long r = sqrt(n);</code> kiểm tra <code>r * r == n</code> (nếu số rất lớn, kiểm tra thêm <code>(r+1)*(r+1) == n</code> hoặc dùng <code>round</code>).',
              '<strong>Đếm số chính phương trong <code>[L, R]</code>:</strong> bằng <code>floor(sqrt(R)) - ceil(sqrt(L)) + 1</code> (cẩn thận sai số dấu phẩy động khi <code>L, R</code> lớn).',
              '<strong>Khoảng cách Euclid giữa 2 điểm:</strong> <code>hypot(x2 - x1, y2 - y1)</code> hoặc <code>sqrt((x2 - x1)*(x2 - x1) + (y2 - y1)*(y2 - y1))</code>.',
              '<strong>Ký tự trong bảng ASCII:</strong> <code>\'a\'</code> đến <code>\'z\'</code> là liên tiếp (97..122), <code>\'A\'</code> đến <code>\'Z\'</code> là liên tiếp (65..90). Đổi thường ↔ hoa: <code>ch - \'a\' + \'A\'</code> hoặc dùng <code>toupper(ch)</code>, <code>tolower(ch)</code>.',
              '<strong>Làm tròn gần nhất / lên / xuống:</strong> <code>round(x)</code>, <code>ceil(x)</code>, <code>floor(x)</code>.'
            ]
          }
        ]
      }
    ]
  },

  '2': {
    subtitle: 'Hiểu sâu vòng lặp for, while, do-while và các bài toán số học cổ điển (ước số, số nguyên tố, Fibonacci, hệ nhị phân).',
    blocks: [
      {
        type: 'card',
        children: [
          { type: 'h2', text: '1. Ba loại vòng lặp trong C++' },
          {
            type: 'code',
            label: 'for, while, do-while',
            code: `// 1) Dùng for khi biết rõ số lần lặp
for (int i = 1; i <= n; i++) {
    cout << i << ' ';
}

// 2) Dùng while khi lặp theo điều kiện
while (n > 0) {
    sum += n % 10;  // Lấy chữ số cuối
    n /= 10;        // Bỏ chữ số cuối
}

// 3) Đọc cho đến khi gặp điều kiện dừng (hoặc hết dữ liệu EOF)
int x;
while (cin >> x) {
    if (x == 0) break; // break: thoát vòng lặp ngay
    cout << x << '\\n';
}`
          },
          {
            type: 'ul',
            items: [
              '<code>break;</code> — thoát khỏi vòng lặp hiện tại ngay lập tức.',
              '<code>continue;</code> — bỏ qua phần còn lại của lần lặp này và chuyển sang lần lặp kế tiếp.',
              'Vòng lặp lồng nhau (2 vòng <code>for</code>) thường dùng để vẽ hình (như tam giác sao) hoặc duyệt bảng.'
            ]
          }
        ]
      },
      {
        type: 'card',
        children: [
          { type: 'h2', text: '2. Kỹ thuật số học bắt buộc phải nhớ' },
          {
            type: 'h3',
            text: 'a) Tách chữ số & đảo ngược số'
          },
          {
            type: 'code',
            label: 'Tổng chữ số & đảo số',
            code: `long long n; cin >> n;
n = abs(n);
long long sum = 0, rev = 0;
while (n > 0) {
    int d = n % 10;
    sum += d;
    rev = rev * 10 + d;
    n /= 10;
}`
          },
          {
            type: 'h3',
            text: 'b) Kiểm tra số nguyên tố trong O(√n)'
          },
          {
            type: 'code',
            label: 'Hàm isPrime chuẩn',
            code: `bool isPrime(long long n) {
    if (n < 2) return false;
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}`
          },
          {
            type: 'h3',
            text: 'c) Liệt kê ước số & đếm chữ số 0 tận cùng của n!'
          },
          {
            type: 'ul',
            items: [
              'Mỗi ước <code>i ≤ √n</code> của <code>n</code> luôn đi kèm với ước <code>n / i</code>. Lưu ý tránh đếm trùng khi <code>i * i == n</code>.',
              'Số chữ số 0 tận cùng của <code>n!</code> chính là số lần thừa số <code>5</code> xuất hiện: <code>ans = ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + ...</code>'
            ]
          },
          {
            type: 'h3',
            text: 'd) Đổi hệ cơ số 10 ↔ 2'
          },
          {
            type: 'code',
            label: 'Thập phân → Nhị phân & ngược lại',
            code: `// 10 -> 2 (lưu ý riêng n == 0 in "0")
string bin = "";
while (n > 0) {
    bin += char('0' + (n % 2));
    n /= 2;
}
reverse(bin.begin(), bin.end());

// 2 -> 10
long long val = 0;
for (char c : bin) {
    val = val * 2 + (c - '0');
}`
          }
        ]
      }
    ]
  },

  '3': {
    subtitle: 'Lưu trữ và xử lý dãy số hiệu quả bằng std::vector, sắp xếp, tìm max/min, đảo mảng, xoay mảng và đếm tần suất.',
    blocks: [
      {
        type: 'card',
        children: [
          { type: 'h2', text: '1. Dùng std::vector thay vì mảng tĩnh' },
          { type: 'p', html: 'Trong C++ thi đấu hiện đại, <code>vector&lt;long long&gt;</code> an toàn, linh hoạt, dễ truyền vào hàm và không lo tràn bộ nhớ stack.' },
          {
            type: 'code',
            label: 'Khai báo & nhập vector',
            code: `int n;
cin >> n;
vector<long long> a(n); // n phần tử, chỉ số từ 0 đến n - 1
for (int i = 0; i < n; i++) {
    cin >> a[i];
}

// Duyệt bằng range-for
for (long long x : a) {
    cout << x << ' ';
}`
          }
        ]
      },
      {
        type: 'card',
        children: [
          { type: 'h2', text: '2. Các thao tác cực hay dùng với mảng' },
          {
            type: 'code',
            label: 'Sắp xếp, đảo ngược, chèn, max/min',
            code: `sort(a.begin(), a.end());               // Tăng dần O(n log n)
sort(a.begin(), a.end(), greater<>());  // Giảm dần
reverse(a.begin(), a.end());            // Đảo ngược mảng O(n)

long long mx = *max_element(a.begin(), a.end());
long long mn = *min_element(a.begin(), a.end());

// Xoay trái k bước (k có thể >= n)
k %= n;
reverse(a.begin(), a.begin() + k);
reverse(a.begin() + k, a.end());
reverse(a.begin(), a.end());

// Loại bỏ phần tử trùng nhau (sau khi đã sort!)
sort(a.begin(), a.end());
a.erase(unique(a.begin(), a.end()), a.end());`
          }
        ]
      },
      {
        type: 'card',
        children: [
          { type: 'h2', text: '3. Đếm tần suất xuất hiện' },
          {
            type: 'ul',
            items: [
              'Nếu giá trị <code>a[i]</code> nhỏ (VD: <code>0 ≤ a[i] ≤ 10<sup>6</sup></code>): dùng <strong>mảng đếm</strong> <code>vector&lt;int&gt; cnt(MAXV + 1, 0); cnt[a[i]]++;</code>',
              'Nếu giá trị <code>a[i]</code> lớn hoặc âm (VD: <code>|a[i]| ≤ 10<sup>9</sup></code>): dùng <code>map&lt;long long, int&gt;</code> hoặc <code>sort</code> rồi đếm các phần tử đứng cạnh nhau.'
            ]
          },
          {
            type: 'callout',
            variant: 'tip',
            title: 'Bẫy tích lớn nhất của 2 phần tử',
            html: 'Khi mảng có cả số âm và số dương, tích lớn nhất của 2 phần tử có thể là tích của <strong>2 số lớn nhất</strong> HOẶC tích của <strong>2 số âm nhỏ nhất</strong>! Sau khi <code>sort(a)</code>, đáp án là <code>max(a[0]*a[1], a[n-1]*a[n-2])</code>.'
          }
        ]
      }
    ]
  },

  '63': {
    subtitle: 'Tư duy bảng/ma trận n×m: duyệt hàng, cột, đường chéo, xoay 90°, điền xoắn ốc, zigzag và tìm từ theo nhiều hướng.',
    blocks: [
      {
        type: 'card',
        children: [
          { type: 'h2', text: '1. Khai báo & duyệt mảng 2 chiều' },
          {
            type: 'code',
            label: 'Ma trận n hàng, m cột',
            code: `int n, m;
cin >> n >> m;
vector<vector<long long>> a(n, vector<long long>(m));

for (int i = 0; i < n; i++) {
    for (int j = 0; j < m; j++) {
        cin >> a[i][j];
    }
}`
          },
          {
            type: 'ul',
            items: [
              '<strong>Hàng <code>i</code>:</strong> cố định <code>i</code>, cho <code>j</code> chạy từ <code>0</code> đến <code>m - 1</code>.',
              '<strong>Cột <code>j</code>:</strong> cố định <code>j</code>, cho <code>i</code> chạy từ <code>0</code> đến <code>n - 1</code>.',
              '<strong>Đường chéo chính</strong> (ma trận vuông <code>n×n</code>): các ô có <code>i == j</code>.',
              '<strong>Đường chéo phụ</strong>: các ô có <code>i + j == n - 1</code>.'
            ]
          }
        ]
      },
      {
        type: 'card',
        children: [
          { type: 'h2', text: '2. Công thức xoay ma trận & mảng hướng' },
          {
            type: 'code',
            label: 'Xoay 90° theo chiều kim đồng hồ & 4/8 hướng',
            code: `// Xoay ma trận n x m thành m x n (90 độ cùng chiều kim đồng hồ):
vector<vector<int>> b(m, vector<int>(n));
for (int i = 0; i < n; i++)
    for (int j = 0; j < m; j++)
        b[j][n - 1 - i] = a[i][j];

// 4 hướng (lên, xuống, trái, phải)
int dr[4] = {-1, 1, 0, 0};
int dc[4] = {0, 0, -1, 1};

// Kiểm tra ô (nr, nc) có nằm trong bảng không
bool inside(int nr, int nc, int n, int m) {
    return nr >= 0 && nr < n && nc >= 0 && nc < m;
}`
          },
          {
            type: 'callout',
            variant: 'tip',
            title: 'Ma trận xoắn ốc (Spiral Matrix)',
            html: 'Luôn giữ 4 biên: <code>top = 0, bottom = n - 1, left = 0, right = m - 1</code>. Đi lần lượt: trái→phải theo hàng <code>top</code> (rồi <code>top++</code>), trên→dưới theo cột <code>right</code> (rồi <code>right--</code>), phải→trái theo hàng <code>bottom</code> (rồi <code>bottom--</code>), dưới→trên theo cột <code>left</code> (rồi <code>left++</code>).'
          }
        ]
      }
    ]
  },

  '4': {
    subtitle: 'Xử lý thành thạo std::string, bảng mã ASCII, đếm từ, chuẩn hóa xâu, xâu đối xứng, mật mã Caesar và nén xâu RLE.',
    blocks: [
      {
        type: 'card',
        children: [
          { type: 'h2', text: '1. Nhập xâu & các hàm cơ bản của std::string' },
          {
            type: 'code',
            label: 'Đọc xâu & thao tác cơ bản',
            code: `string s;
getline(cin >> ws, s);         // Đọc cả dòng có khoảng trắng (bỏ \\n thừa)

int len = s.size();            // Độ dài xâu
string sub = s.substr(2, 4);   // Cắt 4 ký tự bắt đầu từ vị trí 2
size_t pos = s.find("abc");    // Tìm vị trí xuất hiện đầu tiên (string::npos nếu không có)
reverse(s.begin(), s.end());   // Đảo ngược xâu`
          }
        ]
      },
      {
        type: 'card',
        children: [
          { type: 'h2', text: '2. Kiểm tra loại ký tự & chuẩn hóa chữ hoa/thường' },
          {
            type: 'table',
            headers: ['Hàm', 'Ý nghĩa'],
            rows: [
              ['<code>islower(c)</code> / <code>isupper(c)</code>', 'Kiểm tra chữ thường / chữ hoa'],
              ['<code>isalpha(c)</code>', 'Kiểm tra chữ cái (a–z hoặc A–Z)'],
              ['<code>isdigit(c)</code>', 'Kiểm tra chữ số (\'0\'–\'9\')'],
              ['<code>isspace(c)</code>', 'Kiểm tra khoảng trắng'],
              ['<code>tolower(c)</code> / <code>toupper(c)</code>', 'Đổi sang chữ thường / chữ hoa']
            ]
          },
          {
            type: 'callout',
            variant: 'warn',
            title: 'Lưu ý với ký tự số & chữ cái',
            html: 'Chuyển ký tự chữ số <code>\'7\'</code> thành số <code>7</code> bằng <code>c - \'0\'</code> (không ép kiểu trực tiếp <code>(int)c</code> vì sẽ ra mã ASCII <code>55</code>!). Với Caesar cipher, dùng <code>char(\'a\' + (c - \'a\' + k % 26 + 26) % 26)</code> để xử lý gọn cả dịch âm lẫn dịch lớn hơn 26.'
          }
        ]
      },
      {
        type: 'card',
        children: [
          { type: 'h2', text: '3. Đếm từ & nén xâu Run-Length Encoding (RLE)' },
          {
            type: 'code',
            label: 'Tách từ bằng stringstream & RLE',
            code: `// Tách mọi từ (tự bỏ qua nhiều dấu cách thừa)
stringstream ss(s);
string word;
while (ss >> word) {
    // xử lý từng word
}

// Nén xâu RLE: "aaabbc" -> "a3b2c1" (hoặc "3a2b1c" tùy đề!)
for (int i = 0; i < (int)s.size(); ) {
    int j = i;
    while (j < (int)s.size() && s[j] == s[i]) j++;
    cout << (j - i) << s[i];
    i = j;
}`
          }
        ]
      }
    ]
  },

  '6': {
    subtitle: 'Tổng hợp các kỹ thuật nâng cao nhẹ của Level 0: GCD/LCM, công thức đếm cặp, mô phỏng và tối ưu vòng lặp O(√n).',
    blocks: [
      {
        type: 'card',
        children: [
          { type: 'h2', text: '1. Ước chung lớn nhất (GCD) & Bội chung nhỏ nhất (LCM)' },
          {
            type: 'code',
            label: 'Thuật toán Euclid',
            code: `long long my_gcd(long long a, long long b) {
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return abs(a);
}

// Tránh tràn số khi tính LCM: chia trước, nhân sau!
long long my_lcm(long long a, long long b) {
    return a / my_gcd(a, b) * b;
}`
          },
          {
            type: 'callout',
            variant: 'tip',
            title: 'C++17 có sẵn std::gcd & std::lcm',
            html: 'Trong trình biên dịch C++17 trở lên (như MarisaOJ), bạn có thể gọi trực tiếp <code>gcd(a, b)</code> và <code>lcm(a, b)</code>. Tuy nhiên vẫn nên viết <code>a / gcd(a, b) * b</code> để tránh tràn số trung gian.'
          }
        ]
      },
      {
        type: 'card',
        children: [
          { type: 'h2', text: '2. Công thức đếm cặp bằng nhau' },
          { type: 'p', html: 'Nếu một giá trị xuất hiện <code>c</code> lần trong mảng, số cặp vị trí <code>(i, j)</code> với <code>i &lt; j</code> có cùng giá trị đó là:' },
          {
            type: 'code',
            label: 'Tổ hợp chập 2',
            code: `long long pairs = c * (c - 1) / 2; // Nhớ dùng long long!`
          },
          { type: 'p', html: 'Thay vì dùng 2 vòng lặp <code>O(n²)</code> dễ bị TLE (quá thời gian), ta chỉ cần đếm tần suất rồi cộng công thức <code>c * (c - 1) / 2</code> trong <code>O(n)</code> hoặc <code>O(n log n)</code>.' }
        ]
      },
      {
        type: 'card',
        children: [
          { type: 'h2', text: '3. Tư duy tối ưu từ O(n) xuống O(√n)' },
          { type: 'p', html: 'Khi <code>n</code> lên tới <code>10<sup>12</sup></code>, vòng lặp <code>for (i = 1; i &lt;= n; i++)</code> sẽ bị TLE vì 1 giây máy tính chỉ chạy khoảng <code>10<sup>8</sup></code> phép toán. Luôn nghĩ tới việc duyệt đến <code>i * i &lt;= n</code> hoặc tìm công thức toán học đóng!' },
          {
            type: 'ul',
            items: [
              '<strong>Tổng các ước của <code>n ≤ 10<sup>12</sup></code> (Bài #17):</strong> duyệt <code>i ≤ √n</code>, cộng cả <code>i</code> và <code>n / i</code>.',
              '<strong>Đếm số dư theo modulo (Bài #428):</strong> thay vì thử mọi cặp <code>(i, j)</code> trong <code>O(n²)</code>, gom các số theo <code>x % 3</code> rồi cộng tổ hợp.',
              '<strong>Số cách viết <code>n</code> thành tổng số nguyên dương liên tiếp (Bài #75):</strong> bằng <em>(số ước lẻ của <code>n</code>) − 1</em>.',
              '<strong>Mã hóa xâu ngắn (Bài #693):</strong> xâu chữ thường dài ≤ 5 có thể đổi sang số nguyên hệ cơ số 27 (<code>27<sup>5</sup> ≈ 1.4×10<sup>7</sup></code>) để tra cứu <code>O(1)</code> bằng mảng bit!',
              '<strong>Cộng hàng nghìn tỉ ngày (Bài #531):</strong> đổi ngày lịch Gregory sang số thứ tự ngày kể từ mốc 1970-01-01, cộng <code>x</code>, rồi đổi ngược lại trong <code>O(1)</code>.'
            ]
          }
        ]
      }
    ]
  }
};
