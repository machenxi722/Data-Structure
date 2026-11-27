/*
 * 题目：P0019 DNA互补串
 * 来源：DS_TEST/in_class/1.7.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·字符范围待核对。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：按 A↔T、G↔C 生成互补字符串。
 * 考察知识点：DS04-010 string 的赋值、连接及比较运算符；DS04-011 string 的 append、push_back、pop_back 和 insert，位置与迭代器形式
 * 思路：逐字符分支替换并追加到结果串。
 * 关键边界：输入应仅含大写 A/T/G/C；其他字符会被丢弃，需按题面确认。
 * 复杂度：时间 O(n)，结果空间 O(n)。
 * 可移植性：用到相关声明但未显式包含 <string>；不应依赖其他头文件间接引入。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
using namespace std;
int main(){
    string s;
    cin>>s;
    string r;
    for(int i=0;i<s.size();i++){
        if(s[i]=='A'){
            r+='T';
        }else if(s[i]=='T'){
            r+='A';
        }else if(s[i]=='G'){
            r+='C';
        }else if(s[i]=='C'){
            r+='G';
        }
    }
    cout<<r;
    return 0;
}