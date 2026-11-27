/*
 * 题目：P0017 嵌套重复串解码
 * 来源：DS_TEST/important_review/那道题.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：待补头文件·边界待核对。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：根据代码推断，将 k[子串] 形式的嵌套编码展开。
 * 考察知识点：DS03-016 stack 的 empty、size、push、top、pop；DS04-011 string 的 append、push_back、pop_back 和 insert，位置与迭代器形式
 * 思路：数字栈保存重复次数，字符串栈保存片段与 [；遇 ] 弹出片段、重复后压回。
 * 关键边界：要求格式合法、重复次数为正且结果可容纳；0[a] 当前会返回 a；非法括号可能访问空栈。
 * 复杂度：以实际展开与拼接的总字符复制量衡量时间；前置拼接可能产生平方代价，不按输入长度声称线性。
 * 已知问题/待核对：使用 stack 未包含 <stack>；应显式包含 <string>。未提供原题，重复次数能否为 0 待核对。
 * 可移植性：用到相关声明但未显式包含 <string>、<stack>；不应依赖其他头文件间接引入。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
#include <cctype>
using namespace std;
string encode(string s){
    // 归档检查：待补头文件：原文件没有 #include <stack>，此处仍保留原代码。
    stack<string> ch;
    stack<int> num;
    for(int i=0;i<s.size();i++){
        char t;
        t=s[i];
        if(isdigit(t)){
            int nt=0;
            while(isdigit(s[i])){
                int hh=s[i]-'0';
                nt=nt*10+hh;
                i++;
            }
            num.push(nt);
            i--;
        }else if(isalpha(t)){
            string tt="";
            while(isalpha(s[i])){
                tt+=s[i];
                i++;
            }
            i--;
            ch.push(tt);
        }else if(t=='['){
            ch.push(string(1,t));
        }else{
            int n=num.top();
            num.pop();
            string str="";
            while(ch.top()!="["){
                str=ch.top()+str;
                ch.pop();
            }
            ch.pop();
            // 归档检查：边界：str 已含一份原串，所以 n=0 也会保留一份；仅适用于正重复次数。
            string temp=str;
            for(int i=1;i<n;i++){
                str+=temp;
            }
            ch.push(str);
        }
    }
    string output="";
    while(!ch.empty()){
        output=ch.top()+output;
        ch.pop();
    }
    return output;
}
int main(){
    string s;
    cin>>s;
    cout<<encode(s)<<endl;
    return 0;
}