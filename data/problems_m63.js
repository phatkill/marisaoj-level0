// Lời giải chi tiết toàn bộ 11 bài của Module 63: Two dimensional array
window.MARISA_SOLUTIONS_M63 = {
  '30': {
    viTitle: 'Tam giác Pascal',
    difficulty: 'Dễ',
    complexity: 'O(n²)',
    tags: ['Mảng 2 chiều', 'Quy hoạch động'],
    summary: 'In ra tam giác Pascal gồm <code>n</code> dòng.',
    input: 'Một số nguyên <code>n</code>.',
    output: '<code>n</code> dòng, dòng thứ <code>i</code> (từ 1) gồm <code>i</code> số nguyên cách nhau 1 dấu cách.',
    constraints: '<code>1 ≤ n ≤ 50</code>',
    samples: [{ input: '4', output: '1\n1 1\n1 2 1\n1 3 3 1' }],
    hint: '<p>Hai đầu mỗi dòng luôn bằng <code>1</code>; mỗi phần tử ở giữa bằng tổng 2 phần tử ngay phía trên nó: <code>c[i][j] = c[i-1][j-1] + c[i-1][j]</code>. Chú ý dùng <code>long long</code> vì <code>C(49, 24) ≈ 6.3×10<sup>13</sup></code>!</p>',
    explanation: '<p>Khai báo bảng <code>long long c[55][55]</code>. Với mỗi hàng <code>i</code> từ <code>0</code> đến <code>n - 1</code>: gán <code>c[i][0] = c[i][i] = 1</code>, và với <code>0 &lt; j &lt; i</code> thì <code>c[i][j] = c[i-1][j-1] + c[i-1][j]</code>.</p>',
    pitfall: 'Dùng kiểu <code>int</code> sẽ bị tràn số từ dòng 35 trở đi!',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<vector<long long>> c(n, vector<long long>(n, 0));
    for (int i = 0; i < n; i++) {
        c[i][0] = c[i][i] = 1;
        for (int j = 1; j < i; j++) {
            c[i][j] = c[i - 1][j - 1] + c[i - 1][j];
        }
        for (int j = 0; j <= i; j++) {
            cout << c[i][j] << ' ';
        }
        cout << '\\n';
    }
    return 0;
}`
  },

  '38': {
    viTitle: 'Tổng từng cột của ma trận',
    difficulty: 'Dễ',
    complexity: 'O(n × m)',
    tags: ['Mảng 2 chiều', 'Duyệt cột'],
    summary: 'Cho ma trận <code>A</code> kích thước <code>n × m</code>. Tính tổng của từng cột.',
    input: 'Dòng 1: <code>n, m</code>. <code>n</code> dòng tiếp: mỗi dòng <code>m</code> số nguyên.',
    output: '<code>m</code> số nguyên cách nhau 1 dấu cách là tổng cột 1, cột 2, ..., cột <code>m</code>.',
    constraints: '<code>1 ≤ n, m ≤ 100</code>, <code>|A<sub>i,j</sub>| ≤ 100</code>',
    samples: [{ input: '3 4\n1 -2 3 2\n4 -5 9 0\n3 3 2 -2', output: '8 -4 14 0' }],
    hint: '<p>Duyệt theo cột: tạo mảng <code>colSum(m, 0)</code>, mỗi khi đọc phần tử <code>A[i][j]</code> thì cộng thẳng vào <code>colSum[j]</code>.</p>',
    explanation: '<p>Thậm chí không cần lưu cả ma trận — vừa đọc từng ô <code>x</code> ở hàng <code>i</code> cột <code>j</code> vừa cộng <code>colSum[j] += x</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<long long> colSum(m, 0);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            long long x;
            cin >> x;
            colSum[j] += x;
        }
    }
    for (int j = 0; j < m; j++) cout << colSum[j] << ' ';
    cout << '\\n';
    return 0;
}`
  },

  '586': {
    viTitle: 'Kiểm tra ma trận B có xuất hiện trong A không',
    difficulty: 'Dễ',
    complexity: 'O(n × m × x × y)',
    tags: ['Mảng 2 chiều', 'Ma trận con'],
    summary: 'Cho ma trận <code>A</code> (<code>n × m</code>) và ma trận <code>B</code> (<code>x × y</code>). Kiểm tra xem <code>B</code> có xuất hiện như một ma trận con liên tiếp trong <code>A</code> hay không.',
    input: 'Dòng 1: <code>n, m, x, y</code>. Tiếp theo là ma trận <code>A</code> và ma trận <code>B</code>.',
    output: '<code>YES</code> nếu có xuất hiện, ngược lại <code>NO</code>.',
    constraints: '<code>1 ≤ n, m, x, y ≤ 10</code>, phần tử nguyên dương ≤ 100.',
    samples: [{ input: '3 4 2 2\n1 3 4 2\n2 6 8 1\n2 3 4 5\n4 2\n8 1', output: 'YES' }],
    hint: '<p>Thử mọi góc trên-trái <code>(r, c)</code> hợp lệ của <code>A</code> (<code>0 ≤ r ≤ n - x</code>, <code>0 ≤ c ≤ m - y</code>) rồi so khớp từng ô với <code>B</code>.</p>',
    explanation: '<p>Với kích thước rất nhỏ (≤ 10), 4 vòng lặp lồng nhau chạy tối đa vài nghìn phép so sánh — cực nhanh và dễ kiểm soát.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m, x, y;
    cin >> n >> m >> x >> y;
    vector<vector<int>> A(n, vector<int>(m));
    vector<vector<int>> B(x, vector<int>(y));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++)
            cin >> A[i][j];
    for (int i = 0; i < x; i++)
        for (int j = 0; j < y; j++)
            cin >> B[i][j];

    for (int r = 0; r + x <= n; r++) {
        for (int c = 0; c + y <= m; c++) {
            bool ok = true;
            for (int i = 0; i < x && ok; i++) {
                for (int j = 0; j < y && ok; j++) {
                    if (A[r + i][c + j] != B[i][j]) ok = false;
                }
            }
            if (ok) {
                cout << "YES\\n";
                return 0;
            }
        }
    }
    cout << "NO\\n";
    return 0;
}`
  },

  '39': {
    viTitle: 'Tổng hai đường chéo đi qua ô (x, y)',
    difficulty: 'Dễ',
    complexity: 'O(n × m)',
    tags: ['Mảng 2 chiều', 'Đường chéo'],
    summary: 'Cho ma trận <code>A</code> (<code>n × m</code>) và tọa độ 1-based <code>(x, y)</code>. Tính tổng tất cả các ô nằm trên 2 đường chéo đi qua <code>A[x][y]</code> (giao điểm chỉ tính <strong>1 lần</strong>).',
    input: 'Dòng 1: <code>n, m, x, y</code>. <code>n</code> dòng tiếp: ma trận <code>A</code>.',
    output: 'Tổng các phần tử trên hai đường chéo qua <code>(x, y)</code>.',
    constraints: '<code>1 ≤ n, m ≤ 100</code>, <code>1 ≤ x ≤ n</code>, <code>1 ≤ y ≤ m</code>, <code>|A<sub>i,j</sub>| ≤ 100</code>',
    samples: [{ input: '3 4 2 2\n1 -2 3 2\n4 -5 9 0\n3 3 2 -2', output: '4', note: '1 + 3 + (-5) + 3 + 2 = 4.' }],
    hint: '<p>Một ô <code>(i, j)</code> nằm cùng đường chéo với <code>(x, y)</code> khi và chỉ khi <code>i - j == x - y</code> hoặc <code>i + j == x + y</code>.</p>',
    explanation: '<p>Duyệt tất cả các ô <code>(i, j)</code> một lần duy nhất và cộng nếu thỏa <code>(i - j == x - y || i + j == x + y)</code>. Cách này tự động đảm bảo giao điểm <code>(x, y)</code> chỉ được cộng đúng 1 lần!</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m, x, y;
    cin >> n >> m >> x >> y;
    long long sum = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            long long val;
            cin >> val;
            if (i - j == x - y || i + j == x + y) {
                sum += val;
            }
        }
    }
    cout << sum << '\\n';
    return 0;
}`
  },

  '40': {
    viTitle: 'Đếm số điểm nguyên được phủ bởi hình chữ nhật',
    difficulty: 'Dễ',
    complexity: 'O(n × 100²)',
    tags: ['Mảng 2 chiều', 'Đánh dấu'],
    summary: 'Cho <code>n</code> hình chữ nhật song song trục tọa độ với góc trái dưới <code>(x1, y1)</code> và phải trên <code>(x2, y2)</code>. Đếm có bao nhiêu điểm nguyên được ít nhất 1 hình chữ nhật phủ lên (tính cả biên).',
    input: 'Dòng 1: <code>n</code>. <code>n</code> dòng tiếp: <code>x1, y1, x2, y2</code>.',
    output: 'Số lượng điểm nguyên được phủ.',
    constraints: '<code>1 ≤ n ≤ 100</code>, <code>1 ≤ x1, y1, x2, y2 ≤ 100</code>',
    samples: [{ input: '2\n1 1 2 2\n1 1 3 3', output: '9' }],
    hint: '<p>Tạo mảng đánh dấu <code>bool covered[105][105]</code>. Với mỗi hình chữ nhật, đánh dấu <code>true</code> cho mọi ô <code>(x, y)</code> bên trong.</p>',
    explanation: '<p>Cuối cùng đếm tổng số ô có giá trị <code>true</code>. Các điểm bị nhiều hình chữ nhật đè lên cũng chỉ được tính 1 lần!</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    bool covered[105][105] = {};
    for (int i = 0; i < n; i++) {
        int x1, y1, x2, y2;
        cin >> x1 >> y1 >> x2 >> y2;
        for (int x = x1; x <= x2; x++) {
            for (int y = y1; y <= y2; y++) {
                covered[x][y] = true;
            }
        }
    }
    int ans = 0;
    for (int x = 1; x <= 100; x++) {
        for (int y = 1; y <= 100; y++) {
            if (covered[x][y]) ans++;
        }
    }
    cout << ans << '\\n';
    return 0;
}`
  },

  '41': {
    viTitle: 'Hoán đổi hàng và cột trên ma trận',
    difficulty: 'Dễ',
    complexity: 'O(q × max(n, m))',
    tags: ['Mảng 2 chiều', 'swap'],
    summary: 'Cho ma trận <code>A</code> (<code>n × m</code>) và <code>q</code> truy vấn (1-based):<br/>• <code>1 i j</code>: đổi chỗ hàng <code>i</code> và hàng <code>j</code><br/>• <code>2 i j</code>: đổi chỗ cột <code>i</code> và cột <code>j</code>',
    input: 'Dòng 1: <code>n, m, q</code>. Tiếp theo là ma trận <code>A</code> và <code>q</code> truy vấn.',
    output: 'Ma trận <code>A</code> sau khi thực hiện hết <code>q</code> truy vấn.',
    constraints: '<code>1 ≤ n, m, q ≤ 100</code>, <code>|A<sub>i,j</sub>| ≤ 100</code>',
    samples: [{ input: '2 2 2\n1 2\n3 4\n1 1 2\n2 1 2', output: '4 3\n2 1' }],
    hint: '<p>Đổi 2 hàng có thể gọi thẳng <code>swap(a[i], a[j])</code>; đổi 2 cột thì lặp <code>r</code> từ <code>1</code> đến <code>n</code> rồi <code>swap(a[r][i], a[r][j])</code>.</p>',
    explanation: '<p>Với <code>vector&lt;vector&lt;int&gt;&gt;</code>, lệnh <code>swap(a[i], a[j])</code> còn chạy tức thì trong <code>O(1)</code>!</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m, q;
    cin >> n >> m >> q;
    vector<vector<int>> a(n + 1, vector<int>(m + 1));
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++)
            cin >> a[i][j];

    while (q--) {
        int type, i, j;
        cin >> type >> i >> j;
        if (type == 1) {
            swap(a[i], a[j]);
        } else {
            for (int r = 1; r <= n; r++) swap(a[r][i], a[r][j]);
        }
    }

    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) cout << a[i][j] << ' ';
        cout << '\\n';
    }
    return 0;
}`
  },

  '407': {
    viTitle: 'Ma trận xoắn ốc n × m',
    difficulty: 'Trung bình',
    complexity: 'O(n × m)',
    tags: ['Mảng 2 chiều', 'Biên 4 phía'],
    summary: 'Điền các số từ <code>1</code> đến <code>n × m</code> vào ma trận <code>n × m</code> theo hình xoắn ốc chiều kim đồng hồ bắt đầu từ góc trên trái <code>(1, 1)</code>.',
    input: 'Một dòng chứa hai số nguyên <code>n, m</code>.',
    output: '<code>n</code> dòng, mỗi dòng <code>m</code> số nguyên cách nhau 1 dấu cách.',
    constraints: '<code>1 ≤ n, m ≤ 100</code>',
    samples: [{ input: '3 3', output: '1 2 3\n8 9 4\n7 6 5' }],
    hint: '<p>Dùng 4 biên <code>top, bottom, left, right</code>. Đi đủ 4 cạnh và thu hẹp biên tương ứng sau mỗi cạnh.</p>',
    explanation: '<p>Chú ý kiểm tra <code>if (top &lt;= bottom)</code> trước khi đi cạnh dưới và <code>if (left &lt;= right)</code> trước khi đi cạnh trái để không ghi đè khi ma trận không vuông (VD: 1 hàng hoặc 1 cột).</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<int>> a(n, vector<int>(m, 0));
    int top = 0, bottom = n - 1, left = 0, right = m - 1;
    int val = 1;

    while (top <= bottom && left <= right) {
        for (int j = left; j <= right; j++) a[top][j] = val++;
        top++;
        for (int i = top; i <= bottom; i++) a[i][right] = val++;
        right--;
        if (top <= bottom) {
            for (int j = right; j >= left; j--) a[bottom][j] = val++;
            bottom--;
        }
        if (left <= right) {
            for (int i = bottom; i >= top; i--) a[i][left] = val++;
            left++;
        }
    }

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) cout << a[i][j] << ' ';
        cout << '\\n';
    }
    return 0;
}`
  },

  '433': {
    viTitle: 'Tìm từ trên bảng ký tự (ngang / dọc)',
    difficulty: 'Trung bình',
    complexity: 'O(n × m × |S|)',
    tags: ['Mảng 2 chiều', '4 hướng'],
    summary: 'Cho bảng ký tự <code>n × m</code> và một từ <code>S</code>. Kiểm tra xem <code>S</code> có nằm trên một <strong>đường thẳng ngang hoặc dọc</strong> (trái→phải, phải→trái, trên→dưới, dưới→trên) hay không.',
    input: 'Dòng 1: <code>n, m</code>. <code>n</code> dòng tiếp: bảng ký tự. Dòng cuối: chuỗi <code>S</code>.',
    output: '<code>YES</code> nếu tìm thấy, ngược lại <code>NO</code>.',
    constraints: '<code>1 ≤ n, |S| ≤ 50</code>',
    samples: [{ input: '6 4\nmari\naris\nrisa\nisam\nsama\namar\nmarisa', output: 'YES' }],
    hint: '<p>Dùng mảng 4 hướng <code>dr = {-1, 1, 0, 0}</code>, <code>dc = {0, 0, -1, 1}</code>. Từ mỗi ô xuất phát <code>(r, c)</code>, đi thử theo từng hướng <code>|S|</code> bước.</p>',
    explanation: '<p>Kỹ thuật mảng hướng giúp code ngắn gọn gấp 4 lần so với viết 4 vòng lặp riêng biệt cho 4 chiều.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<string> g(n);
    for (int i = 0; i < n; i++) cin >> g[i];
    string s;
    cin >> s;
    int len = s.size();

    int dr[4] = {-1, 1, 0, 0};
    int dc[4] = {0, 0, -1, 1};

    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) {
            for (int d = 0; d < 4; d++) {
                bool ok = true;
                for (int k = 0; k < len; k++) {
                    int nr = r + dr[d] * k;
                    int nc = c + dc[d] * k;
                    if (nr < 0 || nr >= n || nc < 0 || nc >= m || g[nr][nc] != s[k]) {
                        ok = false;
                        break;
                    }
                }
                if (ok) {
                    cout << "YES\\n";
                    return 0;
                }
            }
        }
    }
    cout << "NO\\n";
    return 0;
}`
  },

  '432': {
    viTitle: 'Xoay ma trận vuông 90° theo chiều kim đồng hồ',
    difficulty: 'Dễ',
    complexity: 'O(n²)',
    tags: ['Mảng 2 chiều', 'Xoay ma trận'],
    summary: 'Cho ma trận vuông <code>n × n</code>. Hãy xoay ma trận <strong>90 độ theo chiều kim đồng hồ</strong> và in kết quả.',
    input: 'Dòng 1: <code>n</code>. <code>n</code> dòng tiếp: <code>n</code> số nguyên.',
    output: 'Ma trận sau khi xoay 90° theo chiều kim đồng hồ.',
    constraints: '<code>1 ≤ n ≤ 50</code>, <code>1 ≤ A<sub>i,j</sub> ≤ 100</code>',
    samples: [{ input: '3\n1 2 3\n4 5 6\n7 8 9', output: '7 4 1\n8 5 2\n9 6 3' }],
    hint: '<p>Nhìn ví dụ mẫu: cột 0 từ dưới lên thành hàng 0! Tức là <code>b[i][j] = a[n - 1 - j][i]</code>.</p>',
    explanation: '<p>Tương đương với công thức <code>b[j][n - 1 - i] = a[i][j]</code>. Cả hai đều cho đúng cùng một ma trận xoay 90° chiều kim đồng hồ.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<vector<int>> a(n, vector<int>(n));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            cin >> a[i][j];

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            cout << a[n - 1 - j][i] << ' ';
        }
        cout << '\\n';
    }
    return 0;
}`
  },

  '434': {
    viTitle: 'Duyệt ma trận theo đường chéo Zigzag',
    difficulty: 'Trung bình',
    complexity: 'O(n × m)',
    tags: ['Mảng 2 chiều', 'Đường chéo'],
    summary: 'Cho ma trận <code>n × m</code>. In các phần tử theo thứ tự đường chéo zigzag từ <code>(1, 1)</code> đến <code>(n, m)</code>.',
    input: 'Dòng 1: <code>n, m</code>. <code>n</code> dòng tiếp: <code>m</code> số nguyên.',
    output: '<code>n × m</code> số nguyên trên 1 dòng cách nhau bởi dấu cách.',
    constraints: '<code>1 ≤ n, m ≤ 50</code>, <code>1 ≤ A<sub>i,j</sub> ≤ 100</code>',
    samples: [{ input: '3 3\n1 2 3\n4 5 6\n7 8 9', output: '1 2 4 7 5 3 6 8 9' }],
    hint: '<p>Gom các ô theo tổng chỉ số <code>s = r + c</code> (từ <code>0</code> đến <code>n + m - 2</code>). Với <code>s</code> chẵn thì đi lên-phải (<code>r</code> giảm), với <code>s</code> lẻ thì đi xuống-trái (<code>r</code> tăng).</p>',
    explanation: '<p>Thay vì phải bắt các trường hợp biên rất rối, duyệt theo <code>s = r + c</code> và chọn chiều duyệt của <code>r</code> giúp code cực kỳ ngắn gọn và đúng cho mọi kích thước <code>n × m</code> (kể cả hình chữ nhật)!</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<int>> a(n, vector<int>(m));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++)
            cin >> a[i][j];

    for (int s = 0; s <= n + m - 2; s++) {
        int r_min = max(0, s - (m - 1));
        int r_max = min(n - 1, s);
        if (s % 2 == 0) {
            for (int r = r_max; r >= r_min; r--) cout << a[r][s - r] << ' ';
        } else {
            for (int r = r_min; r <= r_max; r++) cout << a[r][s - r] << ' ';
        }
    }
    cout << '\\n';
    return 0;
}`
  },

  '751': {
    viTitle: 'Thu nhỏ ảnh RGB (Downsampling 2×2)',
    difficulty: 'Dễ',
    complexity: 'O(n × m)',
    tags: ['Mảng 2 chiều', 'Làm tròn'],
    summary: 'Cho ảnh RGB kích thước <code>n × m</code> (<code>n, m</code> chẵn). Thu nhỏ thành ảnh <code>(n/2) × (m/2)</code> bằng cách lấy trung bình từng khối <code>2 × 2</code> pixel cho từng kênh màu <code>r, g, b</code> (làm tròn <code>&lt; 0.5</code> xuống, <code>≥ 0.5</code> lên).',
    input: 'Dòng 1: <code>n, m</code>. <code>n</code> dòng tiếp, mỗi dòng <code>3 × m</code> số nguyên (<code>r, g, b</code> từ 0–255).',
    output: '<code>n/2</code> dòng, mỗi dòng <code>3 × (m/2)</code> số nguyên.',
    constraints: '<code>1 ≤ n, m ≤ 100</code>, <code>n, m</code> chẵn.',
    samples: [{ input: '2 2\n1 2 2 0 4 0\n2 2 3 2 0 1', output: '1 2 2' }],
    hint: '<p>Dùng số nguyên để làm tròn chính xác tuyệt đối: trung bình của 4 số nguyên làm tròn half-up chính là <code>(sum + 2) / 4</code>!</p>',
    explanation: '<p>Thật vậy: dư 0, 1 → cộng 2 thành 2, 3 → chia 4 được +0 (làm tròn xuống); dư 2, 3 → cộng 2 thành 4, 5 → chia 4 được +1 (làm tròn lên). Không bao giờ lo sai số số thực!</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<array<int, 3>>> img(n, vector<array<int, 3>>(m));
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            cin >> img[i][j][0] >> img[i][j][1] >> img[i][j][2];
        }
    }

    for (int i = 0; i < n; i += 2) {
        for (int j = 0; j < m; j += 2) {
            for (int c = 0; c < 3; c++) {
                int sum = img[i][j][c] + img[i][j + 1][c]
                        + img[i + 1][j][c] + img[i + 1][j + 1][c];
                cout << (sum + 2) / 4 << ' ';
            }
        }
        cout << '\\n';
    }
    return 0;
}`
  }
};
