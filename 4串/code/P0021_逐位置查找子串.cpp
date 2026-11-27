/*
 * 题目：P0021 逐位置查找子串
 * 来源：DS_TEST/homework/4.2.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·空串与输入待核对。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：返回模式串首次出现的 0 起始下标，未找到返回 -1。
 * 考察知识点：DS04-013 substr、replace、erase、clear；DS04-015 目标串与模式串；DS04-016 BF 逐位置试配：匹配时同步推进，失配时主串起点后移、模式串归零
 * 思路：枚举主串起点，用 substr 与模式串逐次比较。
 * 关键边界：s 和 t 同时为空时返回 -1；若题面采用空模式在 0 处匹配的约定，此边界不正确。
 * 复杂度：主串长 n、模式长 m，扫描时间 O(nm)，substr 临时空间 O(m)；按值参数另占 O(n+m)。
 * 已知问题/待核对：依赖缺失的 in.txt；空模式的要求需对照原题。
 * 可移植性：用到相关声明但未显式包含 <cstdio>；不应依赖其他头文件间接引入。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
#include <string>
#include <sstream>
using namespace std;
class Solution {
public:
int strStr(string s, string t){
    int len=t.length();
    int i=0;
    int rr=-1;
    while(i<s.length()){
        if(t==s.substr(i,len)){
            rr=i;
            break;
        }
        i++;
    }
    return rr;
}
};
int main(){
    freopen("in.txt","r",stdin);
    string s;
    string t;
    getline(cin,s);
    getline(cin,t);
    Solution hh;
    cout<<hh.strStr(s,t);//Solution().strStr(s,t);调用类的对象！易错点！
    return 0;
}