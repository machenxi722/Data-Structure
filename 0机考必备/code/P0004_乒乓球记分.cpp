/*
 * 题目：P0004 乒乓球记分
 * 来源：DS_TEST/important_review/乒乓球记分.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·静态未见主要逻辑问题。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：按 W/L 记录分别输出 11 分制和 21 分制比分，E 结束。
 * 考察知识点：DS00-004 读到 EOF：以读取操作是否成功控制循环，避免只处理一次或没有退出条件；DS00-006 按题意输出空格、换行与多组结果
 * 思路：两次遍历记录；达到目标分且领先至少两分才结束一局。
 * 关键边界：恰好结束一局后仍输出下一局的 0:0；两套结果间有空行。要求输入为 W/L/E。
 * 复杂度：记录长度 n，时间 O(n)，字符串及值传递副本占 O(n)。
 * 可移植性：用到相关声明但未显式包含 <cstdlib>（abs）；不应依赖其他头文件间接引入。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
#include <string>
using namespace std;

void solve(string s, int k) {
    int a=0,b=0;
    for(int i=0;i<s.size();i++){
        if(s[i]=='W'){
            a++;
        }
        if(s[i]=='L'){
            b++;
        }
        if((a>=k||b>=k)&&(abs(a-b)>=2)){
            cout<<a<<":"<<b<<endl;
            a=0;
            b=0;
        }
    }
    cout<<a<<":"<<b<<endl;
}

int main() {
    string s;
    char c;

    while (cin >> c && c != 'E') {
        s += c;
    }

    solve(s, 11);
    cout << endl;
    solve(s, 21);

    return 0;
}