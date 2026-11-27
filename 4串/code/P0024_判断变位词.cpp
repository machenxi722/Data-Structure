/*
 * 题目：P0024 判断变位词
 * 来源：DS_TEST/in_class/9.3.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：草稿·未完成。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：判断两个字符串是否互为变位词。
 * 考察知识点：DS04-010 string 的赋值、连接及比较运算符
 * 思路：仅有函数接口和输入输出，尚无字符计数/比较逻辑。
 * 关键边界：需明确是否区分大小写、空格是否计入，以及字符集范围。
 * 复杂度：未实现，不给出复杂度。
 * 已知问题/待核对：isAnagram 的 bool 函数体为空，没有返回值。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
#include <string>
#include <vector>
#include <unordered_map>
using namespace std;

// 判断 s1 与 s2 是否互为变位词
// 归档检查：未完成：该函数没有判定逻辑或返回值。
bool isAnagram(const string &s1, const string &s2) {
    
}

int main() {
    string s1, s2;
    getline(cin, s1);
    getline(cin, s2);
    cout << (isAnagram(s1, s2) ? "true" : "false") << endl;
    return 0;
}