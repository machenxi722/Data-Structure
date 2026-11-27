/*
 * 题目：P0034 递归统计链串匹配次数
 * 来源：DS_TEST/homework/6.3.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·空模式约定待核对。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：以带头结点链串保存主串和模式串，统计含重叠的匹配次数。
 * 考察知识点：DS06-006 递归模型的递归出口与递归体，将大问题表示为子问题解与局部操作；DS04-007 链串的头结点与字符结点；DS04-016 BF 逐位置试配：匹配时同步推进，失配时主串起点后移、模式串归零
 * 思路：match 递归比较当前起点的字符；count 每次只后移一个起点，保留重叠。
 * 关键边界：非空模式时逻辑完整；空模式在长度 n 的主串中返回 n（空主串为 0），是否应为 n+1 取决于题面；结点未释放。
 * 复杂度：主串 n、模式 m：时间 O(nm+n+m)，递归栈上界 O(n+m)，链串存储 O(n+m)。
 * 可移植性：用到相关声明但未显式包含 <string>；不应依赖其他头文件间接引入。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
//不能访问空指针！易错！
#include <iostream>
using namespace std;
struct Node{
    char val;
    Node* next;
    Node(char x='\0'):val(x),next(nullptr){}
};
//递归判断匹配
bool match(Node* ts,Node* tt){
    if(tt->next==nullptr)return true;
    if(ts->next==nullptr)return false;
    if(ts->next->val==tt->next->val){
        return match(ts->next,tt->next);
    }else{
        return false;
    }
}
int count(Node* ts,Node* tt){
    if(ts->next==nullptr)return 0;
    if(match(ts,tt)){
        return 1+count(ts->next,tt);
    }else{
        return count(ts->next,tt);
    }
}
int main(){
    string s;
    string t;
    getline(cin,s);
    getline(cin,t);
    Node* heads=new Node();
    Node* ts=heads;
    Node* headt=new Node();
    Node* tt=headt;
    for(int i=0;i<s.size();i++){
        ts->next=new Node(s[i]);
        ts=ts->next;
    }
    for(int i=0;i<t.size();i++){
        tt->next=new Node(t[i]);
        tt=tt->next;
    }
    cout<<count(heads,headt);
    return 0;
}