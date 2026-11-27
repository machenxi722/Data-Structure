/*
 * 题目：P0015 BFS迷宫最短路径
 * 来源：DS_TEST/important_review/迷宫问题.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·边界待核对。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：0 为通路、1 为墙，求左上角到右下角四方向最短路径；无路输出 -1。
 * 考察知识点：DS03-037 队列求迷宫路径：逐层扩展相邻位置，入队时标记，结点保存前驱；DS03-038 根据前驱还原路径
 * 思路：BFS 入队即标记并记录前驱，再从终点逆向回溯并倒序输出。
 * 关键边界：要求行列数均为正；处理起终点为墙、不可达及 1×1 通路。多条最短路时由上右下左顺序决定。
 * 复杂度：n×m 网格：时间 O(nm)，辅助空间 O(nm)。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
#include <vector>
#include <queue>
using namespace std;
int main(){
    int n;
    int m;
    cin>>n;
    cin>>m;
    vector<vector<int>> arr(n,vector<int>(m));
    for(int i=0;i<n;i++){
        for(int j=0;j<m;j++){
            int t;
            cin>>t;
            arr[i][j]=t;
        }
    }
    queue<pair<int,int>> q;//保存BFS接下来需要搜索的位置
    if(arr[0][0]==1 || arr[n-1][m-1]==1){
        cout<<-1;
        return 0;
    }
    q.push({0,0});//第一个搜索起点
    int dx[4]={-1,0,1,0};
    int dy[4]={0,1,0,-1};
    vector<vector<int>> seen(n,vector<int>(m,0));//0代表未访问，1是已访问
    seen[0][0]=1;

    //pre[i][j] 存储到达 (i,j) 之前的那个坐标。
    vector<vector<pair<int,int>>> pre(n,vector<pair<int,int>>(m,{-1,-1}));

    while(!q.empty()){
        int x=q.front().first;
        int y=q.front().second;
        q.pop();
        if(x==n-1&&y==m-1)break;
        for(int k=0;k<4;k++){
            //查找的坐标要在二维数组范围内
            if(x+dx[k]>=0&&x+dx[k]<n&&y+dy[k]>=0&&y+dy[k]<m){
                int newx=x+dx[k];
                int newy=y+dy[k];
                if(seen[newx][newy]==0&&arr[newx][newy]==0){
                    q.push({newx,newy});
                    // 归档检查：在入队时标记，保证每格最多入队一次，并保留第一次发现的最短路前驱。
                    seen[newx][newy]=1;
                    pre[newx][newy]={x,y};
                }
            }
        }
    }
    //如果终点无法到达
    if(seen[n-1][m-1]==0){
        cout<<-1;
        return 0;
    }
    vector<pair<int,int>> shortest;
    shortest.push_back({n-1,m-1});
    int prex=pre[n-1][m-1].first;
    int prey=pre[n-1][m-1].second;
    //注意循环终止条件
    while(prex!=-1&&prey!=-1){
        shortest.push_back({prex,prey});
        pair<int,int> p=pre[prex][prey];
        prex=p.first;
        prey=p.second;
    }

    while(!shortest.empty()){
        cout<<"("<<shortest.back().first<<","<<shortest.back().second<<") ";
        shortest.pop_back();
    }
    return 0;
}