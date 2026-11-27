/*
 * 题目：P0029 汉诺塔移动次数（普通递归）
 * 来源：DS_TEST/in_class/10.1.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：有问题·未初始化变量。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：递归计算 n 个盘的汉诺塔最少移动次数。
 * 考察知识点：DS06-005 Hanoi 模型：将 n−1 个盘移至辅助柱、移动大盘、再移回；DS06-012 建立时间递推式；DS06-013 按同时存活的调用层数分析空间
 * 思路：按两次 n-1 规模子问题加一次最大盘移动，T(n)=2T(n-1)+1。
 * 关键边界：要求 n>=0；long long 的 64 位有符号结果仅能覆盖 n<=63，实际指数耗时更早成为瓶颈。
 * 复杂度：时间 O(2^n)，递归栈 O(n)。
 * 已知问题/待核对：main 的 from、aux、to 未初始化就按值传入，读取不确定值；不能因这些字符不影响公式而认为程序正确。
 * 可移植性：用到相关声明但未显式包含 <string>；不应依赖其他头文件间接引入。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
using namespace std;
//要把 n 个盘子从 A 移到 C，只需要三步：
//1. 把上面 n-1 个盘子从 A 移到 B，借助 C。
//2. 把最大的第 n 个盘子从 A 移到 C。
//3. 把 n-1 个盘子从 B 移到 C，借助 A。

//可以将 ull 换成 string，使用高精度计算：
long long hanoi(int n,char from,char aux,char to){
    if(n==0)return 0;
    return hanoi(n-1,from,to,aux)+1+hanoi(n-1,aux,from,to);
}
int main(){
    int n;
    cin>>n;
    // 归档检查：问题：三个局部 char 没有初始化，下一行按值传参会读取不确定值。
    char from,aux,to;
    cout<<hanoi(n,from,aux,to);
    return 0;
}