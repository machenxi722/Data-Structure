/*
 * 题目：P0037 N皇后方案计数
 * 来源：DS_TEST/homework/6.7.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·输入与数值范围待核对。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：按行放置皇后，统计列与对角线均不冲突的方案数。
 * 考察知识点：DS06-006 递归模型的递归出口与递归体，将大问题表示为子问题解与局部操作；DS06-010 递归调用前后语句的执行次序
 * 思路：pos 记录此前各行的列；逐列尝试，合法则递归下一行，返回后撤销。
 * 关键边界：每次只检查已放置的行；n=0 返回 1 对应空布局；计数用 int，允许范围需按题面确认。
 * 复杂度：逐层至多枚举无重复列的排列；含每次 O(n) 冲突检查的保守时间上界 O(n²·n!)，辅助空间 O(n)。
 * 已知问题/待核对：依赖缺失的 in.txt。
 * 可移植性：用到相关声明但未显式包含 <cstdio>；不应依赖其他头文件间接引入。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
#include <vector>
#include <cmath>
using namespace std;

class Solution{
public:
//pos[i] 表示第 i 行的皇后放在第几列
//（i,pos[i])是皇后位置
//判断（row，col）位置能不能放皇后
    bool valid(int row,int col,vector<int>& pos){
        for(int i=0;i<row;i++){
            //如果前i行有皇后放在这一列，那就不能放
            if(pos[i]==col)return false;
            //如果对角线上有皇后放过，那也不能放
            if(abs(row-i)==abs(col-pos[i]))return false;
        }
        return true;
    }

    void dfs(int row,int n,vector<int>& pos,int& count){
        //每次到最后一行+1的时候就代表方案数+1
        if(row==n){
            count++;
            return;
        }
        for(int col=0;col<n;col++){
            //如果可以放
            if(valid(row,col,pos)){
                //记录
                pos[row]=col;
                //递归到下一行
                dfs(row+1,n,pos,count);//结束后就代表下一层已经搜索完了，回到这一层，尝试其他列
                //撤销当前皇后的位置，尝试下一列
                pos[row]=-1;
            }
        }
    }

    //算方案数
    int totalNQueens(int n){
        vector<int> pos(n,-1);
        int count=0;//记录方案数
        dfs(0,n,pos,count);
        return count;
    }
};

int main(){
    freopen("in.txt","r",stdin);
    int n;
    cin>>n;
    Solution s;
    cout<<s.totalNQueens(n);
    return 0;
}