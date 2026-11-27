/*
 * 题目：P0033 递归删除链表指定值
 * 来源：DS_TEST/homework/6.2.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·空表输入有缺口。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：从不带头结点单链表删除全部值为 x 的结点，删空输出 -1。
 * 考察知识点：DS06-006 递归模型的递归出口与递归体，将大问题表示为子问题解与局部操作；DS06-010 递归调用前后语句的执行次序；DS02-020 单链表的结点、数据域、next 域、头指针、头结点与首元结点
 * 思路：先递归处理后继，再决定释放当前结点或保留，并返回新的首指针。
 * 关键边界：remove 支持空指针；main 无论 n 是否为 0 都读首元素并建结点，因此建表只适用于 n>=1。剩余结点未释放。
 * 复杂度：时间 O(n)，递归栈 O(n)，链表存储 O(n)。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
using namespace std;
struct Node{
    int val;
    Node* next;
    Node(int x=-1):val(x),next(nullptr){}
};
//先递归删除后面链表中的目标节点，再判断当前节点要不要删除
Node* remove(Node* first,int x){
    if(first==nullptr) return first;
    first->next=remove(first->next,x);
    if(first->val==x){
        Node* temp=first;
        first=first->next;
        delete temp;
    }
    return first;
}
int main(){
    int n;
    cin>>n;
    // 归档检查：边界：n=0 时仍读 f 并建立首结点，会误读后面的删除值；函数支持空表不代表 main 支持。
    int f;
    cin>>f;
    Node* first=new Node(f);
    Node* ff=first;
    for(int i=1;i<n;i++){
        int t;
        cin>>t;
        ff->next=new Node(t);
        ff=ff->next;
    }
    int x;
    cin>>x;
    
    Node* newfirst=remove(first,x);
    if(newfirst==nullptr)cout<<-1;
    while(newfirst!=nullptr){
        cout<<newfirst->val<<" ";
        newfirst=newfirst->next;
    }
    return 0;
}