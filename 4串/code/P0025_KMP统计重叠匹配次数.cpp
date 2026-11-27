/*
 * 题目：P0025 KMP统计重叠匹配次数
 * 来源：DS_TEST/important_review/KMP算法.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·静态未见主要逻辑问题。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：先读模式串 t，再读主串 s，统计含重叠的出现次数。
 * 考察知识点：DS04-018 KMP 利用模式串前后缀重合信息，主串指针不回退；DS04-019 next 数组定义与手算；DS04-020 next 递推构造：前后缀相同则延长，不同则沿 next 回退；DS04-021 KMP 匹配实现：j=−1 的处理、仅回退 j、匹配位置 i−m 和失败退出；DS04-022 KMP 预处理 O(m)、匹配 O(n)、总时间 O(n+m) 和 O(m) 辅助空间
 * 思路：next[0]=-1，构造到 next[m]；每次完整匹配后沿 next[m] 回退以保留重叠。
 * 关键边界：要求非空且不含空白的模式串；输入顺序是模式在前。next 比模式长度多一个位置是有意保留完整匹配后的回退值。
 * 复杂度：主串长 n、模式长 m：时间 O(n+m)，辅助空间 O(m)（另存输入）。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
#include <vector>
#include <string>
using namespace std;
vector<int> getNext(string t){
    vector<int> next(t.size()+1,-1);
    int i=0;
    int j=-1;
    next[0]=-1;
    while(i<t.size()){
        if(j==-1||t[i]==t[j]){
            i++;
            j++;
            next[i]=j;
        }else{
            j=next[j];//回退
        }
    }
    return next;
}
int main(){
    string s;
    string t;
    cin>>t;
    cin>>s;
    
    vector<int> next=getNext(t);
    int i=0;
    int j=0;
    int count=0;
    while(i<s.size()){
        if(j==-1||s[i]==t[j]){
            i++;
            j++;
        }else{
            j=next[j];
        }
        if(j==t.size()){
            count++;
            // 归档检查：完整匹配后回退到最长可复用前后缀，不把 j 清零，才能统计重叠出现。
            j=next[j];//回退
        }
    }
    cout<<count;
    return 0;
}