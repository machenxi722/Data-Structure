/*
 * 题目：P0023 判断子序列
 * 来源：DS_TEST/in_class/9.2.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·静态未见主要逻辑问题。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：判断 s1 是否为 s2 的子序列，允许不连续，输出 true/false。
 * 考察知识点：DS04-001 串、字符、长度、空串、子串、主串和串相等；DS04-010 string 的赋值、连接及比较运算符
 * 思路：双指针扫描 s2，匹配时推进 s1；全部匹配即成功。
 * 关键边界：空 s1 返回 true；子序列与要求连续的子串不同。
 * 复杂度：读取时间 O(|s1|+|s2|)，判定时间 O(|s2|)，判定辅助空间 O(1)。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
#include <string>
using namespace std;

// 判断 s1 是否为 s2 的子序列
bool isSubsequence(const string &s1, const string &s2) {
    int i=0;
    int j=0;
    while(i<s1.size()&&j<s2.size()){
        if(s1[i]==s2[j]){
            i++;
            j++;
        }else{
            j++;
        }
    }
    if(i==s1.size()){
        return true;
    }else{
        return false;
    }
    
}

int main() {
    string s1, s2;
    getline(cin, s1);
    getline(cin, s2);
    cout << (isSubsequence(s1, s2) ? "true" : "false") << endl;
    return 0;
}