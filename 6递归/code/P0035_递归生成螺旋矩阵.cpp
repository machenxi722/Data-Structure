/*
 * 题目：P0035 递归生成螺旋矩阵
 * 来源：DS_TEST/homework/6.4.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·输入待核对。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：生成从 1 到 n² 顺时针排列的 n×n 螺旋矩阵。
 * 考察知识点：DS06-021 螺旋矩阵：按外圈填充，递归到内层，更新坐标、起始数和 n−2，处理 n≤0 与 n=1；DS05-007 C++ 二维数组与嵌套 vector 的表示
 * 思路：按上右下左填一圈，再以 start+1、len-2 递归处理内圈。
 * 关键边界：len<=0 终止，len=1 填中心；四边端点安排避免重复写角。要求 n>=0 且 n² 的数值可用 int 表示。
 * 复杂度：时间 O(n²)，结果空间 O(n²)，递归栈 O(n)。
 * 已知问题/待核对：依赖缺失的 in.txt。
 * 可移植性：用到相关声明但未显式包含 <cstdio>；不应依赖其他头文件间接引入。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
#include <vector>
using namespace std;
class Solution{
public:
void dfs(vector<vector<int>>& arr, int start, int len, int& num){
        //终止条件
        if(len<=0)return;
        if(len==1){
            arr[start][start]=num;
            return;
        }
        for(int i=start;i<start+len;i++){
            arr[start][i]=num;
            num++;
        }
        for(int i=start+1;i<start+len-1;i++){
            arr[i][start+len-1]=num;
            num++;
        }
        for(int i=start+len-1;i>start-1;i--){
            arr[start+len-1][i]=num;
            num++;
        }
        for(int i=start+len-2;i>start;i--){
            arr[i][start]=num;
            num++;
        }
        dfs(arr,start+1,len-2,num);
}
vector<vector<int>> generateMatrix(int n){
    vector<vector<int>> arr(n,vector<int>(n,-1));
    //start当前这一圈左上角的行列下标，len是当前这一圈的边长，num是下一个要填入的数字
    int start=0;
    int len=n;
    int num=1;
    dfs(arr,start,len,num);
    return arr;
}
};
int main(){
    freopen("in.txt","r",stdin);
    int n;
    cin>>n;
    Solution q;
    vector<vector<int>> arr=q.generateMatrix(n);
    cout<<"["<<endl;
    for(int i=0;i<n;i++){
        cout<<"[";
        for(int j=0;j<n;j++){
            cout<<arr[i][j];
            if(j<n-1){
                cout<<",";
            }
        }
        cout<<"]";
        if(i<n-1){
            cout<<","<<endl;
        }
    }
    cout<<endl;
    cout<<"]";
    return 0;
}