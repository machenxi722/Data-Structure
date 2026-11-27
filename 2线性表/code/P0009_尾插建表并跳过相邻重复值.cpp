/*
 * 题目：P0009 尾插建表并跳过相邻重复值
 * 来源：DS_TEST/train/1.2.1.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·输入约束待核对。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：从整行中提取非负整数，跳过与尾结点相同的连续值，使用 -> 输出。
 * 考察知识点：DS02-023 尾插法整体建表：尾指针维护、保持输入次序、尾结点 next 置空
 * 思路：逐段解析数字，仅当新值不同于当前尾值时尾插。
 * 关键边界：只去除相邻重复，不是任意重复；负号会被跳过，负数被当成非负数；整数解析不能溢出。结点未释放。
 * 复杂度：输入字符数 L，结点数 k：时间 O(L)，存储 O(L+k)。
 * 可移植性：用到相关声明但未显式包含 <string>、<cctype>；不应依赖其他头文件间接引入。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
using namespace std;
struct Node{
    int val;
    Node* next;
    Node(int x=0):val(x),next(nullptr){}
};
int main(){
    string s;
    getline(cin,s);
    Node* head=new Node();
    Node* tail=head;
    for(int i=0;i<s.length();i++){
        char ch=s[i];
        if(isdigit(ch)){
            int n=0;
            while(isdigit(s[i])){
                n=n*10+(s[i]-'0');
                i++;
            }
            if(tail==head||tail->val!=n){
                tail->next=new Node(n);
                tail=tail->next;
            }
        }
    }
    while(head->next!=nullptr){
        cout<<head->next->val;
        if(head->next->next!=nullptr){
            cout<<"->";
        }
        head=head->next;
    }
    return 0;
}