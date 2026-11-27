/*
 * 题目：P0022 前缀与后缀最长重合
 * 来源：DS_TEST/homework/4.3.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·题意与输入待核对。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：寻找 s 的前缀与 t 的后缀的最长相同部分，输出该串及长度；无重合输出 0。
 * 考察知识点：DS04-013 substr、replace、erase、clear
 * 思路：从短到长枚举长度，以最后一次匹配覆盖结果。
 * 关键边界：方向固定为 s 前缀和 t 后缀；缺少题面，不能确认是否要求另一方向；>> 不能读取空串。
 * 复杂度：k=min(|s|,|t|)，比较及构造子串时间 O(k²)，临时空间 O(k)，另存两输入串。
 * 已知问题/待核对：依赖缺失的 in.txt。
 * 可移植性：用到相关声明但未显式包含 <algorithm>、<cstdio>；不应依赖其他头文件间接引入。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
#include <string>
using namespace std;
int main(){
    freopen("in.txt","r",stdin);
    string s;
    string t;
    cin>>s;
    cin>>t;
    int i=0;
    int l=0;
    string oo;
    for(int i=1;i<=min(s.length(),t.length());i++){
        if(s.substr(0,i)==t.substr(t.size()-i,i)){
            oo=s.substr(0,i);
            l=i;
        }
    }
    if(oo==""){
        cout<<l;
    }else{
        cout<<oo<<" ";
        cout<<l;
    }
    return 0;
}