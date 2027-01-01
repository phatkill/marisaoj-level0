// Lời giải chi tiết toàn bộ 24 bài của Module 3: Array
window.MARISA_SOLUTIONS_M3 = {
  '405': {
    viTitle: 'Đếm số phần tử chẵn trong mảng',
    difficulty: 'Dễ',
    complexity: 'O(n)',
    tags: ['Mảng', 'Đếm điều kiện'],
    summary: 'Đếm số lượng phần tử chẵn trong mảng <code>A</code> gồm <code>n</code> số nguyên.',
    input: 'Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên <code>A<sub>i</sub></code>.',
    output: 'Số lượng phần tử chẵn.',
    constraints: '<code>1 ≤ n ≤ 10<sup>5</sup></code>, <code>1 ≤ A<sub>i</sub> ≤ 10<sup>9</sup></code>',
    samples: [{ input: '4\n3 4 5 1', output: '1' }],
    hint: '<p>Duyệt từng phần tử <code>x</code>, nếu <code>x % 2 == 0</code> thì tăng biến đếm <code>cnt++</code>.</p>',
    explanation: '<p>Thậm chí không cần lưu cả mảng — chỉ cần đọc từng số <code>x</code> rồi kiểm tra chẵn ngay trong vòng lặp.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, cnt = 0;
    cin >> n;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        if (x % 2 == 0) cnt++;
    }
    cout << cnt << '\\n';
    return 0;
}`
  },

  '536': {
    viTitle: 'Giá trị nhỏ nhất trong mảng',
    difficulty: 'Dễ',
    complexity: 'O(n)',
    tags: ['Mảng', 'min'],
    summary: 'Tìm giá trị nhỏ nhất trong mảng <code>A</code> gồm <code>n</code> số nguyên.',
    input: 'Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên <code>A<sub>i</sub></code>.',
    output: 'Giá trị nhỏ nhất.',
    constraints: '<code>1 ≤ n ≤ 1000</code>, <code>1 ≤ A<sub>i</sub> ≤ 1000</code>',
    samples: [{ input: '5\n1 2 1 5 3', output: '1' }],
    hint: '<p>Dùng <code>*min_element(a.begin(), a.end())</code> hoặc cập nhật <code>mn = min(mn, a[i])</code>.</p>',
    explanation: '<p>Khởi tạo <code>mn = a[0]</code> rồi so sánh lần lượt với các phần tử còn lại.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << *min_element(a.begin(), a.end()) << '\\n';
    return 0;
}`
  },

  '541': {
    viTitle: 'Trung bình cộng của mảng',
    difficulty: 'Dễ',
    complexity: 'O(n)',
    tags: ['Mảng', 'Số thực'],
    summary: 'Tính trung bình cộng của <code>n</code> phần tử trong mảng <code>A</code>.',
    input: 'Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên <code>A<sub>i</sub></code>.',
    output: 'Số thực làm tròn đúng <strong>3 chữ số thập phân</strong>.',
    constraints: '<code>1 ≤ n ≤ 1000</code>, <code>1 ≤ A<sub>i</sub> ≤ 1000</code>',
    samples: [{ input: '5\n1 1 2 1 1', output: '1.200' }],
    hint: '<p>Ép kiểu sang <code>double</code> trước khi chia: <code>(double)sum / n</code>.</p>',
    explanation: '<p>Cộng dồn tất cả phần tử vào biến <code>sum</code>, sau đó in <code>fixed &lt;&lt; setprecision(3) &lt;&lt; (double)sum / n</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long sum = 0;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        sum += x;
    }
    cout << fixed << setprecision(3) << (double)sum / n << '\\n';
    return 0;
}`
  },

  '537': {
    viTitle: 'In ngược các phần tử ở vị trí lẻ',
    difficulty: 'Dễ',
    complexity: 'O(n)',
    tags: ['Mảng', 'Chỉ số'],
    summary: 'In các phần tử ở <strong>vị trí lẻ</strong> (đánh số từ 1: <code>A<sub>1</sub>, A<sub>3</sub>, A<sub>5</sub>, ...</code>) theo thứ tự <strong>ngược lại</strong>.',
    input: 'Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên <code>A<sub>i</sub></code>.',
    output: 'Các phần tử ở vị trí lẻ in ngược, cách nhau 1 dấu cách.',
    constraints: '<code>1 ≤ n ≤ 1000</code>, <code>1 ≤ A<sub>i</sub> ≤ 1000</code>',
    samples: [{ input: '5\n1 2 4 5 3', output: '3 4 1' }],
    hint: '<p>Lưu mảng theo chỉ số 1-based (từ <code>1</code> đến <code>n</code>). Nếu <code>n</code> chẵn thì vị trí lẻ lớn nhất là <code>n - 1</code>.</p>',
    explanation: '<p>Từ vị trí lẻ lớn nhất, duyệt ngược mỗi lần giảm <code>i -= 2</code> cho tới khi <code>i &gt;= 1</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n + 1);
    for (int i = 1; i <= n; i++) cin >> a[i];
    int start = (n % 2 == 1 ? n : n - 1);
    for (int i = start; i >= 1; i -= 2) {
        cout << a[i] << ' ';
    }
    cout << '\\n';
    return 0;
}`
  },

  '538': {
    viTitle: 'Đưa số âm lên đầu, số dương xuống cuối',
    difficulty: 'Dễ',
    complexity: 'O(n)',
    tags: ['Mảng', 'vector'],
    summary: 'Chuyển tất cả số âm lên đầu mảng và số dương xuống cuối mảng, <strong>giữ nguyên thứ tự tương đối</strong> trong từng nhóm.',
    input: 'Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên khác 0.',
    output: 'Mảng sau khi sắp xếp lại.',
    constraints: '<code>1 ≤ n ≤ 1000</code>, <code>-1000 ≤ A<sub>i</sub> ≤ 1000</code>, <code>A<sub>i</sub> ≠ 0</code>',
    samples: [{ input: '5\n1 -2 -5 6 -4', output: '-2 -5 -4 1 6' }],
    hint: '<p>Tách thành 2 vector <code>neg</code> (số âm) và <code>pos</code> (số dương), rồi in <code>neg</code> trước và <code>pos</code> sau.</p>',
    explanation: '<p>Dùng 2 vector đảm bảo giữ đúng thứ tự ban đầu mà code cực kỳ ngắn gọn, dễ đọc.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> neg, pos;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        if (x < 0) neg.push_back(x);
        else pos.push_back(x);
    }
    for (int x : neg) cout << x << ' ';
    for (int x : pos) cout << x << ' ';
    cout << '\\n';
    return 0;
}`
  },

  '540': {
    viTitle: 'Chênh lệch lớn nhất giữa 2 phần tử liên tiếp',
    difficulty: 'Dễ',
    complexity: 'O(n)',
    tags: ['Mảng', 'abs'],
    summary: 'Tìm giá trị lớn nhất của <code>|A<sub>i</sub> - A<sub>i+1</sub>|</code> trong mảng <code>A</code>.',
    input: 'Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên.',
    output: 'Chênh lệch tuyệt đối lớn nhất giữa hai phần tử đứng cạnh nhau.',
    constraints: '<code>2 ≤ n ≤ 1000</code>, <code>1 ≤ A<sub>i</sub> ≤ 1000</code>',
    samples: [{ input: '6\n1 7 5 4 10 1', output: '9' }],
    hint: '<p>Duyệt <code>i</code> từ <code>0</code> đến <code>n - 2</code>, cập nhật <code>ans = max(ans, abs(a[i] - a[i + 1]))</code>.</p>',
    explanation: '<p>Cần dùng <code>abs()</code> vì phần tử trước có thể nhỏ hơn hoặc lớn hơn phần tử sau.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int ans = 0;
    for (int i = 0; i + 1 < n; i++) {
        ans = max(ans, abs(a[i] - a[i + 1]));
    }
    cout << ans << '\\n';
    return 0;
}`
  },

  '406': {
    viTitle: 'Giá trị lớn nhất và vị trí đầu tiên',
    difficulty: 'Dễ',
    complexity: 'O(n)',
    tags: ['Mảng', 'max'],
    summary: 'Tìm giá trị lớn nhất trong mảng <code>A</code> và vị trí (đánh số từ 1) xuất hiện <strong>đầu tiên</strong> của nó.',
    input: 'Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên <code>A<sub>i</sub></code>.',
    output: 'In <code>max_value first_position</code> cách nhau 1 dấu cách.',
    constraints: '<code>1 ≤ n ≤ 10<sup>5</sup></code>, <code>1 ≤ A<sub>i</sub> ≤ 10<sup>9</sup></code>',
    samples: [{ input: '4\n3 2 2 3', output: '3 1' }],
    hint: '<p>Chỉ cập nhật khi gặp phần tử <strong>lớn hơn hẳn</strong> (<code>x &gt; mx</code>), không dùng <code>&gt;=</code>!</p>',
    explanation: '<p>Dùng dấu so sánh chặt <code>&gt;</code> đảm bảo khi có nhiều phần tử bằng max thì ta giữ nguyên vị trí đầu tiên.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    long long mx = -1;
    int pos = 1;
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        if (i == 1 || x > mx) {
            mx = x;
            pos = i;
        }
    }
    cout << mx << ' ' << pos << '\\n';
    return 0;
}`
  },

  '539': {
    viTitle: 'Xếp xen kẽ số âm và số dương',
    difficulty: 'Dễ',
    complexity: 'O(n)',
    tags: ['Mảng', 'vector'],
    summary: 'Sắp xếp lại mảng <code>A</code> sao cho số âm và số dương <strong>xen kẽ nhau</strong> (bắt đầu bằng số âm), giữ nguyên thứ tự tương đối trong từng dấu. Khi một bên hết thì in tiếp phần còn lại của bên kia.',
    input: 'Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên khác 0.',
    output: 'Mảng sau khi xếp xen kẽ.',
    constraints: '<code>1 ≤ n ≤ 1000</code>, <code>-1000 ≤ A<sub>i</sub> ≤ 1000</code>, <code>A<sub>i</sub> ≠ 0</code>',
    samples: [{ input: '6\n1 5 -3 6 2 -5', output: '-3 1 -5 5 6 2' }],
    hint: '<p>Tách riêng thành 2 vector <code>neg</code> và <code>pos</code>, rồi dùng chỉ số <code>i</code> in lần lượt <code>neg[i]</code> (nếu còn) rồi <code>pos[i]</code> (nếu còn).</p>',
    explanation: '<p>Cho <code>i</code> chạy từ <code>0</code> tới <code>max(neg.size(), pos.size()) - 1</code>: ở mỗi bước, nếu <code>i &lt; neg.size()</code> thì in <code>neg[i]</code>, sau đó nếu <code>i &lt; pos.size()</code> thì in <code>pos[i]</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> neg, pos;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        if (x < 0) neg.push_back(x);
        else pos.push_back(x);
    }
    int m = max(neg.size(), pos.size());
    for (int i = 0; i < m; i++) {
        if (i < (int)neg.size()) cout << neg[i] << ' ';
        if (i < (int)pos.size()) cout << pos[i] << ' ';
    }
    cout << '\\n';
    return 0;
}`
  },

  '409': {
    viTitle: 'Đếm phần tử nổi trội (lớn hơn mọi phần tử bên phải)',
    difficulty: 'Dễ',
    complexity: 'O(n)',
    tags: ['Mảng', 'Duyệt ngược'],
    summary: 'Một phần tử được gọi là <em>nổi trội</em> nếu nó <strong>lớn hơn hẳn</strong> tất cả các phần tử đứng bên phải nó. Lưu ý: phần tử cuối cùng không được tính là nổi trội.',
    input: 'Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên <code>A<sub>i</sub></code>.',
    output: 'Số lượng phần tử nổi trội.',
    constraints: '<code>1 ≤ n ≤ 100</code>, <code>1 ≤ A<sub>i</sub> ≤ 100</code>',
    samples: [{ input: '5\n4 3 2 5 1', output: '1', note: 'Chỉ có số 5 (lớn hơn 1). Số 1 là phần tử cuối nên không tính.' }],
    hint: '<p>Duyệt mảng <strong>từ phải sang trái</strong> và giữ lại giá trị lớn nhất đã gặp <code>max_right</code>.</p>',
    explanation: '<p>Khởi tạo <code>max_right = a[n - 1]</code> (vì phần tử cuối không được tính). Duyệt <code>i</code> từ <code>n - 2</code> về <code>0</code>: nếu <code>a[i] &gt; max_right</code> thì tăng <code>cnt</code> và cập nhật <code>max_right = a[i]</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int cnt = 0;
    int max_right = a[n - 1];
    for (int i = n - 2; i >= 0; i--) {
        if (a[i] > max_right) {
            cnt++;
            max_right = a[i];
        }
    }
    cout << cnt << '\\n';
    return 0;
}`
  },

  '31': {
    viTitle: 'Tìm số lớn thứ hai trong mảng',
    difficulty: 'Dễ',
    complexity: 'O(n)',
    tags: ['Mảng', 'Sắp xếp'],
    summary: 'Cho mảng <code>A</code> gồm <code>n</code> số nguyên <strong>phân biệt</strong>. Tìm giá trị lớn thứ hai.',
    input: 'Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên đôi một khác nhau.',
    output: 'Giá trị lớn thứ hai.',
    constraints: '<code>2 ≤ n ≤ 10<sup>5</sup></code>, <code>|A<sub>i</sub>| ≤ 10<sup>5</sup></code>',
    samples: [{ input: '4\n4 3 2 1', output: '3' }],
    hint: '<p>Có thể <code>sort</code> mảng rồi lấy <code>a[n - 2]</code>, hoặc duyệt 1 lần giữ 2 biến <code>mx1, mx2</code>.</p>',
    explanation: '<p>Dùng <code>sort</code> rất nhanh và sạch với <code>n ≤ 10<sup>5</sup></code> (<code>O(n log n)</code>). Hoặc tối ưu hơn với 2 biến <code>mx1, mx2</code> chạy trong <code>O(n)</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.begin(), a.end());
    cout << a[n - 2] << '\\n';
    return 0;
}`
  },

  '27': {
    viTitle: 'Tích lớn nhất của 2 phần tử',
    difficulty: 'Dễ',
    complexity: 'O(n log n)',
    tags: ['Mảng', 'Sắp xếp', 'Số âm'],
    summary: 'Tìm giá trị lớn nhất của <code>a<sub>i</sub> × a<sub>j</sub></code> với <code>i &lt; j</code>.',
    input: 'Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên <code>A<sub>i</sub></code>.',
    output: 'Tích lớn nhất có thể.',
    constraints: '<code>2 ≤ n ≤ 1000</code>, <code>|A<sub>i</sub>| ≤ 1000</code>',
    samples: [{ input: '4\n-2 -10 3 4', output: '20', note: '(-2) × (-10) = 20 lớn hơn 3 × 4 = 12!' }],
    hint: '<p>Đừng quên tích của <strong>hai số âm nhỏ nhất</strong> cũng là số dương rất lớn!</p>',
    explanation: '<p>Sau khi <code>sort(a.begin(), a.end())</code>, tích lớn nhất chắc chắn chỉ có thể là <code>a[0] * a[1]</code> hoặc <code>a[n - 1] * a[n - 2]</code>.</p>',
    pitfall: 'Chỉ lấy tích 2 số lớn nhất sẽ sai ngay ở ví dụ mẫu <code>-2 -10 3 4</code>!',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.begin(), a.end());
    cout << max(a[0] * a[1], a[n - 1] * a[n - 2]) << '\\n';
    return 0;
}`
  },

  '408': {
    viTitle: 'Xoay trái mảng k bước',
    difficulty: 'Dễ',
    complexity: 'O(n)',
    tags: ['Mảng', 'Modulo'],
    summary: 'Thực hiện xoay trái mảng <code>A</code> đúng <code>k</code> lần (mỗi lần đưa phần tử đầu tiên ra cuối mảng) rồi in mảng kết quả.',
    input: 'Dòng 1: <code>n, k</code>. Dòng 2: <code>n</code> số nguyên.',
    output: 'Mảng sau khi xoay trái <code>k</code> lần.',
    constraints: '<code>1 ≤ k ≤ n ≤ 100</code>, <code>1 ≤ A<sub>i</sub> ≤ 100</code>',
    samples: [{ input: '5 2\n1 2 3 4 5', output: '3 4 5 1 2' }],
    hint: '<p>Sau khi xoay trái <code>k</code> bước, phần tử đứng ở đầu sẽ là <code>a[k % n]</code>.</p>',
    explanation: '<p>Chỉ cần in <code>a[(i + k) % n]</code> với <code>i</code> chạy từ <code>0</code> đến <code>n - 1</code> — không cần dịch mảng thật, chạy ngay trong <code>O(n)</code>!</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    k %= n;
    for (int i = 0; i < n; i++) {
        cout << a[(i + k) % n] << ' ';
    }
    cout << '\\n';
    return 0;
}`
  },

  '26': {
    viTitle: 'Kiểm tra mảng đối xứng (Palindrome)',
    difficulty: 'Dễ',
    complexity: 'O(n)',
    tags: ['Mảng', 'Hai con trỏ'],
    summary: 'Kiểm tra xem mảng <code>A</code> có đối xứng qua tâm (đọc xuôi và đọc ngược giống hệt nhau) hay không.',
    input: 'Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên.',
    output: '<code>YES</code> nếu đối xứng, ngược lại <code>NO</code>.',
    constraints: '<code>1 ≤ n ≤ 1000</code>, <code>|A<sub>i</sub>| ≤ 1000</code>',
    samples: [{ input: '4\n1 2 2 1', output: 'YES' }],
    hint: '<p>So sánh từng cặp đối xứng <code>a[i]</code> và <code>a[n - 1 - i]</code> với <code>i &lt; n / 2</code>.</p>',
    explanation: '<p>Chỉ cần gặp 1 cặp khác nhau thì in <code>NO</code> và kết thúc ngay. Nếu tất cả đều bằng nhau thì in <code>YES</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int i = 0; i < n / 2; i++) {
        if (a[i] != a[n - 1 - i]) {
            cout << "NO\\n";
            return 0;
        }
    }
    cout << "YES\\n";
    return 0;
}`
  },

  '422': {
    viTitle: 'Khoảng cách ngắn nhất trên vòng tròn',
    difficulty: 'Dễ',
    complexity: 'O(n)',
    tags: ['Mảng', 'Vòng tròn'],
    summary: 'Có <code>n</code> điểm xếp trên vòng tròn, <code>A<sub>i</sub></code> là khoảng cách từ điểm <code>i</code> đến <code>i+1</code> (và <code>A<sub>n</sub></code> từ <code>n</code> đến <code>1</code>). Tìm khoảng cách ngắn nhất giữa hai điểm <code>x</code> và <code>y</code>.',
    input: 'Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên <code>A<sub>i</sub></code>. Dòng 3: <code>x, y</code>.',
    output: 'Khoảng cách ngắn nhất giữa <code>x</code> và <code>y</code>.',
    constraints: '<code>1 ≤ n ≤ 1000</code>, <code>1 ≤ A<sub>i</sub> ≤ 1000</code>, <code>1 ≤ x, y ≤ n</code>',
    samples: [{ input: '3\n1 2 2\n1 3', output: '2' }],
    hint: '<p>Đi trên vòng tròn chỉ có 2 hướng: đi xuôi từ <code>min(x,y)</code> đến <code>max(x,y)</code> có độ dài <code>d</code>, và đi ngược lại có độ dài <code>total - d</code>.</p>',
    explanation: '<p>Đảm bảo <code>x &lt;= y</code> (nếu <code>x &gt; y</code> thì <code>swap(x, y)</code>). Tính tổng chu vi <code>total</code> và độ dài cung <code>d = A[x] + A[x+1] + ... + A[y-1]</code>. Đáp án là <code>min(d, total - d)</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n + 1);
    long long total = 0;
    for (int i = 1; i <= n; i++) {
        cin >> a[i];
        total += a[i];
    }
    int x, y;
    cin >> x >> y;
    if (x > y) swap(x, y);
    long long d = 0;
    for (int i = x; i < y; i++) d += a[i];
    cout << min(d, total - d) << '\\n';
    return 0;
}`
  },

  '32': {
    viTitle: 'Chèn phần tử vào mảng',
    difficulty: 'Dễ',
    complexity: 'O(q × (n + q))',
    tags: ['vector', 'insert'],
    summary: 'Cho mảng <code>A</code> độ dài <code>n</code> và <code>q</code> truy vấn <code>i x</code> (đánh số từ 1): chèn giá trị <code>x</code> vào vị trí thứ <code>i</code> và in ra mảng sau mỗi truy vấn.',
    input: 'Dòng 1: <code>n, q</code>. Dòng 2: mảng <code>A</code>. <code>q</code> dòng tiếp: <code>i x</code>.',
    output: '<code>q</code> dòng, mỗi dòng là mảng <code>A</code> sau khi chèn.',
    constraints: '<code>1 ≤ n, q ≤ 100</code>, <code>|A<sub>i</sub>|, |x| ≤ 100</code>',
    samples: [{ input: '3 3\n1 2 3\n1 0\n5 5\n5 4', output: '0 1 2 3\n0 1 2 3 5\n0 1 2 3 4 5' }],
    hint: '<p>Dùng <code>vector::insert</code>: chèn vào vị trí 1-based <code>pos</code> chính là <code>a.insert(a.begin() + pos - 1, x);</code></p>',
    explanation: '<p>Hàm <code>insert</code> của <code>std::vector</code> tự động dịch các phần tử phía sau sang phải và tăng kích thước mảng.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    while (q--) {
        int pos, x;
        cin >> pos >> x;
        a.insert(a.begin() + (pos - 1), x);
        for (int v : a) cout << v << ' ';
        cout << '\\n';
    }
    return 0;
}`
  },

  '33': {
    viTitle: 'Dãy con liên tiếp dương dài nhất',
    difficulty: 'Dễ',
    complexity: 'O(n)',
    tags: ['Mảng', 'Đoạn liên tiếp'],
    summary: 'Tìm độ dài lớn nhất của đoạn con <strong>liên tiếp</strong> chỉ gồm các số dương (<code>a<sub>k</sub> &gt; 0</code>).',
    input: 'Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên.',
    output: 'Độ dài lớn nhất (in <code>0</code> nếu không có số dương nào).',
    constraints: '<code>1 ≤ n ≤ 1000</code>, <code>|A<sub>i</sub>| ≤ 1000</code>',
    samples: [{ input: '6\n-1 -2 3 4 2 -2', output: '3' }],
    hint: '<p>Giữ biến <code>cur</code> đếm độ dài chuỗi số dương hiện tại. Gặp số ≤ 0 thì reset <code>cur = 0</code>.</p>',
    explanation: '<p>Mỗi lần gặp <code>x &gt; 0</code>: tăng <code>cur++</code> và cập nhật <code>best = max(best, cur)</code>. Nếu <code>x &lt;= 0</code> thì gán <code>cur = 0</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    int cur = 0, best = 0;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        if (x > 0) {
            cur++;
            best = max(best, cur);
        } else {
            cur = 0;
        }
    }
    cout << best << '\\n';
    return 0;
}`
  },

  '34': {
    viTitle: 'Sắp xếp mảng tăng dần',
    difficulty: 'Dễ',
    complexity: 'O(n log n)',
    tags: ['Mảng', 'sort'],
    summary: 'In ra mảng <code>A</code> theo thứ tự tăng dần (không giảm).',
    input: 'Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên.',
    output: 'Các phần tử tăng dần, cách nhau 1 dấu cách.',
    constraints: '<code>1 ≤ n ≤ 1000</code>, <code>|A<sub>i</sub>| ≤ 1000</code>',
    samples: [{ input: '5\n-3 1 -5 9 4', output: '-5 -3 1 4 9' }],
    hint: '<p>Gọi <code>sort(a.begin(), a.end());</code> rồi in ra.</p>',
    explanation: '<p>Hàm <code>std::sort</code> trong C++ cài đặt IntroSort với độ phức tạp <code>O(n log n)</code> trong mọi trường hợp.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.begin(), a.end());
    for (int x : a) cout << x << ' ';
    cout << '\\n';
    return 0;
}`
  },

  '35': {
    viTitle: 'Kiểm tra hai mảng tương đồng',
    difficulty: 'Dễ',
    complexity: 'O(n log n)',
    tags: ['Mảng', 'sort'],
    summary: 'Cho 2 mảng <code>A</code> và <code>B</code> cùng độ dài <code>n</code>. Kiểm tra xem mọi giá trị có xuất hiện cùng số lần trong cả 2 mảng hay không.',
    input: 'Dòng 1: <code>n</code>. Dòng 2: mảng <code>A</code>. Dòng 3: mảng <code>B</code>.',
    output: '<code>YES</code> nếu tương đồng, ngược lại <code>NO</code>.',
    constraints: '<code>1 ≤ n ≤ 1000</code>, <code>|A<sub>i</sub>|, |B<sub>i</sub>| ≤ 1000</code>',
    samples: [{ input: '5\n3 4 5 5 1\n1 5 5 4 3', output: 'YES' }],
    hint: '<p><code>sort</code> cả hai mảng <code>A</code> và <code>B</code> rồi so sánh trực tiếp <code>a == b</code>!</p>',
    explanation: '<p>Hai mảng có cùng đa tập phần tử khi và chỉ khi sau khi sắp xếp tăng dần, chúng giống hệt nhau ở mọi vị trí.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n), b(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int i = 0; i < n; i++) cin >> b[i];
    sort(a.begin(), a.end());
    sort(b.begin(), b.end());
    cout << (a == b ? "YES\\n" : "NO\\n");
    return 0;
}`
  },

  '37': {
    viTitle: 'Loại bỏ phần tử trùng (mảng đã sắp xếp)',
    difficulty: 'Dễ',
    complexity: 'O(n)',
    tags: ['Mảng', 'Loại trùng'],
    summary: 'Cho mảng <code>A</code> <strong>đã sắp xếp không giảm</strong>. Xóa các phần tử trùng lặp và in mảng tăng dần.',
    input: 'Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên không giảm.',
    output: 'Các giá trị phân biệt theo thứ tự tăng dần.',
    constraints: '<code>1 ≤ n ≤ 10<sup>5</sup></code>, <code>|A<sub>i</sub>| ≤ 10<sup>9</sup></code>',
    samples: [{ input: '5\n-5 -3 4 4 9', output: '-5 -3 4 9' }],
    hint: '<p>Vì mảng đã sắp xếp, các phần tử giống nhau luôn đứng cạnh nhau! Chỉ cần in <code>a[i]</code> khi <code>i == 0 || a[i] != a[i - 1]</code>.</p>',
    explanation: '<p>Hoặc dùng cặp hàm chuẩn: <code>a.erase(unique(a.begin(), a.end()), a.end());</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    long long prev = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        if (i == 0 || x != prev) {
            cout << x << ' ';
            prev = x;
        }
    }
    cout << '\\n';
    return 0;
}`
  },

  '36': {
    viTitle: 'Loại bỏ phần tử trùng (mảng chưa sắp xếp)',
    difficulty: 'Dễ',
    complexity: 'O(n log n)',
    tags: ['Mảng', 'sort', 'unique'],
    summary: 'Cho mảng <code>A</code> chưa sắp xếp. Hãy xóa mọi phần tử trùng lặp và in ra theo thứ tự tăng dần.',
    input: 'Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên.',
    output: 'Các phần tử phân biệt theo thứ tự tăng dần.',
    constraints: '<code>1 ≤ n ≤ 1000</code>, <code>|A<sub>i</sub>| ≤ 1000</code>',
    samples: [{ input: '5\n-3 9 -5 9 4', output: '-5 -3 4 9' }],
    hint: '<p><code>sort</code> mảng trước, sau đó dùng đúng kỹ thuật của bài #37 (hoặc <code>unique</code>).</p>',
    explanation: '<p>Cặp lệnh <code>sort + erase(unique)</code> là combo kinh điển trong C++ thi đấu để lấy các phần tử duy nhất đã sắp xếp.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.begin(), a.end());
    a.erase(unique(a.begin(), a.end()), a.end());
    for (int x : a) cout << x << ' ';
    cout << '\\n';
    return 0;
}`
  },

  '28': {
    viTitle: 'Đếm giá trị xuất hiện nhiều hơn 2 lần',
    difficulty: 'Dễ',
    complexity: 'O(n log n)',
    tags: ['Mảng', 'Tần suất', 'map'],
    summary: 'Đếm xem có bao nhiêu giá trị phân biệt xuất hiện <strong>lớn hơn 2 lần</strong> (<code>count &gt; 2</code>) trong mảng <code>A</code>.',
    input: 'Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên.',
    output: 'Số lượng giá trị xuất hiện &gt; 2 lần.',
    constraints: '<code>1 ≤ n ≤ 10<sup>5</sup></code>, <code>|A<sub>i</sub>| ≤ 10<sup>5</sup></code>',
    samples: [{ input: '7\n-1 2 3 2 2 3 -1', output: '1', note: 'Chỉ có số 2 xuất hiện 3 lần.' }],
    hint: '<p>Chú ý <code>A<sub>i</sub></code> có thể âm! Dùng <code>map&lt;int, int&gt; cnt;</code> hoặc <code>sort</code> rồi đếm độ dài mỗi đoạn giống nhau.</p>',
    explanation: '<p>Dùng <code>sort</code> rồi duyệt các đoạn phần tử liên tiếp giống nhau (nhanh và ít bộ nhớ hơn <code>map</code>). Với mỗi đoạn độ dài <code>j - i</code>, nếu <code>j - i &gt; 2</code> thì tăng <code>ans</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.begin(), a.end());
    int ans = 0;
    for (int i = 0; i < n; ) {
        int j = i;
        while (j < n && a[j] == a[i]) j++;
        if (j - i > 2) ans++;
        i = j;
    }
    cout << ans << '\\n';
    return 0;
}`
  },

  '29': {
    viTitle: 'Giá trị xuất hiện nhiều nhất',
    difficulty: 'Dễ',
    complexity: 'O(n log n)',
    tags: ['Mảng', 'Tần suất', 'sort'],
    summary: 'Tìm giá trị xuất hiện nhiều lần nhất trong mảng <code>A</code>. Nếu hòa nhau, in ra <strong>giá trị lớn nhất</strong>.',
    input: 'Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên.',
    output: 'Giá trị xuất hiện nhiều nhất (lớn nhất nếu hòa).',
    constraints: '<code>1 ≤ n ≤ 10<sup>5</sup></code>, <code>|A<sub>i</sub>| ≤ 10<sup>5</sup></code>',
    samples: [{ input: '8\n-1 2 3 2 2 3 -1 -1', output: '2', note: 'Cả -1 và 2 đều xuất hiện 3 lần, chọn số lớn hơn là 2.' }],
    hint: '<p>Sau khi <code>sort</code> tăng dần, dùng dấu <code>&gt;=</code> khi cập nhật <code>bestFreq</code> để tự động ưu tiên số lớn hơn!</p>',
    explanation: '<p>Vì mảng đã sắp xếp tăng dần, mỗi giá trị sau luôn lớn hơn giá trị trước. Nhờ vậy điều kiện <code>if (freq &gt;= bestFreq)</code> sẽ tự động ghi đè bằng số lớn hơn khi tần suất bằng nhau.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.begin(), a.end());
    int bestFreq = 0, ans = a[0];
    for (int i = 0; i < n; ) {
        int j = i;
        while (j < n && a[j] == a[i]) j++;
        int freq = j - i;
        if (freq >= bestFreq) {
            bestFreq = freq;
            ans = a[i];
        }
        i = j;
    }
    cout << ans << '\\n';
    return 0;
}`
  },

  '430': {
    viTitle: 'Kiểm tra dãy Bitonic (tăng chặt rồi giảm chặt)',
    difficulty: 'Dễ',
    complexity: 'O(n)',
    tags: ['Mảng', 'Hai pha'],
    summary: 'Kiểm tra xem có tồn tại vị trí đỉnh <code>i</code> sao cho dãy <strong>tăng chặt</strong> từ đầu đến <code>i</code> rồi <strong>giảm chặt</strong> từ <code>i</code> đến cuối hay không.',
    input: 'Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên dương.',
    output: '<code>YES</code> nếu là dãy bitonic, ngược lại <code>NO</code>.',
    constraints: '<code>1 ≤ n ≤ 10<sup>5</sup></code>, <code>1 ≤ A<sub>i</sub> ≤ 10<sup>9</sup></code>',
    samples: [{ input: '4\n1 4 10 2', output: 'YES' }],
    hint: '<p>Dùng 1 con trỏ <code>i = 0</code>: đi lên khi <code>a[i] &lt; a[i+1]</code>, sau đó đi xuống khi <code>a[i] &gt; a[i+1]</code>. Dãy là bitonic khi đi đến đúng cuối mảng <code>i == n - 1</code>!</p>',
    explanation: '<p>Hai vòng <code>while</code> liên tiếp giải quyết gọn cả trường hợp chỉ tăng, chỉ giảm, hoặc vừa tăng vừa giảm; gặp hai phần tử bằng nhau hoặc tăng lại sẽ khiến <code>i</code> dừng trước <code>n - 1</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int i = 0;
    while (i + 1 < n && a[i] < a[i + 1]) i++;
    while (i + 1 < n && a[i] > a[i + 1]) i++;
    cout << (i == n - 1 ? "YES\\n" : "NO\\n");
    return 0;
}`
  },

  '528': {
    viTitle: 'Khôi phục mảng ban đầu sau các lần hoán đổi',
    difficulty: 'Dễ',
    complexity: 'O(n + q)',
    tags: ['Mảng', 'Hoán đổi', 'Tư duy ngược'],
    summary: 'Người ta thực hiện lần lượt <code>q</code> phép hoán đổi <code>(x, y)</code> (1-indexed) lên mảng ban đầu <code>A</code> để thu được mảng <code>B</code>. Cho <code>B</code> và danh sách <code>q</code> phép hoán đổi, hãy khôi phục <code>A</code>.',
    input: 'Dòng 1: <code>n, q</code>. Dòng 2: mảng <code>B</code>. <code>q</code> dòng tiếp: <code>x, y</code>.',
    output: 'Mảng ban đầu <code>A</code>.',
    constraints: '<code>1 ≤ n, q, B<sub>i</sub> ≤ 1000</code>',
    samples: [{ input: '5 4\n1 2 3 4 5\n1 2\n2 4\n3 1\n1 5', output: '4 3 5 2 1' }],
    hint: '<p>Hoán đổi là phép biến đổi tự nghịch đảo! Chỉ cần thực hiện lại <code>q</code> phép hoán đổi theo <strong>thứ tự ngược lại</strong> từ <code>q - 1</code> về <code>0</code>.</p>',
    explanation: '<p>Lưu toàn bộ <code>q</code> cặp <code>(x, y)</code> vào mảng, sau đó lặp ngược từ thao tác cuối về thao tác đầu và gọi <code>swap(b[x], b[y])</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, q;
    cin >> n >> q;
    vector<int> b(n + 1);
    for (int i = 1; i <= n; i++) cin >> b[i];
    vector<pair<int, int>> ops(q);
    for (int i = 0; i < q; i++) cin >> ops[i].first >> ops[i].second;
    for (int i = q - 1; i >= 0; i--) {
        swap(b[ops[i].first], b[ops[i].second]);
    }
    for (int i = 1; i <= n; i++) cout << b[i] << ' ';
    cout << '\\n';
    return 0;
}`
  }
};
