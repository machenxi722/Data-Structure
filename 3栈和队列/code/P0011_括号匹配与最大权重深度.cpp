/*
 * 题目：P0011 括号匹配与最大权重深度
 * 来源：DS_TEST/in_class/括号深度权重.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·容量待核对。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：匹配 ()、[]、{}，分别按 1、2、3 计算最大嵌套权重；不匹配输出 -999。
 * 考察知识点：DS03-005 顺序栈入栈、出栈、取栈顶；DS03-007 多种括号匹配：左括号入栈、右括号匹配弹栈、提前失败与最终栈空
 * 思路：栈维护未闭合左括号；depth 是其权重和，入栈后更新最大值，匹配出栈时扣减。
 * 关键边界：先检查空栈再取顶；最后必须栈空。最多存 1005 个未闭合左括号，push 没有判满；cin>>s 不读取空白串。
 * 复杂度：长度 n，时间 O(n)；本实现固定栈占 O(1) 空间，输入串占 O(n)。
 * 可移植性：用到相关声明但未显式包含 <string>、<algorithm>；不应依赖其他头文件间接引入。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
using namespace std;
class mystack{
    private:
    char arr[1005];
    int top=-1;
    public:
    bool empty(){
        if(top==-1)return true;
        return false;
    }
    char Top(){
        return arr[top];
    }
    void pop(){
        top--;
    }
    void push(char t){
        top++;
        arr[top]=t;
    }
};
int main(){
    string s;
    cin>>s;
    mystack st;
    int maxdepth=0;
    int depth=0;
    for(int i=0;i<s.length();i++){
        //权重计算可以只看栈内左括号的权重和
        if(s[i]=='('||s[i]=='['||s[i]=='{'){
            st.push(s[i]);
            if(s[i]=='(')depth+=1;
            else if(s[i]=='[')depth+=2;
            else depth+=3;

            //更新最大权重
            maxdepth=max(maxdepth,depth);
        }else if(s[i]==')'||s[i]==']'||s[i]=='}'){
            //检查是否匹配
            if(st.empty()){
                cout<<-999;
                return 0;
            }
            char t=st.Top();
            if((s[i]==')'&&t!='(')||
               (s[i]==']'&&t!='[')||
               (s[i]=='}'&&t!='{')){
                cout<<-999;
                return 0;
            }

            //出栈
            if(s[i]==')')depth-=1;
            else if(s[i]==']')depth-=2;
            else depth-=3;
            st.pop();
        }
    }

    if(!st.empty()){
        cout<<-999;
        return 0;
    }

    cout<<maxdepth;
    return 0;
}