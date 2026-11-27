/*
 * 题目：P0003 读到EOF统计数量和最大值
 * 来源：DS_TEST/in_class/1.4.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·可移植性待核对。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：读到 EOF，输出整数个数与最大值；无输入时输出 0。
 * 考察知识点：DS00-004 读到 EOF：以读取操作是否成功控制循环，避免只处理一次或没有退出条件
 * 思路：读取成功才更新最大值和计数。
 * 关键边界：最大值初值为 INT32_MIN，依赖整数范围与对应宏的声明。
 * 复杂度：时间 O(n)，辅助空间 O(1)。
 * 可移植性：用到相关声明但未显式包含 <cstdint>；不应依赖其他头文件间接引入。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
using namespace std;
int main(){
    int x;
    int themax=INT32_MIN;
    int count=0;
    while(cin>>x){
        if(x>themax){
            themax=x;
        }
        count++;
    }
    if(count==0){
        cout<<0;
        return 0;
    }
    cout<<count<<" "<<themax;
    return 0;
}