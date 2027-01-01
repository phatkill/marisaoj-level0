// Lời giải chi tiết toàn bộ 25 bài của Module 1: Input / Output and Condition
window.MARISA_SOLUTIONS_M1 = {
  '1': {
    viTitle: 'In dòng chào Hello Marisa!',
    difficulty: 'Dễ',
    complexity: 'O(1)',
    tags: ['Xuất dữ liệu'],
    summary: 'In ra màn hình đúng dòng chữ <code>Hello Marisa!</code>.',
    input: 'Không có dữ liệu đầu vào.',
    output: 'In đúng một dòng: <code>Hello Marisa!</code>',
    constraints: 'Giới hạn thời gian 1000 ms, bộ nhớ 256 MB.',
    samples: [{ input: '(trống)', output: 'Hello Marisa!' }],
    hint: '<p>Dùng câu lệnh <code>cout &lt;&lt; "..." &lt;&lt; \'\\n\';</code>. Kiểm tra kỹ từng chữ hoa, chữ thường, dấu cách và dấu chấm than.</p>',
    explanation: '<p>Đây là bài làm quen đầu tiên để kiểm tra môi trường biên dịch C++. Chỉ cần in chính xác chuỗi đề bài yêu cầu bằng <code>cout</code>.</p>',
    pitfall: 'Quên dấu chấm than <code>!</code> hoặc viết sai chữ hoa/thường sẽ bị Wrong Answer (WA).',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    cout << "Hello Marisa!" << '\\n';
    return 0;
}`
  },

  '2': {
    viTitle: 'Tổng hai số nguyên A + B',
    difficulty: 'Dễ',
    complexity: 'O(1)',
    tags: ['Nhập/Xuất', 'Số học'],
    summary: 'Cho hai số nguyên <code>A</code> và <code>B</code>. Hãy in ra tổng <code>A + B</code>.',
    input: 'Một dòng chứa hai số nguyên <code>A, B</code>.',
    output: 'Một số nguyên là tổng <code>A + B</code>.',
    constraints: '<code>1 ≤ A, B ≤ 1000</code>',
    samples: [{ input: '1 1', output: '2' }],
    hint: '<p>Khai báo 2 biến nguyên <code>a, b</code>, đọc bằng <code>cin &gt;&gt; a &gt;&gt; b;</code> rồi in <code>a + b</code>.</p>',
    explanation: '<p>Vì <code>A, B ≤ 1000</code> nên tổng tối đa là <code>2000</code>, kiểu <code>int</code> lưu dư sức.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << a + b << '\\n';
    return 0;
}`
  },

  '3': {
    viTitle: 'Phần nguyên của phép chia A / B',
    difficulty: 'Dễ',
    complexity: 'O(1)',
    tags: ['Nhập/Xuất', 'Phép chia nguyên'],
    summary: 'Cho hai số nguyên dương <code>A</code> và <code>B</code>. In ra phần nguyên của thương <code>A / B</code>.',
    input: 'Một dòng chứa hai số nguyên <code>A, B</code>.',
    output: 'Phần nguyên <code>⌊A / B⌋</code>.',
    constraints: '<code>1 ≤ A, B ≤ 1000</code>',
    samples: [{ input: '7 3', output: '2' }],
    hint: '<p>Trong C++, phép toán <code>/</code> giữa hai số nguyên dương sẽ tự động lấy phần nguyên (bỏ phần thập phân).</p>',
    explanation: '<p>Với <code>A, B &gt; 0</code>, toán tử chia nguyên <code>a / b</code> cho kết quả đúng bằng <code>⌊A / B⌋</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << a / b << '\\n';
    return 0;
}`
  },

  '8': {
    viTitle: 'Phép nhân lấy dư (a × b) mod c',
    difficulty: 'Dễ',
    complexity: 'O(1)',
    tags: ['Kiểu dữ liệu', 'Chống tràn số', 'Modulo'],
    summary: 'Cho 3 số nguyên <code>a, b, c</code>. Hãy tính giá trị <code>(a × b) % c</code>.',
    input: 'Một dòng gồm 3 số nguyên <code>a, b, c</code>.',
    output: 'Một số nguyên là kết quả <code>(a × b) % c</code>.',
    constraints: '<code>1 ≤ a, b, c ≤ 10<sup>9</sup></code>',
    samples: [{ input: '4 5 7', output: '6' }],
    hint: '<p>Tích tối đa là <code>10<sup>9</sup> × 10<sup>9</sup> = 10<sup>18</sup></code>, vượt quá kiểu <code>int</code> (~2×10<sup>9</sup>). Bạn cần kiểu dữ liệu nào?</p>',
    explanation: '<p>Dùng kiểu <code>long long</code> (lưu được tới ~9×10<sup>18</sup>) để nhân <code>a * b</code> an toàn rồi lấy dư cho <code>c</code>.</p>',
    pitfall: 'Khai báo <code>int a, b, c;</code> sẽ bị tràn số (overflow) và ra kết quả âm hoặc sai!',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    long long a, b, c;
    cin >> a >> b >> c;
    cout << (a * b) % c << '\\n';
    return 0;
}`
  },

  '396': {
    viTitle: 'Phân loại nấm theo độ độc',
    difficulty: 'Dễ',
    complexity: 'O(1)',
    tags: ['if / else', 'Số thực'],
    summary: 'Cho chỉ số độc tố <code>T</code> (1 chữ số thập phân) của một cây nấm. Phân loại: <code>T ≥ 9.0</code> → <code>VERY TOXIC</code>; <code>5.0 ≤ T ≤ 8.9</code> → <code>TOXIC</code>; <code>T &lt; 5.0</code> → <code>SAFE</code>.',
    input: 'Một dòng chứa số thực <code>T</code>.',
    output: 'In đúng một trong ba chuỗi in hoa: <code>VERY TOXIC</code>, <code>TOXIC</code>, hoặc <code>SAFE</code>.',
    constraints: '<code>0.0 ≤ T ≤ 10.0</code>',
    samples: [{ input: '5.0', output: 'TOXIC' }],
    hint: '<p>Kiểm tra từ ngưỡng cao nhất xuống thấp nhất bằng <code>if / else if / else</code>.</p>',
    explanation: '<p>Vì <code>9.0</code> và <code>5.0</code> đều được biểu diễn chính xác trong kiểu <code>double</code>, ta chỉ cần rẽ nhánh theo thứ tự: nếu <code>T &gt;= 9.0</code> thì rất độc, ngược lại nếu <code>T &gt;= 5.0</code> thì độc, còn lại là an toàn.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    double T;
    cin >> T;
    if (T >= 9.0) {
        cout << "VERY TOXIC\\n";
    } else if (T >= 5.0) {
        cout << "TOXIC\\n";
    } else {
        cout << "SAFE\\n";
    }
    return 0;
}`
  },

  '397': {
    viTitle: 'Phương trình bậc nhất nghiệm nguyên',
    difficulty: 'Dễ',
    complexity: 'O(1)',
    tags: ['if / else', 'Chia hết'],
    summary: 'Giải phương trình <code>a·x + b = 0</code> nhưng chỉ nhận <strong>nghiệm nguyên</strong> <code>x</code>.',
    input: 'Một dòng chứa hai số nguyên <code>a, b</code>.',
    output: 'In nghiệm nguyên <code>x</code> nếu tồn tại; nếu vô số nghiệm in <code>INFINITE SOLUTIONS</code>; nếu vô nghiệm (hoặc không có nghiệm nguyên) in <code>NO SOLUTION</code>.',
    constraints: '<code>-100 ≤ a, b ≤ 100</code>',
    samples: [{ input: '3 6', output: '-2' }],
    hint: '<p>Xét lần lượt: <code>a == 0</code> (chia 2 trường hợp <code>b == 0</code> và <code>b != 0</code>). Khi <code>a != 0</code>, nghiệm <code>-b / a</code> nguyên khi và chỉ khi <code>b % a == 0</code>.</p>',
    explanation: '<p>Cần xét đầy đủ 3 trường hợp để không bao giờ bị chia cho 0:</p><ul><li><code>a == 0 &amp;&amp; b == 0</code>: mọi số nguyên đều thỏa → <code>INFINITE SOLUTIONS</code>.</li><li><code>a == 0 &amp;&amp; b != 0</code> hoặc <code>b % a != 0</code>: → <code>NO SOLUTION</code>.</li><li>Ngược lại: in <code>-b / a</code>.</li></ul>',
    pitfall: 'Quên xét <code>a == 0</code> sẽ gây lỗi runtime (chia cho 0). Quên kiểm tra <code>b % a != 0</code> sẽ in nhầm thương nguyên khi nghiệm là phân số!',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    if (a == 0) {
        if (b == 0) cout << "INFINITE SOLUTIONS\\n";
        else cout << "NO SOLUTION\\n";
    } else if (b % a != 0) {
        cout << "NO SOLUTION\\n";
    } else {
        cout << -b / a << '\\n';
    }
    return 0;
}`
  },

  '420': {
    viTitle: 'So sánh tuổi hai người',
    difficulty: 'Dễ',
    complexity: 'O(1)',
    tags: ['if / else', 'So sánh bộ số'],
    summary: 'Cho ngày/tháng/năm sinh của người 1 là <code>(a, b, c)</code> và người 2 là <code>(x, y, z)</code> (không trùng ngày sinh). Hỏi ai lớn tuổi hơn?',
    input: 'Một dòng chứa 6 số nguyên <code>a, b, c, x, y, z</code>.',
    output: 'In <code>1</code> nếu người thứ nhất lớn tuổi hơn, <code>2</code> nếu người thứ hai lớn tuổi hơn.',
    constraints: 'Ngày tháng năm đều hợp lệ và khác nhau.',
    samples: [{ input: '7 10 1990 8 10 1990', output: '1' }],
    hint: '<p>Người sinh <strong>sớm hơn</strong> (năm nhỏ hơn; bằng năm thì tháng nhỏ hơn; bằng tháng thì ngày nhỏ hơn) là người <strong>lớn tuổi hơn</strong>.</p>',
    explanation: '<p>Trong C++, bạn có thể so sánh trực tiếp hai bộ 3 theo thứ tự ưu tiên <code>(năm, tháng, ngày)</code> bằng <code>make_tuple(c, b, a) &lt; make_tuple(z, y, x)</code> — rất gọn và khó sai!</p>',
    pitfall: 'Nhầm lẫn giữa "sinh sau" và "lớn tuổi hơn". Ai có năm sinh nhỏ hơn mới là người lớn tuổi hơn.',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int a, b, c, x, y, z;
    cin >> a >> b >> c >> x >> y >> z;
    if (make_tuple(c, b, a) < make_tuple(z, y, x)) {
        cout << 1 << '\\n';
    } else {
        cout << 2 << '\\n';
    }
    return 0;
}`
  },

  '421': {
    viTitle: 'Ghép hai hình chữ nhật',
    difficulty: 'Dễ',
    complexity: 'O(1)',
    tags: ['if / else', 'Hình học'],
    summary: 'Cho hai hình chữ nhật kích thước <code>a × b</code> và <code>c × d</code>. Kiểm tra xem có thể đặt cạnh nhau (được phép xoay 90°) để tạo thành một hình chữ nhật lớn hay không.',
    input: 'Một dòng chứa 4 số nguyên <code>a, b, c, d</code>.',
    output: '<code>YES</code> nếu ghép được, ngược lại <code>NO</code>.',
    constraints: '<code>1 ≤ a, b, c, d ≤ 1000</code>',
    samples: [{ input: '1 2 3 4', output: 'NO' }],
    hint: '<p>Hai hình chữ nhật ghép cạnh nhau tạo thành hình chữ nhật khi nào? Chỉ cần chúng có <strong>ít nhất một cạnh bằng nhau</strong>.</p>',
    explanation: '<p>Vì được phép xoay hình tự do, ta chỉ cần kiểm tra 4 cặp cạnh: <code>a == c || a == d || b == c || b == d</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int a, b, c, d;
    cin >> a >> b >> c >> d;
    if (a == c || a == d || b == c || b == d) {
        cout << "YES\\n";
    } else {
        cout << "NO\\n";
    }
    return 0;
}`
  },

  '15': {
    viTitle: 'Đọc và in chuỗi 3 lần',
    difficulty: 'Dễ',
    complexity: 'O(|S|)',
    tags: ['String', 'getline'],
    summary: 'Cho một chuỗi <code>S</code> (có thể chứa dấu cách). In ra chuỗi <code>S</code> đúng 3 lần, mỗi lần trên một dòng.',
    input: 'Một dòng chứa chuỗi <code>S</code>.',
    output: '3 dòng, mỗi dòng in đúng chuỗi <code>S</code>.',
    constraints: '<code>|S| ≤ 100</code>',
    samples: [{ input: 'Goodbye, Marisa!', output: 'Goodbye, Marisa!\nGoodbye, Marisa!\nGoodbye, Marisa!' }],
    hint: '<p>Không dùng <code>cin &gt;&gt; s</code> vì <code>cin &gt;&gt;</code> sẽ dừng khi gặp khoảng trắng. Hãy dùng <code>getline(cin, s)</code>.</p>',
    explanation: '<p>Dùng <code>getline(cin, s)</code> để đọc trọn cả dòng kể cả dấu cách và dấu câu, sau đó in ra 3 dòng.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    cout << s << '\\n' << s << '\\n' << s << '\\n';
    return 0;
}`
  },

  '4': {
    viTitle: 'Kiểm tra 3 cạnh tạo thành tam giác',
    difficulty: 'Dễ',
    complexity: 'O(1)',
    tags: ['if / else', 'Hình học'],
    summary: 'Cho 3 số nguyên <code>a, b, c</code> là độ dài 3 que. Kiểm tra xem chúng có ghép thành một tam giác (không suy biến) được không.',
    input: '3 số nguyên <code>a, b, c</code>.',
    output: '<code>YES</code> nếu tạo được tam giác, ngược lại <code>NO</code>.',
    constraints: '<code>1 ≤ a, b, c ≤ 1000</code>',
    samples: [{ input: '3 4 5', output: 'YES' }],
    hint: '<p>Nhớ bất đẳng thức tam giác: tổng độ dài 2 cạnh bất kỳ luôn phải <strong>lớn hơn hẳn</strong> cạnh còn lại.</p>',
    explanation: '<p>Kiểm tra đồng thời cả 3 điều kiện: <code>a + b &gt; c &amp;&amp; a + c &gt; b &amp;&amp; b + c &gt; a</code>.</p>',
    pitfall: 'Dùng dấu <code>&gt;=</code> thay vì <code>&gt;</code> sẽ sai với 3 cạnh thẳng hàng như <code>1, 2, 3</code>.',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    if (a + b > c && a + c > b && b + c > a) {
        cout << "YES\\n";
    } else {
        cout << "NO\\n";
    }
    return 0;
}`
  },

  '9': {
    viTitle: 'Chia số thực làm tròn 2 chữ số',
    difficulty: 'Dễ',
    complexity: 'O(1)',
    tags: ['Số thực', 'Định dạng output'],
    summary: 'Cho 2 số thực <code>a, b</code>. Hãy in kết quả <code>a / b</code> làm tròn đến 2 chữ số thập phân.',
    input: '2 số thực <code>a, b</code>.',
    output: 'Giá trị <code>a / b</code> với đúng 2 chữ số sau dấu thập phân.',
    constraints: '<code>1 ≤ a, b ≤ 1000</code>',
    samples: [{ input: '7.3 2.4', output: '3.04' }],
    hint: '<p>Dùng bộ điều khiển <code>fixed &lt;&lt; setprecision(2)</code>.</p>',
    explanation: '<p><code>fixed</code> giữ cố định dạng số thập phân thường (không dùng dạng khoa học <code>e+...</code>), còn <code>setprecision(2)</code> ấn định đúng 2 chữ số sau dấu chấm.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    double a, b;
    cin >> a >> b;
    cout << fixed << setprecision(2) << a / b << '\\n';
    return 0;
}`
  },

  '534': {
    viTitle: 'Chu vi và diện tích hình tròn',
    difficulty: 'Dễ',
    complexity: 'O(1)',
    tags: ['Số thực', 'Hình học'],
    summary: 'Cho bán kính <code>r</code>. Tính chu vi và diện tích hình tròn với <code>π = 3.14</code>.',
    input: 'Một dòng chứa số thực <code>r</code>.',
    output: 'In chu vi và diện tích cách nhau 1 dấu cách, làm tròn 3 chữ số thập phân.',
    constraints: '<code>1 ≤ r ≤ 1000</code>',
    samples: [{ input: '1.5', output: '9.420 7.065' }],
    hint: '<p>Chu vi = <code>2 * pi * r</code>, Diện tích = <code>pi * r * r</code> với <code>pi = 3.14</code>.</p>',
    explanation: '<p>Đề quy định rõ dùng <code>pi = 3.14</code> — không nên dùng <code>M_PI</code> hoặc <code>acos(-1)</code> vì sẽ lệch chữ số thập phân thứ 3.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    double r;
    cin >> r;
    const double PI = 3.14;
    double chu_vi = 2 * PI * r;
    double dien_tich = PI * r * r;
    cout << fixed << setprecision(3) << chu_vi << ' ' << dien_tich << '\\n';
    return 0;
}`
  },

  '535': {
    viTitle: 'Máy tính 4 phép tính cơ bản',
    difficulty: 'Dễ',
    complexity: 'O(1)',
    tags: ['if / else', 'char', 'Số thực'],
    summary: 'Cho biểu thức gồm số thực <code>a</code>, toán tử (<code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>) và số thực <code>b</code>. Tính giá trị biểu thức.',
    input: 'Một dòng chứa <code>a op b</code>.',
    output: 'Kết quả làm tròn 3 chữ số thập phân. Nếu phép tính không hợp lệ (VD: chia cho 0), in <code>ze</code>.',
    constraints: '<code>-1000 ≤ a, b ≤ 1000</code>',
    samples: [{ input: '4 * 5', output: '20.000' }],
    hint: '<p>Đọc thẳng bằng <code>cin &gt;&gt; a &gt;&gt; op &gt;&gt; b;</code> (<code>cin</code> tự bỏ qua dấu cách). Kiểm tra riêng <code>op == \'/\' &amp;&amp; b == 0</code> để in <code>ze</code>.</p>',
    explanation: '<p>Ta rẽ nhánh theo ký tự <code>op</code>. Riêng phép chia phải kiểm tra mẫu số <code>b == 0</code> trước khi chia. Nếu kết quả bằng 0 thì chuẩn hóa về <code>0.0</code> để tránh in <code>-0.000</code>.</p>',
    pitfall: 'Quên in đúng chuỗi chữ thường <code>ze</code> khi chia cho 0!',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    double a, b;
    char op;
    cin >> a >> op >> b;

    double res = 0;
    if (op == '+') res = a + b;
    else if (op == '-') res = a - b;
    else if (op == '*') res = a * b;
    else if (op == '/') {
        if (b == 0) {
            cout << "ze\\n";
            return 0;
        }
        res = a / b;
    } else {
        cout << "ze\\n";
        return 0;
    }

    if (res == 0) res = 0;
    cout << fixed << setprecision(3) << res << '\\n';
    return 0;
}`
  },

  '5': {
    viTitle: 'Số nhỏ nhất và lớn nhất trong 3 số',
    difficulty: 'Dễ',
    complexity: 'O(1)',
    tags: ['min / max'],
    summary: 'Cho 3 số nguyên <code>a, b, c</code>. In ra giá trị nhỏ nhất và lớn nhất.',
    input: '3 số nguyên <code>a, b, c</code>.',
    output: 'In <code>min max</code> cách nhau bởi dấu cách.',
    constraints: '<code>1 ≤ a, b, c ≤ 1000</code>',
    samples: [{ input: '4 3 4', output: '3 4' }],
    hint: '<p>Dùng hàm có sẵn <code>min({a, b, c})</code> và <code>max({a, b, c})</code> (có cặp ngoặc nhọn).</p>',
    explanation: '<p>C++ cho phép truyền danh sách <code>{a, b, c}</code> thẳng vào <code>std::min</code> và <code>std::max</code>, vừa ngắn gọn vừa không lo sai logic if/else.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    cout << min({a, b, c}) << ' ' << max({a, b, c}) << '\\n';
    return 0;
}`
  },

  '7': {
    viTitle: 'Tìm cạnh thứ 4 của hình chữ nhật',
    difficulty: 'Dễ',
    complexity: 'O(1)',
    tags: ['if / else', 'XOR'],
    summary: 'Cho độ dài 3 cạnh của một hình chữ nhật. Tìm độ dài cạnh thứ 4 còn lại.',
    input: '3 số nguyên <code>a, b, c</code> (đảm bảo hợp lệ).',
    output: 'Một số nguyên là độ dài cạnh thứ 4.',
    constraints: '<code>1 ≤ a, b, c ≤ 1000</code>',
    samples: [{ input: '4 3 4', output: '3' }],
    hint: '<p>Hình chữ nhật có 2 cặp cạnh bằng nhau. Trong 3 số cho trước, sẽ có 2 số giống nhau và 1 số lẻ ra — đó chính là đáp án.</p>',
    explanation: '<p>Cách dễ hiểu nhất là dùng <code>if/else</code>: nếu <code>a == b</code> thì cạnh còn lại là <code>c</code>; nếu <code>a == c</code> thì là <code>b</code>; ngược lại là <code>a</code>. (Mẹo nâng cao: <code>a ^ b ^ c</code> cũng cho đúng kết quả!)</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    if (a == b) cout << c << '\\n';
    else if (a == c) cout << b << '\\n';
    else cout << a << '\\n';
    return 0;
}`
  },

  '419': {
    viTitle: 'Hai đoạn thẳng có điểm chung không?',
    difficulty: 'Dễ',
    complexity: 'O(1)',
    tags: ['Đoạn thẳng', 'min / max'],
    summary: 'Cho hai đoạn đóng <code>[a, b]</code> và <code>[c, d]</code> trên trục số. Kiểm tra xem chúng có ít nhất 1 điểm chung hay không.',
    input: 'Một dòng chứa 4 số nguyên <code>a, b, c, d</code>.',
    output: '<code>YES</code> nếu giao nhau (kể cả chạm tại 1 điểm mút), ngược lại <code>NO</code>.',
    constraints: '<code>1 ≤ a ≤ b ≤ 1000</code>, <code>1 ≤ c ≤ d ≤ 1000</code>',
    samples: [{ input: '1 2 2 3', output: 'YES' }],
    hint: '<p>Phần giao của hai đoạn <code>[a, b]</code> và <code>[c, d]</code> là <code>[max(a, c), min(b, d)]</code>.</p>',
    explanation: '<p>Đoạn giao không rỗng khi và chỉ khi đầu trái ≤ đầu phải: <code>max(a, c) &lt;= min(b, d)</code>. Công thức này cực hay dùng trong các bài hình học và lịch biểu!</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int a, b, c, d;
    cin >> a >> b >> c >> d;
    if (max(a, c) <= min(b, d)) {
        cout << "YES\\n";
    } else {
        cout << "NO\\n";
    }
    return 0;
}`
  },

  '10': {
    viTitle: 'Khoảng cách Euclid giữa hai điểm',
    difficulty: 'Dễ',
    complexity: 'O(1)',
    tags: ['Hình học', 'cmath'],
    summary: 'Cho hai điểm <code>A(x1, y1)</code> và <code>B(x2, y2)</code>. Tính khoảng cách giữa hai điểm.',
    input: '4 số nguyên <code>x1, y1, x2, y2</code>.',
    output: 'Khoảng cách làm tròn 2 chữ số thập phân.',
    constraints: '<code>1 ≤ x1, y1, x2, y2 ≤ 1000</code>',
    samples: [{ input: '1 1 2 2', output: '1.41' }],
    hint: '<p>Công thức: <code>sqrt((x2 - x1)² + (y2 - y1)²)</code> hoặc dùng hàm <code>hypot(x2 - x1, y2 - y1)</code>.</p>',
    explanation: '<p>Hàm <code>hypot(dx, dy)</code> trong thư viện <code>&lt;cmath&gt;</code> tính trực tiếp căn bậc hai của tổng bình phương, vừa gọn vừa an toàn về độ chính xác.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    double x1, y1, x2, y2;
    cin >> x1 >> y1 >> x2 >> y2;
    double dist = hypot(x2 - x1, y2 - y1);
    cout << fixed << setprecision(2) << dist << '\\n';
    return 0;
}`
  },

  '6': {
    viTitle: 'Sắp xếp 3 số tăng dần',
    difficulty: 'Dễ',
    complexity: 'O(1)',
    tags: ['Sắp xếp', 'swap'],
    summary: 'Cho 3 số nguyên <code>a, b, c</code>. Hãy in chúng theo thứ tự không giảm (tăng dần).',
    input: '3 số nguyên <code>a, b, c</code>.',
    output: '3 số theo thứ tự tăng dần, cách nhau bởi dấu cách.',
    constraints: '<code>1 ≤ a, b, c ≤ 1000</code>',
    samples: [{ input: '8 3 9', output: '3 8 9' }],
    hint: '<p>So sánh và hoán đổi 3 cặp: <code>(a, b)</code>, <code>(a, c)</code>, <code>(b, c)</code> — hoặc bỏ vào mảng 3 phần tử rồi gọi <code>sort</code>.</p>',
    explanation: '<p>Chỉ cần 3 câu lệnh <code>if</code> kết hợp <code>swap</code>: sau 2 bước đầu <code>a</code> chắc chắn nhỏ nhất, bước 3 sắp đúng <code>b ≤ c</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    if (a > b) swap(a, b);
    if (a > c) swap(a, c);
    if (b > c) swap(b, c);
    cout << a << ' ' << b << ' ' << c << '\\n';
    return 0;
}`
  },

  '11': {
    viTitle: 'Kiểm tra số chính phương',
    difficulty: 'Trung bình',
    complexity: 'O(1)',
    tags: ['Số học', 'long long', 'Sai số số thực'],
    summary: 'Cho số nguyên dương <code>a</code>. Kiểm tra xem <code>a</code> có phải là số chính phương (bình phương của một số nguyên) hay không.',
    input: 'Một số nguyên <code>a</code>.',
    output: '<code>YES</code> nếu là số chính phương, ngược lại <code>NO</code>.',
    constraints: '<code>1 ≤ a ≤ 10<sup>18</sup></code>',
    samples: [{ input: '16', output: 'YES' }],
    hint: '<p>Với <code>a</code> lên đến <code>10<sup>18</sup></code>, hàm <code>sqrt(a)</code> của kiểu <code>double</code> có thể bị lệch ±1 do sai số dấu phẩy động! Hãy dùng <code>sqrtl</code> và chỉnh lại <code>r</code> bằng vòng lặp <code>while</code>.</p>',
    explanation: '<p>Sau khi ước lượng <code>long long r = sqrtl((long double)a);</code>, ta tinh chỉnh:</p><ul><li><code>while ((r + 1) * (r + 1) &lt;= a) r++;</code></li><li><code>while (r * r &gt; a) r--;</code></li></ul><p>Khi đó <code>r</code> chắc chắn là <code>⌊√a⌋</code> chính xác tuyệt đối 100%, rồi chỉ cần kiểm tra <code>r * r == a</code>.</p>',
    pitfall: 'Dùng <code>int</code> hoặc tin hoàn toàn vào <code>(long long)sqrt(a)</code> sẽ bị WA ở các test lớn gần <code>10<sup>18</sup></code>!',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    long long a;
    cin >> a;
    long long r = sqrtl((long double)a);
    while ((r + 1) * (r + 1) <= a) r++;
    while (r * r > a) r--;
    if (r * r == a) cout << "YES\\n";
    else cout << "NO\\n";
    return 0;
}`
  },

  '12': {
    viTitle: 'Đếm số chính phương từ 1 đến a',
    difficulty: 'Trung bình',
    complexity: 'O(1)',
    tags: ['Số học', 'long long', 'Sai số số thực'],
    summary: 'Cho số nguyên dương <code>a</code>. Đếm có bao nhiêu số chính phương dương ≤ <code>a</code>.',
    input: 'Một số nguyên <code>a</code>.',
    output: 'Số lượng số chính phương dương không vượt quá <code>a</code>.',
    constraints: '<code>1 ≤ a ≤ 10<sup>18</sup></code>',
    samples: [{ input: '26', output: '5' }],
    hint: '<p>Các số chính phương ≤ <code>a</code> là <code>1², 2², ..., k²</code> sao cho <code>k² ≤ a</code>. Vậy số lượng chính là <code>⌊√a⌋</code>.</p>',
    explanation: '<p>Giống bài #11, vì <code>a ≤ 10<sup>18</sup></code> nên ta tính căn bậc hai nguyên chính xác tuyệt đối bằng <code>sqrtl</code> kết hợp tinh chỉnh 2 vòng <code>while</code> nhỏ (chỉ chạy 0–2 bước).</p>',
    pitfall: 'Không được duyệt vòng lặp từ 1 đến √a (giới hạn thời gian chỉ 200 ms, và √10<sup>18</sup> = 10<sup>9</sup> sẽ TLE chắc chắn).',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    long long a;
    cin >> a;
    long long r = sqrtl((long double)a);
    while ((r + 1) * (r + 1) <= a) r++;
    while (r * r > a) r--;
    cout << r << '\\n';
    return 0;
}`
  },

  '13': {
    viTitle: 'Đổi chữ hoa thành thường và ngược lại',
    difficulty: 'Dễ',
    complexity: 'O(1)',
    tags: ['char', 'ASCII'],
    summary: 'Cho một chữ cái tiếng Anh <code>c</code>. Nếu là chữ hoa thì đổi sang chữ thường, nếu là chữ thường thì đổi sang chữ hoa.',
    input: 'Một ký tự <code>c</code> (thuộc <code>a–z</code> hoặc <code>A–Z</code>).',
    output: 'Ký tự sau khi đổi hoa/thường.',
    constraints: '<code>c</code> là một chữ cái tiếng Anh.',
    samples: [{ input: 'C', output: 'c' }],
    hint: '<p>Dùng <code>islower(c)</code> để kiểm tra và <code>toupper(c)</code> / <code>tolower(c)</code> để chuyển đổi.</p>',
    explanation: '<p>Cần ép kiểu về <code>char</code> khi in vì <code>toupper</code> và <code>tolower</code> trả về kiểu <code>int</code> (mã ASCII).</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    char c;
    cin >> c;
    if (islower(c)) c = char(toupper(c));
    else c = char(tolower(c));
    cout << c << '\\n';
    return 0;
}`
  },

  '14': {
    viTitle: 'Đếm số chữ cái nằm giữa hai chữ cái',
    difficulty: 'Dễ',
    complexity: 'O(1)',
    tags: ['char', 'ASCII'],
    summary: 'Cho 2 chữ cái <code>a, b</code> (có thể hoa hoặc thường). Đếm xem trong bảng chữ cái tiếng Anh có bao nhiêu chữ cái nằm <strong>chặt giữa</strong> <code>a</code> và <code>b</code> (không phân biệt hoa/thường).',
    input: 'Hai chữ cái <code>a, b</code>.',
    output: 'Số lượng chữ cái nằm giữa <code>a</code> và <code>b</code>.',
    constraints: '<code>a, b</code> là chữ cái tiếng Anh.',
    samples: [{ input: 'a E', output: '3', note: 'Giữa a và E có b, c, d (3 chữ).' }],
    hint: '<p>Đưa cả hai về chữ thường rồi tính vị trí <code>p1 = tolower(a) - \'a\'</code>, <code>p2 = tolower(b) - \'a\'</code>.</p>',
    explanation: '<p>Nếu 2 chữ trùng nhau (<code>p1 == p2</code>) thì đáp án là <code>0</code>. Ngược lại, số chữ cái nằm chặt giữa hai vị trí là <code>abs(p1 - p2) - 1</code>. Gộp gọn cả hai trường hợp bằng <code>max(0, abs(p1 - p2) - 1)</code>.</p>',
    pitfall: 'Quên trường hợp <code>a</code> và <code>b</code> cùng là 1 chữ cái (VD: <code>a A</code>), nếu không có <code>max(0, ...)</code> sẽ in <code>-1</code>.',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    char a, b;
    cin >> a >> b;
    int p1 = tolower(a) - 'a';
    int p2 = tolower(b) - 'a';
    cout << max(0, abs(p1 - p2) - 1) << '\\n';
    return 0;
}`
  },

  '416': {
    viTitle: 'Đổi giây sang giờ phút giây',
    difficulty: 'Dễ',
    complexity: 'O(1)',
    tags: ['long long', 'Chia nguyên & dư'],
    summary: 'Cho <code>d</code> giây. Hãy đổi sang giờ <code>h</code>, phút <code>m</code> và giây <code>s</code>.',
    input: 'Một dòng chứa số nguyên <code>d</code>.',
    output: 'In 3 số <code>h m s</code> cách nhau 1 dấu cách.',
    constraints: '<code>1 ≤ d ≤ 10<sup>18</sup></code>',
    samples: [{ input: '3929', output: '1 5 29' }],
    hint: '<p>1 giờ = 3600 giây, 1 phút = 60 giây. Chú ý giới hạn <code>d ≤ 10<sup>18</sup></code> nên bắt buộc dùng <code>long long</code>!</p>',
    explanation: '<p><code>h = d / 3600</code>; phần giây còn lại là <code>rem = d % 3600</code>; sau đó <code>m = rem / 60</code> và <code>s = rem % 60</code>.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    long long d;
    cin >> d;
    long long h = d / 3600;
    long long rem = d % 3600;
    long long m = rem / 60;
    long long s = rem % 60;
    cout << h << ' ' << m << ' ' << s << '\\n';
    return 0;
}`
  },

  '587': {
    viTitle: 'Tính tiền điện bậc thang',
    difficulty: 'Dễ',
    complexity: 'O(1)',
    tags: ['if / else', 'Tính lũy tiến'],
    summary: 'Cho số kWh điện tiêu thụ <code>x</code> và 4 mức giá bậc thang <code>a, b, c, d</code>:<br/>• 0–50 kWh đầu: giá <code>a</code><br/>• 51–100 kWh tiếp: giá <code>b</code><br/>• 101–150 kWh tiếp: giá <code>c</code><br/>• Từ 151 kWh trở đi: giá <code>d</code>',
    input: 'Một dòng chứa 5 số nguyên <code>x, a, b, c, d</code>.',
    output: 'Tổng số tiền điện phải trả.',
    constraints: '<code>1 ≤ x, a, b, c, d ≤ 1000</code>',
    samples: [{ input: '60 1 2 3 4', output: '70', note: '50 × 1 + 10 × 2 = 70.' }],
    hint: '<p>Tính lần lượt lượng điện rơi vào từng bậc: <code>min(x, 50)</code>, trừ đi rồi lấy <code>min(x, 50)</code> tiếp…</p>',
    explanation: '<p>Cách trừ dần theo từng bậc 50 kWh giúp code rất sạch, không bị rối công thức <code>if / else</code> lồng nhau.</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    long long x, a, b, c, d;
    cin >> x >> a >> b >> c >> d;

    long long cost = 0;
    long long t1 = min(x, 50LL);
    cost += t1 * a; x -= t1;

    long long t2 = min(x, 50LL);
    cost += t2 * b; x -= t2;

    long long t3 = min(x, 50LL);
    cost += t3 * c; x -= t3;

    cost += x * d;
    cout << cost << '\\n';
    return 0;
}`
  },

  '588': {
    viTitle: 'Đếm ngày ăn nấm (trừ cuối tuần)',
    difficulty: 'Trung bình',
    complexity: 'O(1)',
    tags: ['Modulo', 'Chu kỳ tuần'],
    summary: 'Marisa ăn 1 cây nấm vào mỗi ngày trong tuần từ Thứ 2 đến Thứ 6 (<code>x ∈ {2, 3, 4, 5, 6}</code>), nghỉ Thứ 7 (<code>7</code>) và Chủ nhật (<code>8</code>). Bắt đầu từ thứ <code>x</code>, hỏi trong <code>y</code> ngày liên tiếp (tính cả ngày bắt đầu) Marisa ăn bao nhiêu cây nấm?',
    input: 'Một dòng chứa 2 số nguyên <code>x, y</code>.',
    output: 'Số lượng nấm Marisa ăn được.',
    constraints: '<code>2 ≤ x ≤ 8</code> (8 là Chủ nhật), <code>1 ≤ y ≤ 10<sup>6</sup></code>',
    samples: [{ input: '6 5', output: '3', note: 'T6, T7, CN, T2, T3 → ăn vào T6, T2, T3 = 3 cây.' }],
    hint: '<p>Mỗi tuần trọn vẹn (7 ngày) luôn có đúng <strong>5 ngày</strong> ăn nấm. Bạn chỉ cần xử lý phần dư <code>y % 7</code> ngày còn lại!</p>',
    explanation: '<p>Đánh số lại các ngày trong tuần từ <code>0</code> (Thứ 2) đến <code>6</code> (Chủ nhật) bằng cách trừ 2: <code>cur = x - 2</code>. Khi đó ngày ăn nấm là các ngày <code>cur &lt; 5</code>.</p><ul><li>Số tuần trọn vẹn: <code>full = y / 7</code> → đóng góp <code>full * 5</code> cây nấm.</li><li>Phần dư: <code>rem = y % 7</code> → chạy tối đa 6 bước để đếm ngày có <code>(cur + i) % 7 &lt; 5</code>.</li></ul><p>Cách này chạy trong <code>O(1)</code> nên dù <code>y</code> lớn đến <code>10<sup>18</sup></code> vẫn AC ngay!</p>',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    long long x, y;
    cin >> x >> y;

    long long ans = (y / 7) * 5;
    int rem = y % 7;
    int start = x - 2; // 0: T2, ..., 4: T6, 5: T7, 6: CN

    for (int i = 0; i < rem; i++) {
        if ((start + i) % 7 < 5) {
            ans++;
        }
    }

    cout << ans << '\\n';
    return 0;
}`
  }
};
