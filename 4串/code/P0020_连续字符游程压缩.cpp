/*
 * 题目：P0020 连续字符游程压缩
 * 来源：DS_TEST/homework/4.1.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：有问题·数组越界。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：按代码推断，连续相同字符压缩为字符与次数，次数 1 省略。
 * 考察知识点：DS04-010 string 的赋值、连接及比较运算符；DS04-011 string 的 append、push_back、pop_back 和 insert，位置与迭代器形式
 * 思路：读入非空白字符，统计各连续段长度，再拼接输出。
 * 关键边界：空输入时 tt[0] 越界；任意非空输入到末段时也会读取 tt[tt.size()]。输出按字符加空格，需核对格式。
 * 复杂度：当前存在越界，不能保证完整执行；预期单次扫描和结果生成是线性工作。
 * 已知问题/待核对：内层 while 未先判断 i<tt.size()；外层使用 <=，更新 curr 时也未检查尾后位置。另依赖缺失的 in.txt。
 * 可移植性：用到相关声明但未显式包含 <string>、<cstdio>；不应依赖其他头文件间接引入。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
//可以整理相关的输入输出读取方法
#include <iostream>
#include <sstream>
#include <vector>
using namespace std;
int main(){
    freopen("in.txt","r",stdin);//易错！
    string s;
    getline(cin,s);
    istringstream iss(s);//易错！
    char t;
    vector<char> tt;
    vector<int> leng;
    vector<char> cc;
    while(iss>>t){
        tt.push_back(t);
    }
    int i=1;
    // 归档检查：问题：没有先检查 tt 是否为空。
    char curr=tt[0];
    while(i<=tt.size()){
        int len=1;
        // 归档检查：问题：读取 tt[i] 前未检查 i<tt.size()，最后一段必然会走到尾后下标。
        while(tt[i]==curr){
            len++;
            i++;
        }
        leng.push_back(len);
        cc.push_back(curr);
        // 归档检查：问题：末段结束后 i 已可能等于 size，不能继续读取 tt[i]。
        curr=tt[i];
        i++;
    }
    string oo;
    for(int j=0;j<leng.size();j++){
        oo+=cc[j];
        if(leng[j]!=1){
            string m=to_string(leng[j]);//易错！易忘！
            oo+=m;
        }else{
            oo+="";
        }
    }
    for(int m=0;m<oo.length();m++){
        cout<<oo[m]<<" ";
    }
    return 0;
}