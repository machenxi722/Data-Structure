/*
 * 题目：P0008 头插法逆序建表
 * 来源：DS_TEST/in_class/1.2.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·资源释放待补。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：读取 n 个整数，头插建表并按链表次序输出。
 * 考察知识点：DS02-022 头插法整体建表：输入次序与链表次序相反
 * 思路：新结点先接原首元，再更新 head->next，从而逆序保存输入。
 * 关键边界：n=0 不输出元素；输出时修改 head->next，结点和头结点都没有 delete，原表被逐步丢失。
 * 复杂度：时间 O(n)，链表空间 O(n)。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
using namespace std;
//头插法
struct Node{
    int val;
    Node* next;
    Node(int x=0):val(x),next(nullptr){}
};
int main(){
    int n;
    cin>>n;
    Node* head=new Node();
    for(int i=0;i<n;i++){
        int t;
        cin>>t;
        Node* p=new Node(t);
        // 归档检查：先保存原首元链接，再更新头结点，避免丢失剩余链段。
        p->next=head->next;
        head->next=p;
    }
    while(head->next!=nullptr){
        cout<<head->next->val<<" ";
        // 归档检查：资源问题：这里仅移动指针，没有释放被跳过的结点。
        head->next=head->next->next;
    }
    return 0;
}