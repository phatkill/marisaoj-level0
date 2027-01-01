// Lời giải chi tiết toàn bộ 15 bài của Module 4: String
window.MARISA_SOLUTIONS_M4 = {
  '43': {
    viTitle: 'Độ dài xâu ký tự',
    difficulty: 'Dễ',
    complexity: 'O(|S|)',
    tags: ['String', 'getline'],
    summary: 'In ra độ dài của xâu <code>S</code> (có thể chứa khoảng trắng).',
    input: 'Một dòng chứa xâu <code>S</code>.',
    output: 'Độ dài của xâu <code>S</code>.',
    constraints: '<code>1 ≤ |S| ≤ 1000</code>',
    samples: [{ input: 'Kirisame Marisa', output: '15' }],
    hint: '<p>Dùng <code>getline(cin, s)</code> để đọc cả dấu cách, sau đó in <code>s.size()</code>.</p>',
    explanation: '<p>Không dùng <code>cin &gt;&gt; s</code> vì nó sẽ dừng lại ở dấu cách đầu tiên.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    cout << s.size() << '\\n';
    return 0;
}`
  },

  '44': {
    viTitle: 'Đếm số từ trong xâu',
    difficulty: 'Dễ',
    complexity: 'O(|S|)',
    tags: ['String', 'stringstream'],
    summary: 'Đếm số từ (các đoạn ký tự khác dấu cách) trong xâu <code>S</code>. Xâu có thể có nhiều dấu cách ở đầu, giữa và cuối.',
    input: 'Một dòng chứa xâu <code>S</code>.',
    output: 'Số lượng từ trong <code>S</code>.',
    constraints: '<code>1 ≤ |S| ≤ 1000</code>',
    samples: [{ input: '    Master      Spark', output: '2' }],
    hint: '<p>Dùng <code>stringstream ss(s)</code> rồi lặp <code>while (ss &gt;&gt; word) cnt++;</code> — nó tự bỏ qua mọi khoảng trắng thừa!</p>',
    explanation: '<p>Đây là cách chuẩn và sạch nhất để tách từ trong C++, không bao giờ sai vì dấu cách đầu/cuối hay nhiều dấu cách liên tiếp.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    stringstream ss(s);
    string word;
    int cnt = 0;
    while (ss >> word) cnt++;
    cout << cnt << '\\n';
    return 0;
}`
  },

  '410': {
    viTitle: 'Chuyển toàn bộ xâu sang chữ thường',
    difficulty: 'Dễ',
    complexity: 'O(|S|)',
    tags: ['String', 'tolower'],
    summary: 'Cho xâu <code>S</code> chứa ký tự và dấu cách. Chuyển tất cả chữ cái trong <code>S</code> thành chữ thường.',
    input: 'Một dòng chứa xâu <code>S</code>.',
    output: 'Xâu sau khi chuyển chữ thường (giữ nguyên dấu cách).',
    constraints: '<code>1 ≤ |S| ≤ 1000</code>',
    samples: [{ input: 'MaRisA', output: 'marisa' }],
    hint: '<p>Đọc bằng <code>getline(cin, s)</code>, duyệt từng ký tự <code>char &amp;c : s</code> và gán <code>c = char(tolower(c))</code>.</p>',
    explanation: '<p>Hàm <code>tolower</code> chỉ đổi chữ hoa <code>A–Z</code> thành <code>a–z</code> và giữ nguyên mọi ký tự khác (như dấu cách).</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    for (char &c : s) {
        c = char(tolower(c));
    }
    cout << s << '\\n';
    return 0;
}`
  },

  '411': {
    viTitle: 'Đếm số nguyên âm trong xâu',
    difficulty: 'Dễ',
    complexity: 'O(|S|)',
    tags: ['String', 'Đếm ký tự'],
    summary: 'Đếm số lượng nguyên âm (<code>u, e, o, a, i</code>, không phân biệt hoa/thường) xuất hiện trong xâu <code>S</code>.',
    input: 'Một dòng chứa xâu <code>S</code>.',
    output: 'Số lượng nguyên âm.',
    constraints: '<code>1 ≤ |S| ≤ 1000</code>',
    samples: [{ input: 'mArisA', output: '3' }],
    hint: '<p>Đưa từng ký tự về chữ thường bằng <code>tolower(c)</code> rồi kiểm tra xem có thuộc <code>"ueoai"</code> không.</p>',
    explanation: '<p>Dùng <code>string vowels = "ueoai";</code> và kiểm tra <code>vowels.find(char(tolower(c))) != string::npos</code> — gọn hơn nhiều so với 10 điều kiện <code>||</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    string vowels = "ueoai";
    int cnt = 0;
    for (char c : s) {
        if (vowels.find(char(tolower(c))) != string::npos) {
            cnt++;
        }
    }
    cout << cnt << '\\n';
    return 0;
}`
  },

  '414': {
    viTitle: 'Tổng các chữ số trong xâu',
    difficulty: 'Dễ',
    complexity: 'O(|S|)',
    tags: ['String', 'ASCII'],
    summary: 'Cho xâu <code>S</code> chỉ gồm các chữ số. Tính tổng tất cả các chữ số trong <code>S</code>.',
    input: 'Một dòng chứa xâu số <code>S</code>.',
    output: 'Tổng các chữ số.',
    constraints: '<code>1 ≤ |S| ≤ 1000</code>',
    samples: [{ input: '12345', output: '15' }],
    hint: '<p>Duyệt từng ký tự <code>c</code> và cộng <code>c - \'0\'</code> vào <code>sum</code>.</p>',
    explanation: '<p>Vì <code>|S|</code> lên tới 1000, không thể đọc bằng kiểu số nguyên — xử lý như xâu <code>string</code> là cách bắt buộc.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    long long sum = 0;
    for (char c : s) {
        sum += (c - '0');
    }
    cout << sum << '\\n';
    return 0;
}`
  },

  '45': {
    viTitle: 'Kiểm tra mật khẩu mạnh',
    difficulty: 'Dễ',
    complexity: 'O(|S|)',
    tags: ['String', 'Cờ boolean'],
    summary: 'Một mật khẩu <code>S</code> là mạnh nếu thỏa cả 4 điều kiện: độ dài ≥ 8, có ít nhất 1 chữ số, có ít nhất 1 chữ hoa và có ít nhất 1 chữ thường.',
    input: 'Một dòng chứa mật khẩu <code>S</code> (chỉ gồm chữ cái và chữ số).',
    output: '<code>STRONG</code> nếu mạnh, ngược lại <code>WEAK</code>.',
    constraints: '<code>1 ≤ |S| ≤ 1000</code>',
    samples: [{ input: 'Chiruno9', output: 'STRONG' }],
    hint: '<p>Dùng 3 biến cờ <code>hasDigit, hasUpper, hasLower</code> kết hợp kiểm tra <code>s.size() &gt;= 8</code>.</p>',
    explanation: '<p>Duyệt qua từng ký tự và bật cờ bằng <code>isdigit</code>, <code>isupper</code>, <code>islower</code>. Cuối cùng kiểm tra đủ cả 4 điều kiện.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    bool hasDigit = false, hasUpper = false, hasLower = false;
    for (char c : s) {
        if (isdigit(c)) hasDigit = true;
        else if (isupper(c)) hasUpper = true;
        else if (islower(c)) hasLower = true;
    }
    if (s.size() >= 8 && hasDigit && hasUpper && hasLower) {
        cout << "STRONG\\n";
    } else {
        cout << "WEAK\\n";
    }
    return 0;
}`
  },

  '50': {
    viTitle: 'Tần suất xuất hiện 26 chữ cái thường',
    difficulty: 'Dễ',
    complexity: 'O(|S|)',
    tags: ['String', 'Mảng đếm'],
    summary: 'Với mỗi chữ cái thường từ <code>\'a\'</code> đến <code>\'z\'</code>, đếm số lần nó xuất hiện trong xâu <code>S</code> (bỏ qua các ký tự khác).',
    input: 'Một dòng chứa xâu <code>S</code>.',
    output: '26 số nguyên cách nhau 1 dấu cách (lần lượt là số lần của <code>a..z</code>).',
    constraints: '<code>1 ≤ |S| ≤ 10<sup>5</sup></code>',
    samples: [{ input: 'abcda!', output: '2 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0' }],
    hint: '<p>Tạo mảng <code>int cnt[26] = {};</code>. Nếu <code>\'a\' &lt;= c &amp;&amp; c &lt;= \'z\'</code> thì <code>cnt[c - \'a\']++;</code>.</p>',
    explanation: '<p>Kỹ thuật ánh xạ ký tự sang chỉ số <code>c - \'a\'</code> (0..25) là nền tảng cho rất nhiều bài xử lý xâu ở Level 0 và Level 1.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    getline(cin, s);
    int cnt[26] = {};
    for (char c : s) {
        if (c >= 'a' && c <= 'z') {
            cnt[c - 'a']++;
        }
    }
    for (int i = 0; i < 26; i++) cout << cnt[i] << ' ';
    cout << '\\n';
    return 0;
}`
  },

  '46': {
    viTitle: 'Kiểm tra xâu đối xứng (Palindrome)',
    difficulty: 'Dễ',
    complexity: 'O(|S|)',
    tags: ['String', 'Hai con trỏ'],
    summary: 'Kiểm tra xem xâu <code>S</code> có phải xâu đối xứng hay không.',
    input: 'Một dòng chứa xâu <code>S</code>.',
    output: '<code>YES</code> nếu đối xứng, ngược lại <code>NO</code>.',
    constraints: '<code>1 ≤ |S| ≤ 1000</code>',
    samples: [{ input: 'abba', output: 'YES' }],
    hint: '<p>Tạo bản sao <code>t = s</code>, đảo ngược <code>reverse(t.begin(), t.end())</code> rồi so sánh <code>s == t</code>.</p>',
    explanation: '<p>Hoặc so sánh hai đầu <code>s[i]</code> và <code>s[n - 1 - i]</code> để không tốn bộ nhớ phụ.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    int l = 0, r = (int)s.size() - 1;
    while (l < r) {
        if (s[l] != s[r]) {
            cout << "NO\\n";
            return 0;
        }
        l++;
        r--;
    }
    cout << "YES\\n";
    return 0;
}`
  },

  '47': {
    viTitle: 'Đếm số xâu con đối xứng',
    difficulty: 'Trung bình',
    complexity: 'O(|S|²)',
    tags: ['String', 'Mở rộng từ tâm'],
    summary: 'Đếm số lượng xâu con liên tiếp là palindrome của xâu <code>S</code> (tính cả các vị trí xuất hiện khác nhau).',
    input: 'Một dòng chứa xâu <code>S</code> (chỉ chữ thường).',
    output: 'Số lượng xâu con đối xứng.',
    constraints: '<code>1 ≤ |S| ≤ 50</code>',
    samples: [{ input: 'mima', output: '5', note: 'Gồm: "m", "i", "m", "a", "mim".' }],
    hint: '<p>Với mỗi vị trí <code>i</code>, mở rộng hai biên ra từ tâm lẻ <code>(i, i)</code> và tâm chẵn <code>(i, i + 1)</code> chừng nào <code>s[l] == s[r]</code>.</p>',
    explanation: '<p>Kỹ thuật mở rộng từ tâm (Expand Around Center) chỉ chạy trong <code>O(|S|²)</code>, nhanh hơn cách duyệt mọi cặp <code>(l, r)</code> rồi kiểm tra lại trong <code>O(|S|³)</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    int n = s.size(), ans = 0;

    auto expand = [&](int l, int r) {
        while (l >= 0 && r < n && s[l] == s[r]) {
            ans++;
            l--;
            r++;
        }
    };

    for (int i = 0; i < n; i++) {
        expand(i, i);     // Tâm lẻ
        expand(i, i + 1); // Tâm chẵn
    }
    cout << ans << '\\n';
    return 0;
}`
  },

  '412': {
    viTitle: 'Mật mã Caesar',
    difficulty: 'Dễ',
    complexity: 'O(|S|)',
    tags: ['String', 'ASCII', 'Modulo'],
    summary: 'Mã hóa xâu <code>S</code> (chữ thường và dấu cách) bằng mật mã Caesar với độ dịch <code>k</code> (dịch vòng trong 26 chữ cái; dấu cách giữ nguyên).',
    input: 'Dòng 1: xâu <code>S</code>. Dòng 2: số nguyên <code>k</code>.',
    output: 'Xâu sau khi mã hóa.',
    constraints: '<code>1 ≤ |S| ≤ 1000</code>, <code>0 ≤ k ≤ 25</code>',
    samples: [{ input: 'marisa\n3', output: 'pdulvd' }],
    hint: '<p>Với mỗi chữ thường <code>c</code>: <code>c = char(\'a\' + (c - \'a\' + k) % 26);</code>.</p>',
    explanation: '<p>Trừ <code>\'a\'</code> để đưa về đoạn <code>0..25</code>, cộng <code>k</code> rồi lấy dư <code>% 26</code> để xoay vòng từ <code>\'z\'</code> về lại <code>\'a\'</code>, cuối cùng cộng <code>\'a\'</code> lại.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    int k;
    cin >> k;
    for (char &c : s) {
        if (c >= 'a' && c <= 'z') {
            c = char('a' + (c - 'a' + k) % 26);
        }
    }
    cout << s << '\\n';
    return 0;
}`
  },

  '48': {
    viTitle: 'Đếm số lần xuất hiện của xâu T trong S',
    difficulty: 'Dễ',
    complexity: 'O(|S| × |T|)',
    tags: ['String', 'substr'],
    summary: 'Đếm số lần xâu <code>T</code> xuất hiện liên tiếp trong xâu <code>S</code> (được phép chồng lấp).',
    input: 'Dòng 1: xâu <code>S</code>. Dòng 2: xâu <code>T</code>.',
    output: 'Số lần xuất hiện của <code>T</code> trong <code>S</code>.',
    constraints: '<code>1 ≤ |T| ≤ |S| ≤ 1000</code>',
    samples: [{ input: 'asasa\nasa', output: '2', note: 'Tại vị trí 0 và vị trí 2.' }],
    hint: '<p>Duyệt mọi vị trí bắt đầu <code>i</code> từ <code>0</code> đến <code>|S| - |T|</code> và kiểm tra <code>s.substr(i, t.size()) == t</code>.</p>',
    explanation: '<p>Mỗi lần so khớp xong ta vẫn tăng <code>i</code> lên 1 (không nhảy <code>i += |T|</code>) để đếm đủ các lần xuất hiện chồng lấp.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s, t;
    cin >> s >> t;
    int n = s.size(), m = t.size(), cnt = 0;
    for (int i = 0; i + m <= n; i++) {
        if (s.compare(i, m, t) == 0) cnt++;
    }
    cout << cnt << '\\n';
    return 0;
}`
  },

  '415': {
    viTitle: 'Xóa chữ cái rồi cộng các số trong xâu',
    difficulty: 'Trung bình',
    complexity: 'O(|S|)',
    tags: ['String', 'stringstream', 'long long'],
    summary: 'Cho xâu <code>S</code> gồm chữ cái, chữ số và khoảng trắng. Hãy <strong>xóa hết các chữ cái</strong> (các chữ số bị ngăn bởi chữ cái sẽ dính lại thành một số!), sau đó tính tổng các số thu được.',
    input: 'Một dòng chứa xâu <code>S</code>.',
    output: 'Tổng các số (đảm bảo ≤ <code>10<sup>18</sup></code>).',
    constraints: '<code>1 ≤ |S| ≤ 1000</code>',
    samples: [{ input: '  t1tt23 45 2e30    57 3qq3', output: '488', note: '123 + 45 + 230 + 57 + 33 = 488.' }],
    hint: '<p>Tạo xâu mới <code>cleaned</code> chỉ giữ lại ký tự số và dấu cách. Sau đó dùng <code>stringstream</code> cộng dồn các số <code>long long</code>!</p>',
    explanation: '<p>Đọc kỹ đề: chữ cái bị <strong>xóa đi</strong> chứ không phải thay bằng dấu cách! Nhờ vậy <code>t1tt23</code> trở thành <code>123</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    string cleaned;
    for (char c : s) {
        if (isdigit(c) || c == ' ') cleaned.push_back(c);
    }
    stringstream ss(cleaned);
    long long x, sum = 0;
    while (ss >> x) sum += x;
    cout << sum << '\\n';
    return 0;
}`
  },

  '413': {
    viTitle: 'Chuẩn hóa xâu họ tên / câu',
    difficulty: 'Dễ',
    complexity: 'O(|S|)',
    tags: ['String', 'stringstream'],
    summary: 'Chuẩn hóa xâu <code>S</code>: xóa dấu cách thừa ở đầu/cuối và giữa các từ (chỉ giữ 1 dấu cách giữa 2 từ), viết hoa chữ cái đầu mỗi từ và viết thường các chữ cái còn lại.',
    input: 'Một dòng chứa xâu <code>S</code> (chữ cái và dấu cách).',
    output: 'Xâu sau khi chuẩn hóa.',
    constraints: '<code>1 ≤ |S| ≤ 1000</code>',
    samples: [{ input: '   A qUick BRown fOX', output: 'A Quick Brown Fox' }],
    hint: '<p>Tách từng từ bằng <code>stringstream</code>, viết hoa <code>w[0]</code>, viết thường phần còn lại, rồi ghép lại bằng đúng 1 dấu cách.</p>',
    explanation: '<p>Dùng biến <code>bool first = true;</code> để không in dấu cách thừa trước từ đầu tiên hoặc sau từ cuối cùng.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    stringstream ss(s);
    string w;
    bool first = true;
    while (ss >> w) {
        if (!first) cout << ' ';
        first = false;
        w[0] = char(toupper(w[0]));
        for (int i = 1; i < (int)w.size(); i++) {
            w[i] = char(tolower(w[i]));
        }
        cout << w;
    }
    cout << '\\n';
    return 0;
}`
  },

  '403': {
    viTitle: 'Nén và giải nén xâu (Run-Length Encoding)',
    difficulty: 'Trung bình',
    complexity: 'O(|S|)',
    tags: ['String', 'RLE'],
    summary: 'Dòng 1: nén xâu theo định dạng <code>&lt;số lượng&gt;&lt;ký tự&gt;</code> (VD: <code>aabbbbccccc</code> → <code>2a4b5c</code>).<br/>Dòng 2: giải nén xâu đã nén (số lượng có thể có nhiều chữ số!).',
    input: 'Dòng 1: xâu cần nén. Dòng 2: xâu cần giải nén.',
    output: 'Dòng 1: xâu sau khi nén. Dòng 2: xâu sau khi giải nén.',
    constraints: 'Độ dài xâu gốc ≤ <code>10<sup>5</sup></code>, chỉ gồm chữ thường.',
    samples: [{ input: 'aabbbbccccc\n1a1b1c', output: '2a4b5c\nabc' }],
    hint: '<p>Khi giải nén, phải đọc trọn cụm chữ số bằng <code>while (isdigit(t[i])) { cnt = cnt * 10 + (t[i] - \'0\'); i++; }</code> để không sai khi số lượng ≥ 10!</p>',
    explanation: '<p>Phần nén dùng hai con trỏ <code>i, j</code> gom từng đoạn ký tự giống nhau. Phần giải nén đọc số nguyên <code>cnt</code> rồi dùng <code>string(cnt, t[i])</code> để in ra đúng <code>cnt</code> ký tự.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s, t;
    cin >> s >> t;

    // 1. Nén
    for (int i = 0; i < (int)s.size(); ) {
        int j = i;
        while (j < (int)s.size() && s[j] == s[i]) j++;
        cout << (j - i) << s[i];
        i = j;
    }
    cout << '\\n';

    // 2. Giải nén
    for (int i = 0; i < (int)t.size(); ) {
        int cnt = 0;
        while (i < (int)t.size() && isdigit(t[i])) {
            cnt = cnt * 10 + (t[i] - '0');
            i++;
        }
        if (i < (int)t.size()) {
            cout << string(cnt, t[i]);
            i++;
        }
    }
    cout << '\\n';
    return 0;
}`
  },

  '584': {
    viTitle: 'Tính giá trị biểu thức +, -, *',
    difficulty: 'Trung bình',
    complexity: 'O(|S|)',
    tags: ['String', 'Biểu thức', 'Ưu tiên toán tử'],
    summary: 'Tính giá trị biểu thức số học gồm các số nguyên không âm và các phép toán <code>+</code>, <code>-</code>, <code>*</code> (không có khoảng trắng), tuân theo đúng thứ tự ưu tiên <code>*</code> trước <code>+ / -</code>.',
    input: 'Một dòng chứa biểu thức.',
    output: 'Giá trị biểu thức (kiểu <code>long long</code>).',
    constraints: 'Độ dài ≤ 1000, không có dấu cách, kết quả vừa kiểu <code>long long</code>.',
    samples: [{ input: '1-2*3+4*5', output: '15', note: '1 - 6 + 20 = 15.' }],
    hint: '<p>Duy trì hai biến: <code>total</code> (tổng các hạng tử đã xong) và <code>curTerm</code> (tích hiện tại đang tính dở). Gặp <code>+</code> hoặc <code>-</code> thì đẩy <code>curTerm</code> vào <code>total</code>!</p>',
    explanation: '<p>Theo dõi dấu <code>lastOp</code> (ban đầu là <code>\'+\'</code>). Mỗi khi đọc xong một số <code>num</code>:</p><ul><li>Nếu <code>lastOp == \'+\'</code>: <code>total += curTerm; curTerm = num;</code></li><li>Nếu <code>lastOp == \'-\'</code>: <code>total += curTerm; curTerm = -num;</code></li><li>Nếu <code>lastOp == \'*\'</code>: <code>curTerm *= num;</code></li></ul><p>Kết thúc vòng lặp, đáp án là <code>total + curTerm</code>!</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    long long total = 0, curTerm = 0;
    char lastOp = '+';
    int n = s.size();

    for (int i = 0; i < n; ) {
        long long num = 0;
        while (i < n && isdigit(s[i])) {
            num = num * 10 + (s[i] - '0');
            i++;
        }
        if (lastOp == '+') {
            total += curTerm;
            curTerm = num;
        } else if (lastOp == '-') {
            total += curTerm;
            curTerm = -num;
        } else if (lastOp == '*') {
            curTerm *= num;
        }
        if (i < n) {
            lastOp = s[i];
            i++;
        }
    }
    cout << total + curTerm << '\\n';
    return 0;
}`
  }
};
