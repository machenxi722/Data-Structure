/*
 * 题目：P0013 覆盖最旧元素的循环队列
 * 来源：DS_TEST/train/3.2.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·容量与命令待核对。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：容量 k 的队列，满时新入队覆盖最旧值；支持出队、取最旧/最新值。
 * 考察知识点：DS03-026 假溢出及循环数组；DS03-030 front+count 形式的循环队列：推导队尾，利用 count 区分空满并使用全部容量
 * 思路：count 判空满，满时先移动 front，随后在 rear 写入并取模推进。
 * 关键边界：要求 0<=k<=105；k=0 时入队直接返回。空队返回 -1 与合法值 -1 无法区分；入队字符串按 substr(8) 解析，需核对命令格式。
 * 复杂度：每次队列操作 O(1)，另加命令读取/数字解析时间；固定数组空间 O(1)。
 * 可移植性：用到相关声明但未显式包含 <string>；不应依赖其他头文件间接引入。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
using namespace std;
class ccqueue{
    private:
    int arr[105];
    int front=0;
    int rear=0;
    int n;
    int count=0;
    public:
    ccqueue(int k){
        n=k;
    }
    bool empty(){
        if(count==0)return true;
        return false;
    }
    bool full(){
        if(count==n)return true;
        return false;
    }
    void enqueue(int x){
        if(n==0)return;
        if(full()){
            front=(front+1)%n;
        }else{
            count++;
        }
        arr[rear]=x;
        rear=(rear+1)%n;
    }
    int dequeue(){
        if(empty()){
            return -1;
        }else{
            int x=arr[front];
            front=(front+1)%n;
            count--;
            return x;
        }
    }
    int getfront(){
        if(empty())return -1;
        return arr[front];
    }
    int getback(){
        if(empty())return -1;
        return arr[(rear-1+n)%n];
    }
};
int main(){
    int k;
    cin>>k;
    ccqueue cq(k);
    int m;
    cin>>m;
    cin.ignore();
    for(int i=0;i<m;i++){
        string t;
        getline(cin,t);
        if(t=="dequeue"){
            if(cq.empty()){
                cout<<-1<<endl;
            }else{
                
                cout<<cq.dequeue()<<endl;
            }
        }else if(t=="get_oldest"){
            cout<<cq.getfront()<<endl;
        }else if(t=="get_latest"){
            cout<<cq.getback()<<endl;
        }else{
            string x=t.substr(8);
            int m=stoi(x);
            cq.enqueue(m);
        }
    }
    return 0;
}