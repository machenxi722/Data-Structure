/*
 * 题目：P0011 括号匹配与最大权重深度（草稿）
 * 来源：DS_TEST/homework/1.3.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：草稿·未完成。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：检查括号是否匹配，并求最大嵌套权重。
 * 考察知识点：DS03-005 顺序栈入栈、出栈、取栈顶；DS03-007 多种括号匹配：左括号入栈、右括号匹配弹栈、提前失败与最终栈空
 * 思路：ispp 已写出匹配逻辑，权重函数和合法输入的输出尚未填写。
 * 关键边界：栈容量为 1005；普通 cin>>s 无法读取空字符串作为一组输入。
 * 复杂度：匹配部分时间 O(n)；完整权重计算尚未实现。
 * 已知问题/待核对：thedeepest 是无返回值的空 int 函数；main 的合法括号分支为空。
 * 可移植性：用到相关声明但未显式包含 <string>；不应依赖其他头文件间接引入。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
using namespace std;
class mystack{
    private:
    char arr[1005];
    int ttop=-1;
    public:
    void push(char x){
        ttop++;
        arr[ttop]=x;
    }
    bool empty(){
        if(ttop==-1){
            return true;
        }else{
            return false;
        }
    }
    void pop(){
        if(!empty()){
            ttop--;
        }
    }
    char top(){
        if(empty()){
            return '\0';
        }else{
            return arr[ttop];
        }
    }
};
bool ispp(string s){
    mystack st;
    for(int i=0;i<s.length();i++){
        if(s[i]=='('||s[i]=='['||s[i]=='{'){
            st.push(s[i]);
        }else if(s[i]==')'){
            if(st.empty()){
                return false;
            }else{
                if(st.top()=='('){
                    st.pop();
                }else{
                    return false;
                }
            }
        }else if(s[i]==']'){
            if(st.empty()){
                return false;
            }else{
                if(st.top()=='['){
                    
                    
                    st.pop();
                }else{
                    return false;
                }
            }
        }else if(s[i]=='}'){
            if(st.empty()){
                return false;
            }else{
                if(st.top()=='{'){
                    st.pop();
                }else{
                    return false;
                }
            }
        }
    }
    if(st.empty()){
        return true;
    }else{
        return false;
    }
}
//deep 表示当前还没有闭合的括号的权重总和。
//遇到左括号：进入一层嵌套，deep 增加对应权重。
//遇到右括号：退出一层嵌套，deep 减少对应权重。
//deepest：记录整个过程中出现过的最大深度。
// 归档检查：未完成：该 int 函数没有实现或返回值。
int thedeepest(string s){
    
}
int main(){
    string s;
    cin>>s;
    if(s=="")cout<<0;
    if(ispp(s)==false){
        cout<<-999;
    }else{
        // 归档检查：未完成：合法括号串的权重计算和输出尚未接入。
        
    }

    return 0;
}