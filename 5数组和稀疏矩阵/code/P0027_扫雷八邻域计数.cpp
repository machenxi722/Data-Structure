/*
 * 题目：P0027 扫雷八邻域计数
 * 来源：DS_TEST/in_class/1.8.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·非标准数组待核对。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：对 ? 格统计相邻八格的 * 数量，雷格输出 *。
 * 考察知识点：DS05-001 数组的下标、元素、维数及 ADT；DS05-009 用数组保存同类数据和模拟结构，利用下标实现直接访问
 * 思路：枚举每格，对八个方向分别检查行列边界。
 * 关键边界：输入只包含 ?/* 且 n,m 为正；char arr[n][m] 和 result[n][m] 是非标准 C++ 变长数组，环境可移植性不足。
 * 复杂度：时间 O(nm)，两张网格空间 O(nm)。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
using namespace std;
int main(){
    int n;
    int m;
    cin>>n>>m;
    char arr[n][m];
    for(int i=0;i<n;i++){
        for(int j=0;j<m;j++){
            char t;
            cin>>t;
            arr[i][j]=t;
        }
    }
    char result[n][m];
    for(int i=0;i<n;i++){
        for(int j=0;j<m;j++){
            if(arr[i][j]=='?'){
                int t=0;
                if(i-1>=0){
                    if(j-1>=0){
                        if(arr[i-1][j-1]=='*'){
                            t++;
                        }
                    }
                    if(arr[i-1][j]=='*'){
                        t++;
                    }
                    if(j+1<m){
                        if(arr[i-1][j+1]=='*'){
                            t++;
                        }
                    }
                }
                if(j-1>=0){
                    if(arr[i][j-1]=='*'){
                            t++;
                    }
                }
                if(j+1<m){
                    if(arr[i][j+1]=='*'){
                        t++;
                    }
                }
                if(i+1<n){
                    if(j-1>=0){
                        if(arr[i+1][j-1]=='*'){
                            t++;
                        }
                    }
                    if(arr[i+1][j]=='*'){
                        t++;
                    }
                    if(j+1<m){
                        if(arr[i+1][j+1]=='*'){
                            t++;
                        }
                    }
                }
                result[i][j]=(char)(t+'0'); //!!!数字转字符
            }else{
                result[i][j]='*';
            }
        }
    }
    for(int i=0;i<n;i++){
        for(int j=0;j<m;j++){
            cout<<result[i][j];
        }
        cout<<endl;
    }
    return 0;
}