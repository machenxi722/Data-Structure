/*
 * 题目：P0032 最大连续子数组和
 * 来源：DS_TEST/in_class/11.2.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·边界与数组待核对。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：求非空连续子数组的最大和。
 * 考察知识点：DS06-006 递归模型的递归出口与递归体，将大问题表示为子问题解与局部操作；DS06-010 递归调用前后语句的执行次序
 * 思路：记忆化保存以 i 结尾的最优值，在重开一段和接续前段之间取最大，再遍历所有终点。
 * 关键边界：要求 n>=1，否则 arr[0] 越界；long long 加法不能溢出；arr[n] 是非标准变长数组，LLONG_MIN 同时作为未计算标记。
 * 复杂度：在加法不溢出的前提下，时间 O(n)，数组和缓存 O(n)，递归栈上界 O(n)；main 按升序调用且此前结果已缓存时，仅有常数层调用。
 * 可移植性：用到相关声明但未显式包含 <algorithm>；不应依赖其他头文件间接引入。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
#include <vector>
#include <climits>
using namespace std;
//第 i 个元素 a[i]，你只有两种选择：
//1. 重新开始：不考虑前面的元素，直接从 a[i] 开始一个新子数组。
//2. 接在后面：把 a[i] 接到以 i-1 结尾的最优子数组后面。
//dp[i]表示以第i个元素结尾的连续子数组的最大和
long long dp(long long arr[],int i,vector<long long>& seen){
    //终止条件
    if(i==0)return arr[i];
    if(seen[i]!=LLONG_MIN)return seen[i];
    //递归
    seen[i]=max(dp(arr,i-1,seen)+arr[i],arr[i]);
    return seen[i];
}
int main(){
    int n;
    cin>>n;
    long long arr[n];
    vector<long long> seen(n,LLONG_MIN);
    for(int i=0;i<n;i++){
        long long t;
        cin>>t;
        arr[i]=t;
    }
    long long m=arr[0];
    for(int i=0;i<n;i++){
        m=max(m,dp(arr,i,seen));
    }
    cout<<m<<endl;
    return 0;
}