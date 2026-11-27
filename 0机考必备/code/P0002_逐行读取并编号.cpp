/*
 * 题目：P0002 逐行读取并编号
 * 来源：DS_TEST/in_class/1.3.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·输入边界待核对。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：读取 n 行文本，按 1 起始的编号输出。
 * 考察知识点：DS00-002 读取含空格的整行：`getline`；DS00-003 混用 `>>` 与 `getline`：残留换行、`ignore` 的作用
 * 思路：读取行数后忽略一个字符，再用 getline 保留行内空格。
 * 关键边界：cin.ignore() 只丢弃一个字符；要求行数后紧接换行，若还有空格则首行会错位。
 * 复杂度：总字符数 L，时间 O(L+n)，存储 O(L+n)。
 * 可移植性：用到相关声明但未显式包含 <string>；不应依赖其他头文件间接引入。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
#include <vector>
using namespace std;
int main(){
    int n;
    cin>>n;
    vector<string> s;
    cin.ignore();//重要
    //cin >> n 后直接使用 getline(cin, t)会读取到残留的换行符。
    for(int i=0;i<n;i++){
        string t;
        getline(cin,t);
        s.push_back(t);
    }
    for(int i=0;i<n;i++){
        cout<<i+1<<": "<<s[i]<<endl;
    }
    return 0;
}