/*
 * 题目：P0028 方阵顺时针旋转90度
 * 来源：DS_TEST/homework/6.6.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·输入待核对。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：把 n×n 矩阵顺时针旋转 90 度。
 * 考察知识点：DS05-007 C++ 二维数组与嵌套 vector 的表示
 * 思路：先沿主对角线转置，再逆置每一行。
 * 关键边界：转置只交换上三角，避免交换两次抵消；行逆置只处理前半段。本实现是迭代，不归为递归题。
 * 复杂度：时间 O(n²)，矩阵存储 O(n²)，原地变换额外空间 O(1)。
 * 已知问题/待核对：依赖缺失的 in.txt。
 * 可移植性：用到相关声明但未显式包含 <cstdio>；不应依赖其他头文件间接引入。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
#include <vector>
#include <sstream>
using namespace std;
int main(){
    freopen("in.txt","r",stdin);
    int n;
    cin>>n;
    vector<vector<int>> arr(n,vector<int>(n,-1));
    for(int i=0;i<n;i++){
        for(int j=0;j<n;j++){
            int t;
            cin>>t;
            arr[i][j]=t;
        }
    }
    for(int i=0;i<n;i++){
        for(int j=i;j<n;j++){
            int temp=arr[i][j];
            arr[i][j]=arr[j][i];
            arr[j][i]=temp;
        }
    }
    for(int i=0;i<n;i++){
        for(int j=0;j<n/2;j++){
            int tem=arr[i][j];
            arr[i][j]=arr[i][n-j-1];
            arr[i][n-j-1]=tem;
        }
    }
    for(int i=0;i<n;i++){
        for(int j=0;j<n;j++){
            cout<<arr[i][j]<<" ";
        }
        cout<<endl;
    }
    return 0;
}