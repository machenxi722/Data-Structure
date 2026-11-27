/*
 * 题目：P0018 英文字母循环前移
 * 来源：DS_TEST/in_class/1.6.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·字符范围待核对。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：将英文字符前移一位，a/A 循环到 z/Z，其余字符原样输出。
 * 考察知识点：DS04-010 string 的赋值、连接及比较运算符；DS04-014 正反向迭代、getline 整行输入，以及 reverse 操作指定字符区间
 * 思路：读取整行，按字符类别逐个转换并拼接。
 * 关键边界：按 ASCII 英文字母理解；isalpha 的实参需可表示为 unsigned char 或 EOF，非 ASCII 字节不在此实现的可靠范围。
 * 复杂度：长度 n，时间 O(n)，字符串空间 O(n)。
 * 可移植性：用到相关声明但未显式包含 <string>；不应依赖其他头文件间接引入。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
#include <cctype>
using namespace std;
//ASCII 码中，英文字母是连续排列的：
//'a' 到 'z'：97～122
//'A' 到 'Z'：65～90 可以直接用字符比较
int main(){
    string s;
    getline(cin,s);
    string result;
    for(int i=0;i<s.size();i++){
        //字符可以直接加减
        if(isalpha(s[i])){
            if(s[i]=='a'||s[i]=='A'){
                s[i]=s[i]+25;
            }else{
                s[i]--;
            }
        }
        result+=s[i];
    }
    cout<<result;
    return 0;
}