/*
 * 题目：P0026 数组按学生序号查询
 * 来源：DS_TEST/in_class/1.5.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·下标范围待核对。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：读取 n 个学生数据，回答 m 次按 1 起始序号的查询。
 * 考察知识点：DS05-003 一维数组连续存储与随机访问：基址、下标起点、元素占用空间；DS05-009 用数组保存同类数据和模拟结构，利用下标实现直接访问
 * 思路：vector 保存原输入，每次以 ask-1 随机访问。
 * 关键边界：要求每次 1<=ask<=n，当前没有越界检查。
 * 复杂度：时间 O(n+m)，存储 O(n)。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
#include <vector>
using namespace std;
int main(){
    int n;
    cin>>n;
    int m;
    cin>>m;
    
    vector<int> s;
    for(int i=0;i<n;i++){
        int student;
        cin>>student;
        s.push_back(student);
    }
    
    for(int i=0;i<m;i++){
        int ask;
        cin>>ask;
        cout<<s[ask-1]<<endl;
    }
    return 0;
}