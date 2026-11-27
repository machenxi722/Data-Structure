/*
 * 题目：P0005 附近重复元素的枚举判断
 * 来源：DS_TEST/lab/1.2.cpp（原题号/文件名保留于此；按内容归章）
 * 检查标注：已写完·静态未见主要逻辑问题。仅静态阅读，未编译、运行或测试。
 * 题意依据：以下按原代码及原注释整理；未提供独立题面，不能据此确认整章题目齐全。
 * 题意：判断是否存在值相等且下标距离不超过 k 的两个不同元素。
 * 考察知识点：DS01-025 顺序、循环、嵌套循环的频度分析；DS01-029 辅助空间复杂度：临时变量、临时数组、共享输入空间与调用时复制的区别，避免重复计数
 * 思路：枚举所有 i<j，检查相等与距离条件。
 * 关键边界：空数组和单元素数组返回 No；未找到数据范围，不能据此确认平方时间是否满足时限。
 * 复杂度：时间 O(n²)；arr 按值传递会复制整个数组，额外空间 O(n)。
 * 可移植性：用到相关声明但未显式包含 <cstdlib>（abs）；不应依赖其他头文件间接引入。
 * 归档约定：保留原程序全部语句与原注释，仅补充说明；未修复上述问题。
 */
//vector was not declared	缺少头文件
//expected primary-expression	vector 未被识别
//distance is ambiguous	函数名称冲突
//arr was not declared	前面的声明失败
//expression list treated as compound expression	函数参数类型无法正确解析
#include <iostream>
#include <vector>
using namespace std;
bool dist(vector<int> arr,int k){
    bool dt=false;
    for(int i=0;i<arr.size();i++){
        for(int j=i+1;j<arr.size();j++){
            if(arr[i]==arr[j]&&(abs(i-j)<=k)){
                dt=true;
            }
        }
    }
    return dt;
}
int main(){
    int k;
    cin>>k;
    int n;
    cin>>n;
    vector<int> arr(n);//这样创建初始值都是0，易错点
    for(int i=0;i<n;i++){
        cin>>arr[i];
    }
    if(dist(arr,k)==true){
        cout<<"Yes";
    }else{
        cout<<"No";
    }
    return 0;
}