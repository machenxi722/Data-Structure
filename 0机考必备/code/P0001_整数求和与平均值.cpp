/*
 * 题目：P0001 整数求和与平均值
 * 来源：DS_TEST/in_class/1.1.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·边界待核对。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：读取 n 个整数，输出总和与保留两位小数的平均值。
 * 考察知识点：DS00-005 已知长度 n 的输入：循环读 n 个元素，按数据范围确定容量，避免依赖非标准变长数组；DS00-007 浮点输出：`fixed`、`setprecision` 和所需头文件
 * 思路：循环累加，先转为 double 再除以 n。
 * 关键边界：要求 n>0 且总和不超出 int；n=0 时除零。
 * 复杂度：时间 O(n)，辅助空间 O(1)。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
#include <iomanip>//setprecision的库函数
using namespace std;
int main(){
    int n;
    cin>>n;
    int sum=0;
    for(int i=0;i<n;i++){
        int t;
        cin>>t;
        sum+=t;
    }
    cout<<sum<<" ";
    double s=(double)sum/n;//要类型转换，否则是整除，易错！
    cout<<fixed<<setprecision(2)<<s;//易忘，保留两位小数输出
    return 0;
}