/*
 * 题目：P0038 记忆化递推数列前缀和
 * 来源：DS_TEST/homework/6.8.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·题意待核对。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：按原注释，f(1)…f(4)=1，n>=5 时 f(n)=f(n-1)+f(n-3)；输出前 n 项和，输入 0 结束。
 * 考察知识点：DS06-006 递归模型的递归出口与递归体，将大问题表示为子问题解与局部操作；DS06-010 递归调用前后语句的执行次序；DS00-008 多组输入：明确给定 T 组与读到 EOF 两种模式
 * 思路：递归取值并缓存，外层从 1 到 n 累加；每组重新分配缓存。
 * 关键边界：没有原题，无法确认初始条件和求和是否符合题意；要求 n>0 且数值及累加不超出 long long。
 * 复杂度：每组时间 O(n)，缓存 O(n)；当前按升序求项，较小项已缓存，调用深度有常数界。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
#include <vector>
using namespace std;
//f(n)=f(n-1)+f(n-3);
//f1234都等于1
//所有f(n)求和
long long ff(int n,vector<long long>& arr){
    if(n>0&&n<5){
        return 1;
    }
    if(arr[n]!=0){
        return arr[n];
    }else{
        arr[n]=ff(n-1,arr)+ff(n-3,arr);
        return arr[n];
    }
}
long long sum(int n,vector<long long>& arr){
    long long r=0;
    for(int i=1;i<n+1;i++){
        r+=ff(i,arr);
    }
    return r;
}
int main(){
    int n;
    while(cin>>n&&n!=0){
        vector<long long> arr(n+1,0);
        cout<<sum(n,arr)<<endl;
    }
    
    return 0;
}