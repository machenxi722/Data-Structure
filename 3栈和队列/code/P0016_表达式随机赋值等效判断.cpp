/*
 * 题目：P0016 表达式随机赋值等效判断
 * 来源：DS_TEST/lab/1.3.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：有局限·不能保证等价判定正确。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：把两个中缀表达式转后缀，在有限组变量赋值下比较结果。
 * 考察知识点：DS03-018 中缀转后缀：运算符栈、优先级、同级运算次序、左右括号和结束时清栈；DS03-019 多位整数解析与操作数分隔符，避免把连续数字当成多个操作数；DS03-020 后缀求值：操作数栈
 * 思路：按运算符优先级转后缀，栈求值；固定随机种子取 500 组 -9…9 的变量值。
 * 关键边界：当前是 long long 整数除法；默认合法二元表达式，不处理一元负号或不匹配括号；较大中间结果可能溢出。
 * 复杂度：忽略整数位数转换成本，表达式总长 L、采样次数 R=500：时间 O(RL)，单次辅助空间 O(L)。
 * 已知问题/待核对：有限赋值一致不等于恒等；任一表达式除零就整组跳过，可能忽略定义域差异。若题目要求严格等价，当前方法不足。另依赖缺失的 in.txt，并重定向输出到 out.txt。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
#include <cstdio>
#include <stack>
#include <queue>
#include <string>
#include <cctype>
#include <array>
#include <random>
using namespace std;

// 定义优先级
int priority(char op) {
    if (op == '+' || op == '-') return 1;
    if (op == '*' || op == '/') return 2;
    return 0;
}

// 定义计算
long long calcu(long long a, long long b, char op) {
    if (op == '+') return a + b;
    if (op == '-') return a - b;
    if (op == '*') return a * b;
    return a / b;
}

// 转换为后缀表达式并计算
// 返回false表示出现除零
bool result(const string& s, const array<int, 256>& value,
            long long& ans) {
    stack<char> opop;
    queue<string> res;

    for (int i = 0; i < (int)s.length(); i++) {
        char t = s[i];

        if (t == '+' || t == '-' || t == '*' || t == '/') {
            while (!opop.empty() && opop.top() != '(' &&
                   priority(opop.top()) >= priority(t)) {
                res.push(string(1, opop.top()));
                opop.pop();
            }
            opop.push(t);
        }
        else if (t == '(') {
            opop.push(t);
        }
        else if (t == ')') {
            while (!opop.empty() && opop.top() != '(') {
                res.push(string(1, opop.top()));
                opop.pop();
            }
            opop.pop();
        }
        else if (isdigit(t)) {
            string tt;
            while (i < (int)s.length() &&
                   isdigit(s[i])) {
                tt += s[i];
                i++;
            }
            i--;
            res.push(tt);
        }
        else {
            res.push(to_string(value[t]));
        }
    }

    while (!opop.empty()) {
        res.push(string(1, opop.top()));
        opop.pop();
    }

    stack<long long> num;

    while (!res.empty()) {
        string t = res.front();
        res.pop();

        if (t == "+" || t == "-" || t == "*" || t == "/") {
            // 归档检查：仅在合法二元后缀表达式下保证至少有两个操作数；没有检查栈大小。
            long long b = num.top();
            num.pop();
            long long a = num.top();
            num.pop();

            if (t == "/" && b == 0) {
                return false;
            }
            num.push(calcu(a, b, t[0]));
        }
        else {
            num.push(stoll(t));
        }
    }

    ans = num.top();
    return true;
}

// 判断是否等效
// 1表示等效，0表示不等效，-1表示除零错误
int dengxiao(const string& s, const string& t) {
    mt19937 rng(2026);
    uniform_int_distribution<int> dist(-9, 9);

    bool hasValid = false;

    for (int k = 0; k < 500; k++) {
        array<int, 256> value{};

        for (char c = 'a'; c <= 'z'; c++) {
            value[c] = dist(rng);
        }
        for (char c = 'A'; c <= 'Z'; c++) {
            value[c] = dist(rng);
        }
        long long a, b;
        // 归档检查：任一表达式除零就跳过该组，因此不会比较两式在该点的定义域差异。
        if (!result(s, value, a) ||
            !result(t, value, b)) {
            continue;
        }
        hasValid = true;

        if (a != b) {
            return 0;
        }
    }

    if (!hasValid) return -1;
    // 归档检查：这里只说明采样没有发现差异，并不是数学恒等的证明。
    return 1;
}

int main() {
    freopen("in.txt", "r", stdin);
    freopen("out.txt", "w", stdout);

    int n;
    cin >> n;

    while (n--) {
        string s, t;
        cin >> s >> t;

        int ans = dengxiao(s, t);

        if (ans == 1) {
            cout << "TRUE"<<endl;
        }
        else if (ans == 0) {
            cout << "FALSE"<<endl;
        }
        else {
            cout << "0 error"<<endl;
        }
    }

    return 0;
}
