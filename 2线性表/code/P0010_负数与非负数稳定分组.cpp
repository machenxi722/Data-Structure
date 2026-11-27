/*
 * 题目：P0010 负数与非负数稳定分组
 * 来源：DS_TEST/train/1.2.3.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·边界待核对。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：把一行整数按负数在前、非负数在后输出，各组保持原次序。
 * 考察知识点：DS02-023 尾插法整体建表：尾指针维护、保持输入次序、尾结点 next 置空
 * 思路：分别尾插两条链，再把负数链尾接到非负数链首。
 * 关键边界：0 分入非负数组；abs(INT_MIN) 的结果不能用 int 表示，存在未定义行为；结点未释放。
 * 复杂度：n 个整数、输入长度 L：时间 O(L+n)，存储 O(L+n)。
 * 可移植性：用到相关声明但未显式包含 <string>、<cstdlib>（abs）；不应依赖其他头文件间接引入。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
#include <sstream>
using namespace std;
struct Node{
    int val;
    Node* next;
    Node(int x=0):val(x),next(nullptr){}
};
int main(){
    Node* head1=new Node();
    Node* head2=new Node();
    Node* tail=head1;
    Node* ftail=head2;
    string s;
    getline(cin, s);
    istringstream iss(s);
    int t;
    while(iss >> t){
        // 归档检查：边界：用 abs(t)==t 判断符号时，最小 int 的绝对值无法表示。保留原实现。
        if(abs(t)==t){
            tail->next=new Node(t);
            tail=tail->next;
        }else{
            ftail->next=new Node(t);
            ftail=ftail->next;
        }
    }
    ftail->next=head1->next;
    while(head2->next!=nullptr){
        cout<<head2->next->val<<" ";
        head2=head2->next;
    }
    return 0;
}