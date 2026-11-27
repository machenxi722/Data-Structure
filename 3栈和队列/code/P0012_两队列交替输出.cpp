/*
 * 题目：P0012 两队列交替输出
 * 来源：DS_TEST/homework/6.1.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·容量待核对。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：将 1…n 分成前 ceil(n/2) 个与剩余部分，两队列交替输出。
 * 考察知识点：DS03-025 非循环顺序队：front/rear 含义、初始化、判空/满、入队、出队、取队头
 * 思路：先分别入队，再按 q1/q2 次序出队；奇数长度时 q1 多一个元素。
 * 关键边界：队列数组各有 1005 个元素；在 n>=0 下需 ceil(n/2)<=1005。操作函数本身没有空满保护。
 * 复杂度：时间 O(n)；当前两个固定数组辅助空间 O(1)。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
#include <iostream>
using namespace std;
//手动实现队列类
class Queue{
    private:
    int arr[1005];
    int front=0;
    int rear=0;
    public:
    void enqueue(int x){
        arr[rear]=x;
        rear++;
    }
    bool isEmpty(){
        if(front==rear){
            return true;
        }else{
            return false;
        }
    }
    void dequeue(){
        front++;
    }
    int Front(){
        return arr[front];
    }
    int size(){
        int s=rear-front;
        return s;
    }
};
int main(){
    int n;
    cin>>n;
    Queue q1;
    Queue q2;
    int i=1;
    while(i<=(n+1)/2){
        q1.enqueue(i);
        i++;
    }
    while(i<=n){
        q2.enqueue(i);
        i++;
    }
    int j=1;
    while(j<=n){
        if(!q1.isEmpty()){
            cout<<q1.Front()<<" ";
            q1.dequeue();
            j++;
        }
        if(!q2.isEmpty()){
            cout<<q2.Front()<<" ";
            q2.dequeue();
            j++;
        }
    }
    return 0;
}