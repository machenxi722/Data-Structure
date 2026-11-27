/*
 * 题目：P0014 医院挂号循环队列
 * 来源：DS_TEST/lab/1.4.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·静态未见主要逻辑问题。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：容量 10 的挂号队列，支持登记、叫号、人数、队列展示及退出。
 * 考察知识点：DS03-028 循环队列长度 `(rear-front+M)%M`；DS03-030 front+count 形式的循环队列：推导队尾，利用 count 区分空满并使用全部容量
 * 思路：front/rear 循环推进，count 区分空满；按 (front+i)%n 展示逻辑顺序。
 * 关键边界：满队拒绝登记，空队拒绝叫号；名字使用 >> 读取，不支持空格。
 * 复杂度：队列位置更新 O(1)，展示 k 人 O(k)，另计姓名复制/输出长度；存储所有等待姓名。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
#include <string>
#include <vector>
using namespace std;
class ccqueue{
    private:
    vector<string> arr;
    int front=0;
    int rear=0;
    int n;
    int count=0;//当前数量
    public:
    ccqueue(int k){
        n=k;
        arr.resize(n);
        //resize是vector的函数
    }
    bool empty(){
        if(count==0){
            return true;
        }else{
            return false;
        }
    }
    bool full(){
        if(count==n){
            return true;
        }else{
            return false;
        }
    }
    void enqueue(string name){
        if(full()){
            cout<<"今日号已满"<<endl;
            return;
        }
        arr[rear]=name;
        //一定要取模运算
        rear=(rear+1)%n;
        count++;
        cout<<name<<" registered successfully! Current waiting count: "<<count<<endl;
    }
    void dequeue(){
        if(empty()){
            cout<<"No patients waiting!"<<endl;
            return;
        }
        string name=arr[front];
        front=(front+1)%n;
        count--;
        cout<<name<<", please proceed! Remaining waiting count: "<<count<<endl;
    }
    void size(){
        cout<<"Current waiting count: "<<count<<endl;
    }
    void show(){
        if(empty()){
            cout<<"No patients currently waiting!"<<endl;
            return;
        }
        cout<<"Current queue status:"<<endl;
        for(int i=0;i<count;i++){
            cout<<i+1<<". "<<arr[(front+i)%n]<<endl;
        }
    }
};
int main(){
    ccqueue q=ccqueue(10);
    int op;
    while(cin>>op){
        if(op==1){
            string name;
            cin>>name;
            q.enqueue(name);
        }else if(op==2){
            q.dequeue();
        }else if(op==3){
            q.size();
        }else if(op==4){
            q.show();
        }else if(op==5){
            cout<<"System exited";
            break;
        }else{
            cout<<"Invalid choice, please try again!"<<endl;
        }
    }
    return 0;
}