/*
 * 题目：P0036 递归生成杨辉三角
 * 来源：DS_TEST/homework/6.5.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·递归边界待核对。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：输出杨辉三角前 n 行。
 * 考察知识点：DS06-006 递归模型的递归出口与递归体，将大问题表示为子问题解与局部操作；DS06-010 递归调用前后语句的执行次序；DS05-007 C++ 二维数组与嵌套 vector 的表示
 * 思路：每行边缘置 1，先求出前 n-1 行，再由上一行相邻元素之和填写当前行。
 * 关键边界：要求 n>=1；n=0 不命中出口并递归到负数，随后出现越界；较大组合数会溢出 int。
 * 复杂度：时间 O(n²)，矩阵空间 O(n²)，递归栈 O(n)。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
//设计递归：定义函数-确定递归边界-构造更小问题-假设子问题已经完成，当前结果怎么写-检查答案如何传递
#include <iostream>
#include <vector>
#include <sstream>
using namespace std;
//输出杨辉三角的前n行
void yhsj(vector<vector<int>>& arr,int n){
    if(n==1){
        arr[n][n]=1;
        return;
    }
    for(int i=1;i<=n;i++){
        arr[n][i]=1;
        arr[i][i]=1;
    }
    yhsj(arr,n-1);
    for(int i=2;i<n;i++){
        arr[n][i]=arr[n-1][i-1]+arr[n-1][i];
    }
}
int main(){
    
    int n;
    cin>>n;
    vector<vector<int>> arr(n+1,vector<int>(n+1,0));
    //一定要提前给空间，不要越界！
    yhsj(arr,n);
    for(int i=1;i<=n;i++){
        for(int j=1;j<=i;j++){
            cout<<arr[i][j]<<" ";
        }
        cout<<endl;
    }
    return 0;
}