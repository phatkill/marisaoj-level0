// Lời giải chi tiết toàn bộ 8 bài của Module 6: Other problems (Level 0)
window.MARISA_SOLUTIONS_M6 = {
  '17': {
    viTitle: 'Tổng các ước dương của n',
    difficulty: 'Dễ',
    complexity: 'O(√n)',
    tags: ['Số học', 'O(√n)', 'long long'],
    summary: 'Tính tổng tất cả các ước nguyên dương của số nguyên <code>n</code>.',
    input: 'Một số nguyên <code>n</code>.',
    output: 'Tổng các ước dương của <code>n</code>.',
    constraints: '<code>1 ≤ n ≤ 10<sup>12</sup></code>',
    samples: [{ input: '10', output: '18', note: '1 + 2 + 5 + 10 = 18.' }],
    hint: '<p>Duyệt <code>i</code> từ <code>1</code> đến <code>√n</code>. Nếu <code>n % i == 0</code>, cộng <code>i</code> và nếu <code>i != n / i</code> thì cộng thêm <code>n / i</code>.</p>',
    explanation: '<p>Vì <code>n ≤ 10<sup>12</sup></code>, không thể duyệt từ <code>1</code> đến <code>n</code> (sẽ TLE!). Duyệt tới <code>√n ≤ 10<sup>6</sup></code> chạy cực nhanh trong vài mili-giây.</p>',
    pitfall: 'Tránh cộng trùng <code>√n</code> khi <code>n</code> là số chính phương, và bắt buộc dùng <code>long long</code>!',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;
    cin >> n;
    long long sum = 0;
    for (long long i = 1; i * i <= n; i++) {
        if (n % i == 0) {
            sum += i;
            if (i != n / i) sum += n / i;
        }
    }
    cout << sum << '\\n';
    return 0;
}`
  },

  '51': {
    viTitle: 'Đếm số cặp phần tử bằng nhau',
    difficulty: 'Dễ',
    complexity: 'O(n)',
    tags: ['Mảng đếm', 'Tổ hợp'],
    summary: 'Cho mảng <code>A</code> độ dài <code>n</code>. Đếm số cặp chỉ số <code>(i, j)</code> với <code>i &lt; j</code> sao cho <code>A<sub>i</sub> = A<sub>j</sub></code>.',
    input: 'Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên dương <code>A<sub>i</sub></code>.',
    output: 'Số cặp bằng nhau (dùng <code>long long</code>).',
    constraints: '<code>1 ≤ n ≤ 10<sup>5</sup></code>, <code>1 ≤ A<sub>i</sub> ≤ 10<sup>5</sup></code>',
    samples: [{ input: '5\n1 2 2 1 1', output: '4', note: 'Số 1 xuất hiện 3 lần → 3 cặp; số 2 xuất hiện 2 lần → 1 cặp. Tổng = 4.' }],
    hint: '<p>Nếu giá trị <code>x</code> xuất hiện <code>c</code> lần, nó tạo ra <code>c * (c - 1) / 2</code> cặp bằng nhau!</p>',
    explanation: '<p>Thay vì 2 vòng lặp <code>O(n²)</code> bị TLE, ta dùng mảng đếm tần suất <code>cnt[x]</code>. Mỗi khi đọc số <code>x</code>, nó ghép cặp được với tất cả <code>cnt[x]</code> số <code>x</code> đã xuất hiện trước đó → <code>ans += cnt[x]; cnt[x]++;</code>.</p>',
    pitfall: 'Đáp án tối đa là <code>n*(n-1)/2 ≈ 5×10<sup>9</sup></code>, vượt quá <code>int</code> — bắt buộc dùng <code>long long</code>!',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> cnt(100005, 0);
    long long ans = 0;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        ans += cnt[x];
        cnt[x]++;
    }
    cout << ans << '\\n';
    return 0;
}`
  },

  '52': {
    viTitle: 'Tìm ƯCLN (GCD) và BCNN (LCM)',
    difficulty: 'Dễ',
    complexity: 'O(log(min(a, b)))',
    tags: ['GCD / LCM', 'long long'],
    summary: 'Cho hai số nguyên dương <code>a, b</code>. Tính ước chung lớn nhất và bội chung nhỏ nhất của chúng.',
    input: 'Một dòng chứa hai số nguyên <code>a, b</code>.',
    output: 'In <code>GCD LCM</code> cách nhau 1 dấu cách.',
    constraints: '<code>1 ≤ a, b ≤ 10<sup>9</sup></code>',
    samples: [{ input: '4 6', output: '2 12' }],
    hint: '<p>Tính <code>g = gcd(a, b)</code> rồi tính <code>l = (a / g) * b</code> (chia trước, nhân sau để không tràn số!).</p>',
    explanation: '<p><code>LCM</code> có thể lên tới <code>10<sup>18</sup></code>. Việc chia <code>a / g</code> trước khi nhân với <code>b</code> giúp tránh tràn số trung gian.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    long long a, b;
    cin >> a >> b;
    long long g = gcd(a, b);
    long long l = (a / g) * b;
    cout << g << ' ' << l << '\\n';
    return 0;
}`
  },

  '428': {
    viTitle: 'Đếm cặp có tổng chia hết cho 3',
    difficulty: 'Dễ',
    complexity: 'O(n)',
    tags: ['Modulo', 'Đếm cặp'],
    summary: 'Cho mảng <code>A</code> gồm <code>n</code> số nguyên dương. Đếm số cặp chỉ số <code>i &lt; j</code> sao cho <code>A<sub>i</sub> + A<sub>j</sub></code> chia hết cho <code>3</code>.',
    input: 'Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên dương.',
    output: 'Số lượng cặp thỏa mãn (kiểu <code>long long</code>).',
    constraints: '<code>1 ≤ n ≤ 10<sup>5</sup></code>, <code>1 ≤ A<sub>i</sub> ≤ 10<sup>9</sup></code>',
    samples: [{ input: '3\n1 2 3', output: '1', note: 'Chỉ có cặp (1, 2) có tổng bằng 3.' }],
    hint: '<p>Chỉ quan tâm số dư khi chia cho 3: <code>c0, c1, c2</code>. Hai số có tổng chia hết cho 3 khi cả hai dư 0, hoặc một số dư 1 và một số dư 2!</p>',
    explanation: '<p>Đếm số lượng phần tử theo từng số dư <code>0, 1, 2</code>. Khi đó đáp án là:</p><p><code>ans = c0 * (c0 - 1) / 2 + c1 * c2</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    long long c[3] = {0, 0, 0};
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        c[x % 3]++;
    }
    long long ans = c[0] * (c[0] - 1) / 2 + c[1] * c[2];
    cout << ans << '\\n';
    return 0;
}`
  },

  '693': {
    viTitle: 'Truy vấn sự tồn tại của xâu (n, q ≤ 10⁶)',
    difficulty: 'Trung bình',
    complexity: 'O(n + q)',
    tags: ['Mã hóa cơ số 27', 'Tối ưu tốc độ'],
    summary: 'Cho <code>n</code> xâu ban đầu (chữ thường, độ dài ≤ 5) và <code>q</code> truy vấn. Với mỗi xâu truy vấn, in <code>YES</code> nếu nó có mặt trong tập ban đầu, ngược lại <code>NO</code>.',
    input: 'Dòng 1: <code>n</code>. <code>n</code> dòng tiếp: xâu ban đầu. Tiếp theo là <code>q</code> và <code>q</code> xâu truy vấn.',
    output: '<code>q</code> dòng, mỗi dòng <code>YES</code> hoặc <code>NO</code>.',
    constraints: '<code>1 ≤ n, q ≤ 10<sup>6</sup></code>, xâu chỉ gồm chữ thường, xâu ban đầu dài ≤ 5.',
    samples: [{ input: '2\nmaris\nreimu\n4\nmaris\nrei\nreimu\nmio', output: 'YES\nNO\nYES\nNO' }],
    hint: '<p>Vì xâu ban đầu chỉ dài ≤ 5 và chỉ gồm <code>\'a\'..\'z\'</code>, ta có thể mã hóa mỗi xâu thành một số nguyên duy nhất theo <strong>hệ cơ số 27</strong> (<code>0</code> = rỗng, <code>1..26</code> = <code>a..z</code>)!</p>',
    explanation: '<p>Giá trị lớn nhất của hệ cơ số 27 với độ dài 5 là <code>27<sup>5</sup> - 1 = 14,348,906</code>. Ta chỉ cần một mảng bit <code>vector&lt;bool&gt; seen(14348907, false)</code> (~1.8 MB RAM!) để đánh dấu và tra cứu trong <code>O(1)</code> — nhanh gấp nhiều lần <code>unordered_set&lt;string&gt;</code>!</p>',
    pitfall: 'Nhớ kiểm tra trường hợp xâu truy vấn có độ dài &gt; 5 → chắc chắn in <code>NO</code> ngay!',
    code: `#include <bits/stdc++.h>
using namespace std;

const int MAX_CODE = 14348907; // 27^5

int encode(const string &s) {
    if (s.size() > 5) return -1;
    int code = 0;
    for (char c : s) {
        code = code * 27 + (c - 'a' + 1);
    }
    return code;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    vector<bool> seen(MAX_CODE, false);
    int n;
    cin >> n;
    string s;
    for (int i = 0; i < n; i++) {
        cin >> s;
        int id = encode(s);
        if (id >= 0) seen[id] = true;
    }

    int q;
    cin >> q;
    while (q--) {
        cin >> s;
        int id = encode(s);
        if (id >= 0 && seen[id]) cout << "YES\\n";
        else cout << "NO\\n";
    }
    return 0;
}`
  },

  '75': {
    viTitle: 'Biểu diễn n thành tổng các số nguyên dương liên tiếp',
    difficulty: 'Trung bình',
    complexity: 'O(√n)',
    tags: ['Số học', 'Ước lẻ', 'O(√n)'],
    summary: 'Đếm số cách biểu diễn số nguyên dương <code>n</code> thành tổng của <strong>ít nhất 2</strong> số nguyên dương liên tiếp (VD: <code>12 = 3 + 4 + 5</code>).',
    input: 'Một dòng chứa số nguyên <code>n</code>.',
    output: 'Số lượng cách biểu diễn.',
    constraints: '<code>1 ≤ n ≤ 10<sup>12</sup></code>',
    samples: [{ input: '12', output: '1' }],
    hint: '<p><strong>Định lý cực đẹp:</strong> Số cách biểu diễn <code>n</code> thành tổng các số nguyên dương liên tiếp (tính cả cách 1 số là chính <code>n</code>) luôn bằng <strong>số lượng ước lẻ của <code>n</code></strong>!</p>',
    explanation: '<p>Bỏ hết các thừa số <code>2</code> của <code>n</code> bằng <code>while (n % 2 == 0) n /= 2;</code>. Số <code>n</code> còn lại là số lẻ, mọi ước của nó đều là ước lẻ của số ban đầu! Đếm số ước của nó trong <code>O(√n)</code> rồi trừ đi <code>1</code> (bỏ cách chỉ gồm 1 số).</p><p><em>Chứng minh nhanh:</em> Tổng <code>k</code> số bắt đầu từ <code>a</code> là <code>k(2a + k - 1) = 2n</code>. Trong hai thừa số <code>k</code> và <code>2a + k - 1</code> luôn có đúng 1 số lẻ và 1 số chẵn, nên mỗi ước lẻ <code>d</code> của <code>n</code> tương ứng 1-1 với đúng 1 cách biểu diễn!</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;
    cin >> n;
    while (n % 2 == 0) n /= 2;

    long long odd_div = 0;
    for (long long i = 1; i * i <= n; i++) {
        if (n % i == 0) {
            odd_div++;
            if (i != n / i) odd_div++;
        }
    }
    cout << odd_div - 1 << '\\n';
    return 0;
}`
  },

  '531': {
    viTitle: 'Tính ngày ra tù (cộng x ≤ 10¹⁵ ngày)',
    difficulty: 'Khó',
    complexity: 'O(1)',
    tags: ['Lịch Gregory', 'long long', 'Công thức O(1)'],
    summary: 'Một người vào tù ngày <code>d/m/y</code> với bản án <code>x</code> ngày. Tìm ngày ra tù (<code>d m y</code>).',
    input: 'Một dòng chứa 4 số nguyên <code>x, d, m, y</code>.',
    output: '3 số nguyên <code>d m y</code> cách nhau 1 dấu cách.',
    constraints: '<code>1 ≤ x ≤ 10<sup>15</sup></code>, <code>1 ≤ y ≤ 2023</code>',
    samples: [{ input: '5 27 1 2000', output: '1 2 2000' }],
    hint: '<p>Không thể cộng từng ngày vì <code>x</code> lên tới <code>10<sup>15</sup></code>! Hãy chuyển ngày <code>(y, m, d)</code> sang số thứ tự ngày kể từ mốc chuẩn (<code>days_from_civil</code>), cộng thêm <code>x</code>, rồi đổi ngược lại (<code>civil_from_days</code>)!</p>',
    explanation: '<p>Sử dụng công thức chuẩn nổi tiếng của <strong>Howard Hinnant</strong> cho lịch Gregory — chạy đúng <code>O(1)</code>, xử lý chuẩn xác mọi năm nhuận (chia hết cho 4 và không chia hết cho 100, hoặc chia hết cho 400) và an toàn hoàn toàn với <code>x ≤ 10<sup>15</sup></code> trong kiểu <code>long long</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

// Chuyển ngày (y, m, d) -> số ngày kể từ 1970-01-01 (Howard Hinnant)
long long days_from_civil(long long y, unsigned m, unsigned d) {
    y -= m <= 2;
    long long era = (y >= 0 ? y : y - 399) / 400;
    unsigned yoe = (unsigned)(y - era * 400);
    unsigned doy = (153 * (m + (m > 2 ? -3 : 9)) + 2) / 5 + d - 1;
    unsigned doe = yoe * 365 + yoe / 4 - yoe / 100 + doy;
    return era * 146097 + (long long)doe - 719468;
}

// Chuyển số ngày -> (y, m, d)
tuple<long long, unsigned, unsigned> civil_from_days(long long z) {
    z += 719468;
    long long era = (z >= 0 ? z : z - 146096) / 146097;
    unsigned doe = (unsigned)(z - era * 146097);
    unsigned yoe = (doe - doe / 1460 + doe / 36524 - doe / 146096) / 365;
    long long y = (long long)yoe + era * 400;
    unsigned doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
    unsigned mp = (5 * doy + 2) / 153;
    unsigned d = doy - (153 * mp + 2) / 5 + 1;
    unsigned m = mp + (mp < 10 ? 3 : -9);
    y += (m <= 2);
    return {y, m, d};
}

int main() {
    long long x, y;
    unsigned d, m;
    cin >> x >> d >> m >> y;
    long long target = days_from_civil(y, m, d) + x;
    auto [ny, nm, nd] = civil_from_days(target);
    cout << nd << ' ' << nm << ' ' << ny << '\\n';
    return 0;
}`
  },

  '753': {
    viTitle: 'Mô hình ngôn ngữ nhỏ (Markov Chain ký tự)',
    difficulty: 'Khó',
    complexity: 'O(|S| × n + m)',
    tags: ['String', 'Hash Map', 'Xác suất / Random'],
    summary: 'Xây dựng mô hình Markov cấp ký tự với cửa sổ ngữ cảnh độ dài <code>n</code> từ văn bản <code>S</code> (gồm <code>k</code> dòng, nối nhau bởi <code>\'\\n\'</code>). Bắt đầu từ chuỗi <code>T</code> (độ dài <code>n</code>), liên tục chọn ngẫu nhiên ký tự tiếp theo theo đúng tỉ lệ tần suất xuất hiện sau <code>n</code> ký tự cuối trong <code>S</code> cho đến khi đủ độ dài <code>m</code> hoặc không còn ký tự tiếp theo.',
    input: 'Dòng 1: <code>k</code>. <code>k</code> dòng tiếp: nội dung <code>S</code>. Dòng tiếp: <code>n, m</code>. Dòng cuối: chuỗi khởi đầu <code>T</code>.',
    output: 'In đúng chuỗi sinh ra (<strong>không in thừa dấu xuống dòng</strong> ở cuối).',
    constraints: '<code>|S| ≤ 10<sup>6</sup></code>, <code>2 ≤ n ≤ 10</code>, <code>1 ≤ m ≤ 1000</code>',
    samples: [{ input: '1\nababa\n2 10\nab', output: 'ababa', note: 'Trình chấm kiểm tra phân phối xác suất của chuỗi sinh ra.' }],
    hint: '<p>Dùng <code>unordered_map&lt;string, string&gt;</code> lưu tất cả các ký tự theo sau từng <code>n</code>-gram (hoặc mảng tần suất để tiết kiệm bộ nhớ hơn). Chọn ngẫu nhiên đều trong các ký tự đã lưu tự động cho đúng xác suất tỉ lệ với tần suất!</p>',
    explanation: '<p>Khi ta lưu danh sách tần suất <code>pair&lt;char, int&gt;</code> và tổng số lần xuất hiện <code>total</code>, việc chọn một số ngẫu nhiên <code>r ∈ [0, total - 1]</code> rồi trừ dần tần suất vừa nhanh vừa dùng rất ít bộ nhớ dù <code>|S| = 10<sup>6</sup></code>.</p>',
    pitfall: 'Đề yêu cầu rõ <strong>không in thừa <code>\'\\n\'</code></strong> ở cuối output, và phải giữ lại ký tự <code>\'\\n\'</code> giữa <code>k</code> dòng của văn bản <code>S</code>!',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int k;
    cin >> k;
    string dummy;
    getline(cin, dummy); // Bỏ ký tự xuống dòng sau k

    string S;
    for (int i = 0; i < k; i++) {
        string line;
        getline(cin, line);
        if (i > 0) S.push_back('\\n');
        S += line;
    }

    int n, m;
    cin >> n >> m;
    getline(cin, dummy);
    string T;
    getline(cin, T);

    // Đếm tần suất ký tự theo sau từng n-gram
    unordered_map<string, unordered_map<char, int>> freq;
    for (int i = 0; i + n < (int)S.size(); i++) {
        freq[S.substr(i, n)][S[i + n]]++;
    }

    mt19937 rng(chrono::steady_clock::now().time_since_epoch().count());
    string out = T;
    while ((int)out.size() < m) {
        string ctx = out.substr(out.size() - n, n);
        auto it = freq.find(ctx);
        if (it == freq.end() || it->second.empty()) break;

        long long total = 0;
        for (auto &[ch, cnt] : it->second) total += cnt;
        uniform_int_distribution<long long> dist(0, total - 1);
        long long r = dist(rng);

        char nextCh = 0;
        for (auto &[ch, cnt] : it->second) {
            if (r < cnt) {
                nextCh = ch;
                break;
            }
            r -= cnt;
        }
        out.push_back(nextCh);
    }

    cout << out; // Không in thừa '\\n'
    return 0;
}`
  }
};
