// 稳定题号按原归档顺序；sourceAnswers保留原答案，answers为判题答案。Q0134按原解析表校正为B。
window.QUESTION_BANK = {
  "questions": [
    {
      "id": "Q0001",
      "sourceNumber": 1,
      "sourceId": "20259",
      "kind": "choice",
      "bodyHtml": "<div><p>19. [全国联考2014]用希尔排序方法对一个数据序列进行排序时，若第 1 趟排序结果为 9,1,4,13,7,8,20,23,15,则该趟排序采用的增量（间隔）可能是(<span class=\"blank\">____</span> )。<br></p><p>A.  2<br></p><p>B.  3<br></p><p>C.  4<br></p><p>D.  5<br></p></div>",
      "text": "19. [全国联考2014]用希尔排序方法对一个数据序列进行排序时，若第 1 趟排序结果为 9,1,4,13,7,8,20,23,15,则该趟排序采用的增量（间隔）可能是(____ )。\nA.  2\nB.  3\nC.  4\nD.  5",
      "answers": [
        "B"
      ],
      "explanationHtml": "<span><p>希尔排序又称为缩小增量排序。如果第1趟的增量为2，分为2个子序列，所有距离为2的元素放在同一个子序列中，对每个子序列中分别实行直接插入排序，那么子序列第1趟排序结果分别为&lt;9, 4, 7, 20, 15&gt;和&lt;1, 13, 8, 23&gt;, 子序列无序，不符合；如果第1趟的增量为3，那么3个子序列第1趟排序结果分别为&lt;9, 13, 20&gt;, &lt;1, 7, 23&gt;和&lt;4, 8, 15&gt;, 子序列有序，符合；如果第1趟的增量为4，那么4个子序列第1趟排序结果分别为&lt;9, 7, 15&gt;, &lt;1, 8&gt;, &lt;4, 20&gt;和&lt;13, 23&gt;, 子序列无序，不符合；如果第1趟的增量为5，那么5个子序列第1趟排序结果分别为&lt;9, 8&gt;, &lt;1, 20&gt;, &lt;4, 23&gt;, &lt;13, 15&gt;和&lt;7&gt;, 子序列无序，不符合。因此，第1趟排序采用的增量可能是3。</p></span>",
      "explanationText": "希尔排序又称为缩小增量排序。如果第1趟的增量为2，分为2个子序列，所有距离为2的元素放在同一个子序列中，对每个子序列中分别实行直接插入排序，那么子序列第1趟排序结果分别为<9, 4, 7, 20, 15>和<1, 13, 8, 23>, 子序列无序，不符合；如果第1趟的增量为3，那么3个子序列第1趟排序结果分别为<9, 13, 20>, <1, 7, 23>和<4, 8, 15>, 子序列有序，符合；如果第1趟的增量为4，那么4个子序列第1趟排序结果分别为<9, 7, 15>, <1, 8>, <4, 20>和<13, 23>, 子序列无序，不符合；如果第1趟的增量为5，那么5个子序列第1趟排序结果分别为<9, 8>, <1, 20>, <4, 23>, <13, 15>和<7>, 子序列无序，不符合。因此，第1趟排序采用的增量可能是3。",
      "explanationSource": "原题解析",
      "chapter": 10,
      "tags": [
        "希尔排序"
      ],
      "knowledgePoints": [
        "DS10-011"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0002",
      "sourceNumber": 2,
      "sourceId": "20258",
      "kind": "choice",
      "bodyHtml": "<div><p>20. [全国联考2014]下列选项中，不可能是快速排序第 2 趟排序结果的是(<span class=\"blank\">____</span> )。<br></p><p>A.  2,3,5,4,6,7,9<br></p><p>B.  2,7,5,6,4,3,9<br></p><p>C.  3,2,5,4,7,6,9<br></p><p>D.  4,2,3,5,7,6,9<br></p></div>",
      "text": "20. [全国联考2014]下列选项中，不可能是快速排序第 2 趟排序结果的是(____ )。\nA.  2,3,5,4,6,7,9\nB.  2,7,5,6,4,3,9\nC.  3,2,5,4,7,6,9\nD.  4,2,3,5,7,6,9",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span><p>快速排序的第i趟排序结果中，至少有i个元素处于最终位置。本题序列最终排序结果为2, 3, 4, 5, 6, 7, 9。选项A, 2, 3, 6, 7, 9均处于最终位置，因此可能是快速排序第2趟排序结果。选项B, 2, 9均处于最终位置，因此可能是快速排序第2趟排序结果。选项C, 只有9处于最终位置，因此不可能是快速排序第2趟排序结果。选项D,5,9均处于最终位置，因此可能是快速排序第2趟排序结果。</p></span>",
      "explanationText": "快速排序的第i趟排序结果中，至少有i个元素处于最终位置。本题序列最终排序结果为2, 3, 4, 5, 6, 7, 9。选项A, 2, 3, 6, 7, 9均处于最终位置，因此可能是快速排序第2趟排序结果。选项B, 2, 9均处于最终位置，因此可能是快速排序第2趟排序结果。选项C, 只有9处于最终位置，因此不可能是快速排序第2趟排序结果。选项D,5,9均处于最终位置，因此可能是快速排序第2趟排序结果。",
      "explanationSource": "原题解析",
      "chapter": 10,
      "tags": [
        "快速排序"
      ],
      "knowledgePoints": [
        "DS10-019"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0003",
      "sourceNumber": 3,
      "sourceId": "20257",
      "kind": "choice",
      "bodyHtml": "<div><p>21. [全国联考2013]对给定的关键字序列 110,119,007,911,114,120,122 进行基数排序，则第 2 趟分配收集后得到的关键字序列是(<span class=\"blank\">____</span> )。<br></p><p>A.  007,110,119,114,911,120,122<br></p><p>B.  007,110,119,114,911,122,120<br></p><p>C.  007,110,911,114,119,120,122<br></p><p>D.  110,120,911,122,114,007,119<br></p></div>",
      "text": "21. [全国联考2013]对给定的关键字序列 110,119,007,911,114,120,122 进行基数排序，则第 2 趟分配收集后得到的关键字序列是(____ )。\nA.  007,110,119,114,911,120,122\nB.  007,110,119,114,911,122,120\nC.  007,110,911,114,119,120,122\nD.  110,120,911,122,114,007,119",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span><p>根据MSD(最高位优先)基数排序，第1趟是按照百位数字的大小进行排序的，第2趟是按照十位数字的大小进行排序的，第3趟是按照个位数字的大小进行排序的。根据LSD(最低位优先)基数排序，第1趟是按照个位数字的大小进行排序的，第2趟是按照十位数字的大小进行排序的，第3趟是按照百位数字的大小进行排序的。由此可知，只有选项C符合LSD基数排序第2趟分配收集后得到的关键字序列。</p></span>",
      "explanationText": "根据MSD(最高位优先)基数排序，第1趟是按照百位数字的大小进行排序的，第2趟是按照十位数字的大小进行排序的，第3趟是按照个位数字的大小进行排序的。根据LSD(最低位优先)基数排序，第1趟是按照个位数字的大小进行排序的，第2趟是按照十位数字的大小进行排序的，第3趟是按照百位数字的大小进行排序的。由此可知，只有选项C符合LSD基数排序第2趟分配收集后得到的关键字序列。",
      "explanationSource": "原题解析",
      "chapter": 10,
      "tags": [
        "基数排序"
      ],
      "knowledgePoints": [
        "DS10-043"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0004",
      "sourceNumber": 4,
      "sourceId": "20256",
      "kind": "choice",
      "bodyHtml": "<div><p>22. [全国联考2012]在内部排序过程中，对尚未确定最终位置的所有元素进行一遍处理称为一趟排序。下列排序方法中，每一趟排序结束时都至少能够确定一个元素最终位置的方法是(<span class=\"blank\">____</span> )。<br>I. 简单选择排序<br>II. 希尔排序<br>III. 快速排序<br>IV. 堆排序<br>V. 二路归并排序<br></p><p>A.  仅 I、III、IV<br></p><p>B.  仅 I、III、V<br></p><p>C.  仅 II、III、IV<br></p><p>D.  仅 III、IV、V<br></p></div>",
      "text": "22. [全国联考2012]在内部排序过程中，对尚未确定最终位置的所有元素进行一遍处理称为一趟排序。下列排序方法中，每一趟排序结束时都至少能够确定一个元素最终位置的方法是(____ )。\nI. 简单选择排序\nII. 希尔排序\nIII. 快速排序\nIV. 堆排序\nV. 二路归并排序\nA.  仅 I、III、IV\nB.  仅 I、III、V\nC.  仅 II、III、IV\nD.  仅 III、IV、V",
      "answers": [
        "A"
      ],
      "explanationHtml": "<span><p>每一趟排序结束时都至少能够确定一个元素的最终位置，这样的排序方法有简单选择排序、快速排序和堆排序。</p></span>",
      "explanationText": "每一趟排序结束时都至少能够确定一个元素的最终位置，这样的排序方法有简单选择排序、快速排序和堆排序。",
      "explanationSource": "原题解析",
      "chapter": 10,
      "tags": [
        "堆与Top-k"
      ],
      "knowledgePoints": [
        "DS10-025"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0005",
      "sourceNumber": 5,
      "sourceId": "20255",
      "kind": "choice",
      "bodyHtml": "<div><p>23. [全国联考2012]对一待排序列分别进行折半插入排序和直接插入排序，两者之间可能的不同之处是(<span class=\"blank\">____</span> )。<br></p><p>A.  排序的总趟数<br></p><p>B.  元素的移动次数<br></p><p>C.  使用辅助空间的数量<br></p><p>D.  元素之间的比较次数<br></p></div>",
      "text": "23. [全国联考2012]对一待排序列分别进行折半插入排序和直接插入排序，两者之间可能的不同之处是(____ )。\nA.  排序的总趟数\nB.  元素的移动次数\nC.  使用辅助空间的数量\nD.  元素之间的比较次数",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>折半插入排序和直接插入排序都是原地排序，但不同的是，折半插入排序是在有序区采用折半查找插入元素位置，当排序元素的个数较多时，元素之间的比较次数便会减少，但是元素的移动次数不会减少，排序的总趟数也不会减少，辅助空间都为O(1)。</p></span>",
      "explanationText": "折半插入排序和直接插入排序都是原地排序，但不同的是，折半插入排序是在有序区采用折半查找插入元素位置，当排序元素的个数较多时，元素之间的比较次数便会减少，但是元素的移动次数不会减少，排序的总趟数也不会减少，辅助空间都为O(1)。",
      "explanationSource": "原题解析",
      "chapter": 10,
      "tags": [
        "插入排序"
      ],
      "knowledgePoints": [
        "DS10-006"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0006",
      "sourceNumber": 6,
      "sourceId": "20254",
      "kind": "choice",
      "bodyHtml": "<div><p>24. [全国联考2011]为实现快速排序算法，待排序序列宜采用的存储方式是(<span class=\"blank\">____</span> )。<br></p><p>A.  顺序存储<br></p><p>B.  散列存储<br></p><p>C.  链式存储<br></p><p>D.  索引存储<br></p></div>",
      "text": "24. [全国联考2011]为实现快速排序算法，待排序序列宜采用的存储方式是(____ )。\nA.  顺序存储\nB.  散列存储\nC.  链式存储\nD.  索引存储",
      "answers": [
        "A"
      ],
      "explanationHtml": "<span><p>在快速排序算法中，既需要从前向后查找，又需要从后向前查找，要求存储结构具有随机存储特征，可以通过下标直接访问，因此待排序序列宜采用顺序存储。</p></span>",
      "explanationText": "在快速排序算法中，既需要从前向后查找，又需要从后向前查找，要求存储结构具有随机存储特征，可以通过下标直接访问，因此待排序序列宜采用顺序存储。",
      "explanationSource": "原题解析",
      "chapter": 10,
      "tags": [
        "快速排序"
      ],
      "knowledgePoints": [
        "DS10-019"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0007",
      "sourceNumber": 7,
      "sourceId": "20230",
      "kind": "choice",
      "bodyHtml": "<div>33．下列排序算法中，（）是稳定的排序。【中国科学院大学2020年】<br><p>A. 希尔排序  </p><p>B. 冒泡排序  </p><p>C. 快速排序  </p><p>D. 堆排序<br></p> <span class=\"blank\">____</span> </div>",
      "text": "33．下列排序算法中，（）是稳定的排序。【中国科学院大学2020年】\nA. 希尔排序  \nB. 冒泡排序  \nC. 快速排序  \nD. 堆排序\n ____",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>稳定性要求相等关键字的相对次序不变。冒泡排序只交换严格逆序的相邻元素，因而稳定；希尔、快速、堆排序可能让相等元素越过彼此。</p>",
      "explanationText": "稳定性要求相等关键字的相对次序不变。冒泡排序只交换严格逆序的相邻元素，因而稳定；希尔、快速、堆排序可能让相等元素越过彼此。",
      "explanationSource": "整理补充解析",
      "chapter": 10,
      "tags": [
        "排序稳定性"
      ],
      "knowledgePoints": [
        "DS10-004"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0008",
      "sourceNumber": 8,
      "sourceId": "20229",
      "kind": "choice",
      "bodyHtml": "<div>34．若需要在 O(nlog₂n) 的时间内完成对一个数组的排序，且要求排序是稳定的，则可选<br>择的排序方法是（）。【浙江理工大学2019年】<br><p>A. 快速排序  </p><p>B. 归并排序  </p><p>C. 堆排序  </p><p>D. 直接插入排序<br></p> <span class=\"blank\">____</span> </div>",
      "text": "34．若需要在 O(nlog₂n) 的时间内完成对一个数组的排序，且要求排序是稳定的，则可选\n择的排序方法是（）。【浙江理工大学2019年】\nA. 快速排序  \nB. 归并排序  \nC. 堆排序  \nD. 直接插入排序\n ____",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>二路归并每层处理 n 个元素，共约 log₂n 层；合并时相等元素先取左段即可保持稳定。插入排序虽稳定，平均和最坏时间为 O(n²)。</p>",
      "explanationText": "二路归并每层处理 n 个元素，共约 log₂n 层；合并时相等元素先取左段即可保持稳定。插入排序虽稳定，平均和最坏时间为 O(n²)。",
      "explanationSource": "整理补充解析",
      "chapter": 10,
      "tags": [
        "排序稳定性"
      ],
      "knowledgePoints": [
        "DS10-004"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0009",
      "sourceNumber": 9,
      "sourceId": "20228",
      "kind": "choice",
      "bodyHtml": "<div>35．一组记录的排序码为（46，79，56，38，40，84），则利用堆排序的方法建立的初始堆<br>为（）。【浙江理工大学2019年】<br><p>A. 79,46,56,38,40,84    </p><p>B. 84,79,56,46,40,38<br></p><p>C. 84,79,56,38,40,46    </p><p>D. 84,56,79,40,46,38<br></p> <span class=\"blank\">____</span> </div>",
      "text": "35．一组记录的排序码为（46，79，56，38，40，84），则利用堆排序的方法建立的初始堆\n为（）。【浙江理工大学2019年】\nA. 79,46,56,38,40,84    \nB. 84,79,56,46,40,38\nC. 84,79,56,38,40,46    \nD. 84,56,79,40,46,38\n ____",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>按从最后一个非叶结点到根的次序向下筛选：先让84替换56，再让79保留，最后将46下沉到56原来的位置，得到84,79,56,38,40,46。其他合法堆形也不一定是本题建堆流程的结果。</p>",
      "explanationText": "按从最后一个非叶结点到根的次序向下筛选：先让84替换56，再让79保留，最后将46下沉到56原来的位置，得到84,79,56,38,40,46。其他合法堆形也不一定是本题建堆流程的结果。",
      "explanationSource": "整理补充解析",
      "chapter": 10,
      "tags": [
        "堆与Top-k"
      ],
      "knowledgePoints": [
        "DS10-029"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0010",
      "sourceNumber": 10,
      "sourceId": "20227",
      "kind": "choice",
      "bodyHtml": "<div>36．下列关于堆的描述，错误的是（）。【中国计量大学2019年】<br><p>A. 堆是满二叉树<br></p><p>B. 大根堆的树根关键字大于其子树中的所有节点的关键字<br></p><p>C. 堆一般用数组来表示<br></p><p>D. 大根堆的右子树中所有节点的关键字小于树根关键字<br></p> <span class=\"blank\">____</span> </div>",
      "text": "36．下列关于堆的描述，错误的是（）。【中国计量大学2019年】\nA. 堆是满二叉树\nB. 大根堆的树根关键字大于其子树中的所有节点的关键字\nC. 堆一般用数组来表示\nD. 大根堆的右子树中所有节点的关键字小于树根关键字\n ____",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>堆的形状是完全二叉树，不要求每层都满。大根堆满足双亲关键字不小于孩子；题中“大于”按无重复关键字的惯用前提理解。</p>",
      "explanationText": "堆的形状是完全二叉树，不要求每层都满。大根堆满足双亲关键字不小于孩子；题中“大于”按无重复关键字的惯用前提理解。",
      "explanationSource": "整理补充解析",
      "chapter": 10,
      "tags": [
        "堆与Top-k"
      ],
      "knowledgePoints": [
        "DS10-025"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0011",
      "sourceNumber": 11,
      "sourceId": "20226",
      "kind": "choice",
      "bodyHtml": "<div>37．下列序列中，（）是执行第1趟快速排序后所得的序列。【中国科学院大学2015年】<br><p>A. [68,11,18,69] [23,93,73]<br></p><p>B. [68,11,69,23] [18,93,73]<br></p><p>C. [93,73] [68,11,69,23,18]<br></p><p>D. [73,11,69,23,18] [93,68]<br></p> <span class=\"blank\">____</span> </div>",
      "text": "37．下列序列中，（）是执行第1趟快速排序后所得的序列。【中国科学院大学2015年】\nA. [68,11,18,69] [23,93,73]\nB. [68,11,69,23] [18,93,73]\nC. [93,73] [68,11,69,23,18]\nD. [73,11,69,23,18] [93,68]\n ____",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>划分后基准两侧必须满足大小分隔，不要求两段内部有序。C 可解释为以68为分界的降序划分：左段93、73均大于68，右侧其余元素均小于68。题面未写排序方向，不能默认升序后再否定C。</p>",
      "explanationText": "划分后基准两侧必须满足大小分隔，不要求两段内部有序。C 可解释为以68为分界的降序划分：左段93、73均大于68，右侧其余元素均小于68。题面未写排序方向，不能默认升序后再否定C。",
      "explanationSource": "整理补充解析",
      "chapter": 10,
      "tags": [
        "快速排序"
      ],
      "knowledgePoints": [
        "DS10-019"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0012",
      "sourceNumber": 12,
      "sourceId": "20225",
      "kind": "choice",
      "bodyHtml": "<div>38．在下列排序算法中，平均时间复杂度为 O(nlog₂n) 的是()。【杭州师范大学2017年】<br><p>A. 直接插入排序（Insertion sort）<br></p><p>B. 快速排序（Quick sort）<br></p><p>C. 起泡排序（Bubble sort）<br></p><p>D. 基数排序（Radix sort）<br>　　　　　　　　　　　　　　　<br></p> <span class=\"blank\">____</span> </div>",
      "text": "38．在下列排序算法中，平均时间复杂度为 O(nlog₂n) 的是()。【杭州师范大学2017年】\nA. 直接插入排序（Insertion sort）\nB. 快速排序（Quick sort）\nC. 起泡排序（Bubble sort）\nD. 基数排序（Radix sort）\n ____",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>快速排序平均划分较均衡，递推得到 O(n log n)；直接插入和冒泡平均为 O(n²)。基数排序按位处理，通常记为 O(d(n+r))。</p>",
      "explanationText": "快速排序平均划分较均衡，递推得到 O(n log n)；直接插入和冒泡平均为 O(n²)。基数排序按位处理，通常记为 O(d(n+r))。",
      "explanationSource": "整理补充解析",
      "chapter": 10,
      "tags": [
        "排序算法比较"
      ],
      "knowledgePoints": [
        "DS10-047"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0013",
      "sourceNumber": 13,
      "sourceId": "20223",
      "kind": "choice",
      "bodyHtml": "<div>1. [中国计量大学2019年]在一个无序数据序列上进行查找，分别采用以下算法，速度最快的是（）。<br><p>A. 折半查找<br></p><p>B. 顺序查找<br></p><p>C. 二叉排序树查找<br></p><p>D. 哈希表查找<br></p> <span class=\"blank\">____</span> </div>",
      "text": "1. [中国计量大学2019年]在一个无序数据序列上进行查找，分别采用以下算法，速度最快的是（）。\nA. 折半查找\nB. 顺序查找\nC. 二叉排序树查找\nD. 哈希表查找\n ____",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>按散列函数定位且装填因子适当时，哈希查找平均接近 O(1)。顺序查找为 O(n)，未平衡的二叉排序树还可能退化。这里比较的是通常平均性能，并非哈希的最坏保证。</p>",
      "explanationText": "按散列函数定位且装填因子适当时，哈希查找平均接近 O(1)。顺序查找为 O(n)，未平衡的二叉排序树还可能退化。这里比较的是通常平均性能，并非哈希的最坏保证。",
      "explanationSource": "整理补充解析",
      "chapter": 9,
      "tags": [
        "查找方法与效率"
      ],
      "knowledgePoints": [
        "DS09-001"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0014",
      "sourceNumber": 14,
      "sourceId": "20222",
      "kind": "choice",
      "bodyHtml": "<div>2. [宁波大学2016年]若有序表的关键字序列为(b, c, d, e, f，g, q, r, s, t)，则在二分查找关键字b的过程中，先后进行比较的关键字依次为（）<br><p>A. f, c, b<br></p><p>B. f, d, b<br></p><p>C. g, c, b<br></p><p>D. g, d, b<br></p> <span class=\"blank\">____</span> </div>",
      "text": "2. [宁波大学2016年]若有序表的关键字序列为(b, c, d, e, f，g, q, r, s, t)，则在二分查找关键字b的过程中，先后进行比较的关键字依次为（）\nA. f, c, b\nB. f, d, b\nC. g, c, b\nD. g, d, b\n ____",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>用向下取整的中点：10个元素先比较第5个 f，再在前4个中比较第2个 c，最后比较 b。</p>",
      "explanationText": "用向下取整的中点：10个元素先比较第5个 f，再在前4个中比较第2个 c，最后比较 b。",
      "explanationSource": "整理补充解析",
      "chapter": 9,
      "tags": [
        "折半查找"
      ],
      "knowledgePoints": [
        "DS09-010"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0015",
      "sourceNumber": 15,
      "sourceId": "20221",
      "kind": "choice",
      "bodyHtml": "<div>3. [扬州大学2019年]用n个值构造一棵二叉排序树，它的最大高度为（）。<br><p>A. n / 2<br></p><p>B. n<br></p><p>C. n ** 1/2<br></p><p>D. 2n<br></p> <span class=\"blank\">____</span> </div>",
      "text": "3. [扬州大学2019年]用n个值构造一棵二叉排序树，它的最大高度为（）。\nA. n / 2\nB. n\nC. n ** 1/2\nD. 2n\n ____",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>按单调顺序插入时，二叉排序树可以退化为单链，共 n 层，所以最大高度为 n；平衡性不是普通二叉排序树自动满足的性质。</p>",
      "explanationText": "按单调顺序插入时，二叉排序树可以退化为单链，共 n 层，所以最大高度为 n；平衡性不是普通二叉排序树自动满足的性质。",
      "explanationSource": "整理补充解析",
      "chapter": 9,
      "tags": [
        "二叉排序树"
      ],
      "knowledgePoints": [
        "DS09-026"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0016",
      "sourceNumber": 16,
      "sourceId": "20220",
      "kind": "choice",
      "bodyHtml": "<div>4. [广东工业大学2017年]分别用下列序列构造一棵二叉排序树，与用其他三个序列构造结果不同的是(<span class=\"blank\">____</span> )。<br><p>A. (4.2,6,3,5,7)<br></p><p>B. (4,2,3,7,5,6)<br></p><p>C. (4,6.2,7,5.3)<br></p><p>D. (4,6,5,2,7,3)<br></p></div>",
      "text": "4. [广东工业大学2017年]分别用下列序列构造一棵二叉排序树，与用其他三个序列构造结果不同的是(____ )。\nA. (4.2,6,3,5,7)\nB. (4,2,3,7,5,6)\nC. (4,6.2,7,5.3)\nD. (4,6,5,2,7,3)",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>按小于走左、大于走右逐个插入。B 在插入7后再插入5、6，会形成7的左孩子5、5的右孩子6；其他序列的右子树以6为根。原选项中部分逗号误写为点，按整数分隔理解。</p>",
      "explanationText": "按小于走左、大于走右逐个插入。B 在插入7后再插入5、6，会形成7的左孩子5、5的右孩子6；其他序列的右子树以6为根。原选项中部分逗号误写为点，按整数分隔理解。",
      "explanationSource": "整理补充解析",
      "chapter": 9,
      "tags": [
        "二叉排序树"
      ],
      "knowledgePoints": [
        "DS09-026"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0017",
      "sourceNumber": 17,
      "sourceId": "20219",
      "kind": "choice",
      "bodyHtml": "<div>5. [广东工业大学2017年]在平衡二叉树中，节点的平衡因子的绝对值不能超过(<span class=\"blank\">____</span> )。<br><p>A. 1<br></p><p>B. 0<br></p><p>C. 2<br></p><p>D. 3<br></p></div>",
      "text": "5. [广东工业大学2017年]在平衡二叉树中，节点的平衡因子的绝对值不能超过(____ )。\nA. 1\nB. 0\nC. 2\nD. 3",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>AVL要求每个结点左右子树高度差的绝对值不超过1，平衡因子只能为−1、0、1。</p>",
      "explanationText": "AVL要求每个结点左右子树高度差的绝对值不超过1，平衡因子只能为−1、0、1。",
      "explanationSource": "整理补充解析",
      "chapter": 9,
      "tags": [
        "AVL平衡树"
      ],
      "knowledgePoints": [
        "DS09-030"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0018",
      "sourceNumber": 18,
      "sourceId": "20218",
      "kind": "choice",
      "bodyHtml": "<div><p>6. [杭州师范大学2017年]设线性表的长度为n，则顺序查找成功的平均比较次数为（）。<br></p><p>A. n<br></p><p>B. n/2<br></p><p>C. (n+1)/2<br></p><p>D. (n-1)/2<br></p></div>",
      "text": "6. [杭州师范大学2017年]设线性表的长度为n，则顺序查找成功的平均比较次数为（）。\nA. n\nB. n/2\nC. (n+1)/2\nD. (n-1)/2",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>等概率成功查找时，比较次数为1到n，平均值为(1+2+…+n)/n=(n+1)/2。失败查找和不等概率情形不能直接套此式。</p>",
      "explanationText": "等概率成功查找时，比较次数为1到n，平均值为(1+2+…+n)/n=(n+1)/2。失败查找和不等概率情形不能直接套此式。",
      "explanationSource": "整理补充解析",
      "chapter": 9,
      "tags": [
        "顺序查找ASL"
      ],
      "knowledgePoints": [
        "DS09-006"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0019",
      "sourceNumber": 19,
      "sourceId": "20215",
      "kind": "choice",
      "bodyHtml": "<div>设有5000个待排序的记录关键字，如果需要用最快的方法选出其中最小的10个记录关键字，则用下列()方法可以达到此目的 [常州大学2022年]<p>A. 快速排序</p><p>B. 堆排序</p><p>C. 归并排序</p><p>D. 插入排序</p> <span class=\"blank\">____</span> </div>",
      "text": "设有5000个待排序的记录关键字，如果需要用最快的方法选出其中最小的10个记录关键字，则用下列()方法可以达到此目的 [常州大学2022年]A. 快速排序\nB. 堆排序\nC. 归并排序\nD. 插入排序\n ____",
      "answers": [
        "B"
      ],
      "explanationHtml": "<span>堆排序可在O(n + klog n)时间内获取前k个最小元素，效率最优。</span>",
      "explanationText": "堆排序可在O(n + klog n)时间内获取前k个最小元素，效率最优。",
      "explanationSource": "原题解析",
      "chapter": 10,
      "tags": [
        "堆与Top-k"
      ],
      "knowledgePoints": [
        "DS10-032"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0020",
      "sourceNumber": 20,
      "sourceId": "20214",
      "kind": "choice",
      "bodyHtml": "<div>设有n个待排序的记录关键字，则在堆排序中需要()个辅助记录单元 [常州大学2022年]<p>A. 1</p><p>B. n</p><p>C. nlog₂n</p><p>D. n²</p> <span class=\"blank\">____</span> </div>",
      "text": "设有n个待排序的记录关键字，则在堆排序中需要()个辅助记录单元 [常州大学2022年]A. 1\nB. n\nC. nlog₂n\nD. n²\n ____",
      "answers": [
        "A"
      ],
      "explanationHtml": "<span>堆排序仅需1个临时存储单元用于交换元素。</span>",
      "explanationText": "堆排序仅需1个临时存储单元用于交换元素。",
      "explanationSource": "原题解析",
      "chapter": 10,
      "tags": [
        "堆与Top-k"
      ],
      "knowledgePoints": [
        "DS10-025"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0021",
      "sourceNumber": 21,
      "sourceId": "20213",
      "kind": "choice",
      "bodyHtml": "<div>以下排序算法中，占用辅助空间最多的是 [暨南大学2022年]<p>A. 堆排序</p><p>B. 希尔排序</p><p>C. 快速排序</p><p>D. 归并排序</p> <span class=\"blank\">____</span> </div>",
      "text": "以下排序算法中，占用辅助空间最多的是 [暨南大学2022年]A. 堆排序\nB. 希尔排序\nC. 快速排序\nD. 归并排序\n ____",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span>归并排序需额外O(n)空间，其他算法均为原地或O(1)/O(log n)空间。</span>",
      "explanationText": "归并排序需额外O(n)空间，其他算法均为原地或O(1)/O(log n)空间。",
      "explanationSource": "原题解析",
      "chapter": 10,
      "tags": [
        "排序算法比较"
      ],
      "knowledgePoints": [
        "DS10-047"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0022",
      "sourceNumber": 22,
      "sourceId": "20212",
      "kind": "choice",
      "bodyHtml": "<div>若数据元素序列11,12,13,7,8,9,23,4,5是采用下列排序方法之一得到的第2趟排序后的结果，则该排序算法只能是 [全国联考2009年]<p>A. 冒泡排序</p><p>B. 插入排序</p><p>C. 选择排序</p><p>D. 二路归并排序</p> <span class=\"blank\">____</span> </div>",
      "text": "若数据元素序列11,12,13,7,8,9,23,4,5是采用下列排序方法之一得到的第2趟排序后的结果，则该排序算法只能是 [全国联考2009年]A. 冒泡排序\nB. 插入排序\nC. 选择排序\nD. 二路归并排序\n ____",
      "answers": [
        "B"
      ],
      "explanationHtml": "<span>前3个元素有序，后续元素逐步插入，符合插入排序特征。</span>",
      "explanationText": "前3个元素有序，后续元素逐步插入，符合插入排序特征。",
      "explanationSource": "原题解析",
      "chapter": 10,
      "tags": [
        "排序算法比较"
      ],
      "knowledgePoints": [
        "DS10-047"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0023",
      "sourceNumber": 23,
      "sourceId": "20211",
      "kind": "choice",
      "bodyHtml": "<div>已知关键字序列5,8,12,19,28,20,15,22是小根堆，插入关键字3，调整后得到的小根堆是 [全国联考2009年]<p>A. 3,5,12,8,28,20,15,22,19</p><p>B. 3,5,12,19,20,15,22,8,28</p><p>C. 3,8,12,5,20,15,22,28,19</p><p>D. 3,12,5,8,28,20,15,22,19</p> <span class=\"blank\">____</span> </div>",
      "text": "已知关键字序列5,8,12,19,28,20,15,22是小根堆，插入关键字3，调整后得到的小根堆是 [全国联考2009年]A. 3,5,12,8,28,20,15,22,19\nB. 3,5,12,19,20,15,22,8,28\nC. 3,8,12,5,20,15,22,28,19\nD. 3,12,5,8,28,20,15,22,19\n ____",
      "answers": [
        "A"
      ],
      "explanationHtml": "<span>3需上浮至根节点，后续节点依次调整保持小根堆性质。</span>",
      "explanationText": "3需上浮至根节点，后续节点依次调整保持小根堆性质。",
      "explanationSource": "原题解析",
      "chapter": 10,
      "tags": [
        "堆与Top-k"
      ],
      "knowledgePoints": [
        "DS10-028",
        "DS10-034"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0024",
      "sourceNumber": 24,
      "sourceId": "20210",
      "kind": "choice",
      "bodyHtml": "<div>对一组数据(2,12,16,88,5,10)进行排序，若前三趟排序结果如下：第一趟结果2,12,16,5,10,88；第二趟结果2,12,5,10,16,88；第三趟结果2,5,10,12,16,88。则采用的排序方法可能是 [全国联考2010年]<p>A. 冒泡排序</p><p>B. 希尔排序</p><p>C. 归并排序</p><p>D. 基数排序</p> <span class=\"blank\">____</span> </div>",
      "text": "对一组数据(2,12,16,88,5,10)进行排序，若前三趟排序结果如下：第一趟结果2,12,16,5,10,88；第二趟结果2,12,5,10,16,88；第三趟结果2,5,10,12,16,88。则采用的排序方法可能是 [全国联考2010年]A. 冒泡排序\nB. 希尔排序\nC. 归并排序\nD. 基数排序\n ____",
      "answers": [
        "A"
      ],
      "explanationHtml": "<span>每趟将最大值沉底，符合冒泡排序特征。</span>",
      "explanationText": "每趟将最大值沉底，符合冒泡排序特征。",
      "explanationSource": "原题解析",
      "chapter": 10,
      "tags": [
        "排序算法比较"
      ],
      "knowledgePoints": [
        "DS10-047"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0025",
      "sourceNumber": 25,
      "sourceId": "20209",
      "kind": "choice",
      "bodyHtml": "<div>采用递归方式对顺序表进行快速排序。下列关于递归次数的叙述中，正确的是 [全国联考2010年]<p>A. 递归次数与初始数据的排列次序无关</p><p>B. 每次划分后，先处理较长的分区可以减少递归次数</p><p>C. 每次划分后，先处理较短的分区可以减少递归次数</p><p>D. 递归次数与每次划分后得到的分区的处理顺序无关</p> <span class=\"blank\">____</span> </div>",
      "text": "采用递归方式对顺序表进行快速排序。下列关于递归次数的叙述中，正确的是 [全国联考2010年]A. 递归次数与初始数据的排列次序无关\nB. 每次划分后，先处理较长的分区可以减少递归次数\nC. 每次划分后，先处理较短的分区可以减少递归次数\nD. 递归次数与每次划分后得到的分区的处理顺序无关\n ____",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span>递归次数由划分次数决定，与处理分区的顺序无关。</span>",
      "explanationText": "递归次数由划分次数决定，与处理分区的顺序无关。",
      "explanationSource": "原题解析",
      "chapter": 10,
      "tags": [
        "快速排序"
      ],
      "knowledgePoints": [
        "DS10-019"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0026",
      "sourceNumber": 26,
      "sourceId": "20208",
      "kind": "choice",
      "bodyHtml": "<div>已知序列25,13,10,12,9是大根堆，在序列尾部插入新元素18，将其再调整为大根堆调整过程中元素之间进行的比较次数是 [全国联考2011年]<p>A. 1</p><p>B. 2</p><p>C. 3</p><p>D. 4</p> <span class=\"blank\">____</span> </div>",
      "text": "已知序列25,13,10,12,9是大根堆，在序列尾部插入新元素18，将其再调整为大根堆调整过程中元素之间进行的比较次数是 [全国联考2011年]A. 1\nB. 2\nC. 3\nD. 4\n ____",
      "answers": [
        "B"
      ],
      "explanationHtml": "<span>插入18后需与父节点10、父节点25比较，共2次比较完成堆调整。</span>",
      "explanationText": "插入18后需与父节点10、父节点25比较，共2次比较完成堆调整。",
      "explanationSource": "原题解析",
      "chapter": 10,
      "tags": [
        "堆与Top-k"
      ],
      "knowledgePoints": [
        "DS10-028",
        "DS10-034"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0027",
      "sourceNumber": 27,
      "sourceId": "20189",
      "kind": "choice",
      "bodyHtml": "<div><p>28. [全国联考2012年]若平衡二叉树的高度为6，且所有非叶节点的平衡因子均为1，则该平衡二叉树的节点总数为(<span class=\"blank\">____</span> )。<br></p><p>A.  10<br></p><p>B.  20<br></p><p>C.  32<br></p><p>D.  33<br></p></div>",
      "text": "28. [全国联考2012年]若平衡二叉树的高度为6，且所有非叶节点的平衡因子均为1，则该平衡二叉树的节点总数为(____ )。\nA.  10\nB.  20\nC.  32\nD.  33",
      "answers": [
        "B"
      ],
      "explanationHtml": "<span><p>如题所述，所有非叶节点的平衡因子均为1，是平衡二叉树节点最少的情况。节点总数 C_h = C_{h-1} + C_{h-2} + 1，其中 C_1 = 1, C_2 = 2, C_3 = 2 + 1 + 1 = 4, C_4 = 4 + 2 + 1 = 7, C_5 = 7 + 4 + 1 = 12, C_6 = 12 + 7 + 1 = 20。因此，该平衡二叉树的节点总数为 20。</p></span>",
      "explanationText": "如题所述，所有非叶节点的平衡因子均为1，是平衡二叉树节点最少的情况。节点总数 C_h = C_{h-1} + C_{h-2} + 1，其中 C_1 = 1, C_2 = 2, C_3 = 2 + 1 + 1 = 4, C_4 = 4 + 2 + 1 = 7, C_5 = 7 + 4 + 1 = 12, C_6 = 12 + 7 + 1 = 20。因此，该平衡二叉树的节点总数为 20。",
      "explanationSource": "原题解析",
      "chapter": 9,
      "tags": [
        "AVL平衡树"
      ],
      "knowledgePoints": [
        "DS09-039"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0028",
      "sourceNumber": 28,
      "sourceId": "20188",
      "kind": "choice",
      "bodyHtml": "<div><p>27. [全国联考2013年]在任意一棵非空二叉排序树<img src=\"assets/b8c189e2ff0d3c05.png\" alt=\"题目配图\" loading=\"lazy\">中，删除某节点v之后形成二叉排序树<img src=\"assets/ad148a2e4fbc32b1.png\" alt=\"题目配图\" loading=\"lazy\">，再将v插入<img src=\"assets/ad148a2e4fbc32b1.png\" alt=\"题目配图\" loading=\"lazy\">形成二叉排序树<img src=\"assets/c1273fbfbb423e78.png\" alt=\"题目配图\" loading=\"lazy\">。下列关于<img src=\"assets/b8c189e2ff0d3c05.png\" alt=\"题目配图\" loading=\"lazy\">与<img src=\"assets/c1273fbfbb423e78.png\" alt=\"题目配图\" loading=\"lazy\">的叙述中，正确的是(</p>)。<br>I. 若v是<img src=\"assets/b8c189e2ff0d3c05.png\" alt=\"题目配图\" loading=\"lazy\">的叶节点，则<img src=\"assets/b8c189e2ff0d3c05.png\" alt=\"题目配图\" loading=\"lazy\">与<img src=\"assets/c1273fbfbb423e78.png\" alt=\"题目配图\" loading=\"lazy\">不同<br>II. 若v是<img src=\"assets/b8c189e2ff0d3c05.png\" alt=\"题目配图\" loading=\"lazy\">的叶节点，则<img src=\"assets/b8c189e2ff0d3c05.png\" alt=\"题目配图\" loading=\"lazy\">与<img src=\"assets/c1273fbfbb423e78.png\" alt=\"题目配图\" loading=\"lazy\">相同<br>III. 若v不是<img src=\"assets/b8c189e2ff0d3c05.png\" alt=\"题目配图\" loading=\"lazy\">的叶节点，则<img src=\"assets/b8c189e2ff0d3c05.png\" alt=\"题目配图\" loading=\"lazy\">与<img src=\"assets/c1273fbfbb423e78.png\" alt=\"题目配图\" loading=\"lazy\">不同<br>IV. 若v不是<img src=\"assets/b8c189e2ff0d3c05.png\" alt=\"题目配图\" loading=\"lazy\">的叶节点，则<img src=\"assets/b8c189e2ff0d3c05.png\" alt=\"题目配图\" loading=\"lazy\">与<img src=\"assets/c1273fbfbb423e78.png\" alt=\"题目配图\" loading=\"lazy\">相同<br><p>A.  仅Ⅰ、Ⅲ<br></p><p>B.  仅Ⅰ、Ⅳ<br></p><p>C.  仅Ⅱ、Ⅲ<br></p><p>D.  仅Ⅱ、Ⅳ<br></p><span class=\"blank\">____</span> </div>",
      "text": "27. [全国联考2013年]在任意一棵非空二叉排序树中，删除某节点v之后形成二叉排序树，再将v插入形成二叉排序树。下列关于与的叙述中，正确的是(\n)。\nI. 若v是的叶节点，则与不同\nII. 若v是的叶节点，则与相同\nIII. 若v不是的叶节点，则与不同\nIV. 若v不是的叶节点，则与相同\nA.  仅Ⅰ、Ⅲ\nB.  仅Ⅰ、Ⅳ\nC.  仅Ⅱ、Ⅲ\nD.  仅Ⅱ、Ⅳ\n____",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span><p>根据二叉排序树的插入与删除节点的规律，若在二叉排序树中删除叶节点，再插入该节点，则删除前的<img src=\"assets/b8c189e2ff0d3c05.png\" alt=\"题目配图\" loading=\"lazy\">与插入后的<img src=\"assets/c1273fbfbb423e78.png\" alt=\"题目配图\" loading=\"lazy\">相同；若在二叉排序树中删除非叶节点，再插入该节点，则插入的节点一定是叶节点，删除前的<img src=\"assets/b8c189e2ff0d3c05.png\" alt=\"题目配图\" loading=\"lazy\">与插入后的<img src=\"assets/c1273fbfbb423e78.png\" alt=\"题目配图\" loading=\"lazy\">不同。</p></span>",
      "explanationText": "根据二叉排序树的插入与删除节点的规律，若在二叉排序树中删除叶节点，再插入该节点，则删除前的与插入后的相同；若在二叉排序树中删除非叶节点，再插入该节点，则插入的节点一定是叶节点，删除前的与插入后的不同。",
      "explanationSource": "原题解析",
      "chapter": 9,
      "tags": [
        "二叉排序树"
      ],
      "knowledgePoints": [
        "DS09-026"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0029",
      "sourceNumber": 29,
      "sourceId": "20186",
      "kind": "choice",
      "bodyHtml": "<div><p>26.[全国联考2013年]若将关键字1,2,3,4,5,6,7依次插入到初始为空的平衡二叉树T中，则T中平衡因子为0的分支节点的个数是(<span class=\"blank\">____</span> )。<br></p><p>A.  0<br></p><p>B.  1<br></p><p>C.  2<br></p><p>D.  3<br></p></div>",
      "text": "26.[全国联考2013年]若将关键字1,2,3,4,5,6,7依次插入到初始为空的平衡二叉树T中，则T中平衡因子为0的分支节点的个数是(____ )。\nA.  0\nB.  1\nC.  2\nD.  3",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span>T中平衡因子为0的分支节点有3个，分别是2,4,6。</span>",
      "explanationText": "T中平衡因子为0的分支节点有3个，分别是2,4,6。",
      "explanationSource": "原题解析",
      "chapter": 9,
      "tags": [
        "AVL平衡树"
      ],
      "knowledgePoints": [
        "DS09-030"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0030",
      "sourceNumber": 30,
      "sourceId": "20185",
      "kind": "choice",
      "bodyHtml": "<div><p>25. [全国联考2013年]在一棵高度为2的5阶B树中，所含关键字的个数最少是(<span class=\"blank\">____</span> )。<br></p><p>A.  5<br></p><p>B.  7<br></p><p>C.  8<br></p><p>D.  14<br></p></div>",
      "text": "25. [全国联考2013年]在一棵高度为2的5阶B树中，所含关键字的个数最少是(____ )。\nA.  5\nB.  7\nC.  8\nD.  14",
      "answers": [
        "A"
      ],
      "explanationHtml": "<span><p>[解法一]对于5阶B树，根节点只有达到5个关键字才会分裂成高度为2的B树，因此高度为2的5阶B树最少含有5个关键字。 【解法二]对于5阶B树，根节点最少有2个子女节点（即最少有1个关键字），除根节点以外的所有非叶节点最少有[5/2]=3个子女节点（即最少有2个关键字），因此高度为2的5阶B树最少含有[1+2+2=5]个关键字。</p></span>",
      "explanationText": "[解法一]对于5阶B树，根节点只有达到5个关键字才会分裂成高度为2的B树，因此高度为2的5阶B树最少含有5个关键字。 【解法二]对于5阶B树，根节点最少有2个子女节点（即最少有1个关键字），除根节点以外的所有非叶节点最少有[5/2]=3个子女节点（即最少有2个关键字），因此高度为2的5阶B树最少含有[1+2+2=5]个关键字。",
      "explanationSource": "原题解析",
      "chapter": 9,
      "tags": [
        "B树与关键字数量"
      ],
      "knowledgePoints": [
        "DS09-059",
        "DS09-061"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0031",
      "sourceNumber": 31,
      "sourceId": "20184",
      "kind": "choice",
      "bodyHtml": "<div><p>24. [全国联考2014年]在一棵具有15个关键字的4阶B树中，含有关键字的节点个数最多是(<span class=\"blank\">____</span> )。<br></p><p>A.  5<br></p><p>B.  6<br></p><p>C.  10<br></p><p>D.  15<br></p></div>",
      "text": "24. [全国联考2014年]在一棵具有15个关键字的4阶B树中，含有关键字的节点个数最多是(____ )。\nA.  5\nB.  6\nC.  10\nD.  15",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>4阶B树是指一棵高度平衡的4叉排序树（搜索树）。在4阶B树中，节点最少含有1个关键字，即每个节点有2个子女节点，而该B树有15个关键字，因此含有关键字的节点最多有15个，15个节点正好构造成一个4层的4阶B树。</p></span>",
      "explanationText": "4阶B树是指一棵高度平衡的4叉排序树（搜索树）。在4阶B树中，节点最少含有1个关键字，即每个节点有2个子女节点，而该B树有15个关键字，因此含有关键字的节点最多有15个，15个节点正好构造成一个4层的4阶B树。",
      "explanationSource": "原题解析",
      "chapter": 9,
      "tags": [
        "B树与关键字数量"
      ],
      "knowledgePoints": [
        "DS09-059",
        "DS09-061"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0032",
      "sourceNumber": 32,
      "sourceId": "20183",
      "kind": "choice",
      "bodyHtml": "<div><p>23. [全国联考2014年]用哈希(散列)方法处理冲突(碰撞)时可能出现堆积(聚集)现象，下列选项中，会受堆积现象直接影响的是(<span class=\"blank\">____</span> )。<br></p><p>A.  存储效率<br></p><p>B.  散列函数<br></p><p>C.  装填(装载)因子<br></p><p>D.  平均查找长度<br></p></div>",
      "text": "23. [全国联考2014年]用哈希(散列)方法处理冲突(碰撞)时可能出现堆积(聚集)现象，下列选项中，会受堆积现象直接影响的是(____ )。\nA.  存储效率\nB.  散列函数\nC.  装填(装载)因子\nD.  平均查找长度",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>线性探测方法容易产生&quot;堆积（聚集）&quot;的问题，即可利用的空间地址被不同探查序列的关键字占用了，这时寻找某一关键字，不仅需要探查同义词的探查序列，还要探查其他非同义词的探查序列，导致探查时间增长，影响平均查找长度。</p></span>",
      "explanationText": "线性探测方法容易产生\"堆积（聚集）\"的问题，即可利用的空间地址被不同探查序列的关键字占用了，这时寻找某一关键字，不仅需要探查同义词的探查序列，还要探查其他非同义词的探查序列，导致探查时间增长，影响平均查找长度。",
      "explanationSource": "原题解析",
      "chapter": 9,
      "tags": [
        "哈希冲突与ASL"
      ],
      "knowledgePoints": [
        "DS09-081"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0033",
      "sourceNumber": 33,
      "sourceId": "20182",
      "kind": "choice",
      "bodyHtml": "<div><p>22. [全国联考2015年]下列选项中，不能构成折半查找中关键字比较序列的是(<span class=\"blank\">____</span> )。<br></p><p>A.  500,200,450,180<br></p><p>B.  500,450,200,180<br></p><p>C.  180,500,200,450<br></p><p>D.  180,200,500,450<br></p></div>",
      "text": "22. [全国联考2015年]下列选项中，不能构成折半查找中关键字比较序列的是(____ )。\nA.  500,200,450,180\nB.  500,450,200,180\nC.  180,500,200,450\nD.  180,200,500,450",
      "answers": [
        "A"
      ],
      "explanationHtml": "<span><p>折半查找的判定树是一棵二叉排序树，因此关键字比较序列构成的判定树应满足二叉排序树的要求。二叉排序树进行中序遍历，遍历序列是将二叉树各节点的关键字值按从小到大的顺序进行排列而成的序列。选项 A 不满足二叉排序树的要求，不能构成折半查找中关键字比较序列。</p></span>",
      "explanationText": "折半查找的判定树是一棵二叉排序树，因此关键字比较序列构成的判定树应满足二叉排序树的要求。二叉排序树进行中序遍历，遍历序列是将二叉树各节点的关键字值按从小到大的顺序进行排列而成的序列。选项 A 不满足二叉排序树的要求，不能构成折半查找中关键字比较序列。",
      "explanationSource": "原题解析",
      "chapter": 9,
      "tags": [
        "折半查找"
      ],
      "knowledgePoints": [
        "DS09-010"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0034",
      "sourceNumber": 34,
      "sourceId": "20181",
      "kind": "choice",
      "bodyHtml": "<div>7.[全国联考2020年]对大部分元素已有序的数组进行排序时，直接插入排序比简单选择排序效率更高，其原因是()<br>I．直接插入排序过程中元素之间的比较次数更少<br>II．直接插入排序过程中所需要的辅助空间更少<br>III．直接插入排序过程中元素的移动次数更少<br><p>A. 仅Ⅰ<br></p><p>B. 仅Ⅲ<br></p><p>C. 仅Ⅰ、Ⅱ<br></p><p>D. Ⅰ、Ⅱ和Ⅲ<br></p> <span class=\"blank\">____</span> </div>",
      "text": "7.[全国联考2020年]对大部分元素已有序的数组进行排序时，直接插入排序比简单选择排序效率更高，其原因是()\nI．直接插入排序过程中元素之间的比较次数更少\nII．直接插入排序过程中所需要的辅助空间更少\nIII．直接插入排序过程中元素的移动次数更少\nA. 仅Ⅰ\nB. 仅Ⅲ\nC. 仅Ⅰ、Ⅱ\nD. Ⅰ、Ⅱ和Ⅲ\n ____",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>接近有序时直接插入只需少量比较，而简单选择仍需 n(n−1)/2 次比较。两者通常都用 O(1) 辅助空间；不能保证插入排序的移动次数一定更少。</p>",
      "explanationText": "接近有序时直接插入只需少量比较，而简单选择仍需 n(n−1)/2 次比较。两者通常都用 O(1) 辅助空间；不能保证插入排序的移动次数一定更少。",
      "explanationSource": "整理补充解析",
      "chapter": 10,
      "tags": [
        "插入排序"
      ],
      "knowledgePoints": [
        "DS10-006"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0035",
      "sourceNumber": 35,
      "sourceId": "20180",
      "kind": "choice",
      "bodyHtml": "<div>8.[全国联考2020年]下列关于大根堆（至少含2个元素）的叙述中，正确的是()<br>I．可以将堆看成一棵完全二叉树<br>II．可以采用顺序存储方式保存堆<br>III．可以将堆看成一棵二叉排序树<br>IV．堆中的次大值一定在根的下一层<br><p>A. 仅Ⅰ、Ⅱ<br></p><p>B. 仅Ⅱ、Ⅲ<br></p><p>C. 仅Ⅰ、Ⅱ、Ⅳ<br></p><p>D. 仅Ⅰ、Ⅲ、Ⅳ<br></p> <span class=\"blank\">____</span> </div>",
      "text": "8.[全国联考2020年]下列关于大根堆（至少含2个元素）的叙述中，正确的是()\nI．可以将堆看成一棵完全二叉树\nII．可以采用顺序存储方式保存堆\nIII．可以将堆看成一棵二叉排序树\nIV．堆中的次大值一定在根的下一层\nA. 仅Ⅰ、Ⅱ\nB. 仅Ⅱ、Ⅲ\nC. 仅Ⅰ、Ⅱ、Ⅳ\nD. 仅Ⅰ、Ⅲ、Ⅳ\n ____",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>大根堆是完全二叉树，可按层次存入数组。除根以外的最大值必在根的两个孩子中；堆只限制父子偏序，不满足二叉排序树的左右有序关系。</p>",
      "explanationText": "大根堆是完全二叉树，可按层次存入数组。除根以外的最大值必在根的两个孩子中；堆只限制父子偏序，不满足二叉排序树的左右有序关系。",
      "explanationSource": "整理补充解析",
      "chapter": 10,
      "tags": [
        "堆与Top-k"
      ],
      "knowledgePoints": [
        "DS10-025"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0036",
      "sourceNumber": 36,
      "sourceId": "20179",
      "kind": "choice",
      "bodyHtml": "<div>9.[全国联考2019年]选择一个排序算法时，除算法的时空效率外，下列因素中，还需要考虑的是()<br>I．数据的规模<br>II．数据的存储方式<br>III．算法的稳定性<br>IV．数据的初始状态<br><p>A. 仅Ⅲ<br></p><p>B. 仅Ⅰ、Ⅱ<br></p><p>C. 仅Ⅱ、Ⅲ、Ⅳ<br></p><p>D. Ⅰ、Ⅱ、Ⅲ、Ⅳ<br></p> <span class=\"blank\">____</span> </div>",
      "text": "9.[全国联考2019年]选择一个排序算法时，除算法的时空效率外，下列因素中，还需要考虑的是()\nI．数据的规模\nII．数据的存储方式\nIII．算法的稳定性\nIV．数据的初始状态\nA. 仅Ⅲ\nB. 仅Ⅰ、Ⅱ\nC. 仅Ⅱ、Ⅲ、Ⅳ\nD. Ⅰ、Ⅱ、Ⅲ、Ⅳ\n ____",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>规模影响常数开销是否重要，存储方式影响随机访问代价，稳定性决定能否保留相等元素顺序，初始有序程度影响部分算法性能，所以四项都要考虑。</p>",
      "explanationText": "规模影响常数开销是否重要，存储方式影响随机访问代价，稳定性决定能否保留相等元素顺序，初始有序程度影响部分算法性能，所以四项都要考虑。",
      "explanationSource": "整理补充解析",
      "chapter": 10,
      "tags": [
        "排序稳定性"
      ],
      "knowledgePoints": [
        "DS10-004"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0037",
      "sourceNumber": 37,
      "sourceId": "20178",
      "kind": "choice",
      "bodyHtml": "<div>10.[全国联考2019年]排序过程中，对尚未确定最终位置的所有元素进行一遍处理称为&quot;趟&quot;。下列序列中，不可能是快速排序第二趟结果的是()<br><p>A. 5,2,16,12,28,60,32,72<br></p><p>B. 2,16,5,28,12,60,32,72<br></p><p>C. 2,12,16,5,28,32,72,60<br></p><p>D. 5,2,12,28,16,32,72,60<br></p> <span class=\"blank\">____</span> </div>",
      "text": "10.[全国联考2019年]排序过程中，对尚未确定最终位置的所有元素进行一遍处理称为\"趟\"。下列序列中，不可能是快速排序第二趟结果的是()\nA. 5,2,16,12,28,60,32,72\nB. 2,16,5,28,12,60,32,72\nC. 2,12,16,5,28,32,72,60\nD. 5,2,12,28,16,32,72,60\n ____",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>升序划分后，基准两侧必须满足大小分隔。D中只有12、32可作为第一趟基准：若选12，第二趟左段5,2必须变成2,5；若选32，右段72,60必须变成60,72。D保留了这两处逆序，不可能完成对所有未定元素的第二趟处理。</p>",
      "explanationText": "升序划分后，基准两侧必须满足大小分隔。D中只有12、32可作为第一趟基准：若选12，第二趟左段5,2必须变成2,5；若选32，右段72,60必须变成60,72。D保留了这两处逆序，不可能完成对所有未定元素的第二趟处理。",
      "explanationSource": "整理补充解析",
      "chapter": 10,
      "tags": [
        "快速排序"
      ],
      "knowledgePoints": [
        "DS10-019"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0038",
      "sourceNumber": 38,
      "sourceId": "20177",
      "kind": "choice",
      "bodyHtml": "<div>11.[全国联考2019年]设外存上有120个初始归并段，进行12路归并时，为实现最佳归并，需要补充的虚段个数是()<br><p>A. 1<br></p><p>B. 2<br></p><p>C. 3<br></p><p>D. 4<br></p> <span class=\"blank\">____</span> </div>",
      "text": "11.[全国联考2019年]设外存上有120个初始归并段，进行12路归并时，为实现最佳归并，需要补充的虚段个数是()\nA. 1\nB. 2\nC. 3\nD. 4\n ____",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>12路最佳归并树要求(叶子数−1)能被11整除。120−1=119余9，补2个零长虚段后121能被11整除。</p>",
      "explanationText": "12路最佳归并树要求(叶子数−1)能被11整除。120−1=119余9，补2个零长虚段后121能被11整除。",
      "explanationSource": "整理补充解析",
      "chapter": 10,
      "tags": [
        "归并与外排序"
      ],
      "knowledgePoints": [
        "DS10-061"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0039",
      "sourceNumber": 39,
      "sourceId": "20176",
      "kind": "choice",
      "bodyHtml": "<div>12.[全国联考2018年]对初始数据序列(8,3,9,11,2,1,4,7,5,10,6)进行希尔排序。若第一趟排序结果为(1,3,7,5,2,6,4,9,11,10,8)，第二趟排序结果为(1,2,6,4,3,7,5,8,11,10,9)，则两趟排序采用的增量（间隔）依次是()<br><p>A. 3,1<br></p><p>B. 3,2<br></p><p>C. 5,2<br></p><p>D. 5,3<br></p> <span class=\"blank\">____</span> </div>",
      "text": "12.[全国联考2018年]对初始数据序列(8,3,9,11,2,1,4,7,5,10,6)进行希尔排序。若第一趟排序结果为(1,3,7,5,2,6,4,9,11,10,8)，第二趟排序结果为(1,2,6,4,3,7,5,8,11,10,9)，则两趟排序采用的增量（间隔）依次是()\nA. 3,1\nB. 3,2\nC. 5,2\nD. 5,3\n ____",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>按同余位置检查各组是否有序：第一趟步长5得到各组递增，第二趟步长3得到各组递增。仅看相邻元素不足以判断希尔排序增量。</p>",
      "explanationText": "按同余位置检查各组是否有序：第一趟步长5得到各组递增，第二趟步长3得到各组递增。仅看相邻元素不足以判断希尔排序增量。",
      "explanationSource": "整理补充解析",
      "chapter": 10,
      "tags": [
        "希尔排序"
      ],
      "knowledgePoints": [
        "DS10-011"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0040",
      "sourceNumber": 40,
      "sourceId": "20175",
      "kind": "choice",
      "bodyHtml": "<div><p>8.[全国联考2020年]依次将关键字5,6,9,13,8,2,12,15插入初始为空的4阶B树后，根节点中包含的关键字是()<br></p><p>A. 8<br></p><p>B. 6,9<br></p><p>C. 8,13<br></p><p>D. 9,12<br></p></div>",
      "text": "8.[全国联考2020年]依次将关键字5,6,9,13,8,2,12,15插入初始为空的4阶B树后，根节点中包含的关键字是()\nA. 8\nB. 6,9\nC. 8,13\nD. 9,12",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>4阶B树每个结点最多3个关键字。按题目分裂约定，插入13时提升6；后续右结点溢出时提升9，最终根为[6,9]，孩子为[2,5]、[8]、[12,13,15]。</p>",
      "explanationText": "4阶B树每个结点最多3个关键字。按题目分裂约定，插入13时提升6；后续右结点溢出时提升9，最终根为[6,9]，孩子为[2,5]、[8]、[12,13,15]。",
      "explanationSource": "整理补充解析",
      "chapter": 9,
      "tags": [
        "B树与关键字数量"
      ],
      "knowledgePoints": [
        "DS09-062"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0041",
      "sourceNumber": 41,
      "sourceId": "20174",
      "kind": "choice",
      "bodyHtml": "<div><p>9.[全国联考2020年]下列给定的关键字输入序列中，不能生成如下二叉排序树的是()<br></p><p><img src=\"assets/5c718d7e51bd3dc4.png\" alt=\"image.png\" loading=\"lazy\"></p><p>A. 4,5,2,1,3<br></p><p>B. 4,5,1,2,3<br></p><p>C. 4,2,5,3,1<br></p><p>D. 4,2,1,3,5<br></p></div>",
      "text": "9.[全国联考2020年]下列给定的关键字输入序列中，不能生成如下二叉排序树的是()\nA. 4,5,2,1,3\nB. 4,5,1,2,3\nC. 4,2,5,3,1\nD. 4,2,1,3,5",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>目标树中4为根，左子树先插入的必须是2。B在2之前插入1，导致1成为4的左孩子，后续插入不能把它自动改为2。</p>",
      "explanationText": "目标树中4为根，左子树先插入的必须是2。B在2之前插入1，导致1成为4的左孩子，后续插入不能把它自动改为2。",
      "explanationSource": "整理补充解析",
      "chapter": 9,
      "tags": [
        "二叉排序树"
      ],
      "knowledgePoints": [
        "DS09-026"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0042",
      "sourceNumber": 42,
      "sourceId": "20173",
      "kind": "choice",
      "bodyHtml": "<div><p>10.[全国联考2019年]现有长度为11且初始为空的散列表HT，散列函数是 H(key) = key%，采用线性探查（线性探测再散列）法解决冲突。将关键字序列87,40,30,6,11,22,98,20依次插入到HT后，HT查找失败的平均查找长度是()<br></p><p>A. 4<br></p><p>B. 5.25<br></p><p>C. 6<br></p><p>D. 6.29<br></p></div>",
      "text": "10.[全国联考2019年]现有长度为11且初始为空的散列表HT，散列函数是 H(key) = key%，采用线性探查（线性探测再散列）法解决冲突。将关键字序列87,40,30,6,11,22,98,20依次插入到HT后，HT查找失败的平均查找长度是()\nA. 4\nB. 5.25\nC. 6\nD. 6.29",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>失败查找应从每个可能的初始散列地址出发，沿探测序列数到首个空槽，包含这次空槽探测，再按概率求平均。原题散列函数在%后缺少模数，现有条件不足以独立复算；原答案为C，需补全题面。</p>",
      "explanationText": "失败查找应从每个可能的初始散列地址出发，沿探测序列数到首个空槽，包含这次空槽探测，再按概率求平均。原题散列函数在%后缺少模数，现有条件不足以独立复算；原答案为C，需补全题面。",
      "explanationSource": "整理补充解析",
      "chapter": 9,
      "tags": [
        "哈希冲突与ASL"
      ],
      "knowledgePoints": [
        "DS09-081"
      ],
      "reviewNote": "散列函数缺少模数，原答案C无法由现有题面独立确定；判题沿用原答案，复习时先补全题设。",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0043",
      "sourceNumber": 43,
      "sourceId": "20172",
      "kind": "choice",
      "bodyHtml": "<div><p>11.[全国联考2019年]在任意一棵非空平衡二叉树（AVL树）T1中，删除某节点v之后形成平衡二叉树T2，再将v插入T2形成平衡二叉树T3。下列关于T1与T3的叙述中，正确的是()<br>I．若v是T1的叶节点，则T1与T3可能不相同<br>II．若v不是T1的叶节点，则T1与T3一定不相同<br>III．若v不是T1的叶节点，则T1与T3一定相同<br></p><p>A. 仅I<br></p><p>B. 仅II<br></p><p>C. 仅I、II<br></p><p>D. 仅I、III<br></p></div>",
      "text": "11.[全国联考2019年]在任意一棵非空平衡二叉树（AVL树）T1中，删除某节点v之后形成平衡二叉树T2，再将v插入T2形成平衡二叉树T3。下列关于T1与T3的叙述中，正确的是()\nI．若v是T1的叶节点，则T1与T3可能不相同\nII．若v不是T1的叶节点，则T1与T3一定不相同\nIII．若v不是T1的叶节点，则T1与T3一定相同\nA. 仅I\nB. 仅II\nC. 仅I、II\nD. 仅I、III",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>AVL删除和重新插入都可能引起旋转，不能套用普通BST的树形结论。删叶后再插回可能变形；删非叶后也可能通过调整恢复原形，只有Ⅰ成立。</p>",
      "explanationText": "AVL删除和重新插入都可能引起旋转，不能套用普通BST的树形结论。删叶后再插回可能变形；删非叶后也可能通过调整恢复原形，只有Ⅰ成立。",
      "explanationSource": "整理补充解析",
      "chapter": 9,
      "tags": [
        "AVL平衡树"
      ],
      "knowledgePoints": [
        "DS09-030"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0044",
      "sourceNumber": 44,
      "sourceId": "20171",
      "kind": "choice",
      "bodyHtml": "<div><p>12.[全国联考2019年]设主串T = &quot;abaabaabcabaabc&quot;，模式串S = &quot;abaabc&quot;，采用KMP算法进行模式匹配，到匹配成功时为止，在匹配过程中进行的单个字符间的比较次数是()<br></p><p>A. 9<br></p><p>B. 10<br></p><p>C. 12<br></p><p>D. 15<br></p></div>",
      "text": "12.[全国联考2019年]设主串T = \"abaabaabcabaabc\"，模式串S = \"abaabc\"，采用KMP算法进行模式匹配，到匹配成功时为止，在匹配过程中进行的单个字符间的比较次数是()\nA. 9\nB. 10\nC. 12\nD. 15",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>按基本KMP：起初连续匹配5个字符，第6次比较在模式c处失配；模式回退到下标2，主串位置不变，随后4次比较匹配成功，共10次。这里不把next数组的预处理比较计入。</p>",
      "explanationText": "按基本KMP：起初连续匹配5个字符，第6次比较在模式c处失配；模式回退到下标2，主串位置不变，随后4次比较匹配成功，共10次。这里不把next数组的预处理比较计入。",
      "explanationSource": "整理补充解析",
      "chapter": 4,
      "tags": [
        "KMP与next回退"
      ],
      "knowledgePoints": [
        "DS04-019"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0045",
      "sourceNumber": 45,
      "sourceId": "20170",
      "kind": "choice",
      "bodyHtml": "<div><p>13.[全国联考2018年]已知二叉排序树如下图所示，元素之间应满足的大小关系是(<span class=\"blank\">____</span> )<br></p><p><img src=\"assets/e44f238b08bf3446.png\" alt=\"image.png\" loading=\"lazy\"></p><p><br></p><p>A. x1 &lt; x2 &lt; x5<br></p><p>B. x1 &lt; x4 &lt; x5<br></p><p>C. x3 &lt; x5 &lt; x4<br></p><p>D. x4 &lt; x3 &lt; x5<br></p><p><br></p></div>",
      "text": "13.[全国联考2018年]已知二叉排序树如下图所示，元素之间应满足的大小关系是(____ )\nA. x1 < x2 < x5\nB. x1 < x4 < x5\nC. x3 < x5 < x4\nD. x4 < x3 < x5",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>x5在x4左子树中，所以x5&lt;x4；同时位于x3右子树中，所以x5&gt;x3。将祖先施加的上下界一起使用，得到x3&lt;x5&lt;x4。</p>",
      "explanationText": "x5在x4左子树中，所以x5<x4；同时位于x3右子树中，所以x5>x3。将祖先施加的上下界一起使用，得到x3<x5<x4。",
      "explanationSource": "整理补充解析",
      "chapter": 9,
      "tags": [
        "二叉排序树"
      ],
      "knowledgePoints": [
        "DS09-026"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0046",
      "sourceNumber": 46,
      "sourceId": "20169",
      "kind": "choice",
      "bodyHtml": "<div><p>14.[全国联考2018年]高度为5的3阶B树含有的关键字个数至少是()<br></p><p>A. 15<br></p><p>B. 31<br></p><p>C. 62<br></p><p>D. 242<br></p></div>",
      "text": "14.[全国联考2018年]高度为5的3阶B树含有的关键字个数至少是()\nA. 15\nB. 31\nC. 62\nD. 242",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>3阶B树非根结点至少有1个关键字、2棵子树。高度5时最少关键字数为1+2+4+8+16=31，根所在层计入高度。</p>",
      "explanationText": "3阶B树非根结点至少有1个关键字、2棵子树。高度5时最少关键字数为1+2+4+8+16=31，根所在层计入高度。",
      "explanationSource": "整理补充解析",
      "chapter": 9,
      "tags": [
        "B树与关键字数量"
      ],
      "knowledgePoints": [
        "DS09-059",
        "DS09-061"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0047",
      "sourceNumber": 47,
      "sourceId": "20168",
      "kind": "choice",
      "bodyHtml": "<div><p>13. 在将数据序列 (6,1,5,9,8,4,7) 建成大根堆时，正确的序列变化过程是(<span class=\"blank\">____</span> )。<br></p><p>A.  6,1,7,9,8,4,5→6,9,7,1,8,4,5→9,6,7,1,8,4,5→9,8,7,1,6,4,5<br></p><p>B.  6,9,5,1,8,4,7→6,9,7,1,8,4,5→9,6,7,1,8,4,5→9,8,7,1,6,4,5<br></p><p>C.  6,9,5,1,8,4,7→9,6,5,1,8,4,7→9,6,7,1,8,4,5→9,8,7,1,6,4,5<br></p><p>D.  6,1,7,9,8,4,5→7,1,6,9,8,4,5→7,9,6,1,8,4,5→9,7,6,1,8,4,5→9,8,6,1,7,4,5<br></p></div>",
      "text": "13. 在将数据序列 (6,1,5,9,8,4,7) 建成大根堆时，正确的序列变化过程是(____ )。\nA.  6,1,7,9,8,4,5→6,9,7,1,8,4,5→9,6,7,1,8,4,5→9,8,7,1,6,4,5\nB.  6,9,5,1,8,4,7→6,9,7,1,8,4,5→9,6,7,1,8,4,5→9,8,7,1,6,4,5\nC.  6,9,5,1,8,4,7→9,6,5,1,8,4,7→9,6,7,1,8,4,5→9,8,7,1,6,4,5\nD.  6,1,7,9,8,4,5→7,1,6,9,8,4,5→7,9,6,1,8,4,5→9,7,6,1,8,4,5→9,8,6,1,7,4,5",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>从最后一个非叶结点向前筛选：5先与孩子4、7比较并换为7；再调整1的子树；最后调整根6，沿9、8下沉，得到9,8,7,1,6,4,5。</p>",
      "explanationText": "从最后一个非叶结点向前筛选：5先与孩子4、7比较并换为7；再调整1的子树；最后调整根6，沿9、8下沉，得到9,8,7,1,6,4,5。",
      "explanationSource": "整理补充解析",
      "chapter": 10,
      "tags": [
        "堆与Top-k"
      ],
      "knowledgePoints": [
        "DS10-029"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0048",
      "sourceNumber": 48,
      "sourceId": "20167",
      "kind": "choice",
      "bodyHtml": "<div><p>14. 在内部排序时，若选择了归并排序而没有选择插入排序，则可能的理由是(<span class=\"blank\">____</span> )。<br>I. 归并排序的程序代码更短<br>II. 归并排序的占用空间更少<br>III. 归并排序的运行效率更高<br></p><p>A.  仅Ⅱ<br></p><p>B.  仅Ⅲ<br></p><p>C.  仅Ⅰ、Ⅱ<br></p><p>D.  仅Ⅰ、Ⅲ<br></p></div>",
      "text": "14. 在内部排序时，若选择了归并排序而没有选择插入排序，则可能的理由是(____ )。\nI. 归并排序的程序代码更短\nII. 归并排序的占用空间更少\nIII. 归并排序的运行效率更高\nA.  仅Ⅱ\nB.  仅Ⅲ\nC.  仅Ⅰ、Ⅱ\nD.  仅Ⅰ、Ⅲ",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>归并排序通常保证 O(n log n)，直接插入平均和最坏为 O(n²)，所以可能因运行效率选择归并。归并通常需要 O(n) 辅助空间，代码长度也没有更短的保证。</p>",
      "explanationText": "归并排序通常保证 O(n log n)，直接插入平均和最坏为 O(n²)，所以可能因运行效率选择归并。归并通常需要 O(n) 辅助空间，代码长度也没有更短的保证。",
      "explanationSource": "整理补充解析",
      "chapter": 10,
      "tags": [
        "归并与外排序"
      ],
      "knowledgePoints": [
        "DS10-039"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0049",
      "sourceNumber": 49,
      "sourceId": "20166",
      "kind": "choice",
      "bodyHtml": "<div><p>15. 下列排序方法中，若将顺序存储更换为链式存储，则算法的时间效率会降低的是(<span class=\"blank\">____</span> )。<br>I. 插入排序<br>II. 选择排序<br>III. 冒泡排序<br>IV. 希尔排序<br>V. 堆排序<br></p><p>A.  仅 I、II<br></p><p>B.  仅 II、III<br></p><p>C.  仅 III、IV<br></p><p>D.  仅 IV、V<br></p></div>",
      "text": "15. 下列排序方法中，若将顺序存储更换为链式存储，则算法的时间效率会降低的是(____ )。\nI. 插入排序\nII. 选择排序\nIII. 冒泡排序\nIV. 希尔排序\nV. 堆排序\nA.  仅 I、II\nB.  仅 II、III\nC.  仅 III、IV\nD.  仅 IV、V",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>希尔排序和堆排序依赖于数组的索引运算，链式存储不支持随机访问，会降低其效率。</p></span>",
      "explanationText": "希尔排序和堆排序依赖于数组的索引运算，链式存储不支持随机访问，会降低其效率。",
      "explanationSource": "原题解析",
      "chapter": 10,
      "tags": [
        "堆与Top-k"
      ],
      "knowledgePoints": [
        "DS10-025"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0050",
      "sourceNumber": 50,
      "sourceId": "20165",
      "kind": "choice",
      "bodyHtml": "<div><p>16. 对 10 TB 的数据文件进行排序，应使用的方法是(<span class=\"blank\">____</span> )。<br></p><p>A.  希尔排序<br></p><p>B.  堆排序<br></p><p>C.  快速排序<br></p><p>D.  归并排序<br></p></div>",
      "text": "16. 对 10 TB 的数据文件进行排序，应使用的方法是(____ )。\nA.  希尔排序\nB.  堆排序\nC.  快速排序\nD.  归并排序",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>归并排序适用于大规模数据的外部排序，能够处理无法完全放入内存的数据。</p></span>",
      "explanationText": "归并排序适用于大规模数据的外部排序，能够处理无法完全放入内存的数据。",
      "explanationSource": "原题解析",
      "chapter": 10,
      "tags": [
        "排序算法比较"
      ],
      "knowledgePoints": [
        "DS10-050"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0051",
      "sourceNumber": 51,
      "sourceId": "20164",
      "kind": "choice",
      "bodyHtml": "<div><p>17. 已知小根堆为 8,15,10,21,34,16,12，删除关键字 8 之后需重建堆，在此过程中，关键字之间的比较次数是(<span class=\"blank\">____</span> )。<br></p><p>A.  1<br></p><p>B.  2<br></p><p>C.  3<br></p><p>D.  4<br></p></div>",
      "text": "17. 已知小根堆为 8,15,10,21,34,16,12，删除关键字 8 之后需重建堆，在此过程中，关键字之间的比较次数是(____ )。\nA.  1\nB.  2\nC.  3\nD.  4",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>末尾12移到根，先比较孩子15与10，再比较12与10，换下去后再比较12与唯一孩子16，共3次关键字比较。</p>",
      "explanationText": "末尾12移到根，先比较孩子15与10，再比较12与10，换下去后再比较12与唯一孩子16，共3次关键字比较。",
      "explanationSource": "整理补充解析",
      "chapter": 10,
      "tags": [
        "堆与Top-k"
      ],
      "knowledgePoints": [
        "DS10-035"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0052",
      "sourceNumber": 52,
      "sourceId": "20163",
      "kind": "choice",
      "bodyHtml": "<div><p>18. 希尔排序的组内排序采用的是(<span class=\"blank\">____</span> )。<br></p><p>A.  直接插入排序<br></p><p>B.  折半插入排序<br></p><p>C.  快速排序<br></p><p>D.  归并排序<br></p></div>",
      "text": "18. 希尔排序的组内排序采用的是(____ )。\nA.  直接插入排序\nB.  折半插入排序\nC.  快速排序\nD.  归并排序",
      "answers": [
        "A"
      ],
      "explanationHtml": "<span><p>希尔排序的核心是对子序列进行直接插入排序，通过分组逐步缩小间隔优化插入排序的效率。</p></span>",
      "explanationText": "希尔排序的核心是对子序列进行直接插入排序，通过分组逐步缩小间隔优化插入排序的效率。",
      "explanationSource": "原题解析",
      "chapter": 10,
      "tags": [
        "希尔排序"
      ],
      "knowledgePoints": [
        "DS10-011"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0053",
      "sourceNumber": 53,
      "sourceId": "20161",
      "kind": "choice",
      "bodyHtml": "<div><p>17. 下列应用中，适合使用 B+ 树的是(<span class=\"blank\">____</span> )。<br></p><p>A.  编译器中的词法分析<br></p><p>B.  关系数据库系统中的索引<br></p><p>C.  网络中的路由表快速查找<br></p><p>D.  操作系统的磁盘空闲块管理<br></p></div>",
      "text": "17. 下列应用中，适合使用 B+ 树的是(____ )。\nA.  编译器中的词法分析\nB.  关系数据库系统中的索引\nC.  网络中的路由表快速查找\nD.  操作系统的磁盘空闲块管理",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>B+树高度低，分支结点集中存索引，叶子按序相连，适合数据库中的等值查找及范围扫描。</p>",
      "explanationText": "B+树高度低，分支结点集中存索引，叶子按序相连，适合数据库中的等值查找及范围扫描。",
      "explanationSource": "整理补充解析",
      "chapter": 9,
      "tags": [
        "B+树"
      ],
      "knowledgePoints": [
        "DS09-067"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0054",
      "sourceNumber": 54,
      "sourceId": "20160",
      "kind": "choice",
      "bodyHtml": "<div><p>18. 在有 \\( n(n&gt;1000) \\) 个元素的升序数组 A 中查找关键字 x，查找算法的伪代码如下所示。<br><img src=\"assets/8a9478ead9112285.jpg\" alt=\"题目配图\" loading=\"lazy\"><br>本算法与折半查找算法相比，有可能具有更少比较次数的情况是(<span class=\"blank\">____</span> )。<br></p><p>A.  当 x 不在数组中<br></p><p>B.  当 x 接近数组开头处<br></p><p>C.  当 x 接近数组结尾处<br></p><p>D.  当 x 位于数组中间位置<br></p></div>",
      "text": "18. 在有 \\( n(n>1000) \\) 个元素的升序数组 A 中查找关键字 x，查找算法的伪代码如下所示。\n本算法与折半查找算法相比，有可能具有更少比较次数的情况是(____ )。\nA.  当 x 不在数组中\nB.  当 x 接近数组开头处\nC.  当 x 接近数组结尾处\nD.  当 x 位于数组中间位置",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>伪代码从0起每次前进3个位置，再检查附近位置。目标靠近开头时只需少量比较，可能少于折半查找；远离开头时其线性推进的代价会增大。</p>",
      "explanationText": "伪代码从0起每次前进3个位置，再检查附近位置。目标靠近开头时只需少量比较，可能少于折半查找；远离开头时其线性推进的代价会增大。",
      "explanationSource": "整理补充解析",
      "chapter": 9,
      "tags": [
        "折半查找"
      ],
      "knowledgePoints": [
        "DS09-010"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0055",
      "sourceNumber": 55,
      "sourceId": "20159",
      "kind": "choice",
      "bodyHtml": "<div><p>19. B+ 树不同于 B 树的特点之一是(<span class=\"blank\">____</span> )。<br></p><p>A.  能支持顺序查找<br></p><p>B.  节点中含有关键字<br></p><p>C.  根节点至少有两个分支<br></p><p>D.  所有叶节点都在同一层上<br></p></div>",
      "text": "19. B+ 树不同于 B 树的特点之一是(____ )。\nA.  能支持顺序查找\nB.  节点中含有关键字\nC.  根节点至少有两个分支\nD.  所有叶节点都在同一层上",
      "answers": [
        "A"
      ],
      "explanationHtml": "<span><p>B+ 树在 B+ 树的基础上增加了指向兄弟节点的指针，提高了顺序查找的效率。</p></span>",
      "explanationText": "B+ 树在 B+ 树的基础上增加了指向兄弟节点的指针，提高了顺序查找的效率。",
      "explanationSource": "原题解析",
      "chapter": 9,
      "tags": [
        "B+树"
      ],
      "knowledgePoints": [
        "DS09-067"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0056",
      "sourceNumber": 56,
      "sourceId": "20158",
      "kind": "choice",
      "bodyHtml": "<div><p>20. 现有一棵无重复关键字的平衡二叉树（AVL 树），对其进行中序遍历可得到一个降序序列。下列关于该平衡二叉树的叙述中，正确的是(<span class=\"blank\">____</span> )。<br></p><p>A.  根节点的度一定为 2<br></p><p>B.  树中最小元素一定是叶节点<br></p><p>C.  最后插入的元素一定是叶节点<br></p><p>D.  树中最大元素一定无左子树<br></p></div>",
      "text": "20. 现有一棵无重复关键字的平衡二叉树（AVL 树），对其进行中序遍历可得到一个降序序列。下列关于该平衡二叉树的叙述中，正确的是(____ )。\nA.  根节点的度一定为 2\nB.  树中最小元素一定是叶节点\nC.  最后插入的元素一定是叶节点\nD.  树中最大元素一定无左子树",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>AVL 树的插入遵循二叉查找树的性质，新插入的元素总是作为叶节点插入，以维持树的平衡。</p></span>",
      "explanationText": "AVL 树的插入遵循二叉查找树的性质，新插入的元素总是作为叶节点插入，以维持树的平衡。",
      "explanationSource": "原题解析",
      "chapter": 9,
      "tags": [
        "AVL平衡树"
      ],
      "knowledgePoints": [
        "DS09-030"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0057",
      "sourceNumber": 57,
      "sourceId": "20157",
      "kind": "choice",
      "bodyHtml": "<div><p>21. 已知字符串 S 为 &quot;abababaacacaababac&quot; ，模式串 T 为 &quot;abaabc&quot; 。采用 KMP 算法进行匹配，第一次出现“失配”（ S[i] ≠ T[j] ）时， i = j = 5 ，则下次开始匹配时， i 和 j 的值分别是(<span class=\"blank\">____</span> )。<br></p><p>A.  i = 1, j = 0<br></p><p>B.  i = 5, j = 0<br></p><p>C.  i = 5, j = 2<br></p><p>D.  i = 6, j = 2<br></p></div>",
      "text": "21. 已知字符串 S 为 \"abababaacacaababac\" ，模式串 T 为 \"abaabc\" 。采用 KMP 算法进行匹配，第一次出现“失配”（ S[i] ≠ T[j] ）时， i = j = 5 ，则下次开始匹配时， i 和 j 的值分别是(____ )。\nA.  i = 1, j = 0\nB.  i = 5, j = 0\nC.  i = 5, j = 2\nD.  i = 6, j = 2",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>按0起始下标和基本next定义，失配前模式的前5个字符为abaab，最长相等真前后缀为ab，长度2。主串i保持5，模式j退到2。</p>",
      "explanationText": "按0起始下标和基本next定义，失配前模式的前5个字符为abaab，最长相等真前后缀为ab，长度2。主串i保持5，模式j退到2。",
      "explanationSource": "整理补充解析",
      "chapter": 4,
      "tags": [
        "KMP与next回退"
      ],
      "knowledgePoints": [
        "DS04-019"
      ],
      "reviewNote": "题干主串与“首次在i=j=5失配”的描述不一致。若按给定失配位置和0基next定义计算，答案仍为C；可对照Q0292。",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0058",
      "sourceNumber": 58,
      "sourceId": "20156",
      "kind": "choice",
      "bodyHtml": "<div><p>1. 下列二叉树中，可能成为折半查找判定树（不含外部节点）的是(<span class=\"blank\">____</span> )。<br><img src=\"assets/2f6c0bf94aecc90d.jpg\" alt=\"题目配图\" loading=\"lazy\"><br></p><p>A.  如图A<br></p><p>B.  如图B<br></p><p>C.  如图C<br></p><p>D.  如图D<br></p></div>",
      "text": "1. 下列二叉树中，可能成为折半查找判定树（不含外部节点）的是(____ )。\nA.  如图A\nB.  如图B\nC.  如图C\nD.  如图D",
      "answers": [
        "A"
      ],
      "explanationHtml": "<span><p>折半查找判定树一般是平衡的二叉查找树，以保证查找的平均性能最优。</p></span>",
      "explanationText": "折半查找判定树一般是平衡的二叉查找树，以保证查找的平均性能最优。",
      "explanationSource": "原题解析",
      "chapter": 9,
      "tags": [
        "折半查找"
      ],
      "knowledgePoints": [
        "DS09-010"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0059",
      "sourceNumber": 59,
      "sourceId": "20155",
      "kind": "choice",
      "bodyHtml": "<div><p>15. 现有长度为7、初始为空的散列表 HT，散列函数 H(k) = k%7，用线性探测再散列法解决冲突。将关键字 22,43,15 依次插入到 HT 后，查找成功的平均查找长度是(<span class=\"blank\">____</span> )。<br></p><p>A.  1.5<br></p><p>B.  1.6<br></p><p>C.  2<br></p><p>D.  3<br></p></div>",
      "text": "15. 现有长度为7、初始为空的散列表 HT，散列函数 H(k) = k%7，用线性探测再散列法解决冲突。将关键字 22,43,15 依次插入到 HT 后，查找成功的平均查找长度是(____ )。\nA.  1.5\nB.  1.6\nC.  2\nD.  3",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span><p>采用线性探测再散列法，每次冲突后向后寻找空位插入，计算查找成功的平均查找长度时，取所有插入元素查找时所需的比较次数的平均值。</p></span>",
      "explanationText": "采用线性探测再散列法，每次冲突后向后寻找空位插入，计算查找成功的平均查找长度时，取所有插入元素查找时所需的比较次数的平均值。",
      "explanationSource": "原题解析",
      "chapter": 9,
      "tags": [
        "哈希冲突与ASL"
      ],
      "knowledgePoints": [
        "DS09-081"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0060",
      "sourceNumber": 60,
      "sourceId": "20154",
      "kind": "choice",
      "bodyHtml": "<div><p>15.使用迪杰斯特拉（Dijkstra）算法求下图中从顶点 1 到其他各顶点的最短路径，依次得到的各最短路径的目标顶点是(<span class=\"blank\">____</span> )。<br><img src=\"assets/62a5061e9c7f6cee.jpg\" alt=\"题目配图\" loading=\"lazy\"><br></p><p>A.  5,2,3,4,6<br></p><p>B.  5,2,3,6,4<br></p><p>C.  5,2,4,3,6<br></p><p>D.  5,2,6,3,4<br></p></div>",
      "text": "15.使用迪杰斯特拉（Dijkstra）算法求下图中从顶点 1 到其他各顶点的最短路径，依次得到的各最短路径的目标顶点是(____ )。\nA.  5,2,3,4,6\nB.  5,2,3,6,4\nC.  5,2,4,3,6\nD.  5,2,6,3,4",
      "answers": [
        "B"
      ],
      "explanationHtml": "<span><p>迪杰斯特拉算法用于求解加权图中从单一源点到所有其他顶点的最短路径，按照贪心策略，每次选择当前未访问的最短路径顶点进行扩展。</p></span>",
      "explanationText": "迪杰斯特拉算法用于求解加权图中从单一源点到所有其他顶点的最短路径，按照贪心策略，每次选择当前未访问的最短路径顶点进行扩展。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "最短路径"
      ],
      "knowledgePoints": [
        "DS08-040"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0061",
      "sourceNumber": 61,
      "sourceId": "20153",
      "kind": "choice",
      "bodyHtml": "<div><p>16.有向图 G=(V,E)，顶点集V={V0,V1,V2,V3}，边集 E={&lt;V0,V1&gt;,&lt;V0,V2&gt;,&lt;V0,V3&gt;,&lt;V1,V3&gt;}。若从顶点 V0 开始对图进行深度优先遍历，则可能得到的不同遍历序列是(<span class=\"blank\">____</span> )。<br></p><p>A.  2<br></p><p>B.  3<br></p><p>C.  4<br></p><p>D.  5<br></p></div>",
      "text": "16.有向图 G=(V,E)，顶点集V={V0,V1,V2,V3}，边集 E={<V0,V1>,<V0,V2>,<V0,V3>,<V1,V3>}。若从顶点 V0 开始对图进行深度优先遍历，则可能得到的不同遍历序列是(____ )。\nA.  2\nB.  3\nC.  4\nD.  5",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>深度优先遍历（DFS）过程中，每次访问相邻未访问的顶点，不同的递归或非递归实现可能会产生不同的遍历序列。</p></span>",
      "explanationText": "深度优先遍历（DFS）过程中，每次访问相邻未访问的顶点，不同的递归或非递归实现可能会产生不同的遍历序列。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "深度优先遍历"
      ],
      "knowledgePoints": [
        "DS08-019"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0062",
      "sourceNumber": 62,
      "sourceId": "20152",
      "kind": "choice",
      "bodyHtml": "<div><p>17.求如下图所示带权图的最小（代价）生成树时，可能是克鲁斯卡尔（Kruskal）算法 2 次选中，但不是普里姆（Prim）算法（从 V4 开始）第 2 次选中的边是(<span class=\"blank\">____</span> )。<br><img src=\"assets/6b5a417dc97e4361.jpg\" alt=\"题目配图\" loading=\"lazy\"><br></p><p>A.  (V1,V3)<br></p><p>B.  (V1,V4)<br></p><p>C.  (V2,V3)<br></p><p>D.  (V3,V4)<br></p></div>",
      "text": "17.求如下图所示带权图的最小（代价）生成树时，可能是克鲁斯卡尔（Kruskal）算法 2 次选中，但不是普里姆（Prim）算法（从 V4 开始）第 2 次选中的边是(____ )。\nA.  (V1,V3)\nB.  (V1,V4)\nC.  (V2,V3)\nD.  (V3,V4)",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span><p>克鲁斯卡尔算法按权值从小到大选择边，而普里姆算法是基于已加入生成树的顶点来扩展新的边，因此二者的选择路径可能不同。</p></span>",
      "explanationText": "克鲁斯卡尔算法按权值从小到大选择边，而普里姆算法是基于已加入生成树的顶点来扩展新的边，因此二者的选择路径可能不同。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "最小生成树"
      ],
      "knowledgePoints": [
        "DS08-032"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0063",
      "sourceNumber": 63,
      "sourceId": "20151",
      "kind": "choice",
      "bodyHtml": "<div><p>18.对如下图所示的有向图进行拓扑排序，得到的拓扑序列可能是(<span class=\"blank\">____</span> )。<br><img src=\"assets/8dfb00e85fa56ad7.jpg\" alt=\"题目配图\" loading=\"lazy\"><br></p><p>A.  3,1,2,4,5,6<br></p><p>B.  3,1,2,4,6,5<br></p><p>C.  3,1,4,2,5,6<br></p><p>D.  3,1,4,2,6,5<br></p></div>",
      "text": "18.对如下图所示的有向图进行拓扑排序，得到的拓扑序列可能是(____ )。\nA.  3,1,2,4,5,6\nB.  3,1,2,4,6,5\nC.  3,1,4,2,5,6\nD.  3,1,4,2,6,5",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>拓扑排序是基于 DAG（有向无环图）的线性排序，每次选取入度为 0 的节点依次输出，不同的入度为 0 节点的选择顺序可能会产生多个合法拓扑序列。</p></span>",
      "explanationText": "拓扑排序是基于 DAG（有向无环图）的线性排序，每次选取入度为 0 的节点依次输出，不同的入度为 0 节点的选择顺序可能会产生多个合法拓扑序列。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "拓扑排序与DAG"
      ],
      "knowledgePoints": [
        "DS08-047"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0064",
      "sourceNumber": 64,
      "sourceId": "20150",
      "kind": "choice",
      "bodyHtml": "<div><p>19. 设图的邻接矩阵 A 如下所示。各顶点的度依次是(<span class=\"blank\">____</span> )。<br><img src=\"assets/fe62e89c22f06897.jpg\" alt=\"题目配图\" loading=\"lazy\"><br></p><p>A.  1,2,1,2<br></p><p>B.  2,2,1,1<br></p><p>C.  3,4,2,3<br></p><p>D.  4,4,2,2<br></p></div>",
      "text": "19. 设图的邻接矩阵 A 如下所示。各顶点的度依次是(____ )。\nA.  1,2,1,2\nB.  2,2,1,1\nC.  3,4,2,3\nD.  4,4,2,2",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span><p>度是无向图中与顶点相连的边数，有向图中出度是该行的非零元素数，入度是该列的非零元素数。</p></span>",
      "explanationText": "度是无向图中与顶点相连的边数，有向图中出度是该行的非零元素数，入度是该列的非零元素数。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "图的存储与度"
      ],
      "knowledgePoints": [
        "DS08-010"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0065",
      "sourceNumber": 65,
      "sourceId": "20149",
      "kind": "choice",
      "bodyHtml": "<div><p>20. 若对如下无向图进行遍历，则下列选项中，不是广度优先遍历序列的是(<span class=\"blank\">____</span> )。<br><img src=\"assets/f828786a72e77e78.jpg\" alt=\"题目配图\" loading=\"lazy\"><br></p><p>A.  h, c, a, b, d, e, g, f<br></p><p>B.  e, a, f, g, b, h, c, d<br></p><p>C.  d, b, c, a, h, e, f, g<br></p><p>D.  a, b, c, d, h, e, f, g<br></p></div>",
      "text": "20. 若对如下无向图进行遍历，则下列选项中，不是广度优先遍历序列的是(____ )。\nA.  h, c, a, b, d, e, g, f\nB.  e, a, f, g, b, h, c, d\nC.  d, b, c, a, h, e, f, g\nD.  a, b, c, d, h, e, f, g",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>广度优先遍历（BFS）遵循 FIFO（先进先出）策略，每层按顺序扩展所有相邻节点，某些选项可能违反了 BFS 规则。</p></span>",
      "explanationText": "广度优先遍历（BFS）遵循 FIFO（先进先出）策略，每层按顺序扩展所有相邻节点，某些选项可能违反了 BFS 规则。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "广度优先遍历"
      ],
      "knowledgePoints": [
        "DS08-020"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0066",
      "sourceNumber": 66,
      "sourceId": "20148",
      "kind": "choice",
      "bodyHtml": "<div><p>2. 如下图所示 AOE 网表示一项包含 8 个活动的工程。通过同时加快若干活动的进度可以缩短整个工程的工期。下列选项中，加快其进度就可以缩短工程工期的是(<span class=\"blank\">____</span> )。<br><img src=\"assets/2d6a1c2d02022ee0.jpg\" alt=\"题目配图\" loading=\"lazy\"><br></p><p>A.  c 和 e<br></p><p>B.  d 和 c<br></p><p>C.  f 和 d<br></p><p>D.  f 和 h<br></p></div>",
      "text": "2. 如下图所示 AOE 网表示一项包含 8 个活动的工程。通过同时加快若干活动的进度可以缩短整个工程的工期。下列选项中，加快其进度就可以缩短工程工期的是(____ )。\nA.  c 和 e\nB.  d 和 c\nC.  f 和 d\nD.  f 和 h",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span><p>关键路径上的活动决定了整个项目的最短工期，缩短关键路径上的活动时间可以有效缩短项目整体进度。</p></span>",
      "explanationText": "关键路径上的活动决定了整个项目的最短工期，缩短关键路径上的活动时间可以有效缩短项目整体进度。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "AOE网与关键路径"
      ],
      "knowledgePoints": [
        "DS08-054"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0067",
      "sourceNumber": 67,
      "sourceId": "20142",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>6.将关键字<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>6</mn><mo>,</mo><mn>9</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>5</mn><mo>,</mo><mn>8</mn><mo>,</mo><mn>4</mn><mo>,</mo><mn>7</mn></mrow></semantics></math></span></span></span>依次插入到初始为空的大根堆H中，得到的H是(<span class=\"blank\">____</span> )<br>A. 9,8,7,6,5,4,1<br>B. 9,8,7,5,6,1,4<br>C. 9,8,7,5,6,4,1<br>D. 9,6,7,5,8,4,1</p></div></div></div></div>",
      "text": "6.将关键字6,9,1,5,8,4,7依次插入到初始为空的大根堆H中，得到的H是(____ )\nA. 9,8,7,6,5,4,1\nB. 9,8,7,5,6,1,4\nC. 9,8,7,5,6,4,1\nD. 9,6,7,5,8,4,1",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>逐个插入堆尾并上浮，不能用一次自底向上建堆替代：插入8后上浮到9之下，插入4后替换父结点1，最后7再上浮，得到9,8,7,5,6,1,4。</p>",
      "explanationText": "逐个插入堆尾并上浮，不能用一次自底向上建堆替代：插入8后上浮到9之下，插入4后替换父结点1，最后7再上浮，得到9,8,7,5,6,1,4。",
      "explanationSource": "整理补充解析",
      "chapter": 10,
      "tags": [
        "堆与Top-k"
      ],
      "knowledgePoints": [
        "DS10-028",
        "DS10-034"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0068",
      "sourceNumber": 68,
      "sourceId": "20141",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>5.设数组<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>S</mi><mo>[</mo><mo>]</mo><mo>=</mo><mo>{</mo><mn>193</mn><mo>,</mo><mn>946</mn><mo>,</mo><mn>372</mn><mo>,</mo><mn>9</mn><mo>,</mo><mn>146</mn><mo>,</mo><mn>151</mn><mo>,</mo><mn>301</mn><mo>,</mo><mn>485</mn><mo>,</mo><mn>236</mn><mo>,</mo><mn>327</mn><mo>,</mo><mn>43</mn><mo>,</mo><mn>892</mn><mo>}</mo></mrow></semantics></math></span></span></span>，采用最低位优先(LSD)基数排序将<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>S</mi></mrow></semantics></math></span></span></span>排列成升序序列。第1趟分配、收集后，元素372之前、之后紧邻的元素分别是(<span class=\"blank\">____</span> )<br>A. 43、892<br>B. 236、301<br>C. 301、892<br>D. 485、301</p></div></div></div></div>",
      "text": "5.设数组S[]={193,946,372,9,146,151,301,485,236,327,43,892}，采用最低位优先(LSD)基数排序将S排列成升序序列。第1趟分配、收集后，元素372之前、之后紧邻的元素分别是(____ )\nA. 43、892\nB. 236、301\nC. 301、892\nD. 485、301",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span><p>由于采用最低位优先(LSD)基数排序，所以按照个位、十位、百位的顺序进行排序第1趟是按照个位数字的大小进行排序的，第1趟分配、收集后，得到的序列为151,301,372,892,93,43,485,946,146,236,327,9。因此，元素372之前、之后紧邻的元素分别是301和892</p></span>",
      "explanationText": "由于采用最低位优先(LSD)基数排序，所以按照个位、十位、百位的顺序进行排序第1趟是按照个位数字的大小进行排序的，第1趟分配、收集后，得到的序列为151,301,372,892,93,43,485,946,146,236,327,9。因此，元素372之前、之后紧邻的元素分别是301和892",
      "explanationSource": "原题解析",
      "chapter": 10,
      "tags": [
        "基数排序"
      ],
      "knowledgePoints": [
        "DS10-043"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0069",
      "sourceNumber": 69,
      "sourceId": "20139",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>4.对数据进行排序时，若采用直接插人排序而不采用快速排序，则可能的原因是(<span class=\"blank\">____</span> )<br>Ⅰ. 大部分元素已有序<br>Ⅱ. 待排序元素数量很少<br>Ⅲ. 要求空间复杂度为<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>(</mo><mn>1</mn><mo>)</mo></mrow></semantics></math></span></span></span><br>Ⅳ. 要求排序算法是稳定的。<br>A. Ⅰ、Ⅱ<br>B. Ⅲ、Ⅳ<br>C. Ⅰ、Ⅱ、Ⅳ<br>D. Ⅰ、Ⅱ、Ⅲ、Ⅳ</p></div></div></div></div>",
      "text": "4.对数据进行排序时，若采用直接插人排序而不采用快速排序，则可能的原因是(____ )\nⅠ. 大部分元素已有序\nⅡ. 待排序元素数量很少\nⅢ. 要求空间复杂度为0(1)\nⅣ. 要求排序算法是稳定的。\nA. Ⅰ、Ⅱ\nB. Ⅲ、Ⅳ\nC. Ⅰ、Ⅱ、Ⅳ\nD. Ⅰ、Ⅱ、Ⅲ、Ⅳ",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>直接插入排序和快速排序的比较如下表所示。</p>\n<table>\n<tbody>\n<tr>\n<td><strong>排序方法</strong></td>\n<td><strong>平均时间复杂度</strong></td>\n<td><strong>最好时间复杂度</strong></td>\n<td><strong>最坏时间复杂度</strong></td>\n<td><strong>空间复杂度</strong></td>\n<td><strong>稳定性</strong></td>\n<td><strong>特点</strong></td>\n</tr>\n<tr>\n<td>直接插入排序</td>\n<td>O(n^2)</td>\n<td>O(n)</td>\n<td>O(n^2)</td>\n<td>O(1)</td>\n<td>是</td>\n<td>元素少成基本有序时高效</td>\n</tr>\n<tr>\n<td>快速排序</td>\n<td>O(nlogn)</td>\n<td>O(nlogn)</td>\n<td>O(n^2)</td>\n<td>O(logn)</td>\n<td>否</td>\n<td>平均性能最好，序列越有序，耗时越长</td>\n</tr>\n</tbody>\n</table></span>",
      "explanationText": "直接插入排序和快速排序的比较如下表所示。\n排序方法\n平均时间复杂度\n最好时间复杂度\n最坏时间复杂度\n空间复杂度\n稳定性\n特点\n直接插入排序\nO(n^2)\nO(n)\nO(n^2)\nO(1)\n是\n元素少成基本有序时高效\n快速排序\nO(nlogn)\nO(nlogn)\nO(n^2)\nO(logn)\n否\n平均性能最好，序列越有序，耗时越长",
      "explanationSource": "原题解析",
      "chapter": 10,
      "tags": [
        "快速排序"
      ],
      "knowledgePoints": [
        "DS10-019"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0070",
      "sourceNumber": 70,
      "sourceId": "20138",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>1.使用二路归并排序对含<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi></mrow></semantics></math></span></span></span>个元素的数组<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi></mrow></semantics></math></span></span></span>进行排序时，二路归并操作的功能是(<span class=\"blank\">____</span> )。<br>A. 将两个有序表合并为一个新的有序表<br>B. 将<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi></mrow></semantics></math></span></span></span>划分为两部分，两部分的元素个数大致相等<br>C. 将<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi></mrow></semantics></math></span></span></span>划分为几个部分，每个部分中仅含有一个元素<br>D. 将<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi></mrow></semantics></math></span></span></span>划分为两部分，一部分元素的值均小于另一部分元素的值</p></div></div></div></div>",
      "text": "1.使用二路归并排序对含n个元素的数组M进行排序时，二路归并操作的功能是(____ )。\nA. 将两个有序表合并为一个新的有序表\nB. 将M划分为两部分，两部分的元素个数大致相等\nC. 将M划分为几个部分，每个部分中仅含有一个元素\nD. 将M划分为两部分，一部分元素的值均小于另一部分元素的值",
      "answers": [
        "A"
      ],
      "explanationHtml": "<span><p>归并排序是将两个或两个以上的有序表合并为一个新的有序表。</p></span>",
      "explanationText": "归并排序是将两个或两个以上的有序表合并为一个新的有序表。",
      "explanationSource": "原题解析",
      "chapter": 10,
      "tags": [
        "归并与外排序"
      ],
      "knowledgePoints": [
        "DS10-039"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0071",
      "sourceNumber": 71,
      "sourceId": "20137",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>1.使用快速排序算法对数据进行升序排序，若经过一次划分后得到的数据序列是<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>68</mn><mo>,</mo><mn>1170</mn><mo>,</mo><mn>23</mn><mo>,</mo><mn>80</mn><mo>,</mo><mn>77</mn><mo>,</mo><mn>48</mn><mo>,</mo><mn>81</mn><mo>,</mo><mn>93</mn><mo>,</mo><mn>88</mn></mrow></semantics></math></span></span></span>，则该次划分的枢轴是(<span class=\"blank\">____</span> )。<br>A. 11<br>B. 70<br>C. 80<br>D. 81</p></div></div></div></div>",
      "text": "1.使用快速排序算法对数据进行升序排序，若经过一次划分后得到的数据序列是68,1170,23,80,77,48,81,93,88，则该次划分的枢轴是(____ )。\nA. 11\nB. 70\nC. 80\nD. 81",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>在快速排序中，枢轴是用来划分数据序列的元素。升序排序的划分过程会将小于枢轴的元素放在枢轴的左边，大于枢轴的元素放在枢轴的右边。<br>选项A，枢轴为11，枢轴左边的68&gt;11，不满足，错误<br>选项B，枢轴为70，枢轴右边的23&lt;70，不满足，错误<br>选项C，枢轴为80，枢轴右边的77&lt;80，不满足，错误<br>选项D，枢轴为81，枢轴左边的所有元素(68,11,70,23,80,77,48)都小于81，枢轴右边的所有元素(93,88)都大于81，满足，正确。</p></span>",
      "explanationText": "在快速排序中，枢轴是用来划分数据序列的元素。升序排序的划分过程会将小于枢轴的元素放在枢轴的左边，大于枢轴的元素放在枢轴的右边。\n选项A，枢轴为11，枢轴左边的68>11，不满足，错误\n选项B，枢轴为70，枢轴右边的23<70，不满足，错误\n选项C，枢轴为80，枢轴右边的77<80，不满足，错误\n选项D，枢轴为81，枢轴左边的所有元素(68,11,70,23,80,77,48)都小于81，枢轴右边的所有元素(93,88)都大于81，满足，正确。",
      "explanationSource": "原题解析",
      "chapter": 10,
      "tags": [
        "快速排序"
      ],
      "knowledgePoints": [
        "DS10-019"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0072",
      "sourceNumber": 72,
      "sourceId": "20136",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>1.下列排序算法中，不稳定的是(<span class=\"blank\">____</span> )。<br>Ⅰ.希尔排序 Ⅱ.归并排序<br>Ⅲ.快速排序 Ⅳ.堆排序<br>V.基数排序<br>A. Ⅰ、Ⅱ<br>B. Ⅱ、Ⅴ<br>C. Ⅰ、Ⅲ、Ⅳ<br>D. Ⅲ、Ⅳ、Ⅴ</p></div></div></div></div>",
      "text": "1.下列排序算法中，不稳定的是(____ )。\nⅠ.希尔排序 Ⅱ.归并排序\nⅢ.快速排序 Ⅳ.堆排序\nV.基数排序\nA. Ⅰ、Ⅱ\nB. Ⅱ、Ⅴ\nC. Ⅰ、Ⅲ、Ⅳ\nD. Ⅲ、Ⅳ、Ⅴ",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span><p>希尔排序是不稳定的排序算法，因为它在交换元素时可能会改变相等元素的相对顺序。<br>快速排序是不稳定的排序算法，因为枢轴元素的选择和交换可能会导致相等元素的相对顺序改变。<br>堆排序是不稳定的排序算法，因为构建最大堆或最小堆的过程中，相等元素可能会由于堆的调整操作而在不同的层级上移动，从而导致它们的相对顺序改变。<br>归并排序和基数排序是稳定的排序算法，因为它们在排序过程中会保持相等元素的相对顺序不变。<br><br>稳定的排序算法：对于两个相等的元素，它们在排序前后的相对顺序保持不变。例如,排序之前，元素A在元素B前面，那么在排序之后，元素A仍在元素B前面。<br>不稳定的排序算法：对于两个相等的元素，它们在排序前后的相对顺序可能会发生改变例如，排序之前，元素A在元素B前面，而在排序之后，元素A有可能在元素B后面。</p></span>",
      "explanationText": "希尔排序是不稳定的排序算法，因为它在交换元素时可能会改变相等元素的相对顺序。\n快速排序是不稳定的排序算法，因为枢轴元素的选择和交换可能会导致相等元素的相对顺序改变。\n堆排序是不稳定的排序算法，因为构建最大堆或最小堆的过程中，相等元素可能会由于堆的调整操作而在不同的层级上移动，从而导致它们的相对顺序改变。\n归并排序和基数排序是稳定的排序算法，因为它们在排序过程中会保持相等元素的相对顺序不变。\n稳定的排序算法：对于两个相等的元素，它们在排序前后的相对顺序保持不变。例如,排序之前，元素A在元素B前面，那么在排序之后，元素A仍在元素B前面。\n不稳定的排序算法：对于两个相等的元素，它们在排序前后的相对顺序可能会发生改变例如，排序之前，元素A在元素B前面，而在排序之后，元素A有可能在元素B后面。",
      "explanationSource": "原题解析",
      "chapter": 10,
      "tags": [
        "堆与Top-k"
      ],
      "knowledgePoints": [
        "DS10-025"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0073",
      "sourceNumber": 73,
      "sourceId": "20103",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>6.在一棵高度为<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>3</mn></mrow></semantics></math></span></span></span>的<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>3</mn></mrow></semantics></math></span></span></span>阶<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>B</mi></mrow></semantics></math></span></span></span>树中，根为第<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn></mrow></semantics></math></span></span></span>层， 若第<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn></mrow></semantics></math></span></span></span>层中有<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>4</mn></mrow></semantics></math></span></span></span>个关键字， 则该树的节点个数最多是(<span class=\"blank\">____</span> )<br>A. 11<br>B. 10<br>C. 9<br>D. 8</p></div></div></div></div>",
      "text": "6.在一棵高度为3的3阶B树中，根为第1层， 若第2层中有4个关键字， 则该树的节点个数最多是(____ )\nA. 11\nB. 10\nC. 9\nD. 8",
      "answers": [
        "A"
      ],
      "explanationHtml": "<span><p>3阶B树中每个节点最多包含2个关键字，最少包含1个关键字，在满足B树基有要求的前提下，尽量使每个节点中包含尽可能多的关键字，可使该树的节点尽可能多。因此有如下图所示的两种情况。</p>\n<p><img src=\"assets/76eecba98d0dbc10.jpg\" alt=\"\" loading=\"lazy\"></p>\n<p>上图(a)有9个节点，图(b)有11个节点，因此该树最多有11个节点。</p></span>",
      "explanationText": "3阶B树中每个节点最多包含2个关键字，最少包含1个关键字，在满足B树基有要求的前提下，尽量使每个节点中包含尽可能多的关键字，可使该树的节点尽可能多。因此有如下图所示的两种情况。\n上图(a)有9个节点，图(b)有11个节点，因此该树最多有11个节点。",
      "explanationSource": "原题解析",
      "chapter": 9,
      "tags": [
        "B树与关键字数量"
      ],
      "knowledgePoints": [
        "DS09-059",
        "DS09-061"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0074",
      "sourceNumber": 74,
      "sourceId": "20102",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>6.给定平衡二叉树如下图所示，插入关键字 23 后，根中的关键字是(<span class=\"blank\">____</span> )<br><img src=\"assets/23f741c25859c27e.jpg\" alt=\"图片#208px #158px\" loading=\"lazy\"><br>A. 16<br>B. 20<br>C. 23<br>D. 25</p></div></div></div></div>",
      "text": "6.给定平衡二叉树如下图所示，插入关键字 23 后，根中的关键字是(____ )\nA. 16\nB. 20\nC. 23\nD. 25",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>插人关键字 23 后，该二叉树如下左图所示。平衡二叉树的左子树和右子树的高度之差的绝对值不超过1，并且它的左子树和右子树都是平衡二叉树。左图不符合平衡二叉树的定义，因此需要进行调整，调整之后的平衡二叉树如右图所示。</p>\n<p><img src=\"assets/51c5f9847c3e4e54.jpg\" alt=\"\" loading=\"lazy\"></p>\n<p>由右图可知，根中的关键字是 25。</p></span>",
      "explanationText": "插人关键字 23 后，该二叉树如下左图所示。平衡二叉树的左子树和右子树的高度之差的绝对值不超过1，并且它的左子树和右子树都是平衡二叉树。左图不符合平衡二叉树的定义，因此需要进行调整，调整之后的平衡二叉树如右图所示。\n由右图可知，根中的关键字是 25。",
      "explanationSource": "原题解析",
      "chapter": 9,
      "tags": [
        "AVL平衡树"
      ],
      "knowledgePoints": [
        "DS09-030"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0075",
      "sourceNumber": 75,
      "sourceId": "20101",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>5.下列因素中，影响散列(哈希)方法平均查找长度的是(<span class=\"blank\">____</span> )<br>Ⅰ.装填因子 Ⅱ.散列函数 Ⅲ.冲突解决策略<br>A. Ⅰ、Ⅱ<br>B. Ⅰ、Ⅲ<br>C. Ⅱ、Ⅲ<br>D.Ⅰ、Ⅱ、Ⅲ</p></div></div></div></div>",
      "text": "5.下列因素中，影响散列(哈希)方法平均查找长度的是(____ )\nⅠ.装填因子 Ⅱ.散列函数 Ⅲ.冲突解决策略\nA. Ⅰ、Ⅱ\nB. Ⅰ、Ⅲ\nC. Ⅱ、Ⅲ\nD.Ⅰ、Ⅱ、Ⅲ",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>影响散列表(散列方法)平均査找长度的三要素：散列函数，冲突解决策略，散列表的装填因子。散列函数的优劣会影响出现冲突的频繁程度。对于同一组关键字，若散列函数相同，则不同的冲突解决策略会得到不同的散列表，它们的平均查找长度也会不同。通常情况下，冲突解决策略相同的散列表，其平均查找长度依赖于散列表的装填因子。</p>\n<p>散列表的装填因子α=散列表填入的记录数/散列表的长度<br>α表示散列表的装满程度。α 越小，发生冲突的概率越小；α越大，发生冲突的概率越大。</p></span>",
      "explanationText": "影响散列表(散列方法)平均査找长度的三要素：散列函数，冲突解决策略，散列表的装填因子。散列函数的优劣会影响出现冲突的频繁程度。对于同一组关键字，若散列函数相同，则不同的冲突解决策略会得到不同的散列表，它们的平均查找长度也会不同。通常情况下，冲突解决策略相同的散列表，其平均查找长度依赖于散列表的装填因子。\n散列表的装填因子α=散列表填入的记录数/散列表的长度\nα表示散列表的装满程度。α 越小，发生冲突的概率越小；α越大，发生冲突的概率越大。",
      "explanationSource": "原题解析",
      "chapter": 9,
      "tags": [
        "哈希冲突与ASL"
      ],
      "knowledgePoints": [
        "DS09-081"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0076",
      "sourceNumber": 76,
      "sourceId": "20100",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>4.在下图所示的<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>5</mn></mrow></semantics></math></span></span></span>阶<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>B</mi></mrow></semantics></math></span></span></span>树<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>T</mi></mrow></semantics></math></span></span></span>中，删除关键字<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>260</mn></mrow></semantics></math></span></span></span>之后需要进行必要的调整，得到新的<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>B</mi></mrow></semantics></math></span></span></span>树<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>T</mi><mn>1</mn></msub></mrow></semantics></math></span></span></span>。下列选项中，不可能是根节点中关键字序列的是(<span class=\"blank\">____</span> )<br><img src=\"assets/2f3fbbe636ffdeb6.jpg\" alt=\"图片#270px #86px\" loading=\"lazy\"><br>A. 60，90，280<br>B. 60，90，350<br>C. 60，85，110，350<br>D. 60，90，110，350</p></div></div></div></div>",
      "text": "4.在下图所示的5阶B树T中，删除关键字260之后需要进行必要的调整，得到新的B树T1。下列选项中，不可能是根节点中关键字序列的是(____ )\nA. 60，90，280\nB. 60，90，350\nC. 60，85，110，350\nD. 60，90，110，350",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>根据B树(又称为B-树)的性质，m阶B树各节点关键字个数n的取值范围为⌈m/2⌉-1≤n≤m-1，因此，5阶B树各节点关键字个数n的取值范围为2≤n&lt;4。</p>\n<p>删除关键字260之后，该B树有多种变化形式，本题从选项入手进行反推。</p>\n<p>选项A，树形如下图所示，符合B树性质，排除。</p>\n<p><img src=\"assets/607f99aee42316eb.jpg\" alt=\"\" loading=\"lazy\"></p>\n<p>选项B，树形如下图所示，符合B树性质，排除。</p>\n<p><img src=\"assets/fddba9cbd1c05a71.jpg\" alt=\"\" loading=\"lazy\"></p>\n<p>选项C，树形如下图所示，符合B树性质，排除。</p>\n<p><img src=\"assets/31931ed88f643ff1.jpg\" alt=\"\" loading=\"lazy\"></p>\n<p>选项D，树形如下图所示，存在只有1个关键字的节点，不符合B树性质，当选。</p>\n<p><img src=\"assets/efa93286e94bae76.jpg\" alt=\"\" loading=\"lazy\"></p></span>",
      "explanationText": "根据B树(又称为B-树)的性质，m阶B树各节点关键字个数n的取值范围为⌈m/2⌉-1≤n≤m-1，因此，5阶B树各节点关键字个数n的取值范围为2≤n<4。\n删除关键字260之后，该B树有多种变化形式，本题从选项入手进行反推。\n选项A，树形如下图所示，符合B树性质，排除。\n选项B，树形如下图所示，符合B树性质，排除。\n选项C，树形如下图所示，符合B树性质，排除。\n选项D，树形如下图所示，存在只有1个关键字的节点，不符合B树性质，当选。",
      "explanationSource": "原题解析",
      "chapter": 9,
      "tags": [
        "B树与关键字数量"
      ],
      "knowledgePoints": [
        "DS09-059"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0077",
      "sourceNumber": 77,
      "sourceId": "20099",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>3.现有长度为5、初始为空的散列表<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>H</mi><mi>T</mi></mrow></semantics></math></span></span></span>，散列函数<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>H</mi><mo>(</mo><mi>k</mi><mo>)</mo><mo>=</mo><mo>(</mo><mi>k</mi><mo>+</mo><mn>4</mn><mo>)</mo></mrow></semantics></math></span></span></span>，用线性探查再散列法解决冲突。若将关键字序列2022、12、25依次插人<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>H</mi><mi>T</mi></mrow></semantics></math></span></span></span>中，然后删除关键字<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>25</mn></mrow></semantics></math></span></span></span>，则<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>H</mi><mi>T</mi></mrow></semantics></math></span></span></span>中查找失败的平均查找长度为(<span class=\"blank\">____</span> )。<br>A. 1<br>B. 1.6<br>C. 1.8<br>D. 2.2</p></div></div></div></div>",
      "text": "3.现有长度为5、初始为空的散列表HT，散列函数H(k)=(k+4)，用线性探查再散列法解决冲突。若将关键字序列2022、12、25依次插人HT中，然后删除关键字25，则HT中查找失败的平均查找长度为(____ )。\nA. 1\nB. 1.6\nC. 1.8\nD. 2.2",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span><p>将关键字序列2022、12、25依次插入散列表HT中，然后删除关键字25，过程如下</p>\n<p>①插入2022，H(2022)=(2022+4)%5=1，空闲，存入表中，下标为1。</p>\n<p>②插入12，H(12)=(12+4)%5=1，发生冲突，采用线性探査再散列法解决冲突，在散列表中探查下一个位置，空闲，存入表中，下标为 2。</p>\n<p>③插人25,H(25)=(25+4)%5=4,空闲,存人表中,下标为 4。</p>\n<p>④删除25，该散列表采用线性探査再散列法，属于开放寻址法，从中删除关键字时，不能简单地物理删除，而是给它做一个删除标记，如Deleted，简记为 D。</p>\n<p>此时，散列表HT如下表所示。</p>\n<table>\n<tbody>\n<tr>\n<td><strong>下标</strong></td>\n<td>0</td>\n<td>1</td>\n<td>2</td>\n<td>3</td>\n<td>4</td>\n</tr>\n<tr>\n<td><strong>关键字</strong></td>\n<td> </td>\n<td>2022</td>\n<td>12</td>\n<td> </td>\n<td>D</td>\n</tr>\n</tbody>\n</table>\n<p>在散列表HT中进行查找时，查找失败的情况下，计算平均查找长度的过程如下：</p>\n<p>①散列到0(H(k)=(k+4)%5 的计算结果为0)，查找次数为1，如下表所示。</p>\n<table>\n<tbody>\n<tr>\n<td><strong>下标</strong></td>\n<td>0</td>\n<td>1</td>\n<td>2</td>\n<td>3</td>\n<td>4</td>\n</tr>\n<tr>\n<td><strong>关键字</strong></td>\n<td> </td>\n<td>2022</td>\n<td>12</td>\n<td> </td>\n<td>D</td>\n</tr>\n<tr>\n<td><strong>探查</strong></td>\n<td>√</td>\n<td> </td>\n<td> </td>\n<td> </td>\n<td> </td>\n</tr>\n</tbody>\n</table>\n<p>②散列到1，查找次数为3，如下表所示。</p>\n<table>\n<tbody>\n<tr>\n<td><strong>下标</strong></td>\n<td>0</td>\n<td>1</td>\n<td>2</td>\n<td>3</td>\n<td>4</td>\n</tr>\n<tr>\n<td><strong>关键字</strong></td>\n<td> </td>\n<td>2022</td>\n<td>12</td>\n<td> </td>\n<td>D</td>\n</tr>\n<tr>\n<td><strong>探查</strong></td>\n<td> </td>\n<td>×</td>\n<td>×</td>\n<td>√</td>\n<td> </td>\n</tr>\n</tbody>\n</table>\n<p>③散列到2，查找次数为2，如下表所示。</p>\n<table>\n<tbody>\n<tr>\n<td><strong>下标</strong></td>\n<td>0</td>\n<td>1</td>\n<td>2</td>\n<td>3</td>\n<td>4</td>\n</tr>\n<tr>\n<td><strong>关键字</strong></td>\n<td> </td>\n<td>2022</td>\n<td>12</td>\n<td> </td>\n<td>D</td>\n</tr>\n<tr>\n<td><strong>探查</strong></td>\n<td> </td>\n<td> </td>\n<td>×</td>\n<td>√</td>\n<td> </td>\n</tr>\n</tbody>\n</table>\n<p>④散列到3，查找次数为1，如下表所示。</p>\n<table>\n<tbody>\n<tr>\n<td><strong>下标</strong></td>\n<td>0</td>\n<td>1</td>\n<td>2</td>\n<td>3</td>\n<td>4</td>\n</tr>\n<tr>\n<td><strong>关键字</strong></td>\n<td> </td>\n<td>2022</td>\n<td>12</td>\n<td> </td>\n<td>D</td>\n</tr>\n<tr>\n<td><strong>探查</strong></td>\n<td> </td>\n<td> </td>\n<td> </td>\n<td>√</td>\n<td> </td>\n</tr>\n</tbody>\n</table>\n<p>⑤散列到4，查找次数为2，如下表所示。</p>\n<table>\n<tbody>\n<tr>\n<td><strong>下标</strong></td>\n<td>0</td>\n<td>1</td>\n<td>2</td>\n<td>3</td>\n<td>4</td>\n</tr>\n<tr>\n<td><strong>关键字</strong></td>\n<td> </td>\n<td>2022</td>\n<td>12</td>\n<td> </td>\n<td>D</td>\n</tr>\n<tr>\n<td><strong>探查</strong></td>\n<td>√</td>\n<td> </td>\n<td> </td>\n<td> </td>\n<td>×</td>\n</tr>\n</tbody>\n</table>\n<p>综上，查找失败的平均查找长度=(1+3+2+1+2)/5=1.8</p></span>",
      "explanationText": "将关键字序列2022、12、25依次插入散列表HT中，然后删除关键字25，过程如下\n①插入2022，H(2022)=(2022+4)%5=1，空闲，存入表中，下标为1。\n②插入12，H(12)=(12+4)%5=1，发生冲突，采用线性探査再散列法解决冲突，在散列表中探查下一个位置，空闲，存入表中，下标为 2。\n③插人25,H(25)=(25+4)%5=4,空闲,存人表中,下标为 4。\n④删除25，该散列表采用线性探査再散列法，属于开放寻址法，从中删除关键字时，不能简单地物理删除，而是给它做一个删除标记，如Deleted，简记为 D。\n此时，散列表HT如下表所示。\n下标\n0\n1\n2\n3\n4\n关键字\n2022\n12\nD\n在散列表HT中进行查找时，查找失败的情况下，计算平均查找长度的过程如下：\n①散列到0(H(k)=(k+4)%5 的计算结果为0)，查找次数为1，如下表所示。\n下标\n0\n1\n2\n3\n4\n关键字\n2022\n12\nD\n探查\n√\n②散列到1，查找次数为3，如下表所示。\n下标\n0\n1\n2\n3\n4\n关键字\n2022\n12\nD\n探查\n×\n×\n√\n③散列到2，查找次数为2，如下表所示。\n下标\n0\n1\n2\n3\n4\n关键字\n2022\n12\nD\n探查\n×\n√\n④散列到3，查找次数为1，如下表所示。\n下标\n0\n1\n2\n3\n4\n关键字\n2022\n12\nD\n探查\n√\n⑤散列到4，查找次数为2，如下表所示。\n下标\n0\n1\n2\n3\n4\n关键字\n2022\n12\nD\n探查\n√\n×\n综上，查找失败的平均查找长度=(1+3+2+1+2)/5=1.8",
      "explanationSource": "原题解析",
      "chapter": 9,
      "tags": [
        "哈希冲突与ASL"
      ],
      "knowledgePoints": [
        "DS09-081"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0078",
      "sourceNumber": 78,
      "sourceId": "20098",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>2.对含600个元素的有序顺序表进行折半查找，关键字间的比较次数最多是(<span class=\"blank\">____</span> )。<br>A. 9<br>B. 10<br>C. 30<br>D. 300</p></div></div></div></div>",
      "text": "2.对含600个元素的有序顺序表进行折半查找，关键字间的比较次数最多是(____ )。\nA. 9\nB. 10\nC. 30\nD. 300",
      "answers": [
        "B"
      ],
      "explanationHtml": "<span><p>对有序顺序表进行折半查找时，无论查找是否成功，关键字间的比较次数最多都是(log<sub>2</sub>n)(向下取整)+1，其中n是顺序表的长度。</p>\n<p>本题中，n=600，故关键字间的比较次数最多是(log<sub>2</sub>n)(向下取整)+1=10。</p></span>",
      "explanationText": "对有序顺序表进行折半查找时，无论查找是否成功，关键字间的比较次数最多都是(log2n)(向下取整)+1，其中n是顺序表的长度。\n本题中，n=600，故关键字间的比较次数最多是(log2n)(向下取整)+1=10。",
      "explanationSource": "原题解析",
      "chapter": 9,
      "tags": [
        "折半查找"
      ],
      "knowledgePoints": [
        "DS09-010"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0079",
      "sourceNumber": 79,
      "sourceId": "20097",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>1下列关于非空<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>B</mi></mrow></semantics></math></span></span></span>树的叙述中，正确的是(<span class=\"blank\">____</span> )。<br>Ⅰ.插入操作可能增加树的高度<br>Ⅱ.删除操作一定会导致叶节点的变化<br>Ⅲ.查找某关键字总是要查找到叶节点<br>Ⅳ.插入的新关键字最终位于叶节点中<br>A 仅I<br>B. I、Ⅱ<br>C. Ⅲ、Ⅳ<br>D. I、Ⅱ、Ⅳ</p></div></div></div></div>",
      "text": "1下列关于非空B树的叙述中，正确的是(____ )。\nⅠ.插入操作可能增加树的高度\nⅡ.删除操作一定会导致叶节点的变化\nⅢ.查找某关键字总是要查找到叶节点\nⅣ.插入的新关键字最终位于叶节点中\nA 仅I\nB. I、Ⅱ\nC. Ⅲ、Ⅳ\nD. I、Ⅱ、Ⅳ",
      "answers": [
        "B"
      ],
      "explanationHtml": "<span><p>Ⅰ、插入操作可能会导致关键字上溢，当关键字上溢到根节点时，树的高度加1，正确。</p>\n<p>Ⅱ、若删除的关键字位于最下层，则叶节点一定发生变化；如果删除的关键字不位于最下层，则用该关键字对应子树中的最小关键字去替换被删除关键字，用来替换的关键字一定来自最下层，叶节点一定发生变化。因此，删除操作一定会导致叶节点的变化，正确。</p>\n<p>Ⅲ、若查找的关键字位于非叶节点，则不可能查找到叶节点，错误。</p>\n<p>Ⅳ、在m阶B树中插入新关键字后，若该关键字所在的节点需要进行调整(节点发生分裂)，且被插入的关键字此时恰为该节点的第(m/2)(向上取整)个关键字，则该关键字会上溢到该节点的父节点，如此迭代，这种情况下被插入的关键字最终一定位于非叶节点中，错误。</p></span>",
      "explanationText": "Ⅰ、插入操作可能会导致关键字上溢，当关键字上溢到根节点时，树的高度加1，正确。\nⅡ、若删除的关键字位于最下层，则叶节点一定发生变化；如果删除的关键字不位于最下层，则用该关键字对应子树中的最小关键字去替换被删除关键字，用来替换的关键字一定来自最下层，叶节点一定发生变化。因此，删除操作一定会导致叶节点的变化，正确。\nⅢ、若查找的关键字位于非叶节点，则不可能查找到叶节点，错误。\nⅣ、在m阶B树中插入新关键字后，若该关键字所在的节点需要进行调整(节点发生分裂)，且被插入的关键字此时恰为该节点的第(m/2)(向上取整)个关键字，则该关键字会上溢到该节点的父节点，如此迭代，这种情况下被插入的关键字最终一定位于非叶节点中，错误。",
      "explanationSource": "原题解析",
      "chapter": 9,
      "tags": [
        "B树与关键字数量"
      ],
      "knowledgePoints": [
        "DS09-059"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0080",
      "sourceNumber": 80,
      "sourceId": "19953",
      "kind": "choice",
      "bodyHtml": "<div><p>下列二叉排序树中，满足平衡二叉树定义的是( )。<br>[全国联考 2009年]</p><p><br></p><p><img src=\"assets/d802b886309ebe8c.png\" alt=\"image.png\" loading=\"lazy\"></p><p><br></p><p>A. 图1</p><p>B. 图2</p><p>C. 图3</p><p>D. 图4</p></div>",
      "text": "下列二叉排序树中，满足平衡二叉树定义的是( )。\n[全国联考 2009年]\nA. 图1\nB. 图2\nC. 图3\nD. 图4",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>AVL要求每一个结点都平衡，不仅检查根。图B各结点的左右高度差均不超过1；其他图至少有一个结点的高度差为2或更大。</p>",
      "explanationText": "AVL要求每一个结点都平衡，不仅检查根。图B各结点的左右高度差均不超过1；其他图至少有一个结点的高度差为2或更大。",
      "explanationSource": "整理补充解析",
      "chapter": 9,
      "tags": [
        "AVL平衡树"
      ],
      "knowledgePoints": [
        "DS09-030"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0081",
      "sourceNumber": 81,
      "sourceId": "19952",
      "kind": "choice",
      "bodyHtml": "<div>下列叙述中，不符合m阶B树定义要求的是( )。 <br>[全国联考 2009年]<p>A. 根节点最多有m棵子树</p><p>B. 所有叶节点都在同一层上</p><p>C. 各节点内关键字均升序或降序排列</p><p>D. 叶节点之间通过指针链接</p> <span class=\"blank\">____</span> </div>",
      "text": "下列叙述中，不符合m阶B树定义要求的是( )。 \n[全国联考 2009年]A. 根节点最多有m棵子树\nB. 所有叶节点都在同一层上\nC. 各节点内关键字均升序或降序排列\nD. 叶节点之间通过指针链接\n ____",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span>B+树才有叶节点指针链接，B树所有叶节点深度相同且无横向链接</span>",
      "explanationText": "B+树才有叶节点指针链接，B树所有叶节点深度相同且无横向链接",
      "explanationSource": "原题解析",
      "chapter": 9,
      "tags": [
        "B树与关键字数量"
      ],
      "knowledgePoints": [
        "DS09-059"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0082",
      "sourceNumber": 82,
      "sourceId": "19951",
      "kind": "choice",
      "bodyHtml": "<div>已知一个长度为16的顺序表L，其元素按关键字有序排列。若采用折半查找法查找一个L中不存在的元素，则关键字的比较次数最多的是( )。<br>[全国联考 2010年]<p>A. 4</p><p>B. 5</p><p>C. 6</p><p>D. 7</p> <span class=\"blank\">____</span> </div>",
      "text": "已知一个长度为16的顺序表L，其元素按关键字有序排列。若采用折半查找法查找一个L中不存在的元素，则关键字的比较次数最多的是( )。\n[全国联考 2010年]A. 4\nB. 5\nC. 6\nD. 7\n ____",
      "answers": [
        "B"
      ],
      "explanationHtml": "<span>公式计算：⌈log₂(n+1)⌉=⌈log₂17⌉=5。实际查找树深度为5时需5次比较</span>",
      "explanationText": "公式计算：⌈log₂(n+1)⌉=⌈log₂17⌉=5。实际查找树深度为5时需5次比较",
      "explanationSource": "原题解析",
      "chapter": 9,
      "tags": [
        "折半查找"
      ],
      "knowledgePoints": [
        "DS09-010"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0083",
      "sourceNumber": 83,
      "sourceId": "19950",
      "kind": "choice",
      "bodyHtml": "<div><p>在下图所示的平衡二叉树中，插入关键字48后得到一棵新平衡二叉树。在新平衡二叉树中，关键字37所在节点的左、右子节点中保存的关键字分别是（）。<br>【全国联考2010年】</p><p><br></p><p><img src=\"assets/e0bfbe403f1a1fca.png\" alt=\"image.png\" loading=\"lazy\"></p><p><br></p><p>A. 13,48</p><p>B. 24,48</p><p>C. 24,53</p><p>D. 24,90</p></div>",
      "text": "在下图所示的平衡二叉树中，插入关键字48后得到一棵新平衡二叉树。在新平衡二叉树中，关键字37所在节点的左、右子节点中保存的关键字分别是（）。\n【全国联考2010年】\nA. 13,48\nB. 24,48\nC. 24,53\nD. 24,90",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span><p>插入48后触发RL旋转调整，37右子树变为53（原53节点左旋上移）</p></span>",
      "explanationText": "插入48后触发RL旋转调整，37右子树变为53（原53节点左旋上移）",
      "explanationSource": "原题解析",
      "chapter": 9,
      "tags": [
        "AVL平衡树"
      ],
      "knowledgePoints": [
        "DS09-030"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0084",
      "sourceNumber": 84,
      "sourceId": "19949",
      "kind": "choice",
      "bodyHtml": "<div>对于下列关键字序列，不可能构成某二叉排序树中一条查找路径的序列是（）。<br>【全国联考2011年】<p>A. 95,22,91,24,94,71</p><p>B. 92,20,91,34,88,35</p><p>C. 21,89,77,29,36,38</p><p>D. 12,25,71,68,33,34</p> <span class=\"blank\">____</span> </div>",
      "text": "对于下列关键字序列，不可能构成某二叉排序树中一条查找路径的序列是（）。\n【全国联考2011年】A. 95,22,91,24,94,71\nB. 92,20,91,34,88,35\nC. 21,89,77,29,36,38\nD. 12,25,71,68,33,34\n ____",
      "answers": [
        "A"
      ],
      "explanationHtml": "<span>选项A中94在91右侧，但后续71&lt;91，应出现在左子树，路径矛盾</span>",
      "explanationText": "选项A中94在91右侧，但后续71<91，应出现在左子树，路径矛盾",
      "explanationSource": "原题解析",
      "chapter": 9,
      "tags": [
        "二叉排序树"
      ],
      "knowledgePoints": [
        "DS09-026"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0085",
      "sourceNumber": 85,
      "sourceId": "19948",
      "kind": "choice",
      "bodyHtml": "<div>为提高散列(Hash)表的查找效率，可以采取的正确措施是（）。<br>【全国联考2011年】<p>A. 仅 I</p><p>B. 仅 II</p><p>C. 仅 I、Ⅱ</p><p>D. 仅 II、Ⅲ</p> <span class=\"blank\">____</span> </div>",
      "text": "为提高散列(Hash)表的查找效率，可以采取的正确措施是（）。\n【全国联考2011年】A. 仅 I\nB. 仅 II\nC. 仅 I、Ⅱ\nD. 仅 II、Ⅲ\n ____",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span>II（减少冲突概率）和III（如使用双重散列避免聚集）直接提升效率；I增大装填因子会降低效率</span>",
      "explanationText": "II（减少冲突概率）和III（如使用双重散列避免聚集）直接提升效率；I增大装填因子会降低效率",
      "explanationSource": "原题解析",
      "chapter": 9,
      "tags": [
        "哈希冲突与ASL"
      ],
      "knowledgePoints": [
        "DS09-081"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0086",
      "sourceNumber": 86,
      "sourceId": "19947",
      "kind": "choice",
      "bodyHtml": "<div><p>设有一棵3阶B-树，如下图所示。删除关键字78得到一棵新 B-树，其最右叶节点中的关键字是()。<br>[全国联考2012年]</p><p><br></p><p><img src=\"assets/e2d0249e7caafd59.png\" alt=\"image.png\" loading=\"lazy\"></p><p>A. 60</p><p>B. 60,62</p><p>C. 62,65</p><p>D. 65</p></div>",
      "text": "设有一棵3阶B-树，如下图所示。删除关键字78得到一棵新 B-树，其最右叶节点中的关键字是()。\n[全国联考2012年]\nA. 60\nB. 60,62\nC. 62,65\nD. 65",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>3阶B树删除操作需保证节点关键字数≥1。删除78后，其所在节点可能合并，导致最右叶节点仅保留65（原相邻节点可能为65和78，合并后保留65）</p></span>",
      "explanationText": "3阶B树删除操作需保证节点关键字数≥1。删除78后，其所在节点可能合并，导致最右叶节点仅保留65（原相邻节点可能为65和78，合并后保留65）",
      "explanationSource": "原题解析",
      "chapter": 9,
      "tags": [
        "B树与关键字数量"
      ],
      "knowledgePoints": [
        "DS09-059"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0087",
      "sourceNumber": 87,
      "sourceId": "19945",
      "kind": "choice",
      "bodyHtml": "<div>如果无向图G必须进行两次广度优先搜索才能访问其所有顶点，那么下列说法中不正确的是( )。[河北大学2019年]<p>A. G肯定不是完全图</p><p>B. G中一定有回路</p><p>C. G一定不是连通图</p><p>D. G有2个连通分量</p> <span class=\"blank\">____</span> </div>",
      "text": "如果无向图G必须进行两次广度优先搜索才能访问其所有顶点，那么下列说法中不正确的是( )。[河北大学2019年]A. G肯定不是完全图\nB. G中一定有回路\nC. G一定不是连通图\nD. G有2个连通分量\n ____",
      "answers": [
        "B"
      ],
      "explanationHtml": "<span>两次BFS说明图有2个连通分量（非连通图），但可能存在无回路的树状结构（如两个独立树）。</span>",
      "explanationText": "两次BFS说明图有2个连通分量（非连通图），但可能存在无回路的树状结构（如两个独立树）。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "广度优先遍历"
      ],
      "knowledgePoints": [
        "DS08-020"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0088",
      "sourceNumber": 88,
      "sourceId": "19944",
      "kind": "choice",
      "bodyHtml": "<div>若邻接表中有奇数个表节点，则( )。[河北师范大学2020年]<p>A. 图中有奇数个节点</p><p>B. 图中有偶数个节点</p><p>C. 图为有向图</p><p>D. 图为无向图</p> <span class=\"blank\">____</span> </div>",
      "text": "若邻接表中有奇数个表节点，则( )。[河北师范大学2020年]A. 图中有奇数个节点\nB. 图中有偶数个节点\nC. 图为有向图\nD. 图为无向图\n ____",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span>无向图邻接表节点数必为偶数（每条边存2次），奇数则必为有向图。</span>",
      "explanationText": "无向图邻接表节点数必为偶数（每条边存2次），奇数则必为有向图。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "图的存储与度"
      ],
      "knowledgePoints": [
        "DS08-010"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0089",
      "sourceNumber": 89,
      "sourceId": "19943",
      "kind": "choice",
      "bodyHtml": "<div>采用邻接表存储的图，其深度优先遍历类似于二叉树的( )。<br>[暨南大学 2022 年]<p>A. 先序遍历</p><p>B. 中序遍历</p><p>C. 后序遍历</p><p>D. 按层次遍历</p> <span class=\"blank\">____</span> </div>",
      "text": "采用邻接表存储的图，其深度优先遍历类似于二叉树的( )。\n[暨南大学 2022 年]A. 先序遍历\nB. 中序遍历\nC. 后序遍历\nD. 按层次遍历\n ____",
      "answers": [
        "A"
      ],
      "explanationHtml": "<span>DFS优先深入访问子节点，与二叉树先序遍历逻辑一致。</span>",
      "explanationText": "DFS优先深入访问子节点，与二叉树先序遍历逻辑一致。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "深度优先遍历"
      ],
      "knowledgePoints": [
        "DS08-019"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0090",
      "sourceNumber": 90,
      "sourceId": "19942",
      "kind": "choice",
      "bodyHtml": "<div>设某强连通图中有 n 个顶点，则该强连通图中至少有( )条边。<br>[常州大学 2022 年]<p>A. n(n-1)</p><p>B. n+1</p><p>C. n</p><p>D. n(n+1)</p> <span class=\"blank\">____</span> </div>",
      "text": "设某强连通图中有 n 个顶点，则该强连通图中至少有( )条边。\n[常州大学 2022 年]A. n(n-1)\nB. n+1\nC. n\nD. n(n+1)\n ____",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span>强连通图至少需要形成环，n个顶点环状结构边数为n。</span>",
      "explanationText": "强连通图至少需要形成环，n个顶点环状结构边数为n。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "图的基本性质"
      ],
      "knowledgePoints": [
        "DS08-003"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0091",
      "sourceNumber": 91,
      "sourceId": "19941",
      "kind": "choice",
      "bodyHtml": "<div>设无向图 G 中有 n 个顶点 e 条边，则其对应的邻接表中的表头节点和表节点的个数分别为( )。<br>[常州大学 2022 年]<p>A. n,e</p><p>B. e,n</p><p>C. 2n,e</p><p>D. n,2e</p> <span class=\"blank\">____</span> </div>",
      "text": "设无向图 G 中有 n 个顶点 e 条边，则其对应的邻接表中的表头节点和表节点的个数分别为( )。\n[常州大学 2022 年]A. n,e\nB. e,n\nC. 2n,e\nD. n,2e\n ____",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span>表头节点数=顶点数n；无向图每条边存储2次，表节点数=2e。</span>",
      "explanationText": "表头节点数=顶点数n；无向图每条边存储2次，表节点数=2e。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "图的存储与度"
      ],
      "knowledgePoints": [
        "DS08-010"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0092",
      "sourceNumber": 92,
      "sourceId": "19940",
      "kind": "choice",
      "bodyHtml": "<div>下面哪个方法可以判断出一个有向图是否有环？( )<br>[北京邮电大学 2022 年]<p>A. 广度优先遍历</p><p>B. 拓扑排序</p><p>C. 求最短路径</p><p>D. 求关键路径</p> <span class=\"blank\">____</span> </div>",
      "text": "下面哪个方法可以判断出一个有向图是否有环？( )\n[北京邮电大学 2022 年]A. 广度优先遍历\nB. 拓扑排序\nC. 求最短路径\nD. 求关键路径\n ____",
      "answers": [
        "B"
      ],
      "explanationHtml": "<span>拓扑排序通过检测入度为0的节点序列，若无法遍历所有节点则存在环。</span>",
      "explanationText": "拓扑排序通过检测入度为0的节点序列，若无法遍历所有节点则存在环。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "图的基本性质"
      ],
      "knowledgePoints": [
        "DS08-003"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0093",
      "sourceNumber": 93,
      "sourceId": "19939",
      "kind": "choice",
      "bodyHtml": "<div>下列关于无向连通图特性的叙述中，正确的是( )。<br>[全国联考 2009 年]<br>I. 所有顶点的度之和为偶数<br>II. 边数大于顶点个数减1<br>III. 至少有一个顶点的度为1<p>A. 只有 I</p><p>B. 只有 II</p><p>C. I 和 II</p><p>D. I 和 III</p> <span class=\"blank\">____</span> </div>",
      "text": "下列关于无向连通图特性的叙述中，正确的是( )。\n[全国联考 2009 年]\nI. 所有顶点的度之和为偶数\nII. 边数大于顶点个数减1\nIII. 至少有一个顶点的度为1A. 只有 I\nB. 只有 II\nC. I 和 II\nD. I 和 III\n ____",
      "answers": [
        "A"
      ],
      "explanationHtml": "<span>I正确（无向图度之和为边数×2，必为偶数）；II错误（连通图边数≥顶点数-1，可能等于）；III错误（环形图所有顶点度为2）。</span>",
      "explanationText": "I正确（无向图度之和为边数×2，必为偶数）；II错误（连通图边数≥顶点数-1，可能等于）；III错误（环形图所有顶点度为2）。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "图的基本性质"
      ],
      "knowledgePoints": [
        "DS08-003"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0094",
      "sourceNumber": 94,
      "sourceId": "19921",
      "kind": "choice",
      "bodyHtml": "<div>8. [全国联考2020年] 若使用 AOE 网估算工程进度，则下列叙述中正确的是(<span class=\"blank\">____</span> )。<br><br><p>A.  关键路径是从源点到汇点边数最多的一条路径<br></p><p>B.  关键路径是从源点到汇点路径长度最长的路径<br></p><p>C.  增加任一关键活动的时间不会延长工程的工期<br></p><p>D.  缩短任一关键活动的时间将会缩短工程的工期<br></p></div>",
      "text": "8. [全国联考2020年] 若使用 AOE 网估算工程进度，则下列叙述中正确的是(____ )。\nA.  关键路径是从源点到汇点边数最多的一条路径\nB.  关键路径是从源点到汇点路径长度最长的路径\nC.  增加任一关键活动的时间不会延长工程的工期\nD.  缩短任一关键活动的时间将会缩短工程的工期",
      "answers": [
        "B"
      ],
      "explanationHtml": "<span>关键路径是从源点到汇点路径长度最长的路径，决定了工程的最短完成时间。\n\n</span>",
      "explanationText": "关键路径是从源点到汇点路径长度最长的路径，决定了工程的最短完成时间。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "AOE网与关键路径"
      ],
      "knowledgePoints": [
        "DS08-054"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0095",
      "sourceNumber": 95,
      "sourceId": "19920",
      "kind": "choice",
      "bodyHtml": "<div><p>9. [全国联考2019年] 下图所示的 AOE 网表示一项包含 8 个活动的工程。活动 d 的最早开始时间和最迟开始时间分别是(<span class=\"blank\">____</span> )。</p><p><img src=\"assets/d664e8be1b0a64af.png\" alt=\"image.png\" loading=\"lazy\"><br></p><p>A.  3 和 7<br></p><p>B.  12 和 12<br></p><p>C.  12 和 14<br></p><p>D.  15 和 15<br></p></div>",
      "text": "9. [全国联考2019年] 下图所示的 AOE 网表示一项包含 8 个活动的工程。活动 d 的最早开始时间和最迟开始时间分别是(____ )。\nA.  3 和 7\nB.  12 和 12\nC.  12 和 14\nD.  15 和 15",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>活动d从2到4，最早开始为ve(2)=max(3,8+4)=12。工程总时长为27，vl(4)=27−6=21，d最迟开始为21−7=14。</p>",
      "explanationText": "活动d从2到4，最早开始为ve(2)=max(3,8+4)=12。工程总时长为27，vl(4)=27−6=21，d最迟开始为21−7=14。",
      "explanationSource": "整理补充解析",
      "chapter": 8,
      "tags": [
        "AOE网与关键路径"
      ],
      "knowledgePoints": [
        "DS08-053"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0096",
      "sourceNumber": 96,
      "sourceId": "19919",
      "kind": "choice",
      "bodyHtml": "<div>10. [全国联考2019年] 用有向无环图描述表达式 (x+y) * ((x+y)/x)，需要的顶点个数至少是(<span class=\"blank\">____</span> )。<br><br><p>A.  5<br></p><p>B.  6<br></p><p>C.  8<br></p><p>D.  9<br></p></div>",
      "text": "10. [全国联考2019年] 用有向无环图描述表达式 (x+y) * ((x+y)/x)，需要的顶点个数至少是(____ )。\nA.  5\nB.  6\nC.  8\nD.  9",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>相同子表达式可共享：叶结点x、y，加法结点x+y，除法结点(x+y)/x，乘法结点，共5个顶点。</p>",
      "explanationText": "相同子表达式可共享：叶结点x、y，加法结点x+y，除法结点(x+y)/x，乘法结点，共5个顶点。",
      "explanationSource": "整理补充解析",
      "chapter": 8,
      "tags": [
        "拓扑排序与DAG"
      ],
      "knowledgePoints": [
        "DS08-047"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0097",
      "sourceNumber": 97,
      "sourceId": "19918",
      "kind": "choice",
      "bodyHtml": "<div><p>11. [全国联考2018年] 下列选项中，不是如下有向图的拓扑序列的是(<span class=\"blank\">____</span> )。</p><p><img src=\"assets/986afaf93c5f7ad0.png\" alt=\"image.png\" loading=\"lazy\"><br></p><p>A.  1,5,2,3,6,4<br></p><p>B.  5,1,2,6,3,4<br></p><p>C.  5,1,2,3,6,4<br></p><p>D.  5,2,1,6,3,4<br></p></div>",
      "text": "11. [全国联考2018年] 下列选项中，不是如下有向图的拓扑序列的是(____ )。\nA.  1,5,2,3,6,4\nB.  5,1,2,6,3,4\nC.  5,1,2,3,6,4\nD.  5,2,1,6,3,4",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>选项 D 不是该有向图的拓扑序列。</p></span>",
      "explanationText": "选项 D 不是该有向图的拓扑序列。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "拓扑排序与DAG"
      ],
      "knowledgePoints": [
        "DS08-047"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0098",
      "sourceNumber": 98,
      "sourceId": "19917",
      "kind": "choice",
      "bodyHtml": "<div>12. [全国联考2017年] 已知无向图 G 含有 16 条边，其中度为 4 的顶点个数为 3，度为 3 的顶点个数为 4，其他顶点的度均小于 3。图 G 所含的顶点个数至少是(<span class=\"blank\">____</span> )。<br><br><p>A.  10<br></p><p>B.  11<br></p><p>C.  13<br></p><p>D.  15<br></p></div>",
      "text": "12. [全国联考2017年] 已知无向图 G 含有 16 条边，其中度为 4 的顶点个数为 3，度为 3 的顶点个数为 4，其他顶点的度均小于 3。图 G 所含的顶点个数至少是(____ )。\nA.  10\nB.  11\nC.  13\nD.  15",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>度数总和为2×16=32。已知7个顶点贡献3×4+4×3=24，其余还需8个度；每个最多贡献2，至少4个，因此至少11个顶点。</p>",
      "explanationText": "度数总和为2×16=32。已知7个顶点贡献3×4+4×3=24，其余还需8个度；每个最多贡献2，至少4个，因此至少11个顶点。",
      "explanationSource": "整理补充解析",
      "chapter": 8,
      "tags": [
        "图的基本性质"
      ],
      "knowledgePoints": [
        "DS08-003"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0099",
      "sourceNumber": 99,
      "sourceId": "19916",
      "kind": "choice",
      "bodyHtml": "<div><p>13. [全国联考2016年] 下列选项中，不是下图深度优先搜索序列的是(<span class=\"blank\">____</span> )。</p><p><img src=\"assets/a38f09ec7cd8cfea.png\" alt=\"image.png\" loading=\"lazy\"><br></p><p>A.  V1, V5, V4, V3, V2<br></p><p>B.  V1, V3, V2, V5, V4<br></p><p>C.  V1, V2, V5, V4, V3<br></p><p>D.  V1, V2, V3, V4, V5<br></p></div>",
      "text": "13. [全国联考2016年] 下列选项中，不是下图深度优先搜索序列的是(____ )。\nA.  V1, V5, V4, V3, V2\nB.  V1, V3, V2, V5, V4\nC.  V1, V2, V5, V4, V3\nD.  V1, V2, V3, V4, V5",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>选项 D 不是该图的深度优先搜索序列。</p></span>",
      "explanationText": "选项 D 不是该图的深度优先搜索序列。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "深度优先遍历"
      ],
      "knowledgePoints": [
        "DS08-019"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0100",
      "sourceNumber": 100,
      "sourceId": "19915",
      "kind": "choice",
      "bodyHtml": "<div>14. [全国联考2016年] 若将有 n 个顶点、e 条弧的有向图采用邻接表存储，则拓扑排序算法的时间复杂度是(<span class=\"blank\">____</span> )。<br><br><p>A.  O(n)<br></p><p>B.  O(n+e)<br></p><p>C.  O(n^2)<br></p><p>D.  O(n*e)<br></p></div>",
      "text": "14. [全国联考2016年] 若将有 n 个顶点、e 条弧的有向图采用邻接表存储，则拓扑排序算法的时间复杂度是(____ )。\nA.  O(n)\nB.  O(n+e)\nC.  O(n^2)\nD.  O(n*e)",
      "answers": [
        "B"
      ],
      "explanationHtml": "<span>拓扑排序算法的时间复杂度是 O(n+e)。\n</span>",
      "explanationText": "拓扑排序算法的时间复杂度是 O(n+e)。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "拓扑排序与DAG"
      ],
      "knowledgePoints": [
        "DS08-047"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0101",
      "sourceNumber": 101,
      "sourceId": "19890",
      "kind": "choice",
      "bodyHtml": "<div><p>1. (全国联考2011年)下列关于图的叙述<br>I. 回路是简单路径<br>II. 存储稀疏图，用邻接矩阵比邻接表更省空间<br>III. 若有向图中存在拓扑序列，则该图不存在回路<br>其中正确的是(<span class=\"blank\">____</span> )。<br></p><p>A.  仅Ⅱ<br></p><p>B.  仅Ⅰ、Ⅱ<br></p><p>C.  仅Ⅲ<br></p><p>D.  仅Ⅰ、Ⅲ<br></p></div>",
      "text": "1. (全国联考2011年)下列关于图的叙述\nI. 回路是简单路径\nII. 存储稀疏图，用邻接矩阵比邻接表更省空间\nIII. 若有向图中存在拓扑序列，则该图不存在回路\n其中正确的是(____ )。\nA.  仅Ⅱ\nB.  仅Ⅰ、Ⅱ\nC.  仅Ⅲ\nD.  仅Ⅰ、Ⅲ",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span><p>若路径上各个顶点均不相互复，则称这样的路径为简单路径。若路径上第一个顶点与最后一个顶点重合，则称这样的路径为回路。由此可见，回路不是简单路径。 图越稠密（边的数量大），使用邻接矩阵存储的空间利用率越高。然而稀疏图是指有很少条边的图，使用邻接表存储可以获得较高的空间利用率。因此，存储稀疏图，用邻接表比较接近距离空间。 若有向图中存在回路，则该图不存在拓扑序列。因此，若有向图中存在拓扑序列，则该图不存在回路。</p></span>",
      "explanationText": "若路径上各个顶点均不相互复，则称这样的路径为简单路径。若路径上第一个顶点与最后一个顶点重合，则称这样的路径为回路。由此可见，回路不是简单路径。 图越稠密（边的数量大），使用邻接矩阵存储的空间利用率越高。然而稀疏图是指有很少条边的图，使用邻接表存储可以获得较高的空间利用率。因此，存储稀疏图，用邻接表比较接近距离空间。 若有向图中存在回路，则该图不存在拓扑序列。因此，若有向图中存在拓扑序列，则该图不存在回路。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "拓扑排序与DAG"
      ],
      "knowledgePoints": [
        "DS08-047"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0102",
      "sourceNumber": 102,
      "sourceId": "19889",
      "kind": "choice",
      "bodyHtml": "<div><p>1. (全国联考2010年)对下图进行拓扑排序，可以得到不同的拓扑序列的个数是(<span class=\"blank\">____</span> )<img src=\"assets/78885d6616f96dc3.jpg\" alt=\"题目配图\" loading=\"lazy\">。<br><br></p><p>A.  4<br></p><p>B.  3<br></p><p>C.  2<br></p><p>D.  1<br></p></div>",
      "text": "1. (全国联考2010年)对下图进行拓扑排序，可以得到不同的拓扑序列的个数是(____ )。\nA.  4\nB.  3\nC.  2\nD.  1",
      "answers": [
        "B"
      ],
      "explanationHtml": "<span><p>a-&gt;b-&gt;c-&gt;d，a-&gt;c-&gt;d，a-&gt;e-&gt;d共三个不同的拓扑序列</p></span>",
      "explanationText": "a->b->c->d，a->c->d，a->e->d共三个不同的拓扑序列",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "拓扑排序与DAG"
      ],
      "knowledgePoints": [
        "DS08-047"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0103",
      "sourceNumber": 103,
      "sourceId": "19888",
      "kind": "choice",
      "bodyHtml": "<div><p>27. (全国联考2010年)若无向图G = (V, E) 中含有7个顶点，要保证图G在任何情况下都是连通的，则需要的边数最少是(<span class=\"blank\">____</span> )。<br></p><p>A.  6<br></p><p>B.  15<br></p><p>C.  16<br></p><p>D.  21<br></p></div>",
      "text": "27. (全国联考2010年)若无向图G = (V, E) 中含有7个顶点，要保证图G在任何情况下都是连通的，则需要的边数最少是(____ )。\nA.  6\nB.  15\nC.  16\nD.  21",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span><p>要保证无向图 C 在任何情况下都是连通的，意味着图 C 中的边经过任意变动，图 C 始终保持着连通。首先需要图 C 中任意 6 个顶点构成完全连通子图，再添加一条边将第 7 个顶点与该子图连接，因此至少需要的边数是 6×(6-1)/2+1=16。</p></span>",
      "explanationText": "要保证无向图 C 在任何情况下都是连通的，意味着图 C 中的边经过任意变动，图 C 始终保持着连通。首先需要图 C 中任意 6 个顶点构成完全连通子图，再添加一条边将第 7 个顶点与该子图连接，因此至少需要的边数是 6×(6-1)/2+1=16。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "图的基本性质"
      ],
      "knowledgePoints": [
        "DS08-003"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0104",
      "sourceNumber": 104,
      "sourceId": "19886",
      "kind": "choice",
      "bodyHtml": "<div><p>1. (全国联考2012年)下列关于最小生成树的叙述<br>I. 最小生成树的代价唯一<br>II. 所有权值最小的边一定会出现在所有的最小生成树中<br>III. 使用普里姆（Prim）算法从不同顶点开始得到的最小生成树一定相同<br>IV. 使用普里姆算法和克鲁斯卡尔（Kruskal）算法得到的最小生成树总不相同<br>其中，正确的是(<span class=\"blank\">____</span> )。<br></p><p>A.  仅Ⅰ<br></p><p>B.  仅Ⅱ<br></p><p>C.  仅Ⅰ、Ⅲ<br></p><p>D.  仅Ⅱ、Ⅳ<br></p></div>",
      "text": "1. (全国联考2012年)下列关于最小生成树的叙述\nI. 最小生成树的代价唯一\nII. 所有权值最小的边一定会出现在所有的最小生成树中\nIII. 使用普里姆（Prim）算法从不同顶点开始得到的最小生成树一定相同\nIV. 使用普里姆算法和克鲁斯卡尔（Kruskal）算法得到的最小生成树总不相同\n其中，正确的是(____ )。\nA.  仅Ⅰ\nB.  仅Ⅱ\nC.  仅Ⅰ、Ⅲ\nD.  仅Ⅱ、Ⅳ",
      "answers": [
        "A"
      ],
      "explanationHtml": "<span><p>由于连通图中可能存在权值相同的边，所以最小生成树是不唯一的，但是构造最小生成树的代价是唯一的。如果图中存在多条权值最小的边，那么只有当这些权值最小的边在构造过程中不出现环（回路）时，才会被选择，因此所有权值最小的边不一定会出现在所有的最小生成树中。使用普里姆算法从不同顶点开始得到的最小生成树可能不相同，例如，在连通图中存在 n 个顶点构成环，n-1 条边权值相等，则从不同顶点开始得到的最小生成树有 n-1 种。使用普里姆算法和克鲁斯卡尔算法得到的最小生成树可能相同，例如，连通图的各条边的权值都各不相同时，最小生成树是相同的。</p></span>",
      "explanationText": "由于连通图中可能存在权值相同的边，所以最小生成树是不唯一的，但是构造最小生成树的代价是唯一的。如果图中存在多条权值最小的边，那么只有当这些权值最小的边在构造过程中不出现环（回路）时，才会被选择，因此所有权值最小的边不一定会出现在所有的最小生成树中。使用普里姆算法从不同顶点开始得到的最小生成树可能不相同，例如，在连通图中存在 n 个顶点构成环，n-1 条边权值相等，则从不同顶点开始得到的最小生成树有 n-1 种。使用普里姆算法和克鲁斯卡尔算法得到的最小生成树可能相同，例如，连通图的各条边的权值都各不相同时，最小生成树是相同的。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "最小生成树"
      ],
      "knowledgePoints": [
        "DS08-032"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0105",
      "sourceNumber": 105,
      "sourceId": "19885",
      "kind": "choice",
      "bodyHtml": "<div><p>1. (全国联考2012年) 对如下有向带权图，若采用迪杰斯特拉（Dijkstra）算法求从源点a 到其他各顶点的最短路径，则得到的一条最短路径的目标顶点是b，第二条最短路径的目标顶点是c，后续得到的其余各最短路径的目标顶点依次是(<span class=\"blank\">____</span> )。<img src=\"assets/94713d58b71c4517.jpg\" alt=\"题目配图\" loading=\"lazy\"><br><br></p><p>A. d, e, f<br></p><p>B. e, d, f<br></p><p>C. f, d, e<br></p><p>D. f, e, d<br></p></div>",
      "text": "1. (全国联考2012年) 对如下有向带权图，若采用迪杰斯特拉（Dijkstra）算法求从源点a 到其他各顶点的最短路径，则得到的一条最短路径的目标顶点是b，第二条最短路径的目标顶点是c，后续得到的其余各最短路径的目标顶点依次是(____ )。\nA. d, e, f\nB. e, d, f\nC. f, d, e\nD. f, e, d",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span><p>根据迪杰斯特拉（Dijkstra）算法，从源点a到其他各顶点的最短路径的求解过程如下表所示。</p>\n<table>\n<tbody>\n<tr>\n<td>\n<p>                  顶点/集合</p>\n</td>\n<td>\n<p>                      第1趟</p>\n</td>\n<td>                      第2趟</td>\n<td>                      第3趟</td>\n<td>                      第4趟</td>\n<td>                      第5趟</td>\n</tr>\n<tr>\n<td>                       b</td>\n<td>\n<p>                     (a,b)2</p>\n</td>\n<td> </td>\n<td> </td>\n<td> </td>\n<td> </td>\n</tr>\n<tr>\n<td>                       c</td>\n<td>\n<p>                     (a,c)5</p>\n</td>\n<td>\n<p>                     (a,b,c)3</p>\n</td>\n<td> </td>\n<td> </td>\n<td> </td>\n</tr>\n<tr>\n<td>                       d</td>\n<td>                      inf</td>\n<td>\n<p>                      (a,b,d)5</p>\n</td>\n<td>\n<p>                       (a,b,d)5</p>\n</td>\n<td>\n<p>                      (a,b,d)5</p>\n</td>\n<td> </td>\n</tr>\n<tr>\n<td>                       e</td>\n<td>                      inf</td>\n<td>                          inf</td>\n<td>\n<p>                       (a,b,c,e)7</p>\n</td>\n<td>\n<p>                      (a,b,c,e)7</p>\n</td>\n<td>\n<p>                     (a,b,d,e)6</p>\n</td>\n</tr>\n<tr>\n<td>                       f</td>\n<td>                      inf</td>\n<td>                           inf </td>\n<td>\n<p>                       (a,b,c,f)4</p>\n</td>\n<td> </td>\n<td> </td>\n</tr>\n<tr>\n<td>                      \n<p>                     集合S</p>\n</td>\n<td>\n<p>                    {a,b}</p>\n</td>\n<td>\n<p>                        {a,b,c}</p>\n</td>\n<td>\n<p>                       {a,b,c,f}</p>\n</td>\n<td>\n<p>                         {a,b,c,f,d}</p>\n</td>\n<td>\n<p>                      {a,b,c,f,d,e}</p>\n</td>\n</tr>\n</tbody>\n</table>\n<p>由上表可知，后续得到的其余各最短路径的目标顶点依次是f，d，e</p></span>",
      "explanationText": "根据迪杰斯特拉（Dijkstra）算法，从源点a到其他各顶点的最短路径的求解过程如下表所示。\n                  顶点/集合\n                      第1趟\n                      第2趟\n                      第3趟\n                      第4趟\n                      第5趟\n                       b\n                     (a,b)2\n                       c\n                     (a,c)5\n                     (a,b,c)3\n                       d\n                      inf\n                      (a,b,d)5\n                       (a,b,d)5\n                      (a,b,d)5\n                       e\n                      inf\n                          inf\n                       (a,b,c,e)7\n                      (a,b,c,e)7\n                     (a,b,d,e)6\n                       f\n                      inf\n                           inf \n                       (a,b,c,f)4\n                     集合S\n                    {a,b}\n                        {a,b,c}\n                       {a,b,c,f}\n                         {a,b,c,f,d}\n                      {a,b,c,f,d,e}\n由上表可知，后续得到的其余各最短路径的目标顶点依次是f，d，e",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "最短路径"
      ],
      "knowledgePoints": [
        "DS08-040"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0106",
      "sourceNumber": 106,
      "sourceId": "19884",
      "kind": "choice",
      "bodyHtml": "<div><p>23. (全国联考2012年)若用邻接矩阵存储有向图，矩阵中主对角线以下的元素均为0，则关于该图拓扑序列的结论是(<span class=\"blank\">____</span> )。<br></p><p>A.  存在，且唯一<br></p><p>B.  存在，且不唯一<br></p><p>C.  存在，可能不唯一<br></p><p>D.  无法确定是否存在<br></p></div>",
      "text": "23. (全国联考2012年)若用邻接矩阵存储有向图，矩阵中主对角线以下的元素均为0，则关于该图拓扑序列的结论是(____ )。\nA.  存在，且唯一\nB.  存在，且不唯一\nC.  存在，可能不唯一\nD.  无法确定是否存在",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span><p>有向图使用邻接矩阵存储时，矩阵中主对角线以下的元素均为0，表示顶点a到顶点b（a&lt;b）可能有边（矩阵中相应位置为非0元素），也可能无边（矩阵中相应位置为0），而顶点b到顶点a一定无边，因此该有向图为无环图，一定存在拓扑序列，但拓扑序列可能不唯一。</p></span>",
      "explanationText": "有向图使用邻接矩阵存储时，矩阵中主对角线以下的元素均为0，表示顶点a到顶点b（a<b）可能有边（矩阵中相应位置为非0元素），也可能无边（矩阵中相应位置为0），而顶点b到顶点a一定无边，因此该有向图为无环图，一定存在拓扑序列，但拓扑序列可能不唯一。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "拓扑排序与DAG"
      ],
      "knowledgePoints": [
        "DS08-047"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0107",
      "sourceNumber": 107,
      "sourceId": "19883",
      "kind": "choice",
      "bodyHtml": "<div><p>22.  (全国联考2012年)对有n个节点，e条边且使用邻接表存储的有向图进行广度优先遍历，其算法时间复杂度是(<span class=\"blank\">____</span> )。<br></p><p>A.  O(n)<br></p><p>B.  O(e)<br></p><p>C.  O(n+e)<br></p><p>D.  O(ne)<br></p></div>",
      "text": "22.  (全国联考2012年)对有n个节点，e条边且使用邻接表存储的有向图进行广度优先遍历，其算法时间复杂度是(____ )。\nA.  O(n)\nB.  O(e)\nC.  O(n+e)\nD.  O(ne)",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span><p>在有向图的广度优先遍历中，需要借助队列来实现，每个顶点进队列一次且仅一次，时间复杂度为O(n)；每条边至少访问一次，时间复杂度为O(e)。因此，总的时间复杂度为 O(n+e)。</p></span>",
      "explanationText": "在有向图的广度优先遍历中，需要借助队列来实现，每个顶点进队列一次且仅一次，时间复杂度为O(n)；每条边至少访问一次，时间复杂度为O(e)。因此，总的时间复杂度为 O(n+e)。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "广度优先遍历"
      ],
      "knowledgePoints": [
        "DS08-020"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0108",
      "sourceNumber": 108,
      "sourceId": "19841",
      "kind": "choice",
      "bodyHtml": "<div>35.[河北大学2019年]如果无向图G必须进行两次广度优先搜索才能访问其所有顶点，那么下列说法中不正确的是(<span class=\"blank\">____</span> )。<br><p>A.  G肯定不是完全图<br></p><p>B.  G中一定有回路<br></p><p>C.  G一定不是连通图<br></p><p>D.  G有2个连通分量<br></p></div>",
      "text": "35.[河北大学2019年]如果无向图G必须进行两次广度优先搜索才能访问其所有顶点，那么下列说法中不正确的是(____ )。\nA.  G肯定不是完全图\nB.  G中一定有回路\nC.  G一定不是连通图\nD.  G有2个连通分量",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>每次从未访问顶点启动BFS会遍历一个连通分量，故有两个分量、不是连通图也不是完全图。但两个分量可以都是树，不必含环。</p>",
      "explanationText": "每次从未访问顶点启动BFS会遍历一个连通分量，故有两个分量、不是连通图也不是完全图。但两个分量可以都是树，不必含环。",
      "explanationSource": "整理补充解析",
      "chapter": 8,
      "tags": [
        "广度优先遍历"
      ],
      "knowledgePoints": [
        "DS08-020"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0109",
      "sourceNumber": 109,
      "sourceId": "19840",
      "kind": "choice",
      "bodyHtml": "<div>36. [浙江理工大学2019年]带权有向图G用邻接矩阵A存储，则顶点i的入度等于A中(<span class=\"blank\">____</span> )。<br><p>A.  第i行非零元素之和<br></p><p>B.  第i列非零元素之和<br></p><p>C.  第i行非零且非无穷元素个数<br></p><p>D.  第i列非零且非无穷元素个数<br></p></div>",
      "text": "36. [浙江理工大学2019年]带权有向图G用邻接矩阵A存储，则顶点i的入度等于A中(____ )。\nA.  第i行非零元素之和\nB.  第i列非零元素之和\nC.  第i行非零且非无穷元素个数\nD.  第i列非零且非无穷元素个数",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>在A[i][j]表示i到j的边时，入度统计第i列的边数，不是权值之和。题目用0及无穷表示无边，故取第i列非零且非无穷元素个数；允许零权边的其他约定需另论。</p>",
      "explanationText": "在A[i][j]表示i到j的边时，入度统计第i列的边数，不是权值之和。题目用0及无穷表示无边，故取第i列非零且非无穷元素个数；允许零权边的其他约定需另论。",
      "explanationSource": "整理补充解析",
      "chapter": 8,
      "tags": [
        "图的存储与度"
      ],
      "knowledgePoints": [
        "DS08-010"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0110",
      "sourceNumber": 110,
      "sourceId": "19839",
      "kind": "choice",
      "bodyHtml": "<div>37. [太原科技大学2018年]n个顶点e条边的连通图，生成树有(<span class=\"blank\">____</span> )条边。<br><p>A.  n - 1<br></p><p>B.  n<br></p><p>C.  n + 1<br></p><p>D.  e<br></p></div>",
      "text": "37. [太原科技大学2018年]n个顶点e条边的连通图，生成树有(____ )条边。\nA.  n - 1\nB.  n\nC.  n + 1\nD.  e",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>生成树包含全部n个顶点，连通且无环，因此恰有n−1条边，与原图多出的边数无关。</p>",
      "explanationText": "生成树包含全部n个顶点，连通且无环，因此恰有n−1条边，与原图多出的边数无关。",
      "explanationSource": "整理补充解析",
      "chapter": 8,
      "tags": [
        "生成树性质"
      ],
      "knowledgePoints": [
        "DS08-031"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0111",
      "sourceNumber": 111,
      "sourceId": "19838",
      "kind": "choice",
      "bodyHtml": "<div>1. [中国计量大学2016年]关于下图所示的邻接矩阵，若节点A的出度为2，则描述错误的是(<span class=\"blank\">____</span> )。<br><img src=\"assets/9f20fdf839f0cc14.jpg\" alt=\"题目配图\" loading=\"lazy\"><br><p>A. 节点A到节点C的最短路径长度为4<br></p><p>B. 节点A的度为3<br></p><p>C. 节点A到C只有2条路径<br></p><p>D. 节点E的度为2<br></p></div>",
      "text": "1. [中国计量大学2016年]关于下图所示的邻接矩阵，若节点A的出度为2，则描述错误的是(____ )。\nA. 节点A到节点C的最短路径长度为4\nB. 节点A的度为3\nC. 节点A到C只有2条路径\nD. 节点E的度为2",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>从A到C至少有A-B-C、A-B-E-C、A-D-B-C、A-D-B-E-C四条简单路径，故“只有2条”错误。最短的A-B-C权值为1+3=4。</p>",
      "explanationText": "从A到C至少有A-B-C、A-B-E-C、A-D-B-C、A-D-B-E-C四条简单路径，故“只有2条”错误。最短的A-B-C权值为1+3=4。",
      "explanationSource": "整理补充解析",
      "chapter": 8,
      "tags": [
        "图的存储与度"
      ],
      "knowledgePoints": [
        "DS08-010"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0112",
      "sourceNumber": 112,
      "sourceId": "19837",
      "kind": "choice",
      "bodyHtml": "<div>39. [中国科学院大学2015年]无向图G=(V,E)，其中V={a,b,c,d,e,f}，E={(a,b),(a,e),(a,c),(b,e),(c,f),(f,d),(e,d)}，对该图进行深度优先遍历，得到的顶点序列正确的是(<span class=\"blank\">____</span> )。<br><p>A.  a,b,e,c,d,f<br></p><p>B.  a,c,f,e,b,d<br></p><p>C.  a,e,b,c,f,d<br></p><p>D.  a,e,d,f,c,b<br></p></div>",
      "text": "39. [中国科学院大学2015年]无向图G=(V,E)，其中V={a,b,c,d,e,f}，E={(a,b),(a,e),(a,c),(b,e),(c,f),(f,d),(e,d)}，对该图进行深度优先遍历，得到的顶点序列正确的是(____ )。\nA.  a,b,e,c,d,f\nB.  a,c,f,e,b,d\nC.  a,e,b,c,f,d\nD.  a,e,d,f,c,b",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>D对应a→e→d→f→c，c没有未访问邻居后回溯到e再访问b，是合法DFS。若当前点仍有未访问邻居，就不能先跳到无相邻关系的新分支。</p>",
      "explanationText": "D对应a→e→d→f→c，c没有未访问邻居后回溯到e再访问b，是合法DFS。若当前点仍有未访问邻居，就不能先跳到无相邻关系的新分支。",
      "explanationSource": "整理补充解析",
      "chapter": 8,
      "tags": [
        "深度优先遍历"
      ],
      "knowledgePoints": [
        "DS08-019"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0113",
      "sourceNumber": 113,
      "sourceId": "19836",
      "kind": "choice",
      "bodyHtml": "<div>40. [河北师范大学2020年]已知无向图G=(V,E)，其中V={a,b,c,d,e,f}，E={(a,b),(a,e),(a,c),(b,e),(c,f),(f,d),(e,d)}。对该图进行深度优先遍历，不能得到的序列是(<span class=\"blank\">____</span> )。<br><p>A.  acfdeb<br></p><p>B.  aebdfc<br></p><p>C.  aedfcb<br></p><p>D.  abecdf<br></p></div>",
      "text": "40. [河北师范大学2020年]已知无向图G=(V,E)，其中V={a,b,c,d,e,f}，E={(a,b),(a,e),(a,c),(b,e),(c,f),(f,d),(e,d)}。对该图进行深度优先遍历，不能得到的序列是(____ )。\nA.  acfdeb\nB.  aebdfc\nC.  aedfcb\nD.  abecdf",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>D中a→b→e之后，e仍有未访问邻居d，DFS必须先进入d，不能直接回到a访问c。</p>",
      "explanationText": "D中a→b→e之后，e仍有未访问邻居d，DFS必须先进入d，不能直接回到a访问c。",
      "explanationSource": "整理补充解析",
      "chapter": 8,
      "tags": [
        "深度优先遍历"
      ],
      "knowledgePoints": [
        "DS08-019"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0114",
      "sourceNumber": 114,
      "sourceId": "19835",
      "kind": "choice",
      "bodyHtml": "<div>41. [杭州师范大学2017年]若G是一个共有n个顶点的有向完全图，则该图中共有(<span class=\"blank\">____</span> )条弧。<br><p>A.  \\((n^{2}-1)/2\\)<br></p><p>B.  \\(n(n - 1)/2\\)<br></p><p>C.  \\(n(n - 1)\\)<br></p><p>D.  \\(n^{2}-1\\)<br></p></div>",
      "text": "41. [杭州师范大学2017年]若G是一个共有n个顶点的有向完全图，则该图中共有(____ )条弧。\nA.  \\((n^{2}-1)/2\\)\nB.  \\(n(n - 1)/2\\)\nC.  \\(n(n - 1)\\)\nD.  \\(n^{2}-1\\)",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>每个顶点可向另外n−1个顶点连一条弧，共n(n−1)条；有向弧不因方向相反而合并计数。</p>",
      "explanationText": "每个顶点可向另外n−1个顶点连一条弧，共n(n−1)条；有向弧不因方向相反而合并计数。",
      "explanationSource": "整理补充解析",
      "chapter": 8,
      "tags": [
        "图的基本性质"
      ],
      "knowledgePoints": [
        "DS08-003"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0115",
      "sourceNumber": 115,
      "sourceId": "19834",
      "kind": "choice",
      "bodyHtml": "<div>46.[广东工业大学2017年]深度为6的二叉树最多有(<span class=\"blank\">____</span> )个节点。<br><p>A.  32<br></p><p>B.  31<br></p><p>C.  64<br></p><p>D.  63<br></p></div>",
      "text": "46.[广东工业大学2017年]深度为6的二叉树最多有(____ )个节点。\nA.  32\nB.  31\nC.  64\nD.  63",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>根为第1层，深度6时结点最多为1+2+4+8+16+32=2⁶−1=63。</p>",
      "explanationText": "根为第1层，深度6时结点最多为1+2+4+8+16+32=2⁶−1=63。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "结点度数关系"
      ],
      "knowledgePoints": [
        "DS07-015"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 27,
          "sourceTitle": "KAOYAN_CH3T46",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=27&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0116",
      "sourceNumber": 116,
      "sourceId": "19833",
      "kind": "choice",
      "bodyHtml": "<div>47.[中国科学院大学2015年]有n(n&gt;0)个分支节点的满二叉树的深度是(<span class=\"blank\">____</span> )。<br><p>A.  \\(n^{2}-1\\)<br></p><p>B.  \\(\\log_{2}(n + 1)+1\\)<br></p><p>C.  \\(\\log_{2}(n+1)\\)<br></p><p>D.  \\(\\log_{2}(n - 1)\\)<br></p></div>",
      "text": "47.[中国科学院大学2015年]有n(n>0)个分支节点的满二叉树的深度是(____ )。\nA.  \\(n^{2}-1\\)\nB.  \\(\\log_{2}(n + 1)+1\\)\nC.  \\(\\log_{2}(n+1)\\)\nD.  \\(\\log_{2}(n - 1)\\)",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>深度h的满二叉树有2^(h−1)−1个分支结点。令其等于n，得h=log₂(n+1)+1。</p>",
      "explanationText": "深度h的满二叉树有2^(h−1)−1个分支结点。令其等于n，得h=log₂(n+1)+1。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "结点度数关系"
      ],
      "knowledgePoints": [
        "DS07-014"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 28,
          "sourceTitle": "KAOYAN_CH3T47",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=28&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0117",
      "sourceNumber": 117,
      "sourceId": "19832",
      "kind": "choice",
      "bodyHtml": "<div>48.[武汉科技大学2016年]二叉树先序遍历在x之前，后序遍历在y之后，则x是y的(<span class=\"blank\">____</span> )。<br><p>A. 左兄弟<br></p><p>B. 右兄弟<br></p><p>C. 祖先<br></p><p>D. 后裔<br></p></div>",
      "text": "48.[武汉科技大学2016年]二叉树先序遍历在x之前，后序遍历在y之后，则x是y的(____ )。\nA. 左兄弟\nB. 右兄弟\nC. 祖先\nD. 后裔",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>按题目原意，x在先序中先于y且在后序中晚于y。先序先访问祖先，后序后访问祖先，所以x是y的祖先。</p>",
      "explanationText": "按题目原意，x在先序中先于y且在后序中晚于y。先序先访问祖先，后序后访问祖先，所以x是y的祖先。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "遍历与树形重建"
      ],
      "knowledgePoints": [
        "DS07-051"
      ],
      "reviewNote": "当前页面题干缺少主语、比较对象，无法按原文字面唯一推断。结合原归档答案C，按“先序中x在y之前、后序中x在y之后”理解；x为y的祖先。",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 29,
          "sourceTitle": "KAOYAN_CH3T48",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=29&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0118",
      "sourceNumber": 118,
      "sourceId": "19831",
      "kind": "choice",
      "bodyHtml": "<div>49.[广东工业大学2017年]已知某二叉树的中序遍历序列是D,E,A,B,C，前序遍历序列是B,A,E,D,C，则其后序遍历序列是(<span class=\"blank\">____</span> )。<br><p>A. D,E,A,C,B<br></p><p>B. D,E,B,A,C<br></p><p>C. B,A,E,C,D<br></p><p>D. B,D,A,E,C<br></p></div>",
      "text": "49.[广东工业大学2017年]已知某二叉树的中序遍历序列是D,E,A,B,C，前序遍历序列是B,A,E,D,C，则其后序遍历序列是(____ )。\nA. D,E,A,C,B\nB. D,E,B,A,C\nC. B,A,E,C,D\nD. B,D,A,E,C",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>先序首项B是根，中序分成左边D,E,A和右边C；左子树根A，其左子树根E、E的左孩子D。后序依次D,E,A,C,B。</p>",
      "explanationText": "先序首项B是根，中序分成左边D,E,A和右边C；左子树根A，其左子树根E、E的左孩子D。后序依次D,E,A,C,B。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "遍历与树形重建"
      ],
      "knowledgePoints": [
        "DS07-051"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 30,
          "sourceTitle": "KAOYAN_CH3T49",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=30&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0119",
      "sourceNumber": 119,
      "sourceId": "19830",
      "kind": "choice",
      "bodyHtml": "<div>50.[西北师范大学2014年]在有n个叶子节点的哈夫曼树中，其节点总数为(<span class=\"blank\">____</span> )。<br><p>A. 不确定<br></p><p>B. 2n<br></p><p>C. 2n+1<br></p><p>D. 2n-1<br></p></div>",
      "text": "50.[西北师范大学2014年]在有n个叶子节点的哈夫曼树中，其节点总数为(____ )。\nA. 不确定\nB. 2n\nC. 2n+1\nD. 2n-1",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>二叉哈夫曼树的内部结点都有两个孩子。由n₀=n₂+1，n个叶子对应n−1个内部结点，总结点数为2n−1，选 D。</p>",
      "explanationText": "二叉哈夫曼树的内部结点都有两个孩子。由n₀=n₂+1，n个叶子对应n−1个内部结点，总结点数为2n−1，选 D。",
      "explanationSource": "整理补充解析（作业逐题核对）",
      "chapter": 7,
      "tags": [
        "哈夫曼树与编码"
      ],
      "knowledgePoints": [
        "DS07-062"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 54,
          "sourceTitle": "KAOYAN_CH3T50",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=54&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0120",
      "sourceNumber": 120,
      "sourceId": "19829",
      "kind": "choice",
      "bodyHtml": "<div>52.[中国科学院大学2015年]一棵二叉树的前序遍历序列为A,B,C,D,E,F,G，它的中序遍历序列可能是(<span class=\"blank\">____</span> )。<br><p>A. C,A,B,D,E,F,G<br></p><p>B. A,B,C,D,E,F,G<br></p><p>C. D,A,C,E,B,F,G<br></p><p>D. A,D,F,C,E,G,B<br></p></div>",
      "text": "52.[中国科学院大学2015年]一棵二叉树的前序遍历序列为A,B,C,D,E,F,G，它的中序遍历序列可能是(____ )。\nA. C,A,B,D,E,F,G\nB. A,B,C,D,E,F,G\nC. D,A,C,E,B,F,G\nD. A,D,F,C,E,G,B",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>先序决定根及各子树的访问次序。B可以由只有右孩子的一条链实现，先序和中序均为A,B,C,D,E,F,G；其他选项的中序分区与给定先序发生冲突。</p>",
      "explanationText": "先序决定根及各子树的访问次序。B可以由只有右孩子的一条链实现，先序和中序均为A,B,C,D,E,F,G；其他选项的中序分区与给定先序发生冲突。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "遍历与树形重建"
      ],
      "knowledgePoints": [
        "DS07-051"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 32,
          "sourceTitle": "KAOYAN_CH3T52",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=32&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0121",
      "sourceNumber": 121,
      "sourceId": "19828",
      "kind": "choice",
      "bodyHtml": "<div>53.[宁波大学2019年]下列二叉树中，(<span class=\"blank\">____</span> )可用于实现符号的不等长高效编码。<br><p>A. 最优二叉树<br></p><p>B. B-树<br></p><p>C. 平衡二叉树<br></p><p>D. 二叉排序树<br></p></div>",
      "text": "53.[宁波大学2019年]下列二叉树中，(____ )可用于实现符号的不等长高效编码。\nA. 最优二叉树\nB. B-树\nC. 平衡二叉树\nD. 二叉排序树",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>哈夫曼树又称最优二叉树，使带权路径长度最小。将频率高的符号安排较短码字，可得到高效的不等长前缀编码。</p>",
      "explanationText": "哈夫曼树又称最优二叉树，使带权路径长度最小。将频率高的符号安排较短码字，可得到高效的不等长前缀编码。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "哈夫曼树与编码"
      ],
      "knowledgePoints": [
        "DS07-062"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0122",
      "sourceNumber": 122,
      "sourceId": "19827",
      "kind": "choice",
      "bodyHtml": "<div>1.[桂林电子科技大学 2015年]队列的特点是(<span class=\"blank\">____</span> )。<br><p>A.  允许在表的任何位置进行插入和删除<br></p><p>B.  只允许在表的一端进行插入和删除<br></p><p>C.  允许在表的两端进行插入和删除<br></p><p>D.  只允许在表的一端进行插入，在另一端进行删除<br></p></div>",
      "text": "1.[桂林电子科技大学 2015年]队列的特点是(____ )。\nA.  允许在表的任何位置进行插入和删除\nB.  只允许在表的一端进行插入和删除\nC.  允许在表的两端进行插入和删除\nD.  只允许在表的一端进行插入，在另一端进行删除",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>普通队列在队尾插入、队头删除，遵循先进先出；同一端进出属于栈，两端都可进出属于双端队列。</p>",
      "explanationText": "普通队列在队尾插入、队头删除，遵循先进先出；同一端进出属于栈，两端都可进出属于双端队列。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "队列与先进先出"
      ],
      "knowledgePoints": [
        "DS03-024"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0123",
      "sourceNumber": 123,
      "sourceId": "19826",
      "kind": "choice",
      "bodyHtml": "<div>2.[南京理工大学 2013年]若用一个大小为6的数组来实现循环队列，且当前rear和front的值分别为0和3。当从队列中删除一个元素，再加入两个元素后，rear和front的值分别为多少？(<span class=\"blank\">____</span> )<br><p>A.  1和5<br></p><p>B.  2和4<br></p><p>C.  4和2<br></p><p>D.  5和1<br></p></div>",
      "text": "2.[南京理工大学 2013年]若用一个大小为6的数组来实现循环队列，且当前rear和front的值分别为0和3。当从队列中删除一个元素，再加入两个元素后，rear和front的值分别为多少？(____ )\nA.  1和5\nB.  2和4\nC.  4和2\nD.  5和1",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>循环数组长度6，出队使front=(3+1)%6=4，两次入队使rear=(0+2)%6=2。题目要求的顺序是rear、front。</p>",
      "explanationText": "循环数组长度6，出队使front=(3+1)%6=4，两次入队使rear=(0+2)%6=2。题目要求的顺序是rear、front。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "循环队列边界"
      ],
      "knowledgePoints": [
        "DS03-028"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0124",
      "sourceNumber": 124,
      "sourceId": "19825",
      "kind": "choice",
      "bodyHtml": "<div>3.[全国联考 2017年]适用于压缩存储稀疏矩阵的两种存储结构是(<span class=\"blank\">____</span> )。<br><p>A.  三元组表和十字链表<br></p><p>B.  三元组表和邻接矩阵<br></p><p>C.  十字链表和二叉链表<br></p><p>D.  邻接矩阵和十字链表<br></p></div>",
      "text": "3.[全国联考 2017年]适用于压缩存储稀疏矩阵的两种存储结构是(____ )。\nA.  三元组表和十字链表\nB.  三元组表和邻接矩阵\nC.  十字链表和二叉链表\nD.  邻接矩阵和十字链表",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>三元组表只记录非零元的行、列、值；十字链表让非零元同时链接于行链和列链。邻接矩阵和普通二叉链都不是这里的两种专用稀疏表示。</p>",
      "explanationText": "三元组表只记录非零元的行、列、值；十字链表让非零元同时链接于行链和列链。邻接矩阵和普通二叉链都不是这里的两种专用稀疏表示。",
      "explanationSource": "整理补充解析",
      "chapter": 5,
      "tags": [
        "稀疏矩阵表示"
      ],
      "knowledgePoints": [
        "DS05-018"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0125",
      "sourceNumber": 125,
      "sourceId": "19824",
      "kind": "choice",
      "bodyHtml": "<div>4.[全国联考 2016年]有一个100阶的三对角矩阵M，其元素m_{i,j} (1≤i≤100, 1≤j≤100)按行优先次序压缩存入下标从0开始的一维数组N中。元素m_{30,30}在N中的下标是(<span class=\"blank\">____</span> )。<br><p>A.  86<br></p><p>B.  87<br></p><p>C.  88<br></p><p>D.  89<br></p></div>",
      "text": "4.[全国联考 2016年]有一个100阶的三对角矩阵M，其元素m_{i,j} (1≤i≤100, 1≤j≤100)按行优先次序压缩存入下标从0开始的一维数组N中。元素m_{30,30}在N中的下标是(____ )。\nA.  86\nB.  87\nC.  88\nD.  89",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>第一行有2个元素，第2至29行各3个，共2+28×3=86个。第30行先存m[30][29]，再存m[30][30]，0基下标为87。</p>",
      "explanationText": "第一行有2个元素，第2至29行各3个，共2+28×3=86个。第30行先存m[30][29]，再存m[30][30]，0基下标为87。",
      "explanationSource": "整理补充解析",
      "chapter": 5,
      "tags": [
        "三对角矩阵"
      ],
      "knowledgePoints": [
        "DS05-016"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0126",
      "sourceNumber": 126,
      "sourceId": "19823",
      "kind": "choice",
      "bodyHtml": "<div>5.[中国科学院大学 2015年]若6行5列的数组以行序为主序顺序存储，基地址为1000，每个元素占2个存储单元，则第3行第4列的元素(假定无第0行第0列)的地址是(<span class=\"blank\">____</span> )。<br><p>A.  1040<br></p><p>B.  1042<br></p><p>C.  1026<br></p></div>",
      "text": "5.[中国科学院大学 2015年]若6行5列的数组以行序为主序顺序存储，基地址为1000，每个元素占2个存储单元，则第3行第4列的元素(假定无第0行第0列)的地址是(____ )。\nA.  1040\nB.  1042\nC.  1026",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>行优先、1起始行列号，前面有(3−1)×5+(4−1)=13个元素。地址为1000+13×2=1026。</p>",
      "explanationText": "行优先、1起始行列号，前面有(3−1)×5+(4−1)=13个元素。地址为1000+13×2=1026。",
      "explanationSource": "整理补充解析",
      "chapter": 5,
      "tags": [
        "行优先地址计算"
      ],
      "knowledgePoints": [
        "DS05-004"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C"
      ]
    },
    {
      "id": "Q0127",
      "sourceNumber": 127,
      "sourceId": "19822",
      "kind": "choice",
      "bodyHtml": "<div>6.[广东工业大学 2017年]下列关于数组的描述，正确的是(<span class=\"blank\">____</span> )。<br><p>A.  数组的大小是固定的，但可以有不同的类型的数组元素<br></p><p>B.  数组的大小是可变的，所有数组元素的类型必须相同<br></p><p>C.  数组的大小是固定的，所有数组元素的类型必须相同<br></p><p>D.  数组的大小是可变的，可以有不同的类型的数组元素<br></p></div>",
      "text": "6.[广东工业大学 2017年]下列关于数组的描述，正确的是(____ )。\nA.  数组的大小是固定的，但可以有不同的类型的数组元素\nB.  数组的大小是可变的，所有数组元素的类型必须相同\nC.  数组的大小是固定的，所有数组元素的类型必须相同\nD.  数组的大小是可变的，可以有不同的类型的数组元素",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>普通数组维度和容量固定，元素类型相同；可变长度容器不等同于这里的静态数组概念。</p>",
      "explanationText": "普通数组维度和容量固定，元素类型相同；可变长度容器不等同于这里的静态数组概念。",
      "explanationSource": "整理补充解析",
      "chapter": 5,
      "tags": [
        "数组结构与运算"
      ],
      "knowledgePoints": [
        "DS05-001"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0128",
      "sourceNumber": 128,
      "sourceId": "19821",
      "kind": "choice",
      "bodyHtml": "<div><p>7.[常州大学 2015年]广义表L=(((),(e)),(a,(b,c,d)))的表尾和深度为(<span class=\"blank\">____</span> )。<br></p><p>A.  tail(L)=((e),(a,(b,c,d))), depth(L)=2<br></p><p>B.  tail(L)=(a,(b,c,d)), depth(L)=2<br></p><p>C.  tail(L)=((e),(a,(b,c,d))), depth(L)=3<br></p><p>D.  tail(L)=(a,(b,c,d)), depth(L)=3<br></p></div>",
      "text": "7.[常州大学 2015年]广义表L=(((),(e)),(a,(b,c,d)))的表尾和深度为(____ )。\nA.  tail(L)=((e),(a,(b,c,d))), depth(L)=2\nB.  tail(L)=(a,(b,c,d)), depth(L)=2\nC.  tail(L)=((e),(a,(b,c,d))), depth(L)=3\nD.  tail(L)=(a,(b,c,d)), depth(L)=3",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>广义表表尾是去掉第一个元素后剩余元素组成的新表，严格写法为((a,(b,c,d)))；深度为3。原答案D的表尾漏了一层外括号，保留原文并提示此记号问题。</p>",
      "explanationText": "广义表表尾是去掉第一个元素后剩余元素组成的新表，严格写法为((a,(b,c,d)))；深度为3。原答案D的表尾漏了一层外括号，保留原文并提示此记号问题。",
      "explanationSource": "整理补充解析",
      "chapter": 5,
      "tags": [
        "广义表（扩展）"
      ],
      "knowledgePoints": [],
      "reviewNote": "表尾的严格写法应再有一层外括号；选项D写法不规范。",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0129",
      "sourceNumber": 129,
      "sourceId": "19820",
      "kind": "choice",
      "bodyHtml": "<div>8.[电子科技大学 2015年]广义表((a,(b,c)),d,e)的表头是(<span class=\"blank\">____</span> )。<br><p>A.  a<br></p><p>B.  (a,(b,c))<br></p><p>C.  (a)<br></p><p>D.  (b,c)<br></p></div>",
      "text": "8.[电子科技大学 2015年]广义表((a,(b,c)),d,e)的表头是(____ )。\nA.  a\nB.  (a,(b,c))\nC.  (a)\nD.  (b,c)",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>表头是最外层的第一个元素，可以是原子或子表。本题最外层为三个元素，第一项整体是(a,(b,c))，不能继续拆成a。</p>",
      "explanationText": "表头是最外层的第一个元素，可以是原子或子表。本题最外层为三个元素，第一项整体是(a,(b,c))，不能继续拆成a。",
      "explanationSource": "整理补充解析",
      "chapter": 5,
      "tags": [
        "广义表（扩展）"
      ],
      "knowledgePoints": [],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0130",
      "sourceNumber": 130,
      "sourceId": "19782",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>已知无向图<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>G</mi></mrow></semantics></math></span></span></span>如下所示,使用克鲁斯卡尔(Kruskal)算法求图<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>G</mi></mrow></semantics></math></span></span></span>的最小生成树，加到最小生成树中的边依次是(<span class=\"blank\">____</span> )<br>\t<img src=\"assets/302a9004899d00f7.jpg\" alt=\"图片#100% #auto\" loading=\"lazy\"><br>A. <span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>(</mo><mi>b</mi><mo>,</mo><mi>f</mi><mo>)</mo><mo>(</mo><mi>b</mi><mo>,</mo><mi>d</mi><mo>)</mo><mo>(</mo><mi>a</mi><mo>,</mo><mi>e</mi><mo>)</mo><mo>(</mo><mi>c</mi><mo>,</mo><mi>e</mi><mo>)</mo><mo>(</mo><mi>b</mi><mo>,</mo><mi>e</mi><mo>)</mo></mrow></semantics></math></span></span></span><br>B. <span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>(</mo><mi>b</mi><mo>,</mo><mi>f</mi><mo>)</mo><mo>(</mo><mi>b</mi><mo>,</mo><mi>d</mi><mo>)</mo><mo>(</mo><mi>b</mi><mo>,</mo><mi>e</mi><mo>)</mo><mo>(</mo><mi>a</mi><mo>,</mo><mi>e</mi><mo>)</mo><mo>(</mo><mi>c</mi><mo>,</mo><mi>e</mi><mo>)</mo></mrow></semantics></math></span></span></span><br>C. <span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>(</mo><mi>a</mi><mo>,</mo><mi>e</mi><mo>)</mo><mo>(</mo><mi>b</mi><mo>,</mo><mi>e</mi><mo>)</mo><mo>(</mo><mi>c</mi><mo>,</mo><mi>e</mi><mo>)</mo><mo>(</mo><mi>b</mi><mo>,</mo><mi>d</mi><mo>)</mo><mo>(</mo><mi>b</mi><mo>,</mo><mi>f</mi><mo>)</mo></mrow></semantics></math></span></span></span><br>D. <span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>(</mo><mi>a</mi><mo>,</mo><mi>e</mi><mo>)</mo><mo>(</mo><mi>c</mi><mo>,</mo><mi>e</mi><mo>)</mo><mo>(</mo><mi>b</mi><mo>,</mo><mi>e</mi><mo>)</mo><mo>(</mo><mi>b</mi><mo>,</mo><mi>f</mi><mo>)</mo><mo>(</mo><mi>b</mi><mo>,</mo><mi>d</mi><mo>)</mo></mrow></semantics></math></span></span></span></p></div></div></div></div>",
      "text": "已知无向图G如下所示,使用克鲁斯卡尔(Kruskal)算法求图G的最小生成树，加到最小生成树中的边依次是(____ )\nA. (b,f)(b,d)(a,e)(c,e)(b,e)\nB. (b,f)(b,d)(b,e)(a,e)(c,e)\nC. (a,e)(b,e)(c,e)(b,d)(b,f)\nD. (a,e)(c,e)(b,e)(b,f)(b,d)",
      "answers": [
        "A"
      ],
      "explanationHtml": "<span><p>使用克鲁斯卡尔(Kruskal)算法，对于任意一个有n个顶点的带权连通图G={V,E}，为造最小生成树，首先构造一个只有n个顶点但不含有任何边的图T，其中每一个顶点都是一个连通分量，然后不断从E中选取权值最小的一条边(若有多条,则任选其一)，如果该边的两个顶点来自不同的连通分量，那么将该边加到T中。如此重复，直到所有顶点都在同一个连通分量中为止。本题中，首先依次选取权值最小的边(b,f)，和权值次小的边(b.d)；接下来不能选取两个顶点来自相同连通分量的权值为7的边(d,f)，而是依次选取权值为9的边(a.e)，权值为10的边(c,e)，权值为11的边(b,e)，此时所有顶点都在同一个连通分量中，最小生成树构造完毕。</p></span>",
      "explanationText": "使用克鲁斯卡尔(Kruskal)算法，对于任意一个有n个顶点的带权连通图G={V,E}，为造最小生成树，首先构造一个只有n个顶点但不含有任何边的图T，其中每一个顶点都是一个连通分量，然后不断从E中选取权值最小的一条边(若有多条,则任选其一)，如果该边的两个顶点来自不同的连通分量，那么将该边加到T中。如此重复，直到所有顶点都在同一个连通分量中为止。本题中，首先依次选取权值最小的边(b,f)，和权值次小的边(b.d)；接下来不能选取两个顶点来自相同连通分量的权值为7的边(d,f)，而是依次选取权值为9的边(a.e)，权值为10的边(c,e)，权值为11的边(b,e)，此时所有顶点都在同一个连通分量中，最小生成树构造完毕。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "最小生成树"
      ],
      "knowledgePoints": [
        "DS08-032"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0131",
      "sourceNumber": 131,
      "sourceId": "19781",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>修改递归方式实现的图的深度优先搜索(DFS)算法，将输出(访问)顶点信息的语句移动到退出递归前(即执行输出语句后立即退出递归)。采用修改后的算法遍历有向无环图<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>G</mi></mrow></semantics></math></span></span></span>若输出结果中包含<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>G</mi></mrow></semantics></math></span></span></span>中的全部顶点，则输出的顶点序列是<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>G</mi></mrow></semantics></math></span></span></span>的(<span class=\"blank\">____</span> )<br>A. 拓扑有序序列<br>B. 逆拓扑有序序列<br>C. 广度优先搜索序列<br>D. 深度优先搜索序列G</p></div></div></div></div>",
      "text": "修改递归方式实现的图的深度优先搜索(DFS)算法，将输出(访问)顶点信息的语句移动到退出递归前(即执行输出语句后立即退出递归)。采用修改后的算法遍历有向无环图G若输出结果中包含G中的全部顶点，则输出的顶点序列是G的(____ )\nA. 拓扑有序序列\nB. 逆拓扑有序序列\nC. 广度优先搜索序列\nD. 深度优先搜索序列G",
      "answers": [
        "B"
      ],
      "explanationHtml": "<span><p>在有向无环图中，假设将顶点A作为当前顶点开始探查，在当前顶点的所有邻接顶5中选取未访问过的一个顶点，作为下一步探查的当前顶点，继续向下探查，直到探查到最大渡为止，此时的当前顶点一定是出度为0的顶点，输出顶点信息(访问)，退出递归；然后进行，选取前一个顶点作为当前顶点，若此时的当前顶点有未访问过的邻接顶点，则作为下一步探查的当前顶点，继续向下探查，探查到最大深度时输出出度为0的顶点的顶点信息(访问)。如此重复，直到所有顶点都被访问。因此，一个顶点要被输出(访问)的前提是它的所有出分支都被输出(访问)，这就是逆拓扑排序，即每次输出并删除的都是出度为0的顶点。</p></span>",
      "explanationText": "在有向无环图中，假设将顶点A作为当前顶点开始探查，在当前顶点的所有邻接顶5中选取未访问过的一个顶点，作为下一步探查的当前顶点，继续向下探查，直到探查到最大渡为止，此时的当前顶点一定是出度为0的顶点，输出顶点信息(访问)，退出递归；然后进行，选取前一个顶点作为当前顶点，若此时的当前顶点有未访问过的邻接顶点，则作为下一步探查的当前顶点，继续向下探查，探查到最大深度时输出出度为0的顶点的顶点信息(访问)。如此重复，直到所有顶点都被访问。因此，一个顶点要被输出(访问)的前提是它的所有出分支都被输出(访问)，这就是逆拓扑排序，即每次输出并删除的都是出度为0的顶点。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "拓扑排序与DAG"
      ],
      "knowledgePoints": [
        "DS08-047"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0132",
      "sourceNumber": 132,
      "sourceId": "19780",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>使用<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>D</mi><mi>i</mi><mi>j</mi><mi>k</mi><mi>s</mi><mi>t</mi><mi>r</mi><mi>a</mi></mrow></semantics></math></span></span></span>算法求下图中从顶点<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn></mrow></semantics></math></span></span></span>到其余各顶点的最短路径，将当前找到的从顶点<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn></mrow></semantics></math></span></span></span>到顶点<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mtext>、</mtext><mn>3</mn><mtext>、</mtext><mn>4</mn><mtext>、</mtext><mn>5</mn></mrow></semantics></math></span></span></span>的最短路径长度保存在数组<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>d</mi><mi>i</mi><mi>s</mi><mi>t</mi></mrow></semantics></math></span></span></span>中，求出第二条最短路径后，<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>d</mi><mi>i</mi><mi>s</mi><mi>t</mi></mrow></semantics></math></span></span></span>中的内容更新为(<span class=\"blank\">____</span> )<br>\t<img src=\"assets/02b52ecdbfde5252.jpg\" alt=\"图片#100% #auto\" loading=\"lazy\"><br>A. <span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>26</mn><mo>,</mo><mn>3</mn><mo>,</mo><mn>14</mn><mo>,</mo><mn>6</mn></mrow></semantics></math></span></span></span><br>B. <span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>21</mn><mo>,</mo><mn>3</mn><mo>,</mo><mn>14</mn><mo>,</mo><mn>6</mn></mrow></semantics></math></span></span></span><br>C. <span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>25</mn><mo>,</mo><mn>3</mn><mo>,</mo><mn>14</mn><mo>,</mo><mn>6</mn></mrow></semantics></math></span></span></span><br>D. <span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>15</mn><mo>,</mo><mn>3</mn><mo>,</mo><mn>14</mn><mo>,</mo><mn>6</mn></mrow></semantics></math></span></span></span></p></div></div></div></div>",
      "text": "使用Dijkstra算法求下图中从顶点1到其余各顶点的最短路径，将当前找到的从顶点1到顶点2、3、4、5的最短路径长度保存在数组dist中，求出第二条最短路径后，dist中的内容更新为(____ )\nA. 26,3,14,6\nB. 21,3,14,6\nC. 25,3,14,6\nD. 15,3,14,6",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span><p>为了方便起见，假设dist[i]的值为顶点1到顶点 i 的当前最短路径长度，集合S中记录已经找到最短路径的顶点。根据Dijkstra算法，求解从顶点1到其余各顶点的最短路径的前3趟过程如下表所示。</p>\n<table>\n<tbody>\n<tr>\n<td>数组/集合</td>\n<td>第1趟</td>\n<td>第2趟</td>\n<td>第3趟</td>\n</tr>\n<tr>\n<td>dist[2]</td>\n<td>26</td>\n<td>25</td>\n<td>21</td>\n</tr>\n<tr>\n<td>dist[3]</td>\n<td>3</td>\n<td>3</td>\n<td>3</td>\n</tr>\n<tr>\n<td>dist[4]</td>\n<td>∞</td>\n<td>∞</td>\n<td>14</td>\n</tr>\n<tr>\n<td>dist[5]</td>\n<td>6</td>\n<td>6</td>\n<td>6</td>\n</tr>\n<tr>\n<td>集合S</td>\n<td>{1,3}</td>\n<td>{1,3,5}</td>\n<td>{1,3,5,4}</td>\n</tr>\n</tbody>\n</table></span>",
      "explanationText": "为了方便起见，假设dist[i]的值为顶点1到顶点 i 的当前最短路径长度，集合S中记录已经找到最短路径的顶点。根据Dijkstra算法，求解从顶点1到其余各顶点的最短路径的前3趟过程如下表所示。\n数组/集合\n第1趟\n第2趟\n第3趟\ndist[2]\n26\n25\n21\ndist[3]\n3\n3\n3\ndist[4]\n∞\n∞\n14\ndist[5]\n6\n6\n6\n集合S\n{1,3}\n{1,3,5}\n{1,3,5,4}",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "最短路径"
      ],
      "knowledgePoints": [
        "DS08-040"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0133",
      "sourceNumber": 133,
      "sourceId": "19779",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>给定如下有向图，该图的拓扑有序序列的个数是(<span class=\"blank\">____</span> )<br>\t<img src=\"assets/b0e38bcf158d21b8.jpg\" alt=\"图片#100% #auto\" loading=\"lazy\"><br>A. <span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn></mrow></semantics></math></span></span></span><br>B. <span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn></mrow></semantics></math></span></span></span><br>C. <span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>3</mn></mrow></semantics></math></span></span></span><br>D. <span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>4</mn></mrow></semantics></math></span></span></span></p></div></div></div></div>",
      "text": "给定如下有向图，该图的拓扑有序序列的个数是(____ )\nA. 1\nB. 2\nC. 3\nD. 4",
      "answers": [
        "A"
      ],
      "explanationHtml": "<span><p>对有向图进行拓扑排序，将入度为0的顶点作为可输出的候选顶点，每次选择入度为0的顶点输出，并删除该顶点和其相关联的边，直到所有顶点都已输出，或者剩下的图中不存在入度为0的顶点为止。</p>\n<p>在题图中，只有顶点A入度为0，输出顶点A，并删除顶点A和其相关联的边，如下图(a)所示：此时只有顶点B入度为0，输出顶点B，并删除顶点B和其相关联的边，如下图(b)所示：此时只有顶点C入度为0，输出顶点C，并删除顶点C和其相关联的边，如下图(e)所示：此时只有顶点D入度为0，输出顶点D，并删除顶点D和其相关联的边，如下图(d)所示：此时只有顶点E入度为0，输出顶点E，并删除顶点E和其相关联的边，如下图(e)所示：此时只有顶点片且没有相关联的边，输出顶点F，并删除顶点F。因此得到的拓扑有序序列只有1个，即A，B，C，D，E，F。</p>\n<p><img src=\"assets/d6f62343b74b7b03.jpg\" alt=\"\" loading=\"lazy\"></p></span>",
      "explanationText": "对有向图进行拓扑排序，将入度为0的顶点作为可输出的候选顶点，每次选择入度为0的顶点输出，并删除该顶点和其相关联的边，直到所有顶点都已输出，或者剩下的图中不存在入度为0的顶点为止。\n在题图中，只有顶点A入度为0，输出顶点A，并删除顶点A和其相关联的边，如下图(a)所示：此时只有顶点B入度为0，输出顶点B，并删除顶点B和其相关联的边，如下图(b)所示：此时只有顶点C入度为0，输出顶点C，并删除顶点C和其相关联的边，如下图(e)所示：此时只有顶点D入度为0，输出顶点D，并删除顶点D和其相关联的边，如下图(d)所示：此时只有顶点E入度为0，输出顶点E，并删除顶点E和其相关联的边，如下图(e)所示：此时只有顶点片且没有相关联的边，输出顶点F，并删除顶点F。因此得到的拓扑有序序列只有1个，即A，B，C，D，E，F。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "拓扑排序与DAG"
      ],
      "knowledgePoints": [
        "DS08-047"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0134",
      "sourceNumber": 134,
      "sourceId": "19778",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>下图是一个有10个活动的AOE网，时间余量最大的活动是(<span class=\"blank\">____</span> )<br>\t<img src=\"assets/16d28a3e3004ff5e.jpg\" alt=\"图片#100% #auto\" loading=\"lazy\"><br>A. <span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi></mrow></semantics></math></span></span></span><br>B. <span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi></mrow></semantics></math></span></span></span><br>C. <span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>h</mi></mrow></semantics></math></span></span></span><br>D. <span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>j</mi></mrow></semantics></math></span></span></span></p></div></div></div></div>",
      "text": "下图是一个有10个活动的AOE网，时间余量最大的活动是(____ )\nA. c\nB. g\nC. h\nD. j",
      "answers": [
        "B"
      ],
      "explanationHtml": "<span><p>本题只需要找到活动的最早开始时间和最迟开始时间，两者之差表示完成活动的时间余量，其中差值最大的即为时间余量最大的活动。<br>该AOE网中事件的发生时间如下表所示。</p>\n<table>\n<tbody>\n<tr>\n<td>时间</td>\n<td>ve(最早发生时间)</td>\n<td>vl(最迟发生时间)</td>\n</tr>\n<tr>\n<td>1</td>\n<td>0</td>\n<td>0</td>\n</tr>\n<tr>\n<td>2</td>\n<td>2</td>\n<td>2</td>\n</tr>\n<tr>\n<td>3</td>\n<td>5</td>\n<td>5</td>\n</tr>\n<tr>\n<td>4</td>\n<td>8</td>\n<td>8</td>\n</tr>\n<tr>\n<td>5</td>\n<td>9</td>\n<td>11</td>\n</tr>\n<tr>\n<td>6</td>\n<td>12</td>\n<td>12</td>\n</tr>\n</tbody>\n</table>\n<p>该AOE网中活动的开始时间如下表所示。</p>\n<table>\n<tbody>\n<tr>\n<td>活动</td>\n<td>e(最早开始时间)</td>\n<td>l(最迟开始时间)</td>\n<td>l-e(时间余量)</td>\n</tr>\n<tr>\n<td>a</td>\n<td>0</td>\n<td>0</td>\n<td>0</td>\n</tr>\n<tr>\n<td>b</td>\n<td>0</td>\n<td>0</td>\n<td>0</td>\n</tr>\n<tr>\n<td>c</td>\n<td>2</td>\n<td>2</td>\n<td>0</td>\n</tr>\n<tr>\n<td>d</td>\n<td>2</td>\n<td>5</td>\n<td>3</td>\n</tr>\n<tr>\n<td>e</td>\n<td>5</td>\n<td>5</td>\n<td>0</td>\n</tr>\n<tr>\n<td>f</td>\n<td>5</td>\n<td>8</td>\n<td>3</td>\n</tr>\n<tr>\n<td>g</td>\n<td>5</td>\n<td>11</td>\n<td>6</td>\n</tr>\n<tr>\n<td>h</td>\n<td>8</td>\n<td>10</td>\n<td>2</td>\n</tr>\n<tr>\n<td>i</td>\n<td>8</td>\n<td>8</td>\n<td>0</td>\n</tr>\n<tr>\n<td>j</td>\n<td>9</td>\n<td>11</td>\n<td>2</td>\n</tr>\n</tbody>\n</table>\n<p> </p></span>",
      "explanationText": "本题只需要找到活动的最早开始时间和最迟开始时间，两者之差表示完成活动的时间余量，其中差值最大的即为时间余量最大的活动。\n该AOE网中事件的发生时间如下表所示。\n时间\nve(最早发生时间)\nvl(最迟发生时间)\n1\n0\n0\n2\n2\n2\n3\n5\n5\n4\n8\n8\n5\n9\n11\n6\n12\n12\n该AOE网中活动的开始时间如下表所示。\n活动\ne(最早开始时间)\nl(最迟开始时间)\nl-e(时间余量)\na\n0\n0\n0\nb\n0\n0\n0\nc\n2\n2\n0\nd\n2\n5\n3\ne\n5\n5\n0\nf\n5\n8\n3\ng\n5\n11\n6\nh\n8\n10\n2\ni\n8\n8\n0\nj\n9\n11\n2",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "AOE网与关键路径"
      ],
      "knowledgePoints": [
        "DS08-053",
        "DS08-054"
      ],
      "reviewNote": "原答案D与原解析表相矛盾：表中g的时间余量为6，j为2，最大者应为g（B）。系统据此采用B判题，原答案D另外保留。",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0135",
      "sourceNumber": 135,
      "sourceId": "19777",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>对于无向图<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>G</mi><mo>=</mo><mo>(</mo><mi>V</mi><mo>,</mo><mi>E</mi><mo>)</mo></mrow></semantics></math></span></span></span>，下列选项中，正确的是(<span class=\"blank\">____</span> )<br>A. 当<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>∣</mi><mi>V</mi><mi>∣</mi><mo>&gt;</mo><mi>∣</mi><mi>E</mi><mi>∣</mi></mrow></semantics></math></span></span></span>时，<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>G</mi></mrow></semantics></math></span></span></span>一定是连通的<br>B. 当<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>∣</mi><mi>V</mi><mi>∣</mi><mo>&lt;</mo><mi>∣</mi><mi>E</mi><mi>∣</mi></mrow></semantics></math></span></span></span>时，<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>G</mi></mrow></semantics></math></span></span></span>一定是连通的<br>C. 当<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>∣</mi><mi>V</mi><mi>∣</mi><mo>=</mo><mi>∣</mi><mi>E</mi><mi>∣</mi><mo>−</mo><mn>1</mn></mrow></semantics></math></span></span></span>时，<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>G</mi></mrow></semantics></math></span></span></span>一定是不连通的<br>D. 当<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>∣</mi><mi>V</mi><mi>∣</mi><mo>&gt;</mo><mi>∣</mi><mi>E</mi><mi>∣</mi><mo>+</mo><mn>1</mn></mrow></semantics></math></span></span></span>时，<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>G</mi></mrow></semantics></math></span></span></span>一定是不连通的</p></div></div></div></div>",
      "text": "对于无向图G=(V,E)，下列选项中，正确的是(____ )\nA. 当∣V∣>∣E∣时，G一定是连通的\nB. 当∣V∣<∣E∣时，G一定是连通的\nC. 当∣V∣=∣E∣−1时，G一定是不连通的\nD. 当∣V∣>∣E∣+1时，G一定是不连通的",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>本题中，V为顶点集，E为边集。可通过举反例的方法进行排除。</p>\n<p>选项A，当顶点个数&gt;边数时，无向图不一定连通，如下图(a)所示。</p>\n<p>选项B，当顶点个数&lt;边数时，无向图不一定连通，如下图(b)所示。</p>\n<p>选项C，当顶点个数=边数-1时，无向图可能连通，如下图(e)所示。</p>\n<p>选项D，当顶点个数&gt;边数+1时，无向图一定不连通，因为有n个顶点的无向连通图至少有n-1条边。</p>\n<p><img src=\"assets/8fd91c9ea9966a10.jpg\" alt=\"\" loading=\"lazy\"></p></span>",
      "explanationText": "本题中，V为顶点集，E为边集。可通过举反例的方法进行排除。\n选项A，当顶点个数>边数时，无向图不一定连通，如下图(a)所示。\n选项B，当顶点个数<边数时，无向图不一定连通，如下图(b)所示。\n选项C，当顶点个数=边数-1时，无向图可能连通，如下图(e)所示。\n选项D，当顶点个数>边数+1时，无向图一定不连通，因为有n个顶点的无向连通图至少有n-1条边。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "图的基本性质"
      ],
      "knowledgePoints": [
        "DS08-003"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0136",
      "sourceNumber": 136,
      "sourceId": "19776",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>已知无向连通图<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>G</mi></mrow></semantics></math></span></span></span>中各边的权值均为<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn></mrow></semantics></math></span></span></span>。下列算法中，一定能够求出图<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>G</mi></mrow></semantics></math></span></span></span>中从某顶点到其余各顶点最短路径的是(<span class=\"blank\">____</span> )<br>Ⅰ. 普里姆(Prim)算法               Ⅱ. 克鲁斯卡尔(Kruskal)算法<br>Ⅲ. 图的广度优先搜索算法<br>A. 仅Ⅰ<br>B. 仅Ⅲ<br>C. Ⅰ，Ⅱ<br>D. Ⅰ，Ⅱ，Ⅲ</p></div></div></div></div>",
      "text": "已知无向连通图G中各边的权值均为1。下列算法中，一定能够求出图G中从某顶点到其余各顶点最短路径的是(____ )\nⅠ. 普里姆(Prim)算法               Ⅱ. 克鲁斯卡尔(Kruskal)算法\nⅢ. 图的广度优先搜索算法\nA. 仅Ⅰ\nB. 仅Ⅲ\nC. Ⅰ，Ⅱ\nD. Ⅰ，Ⅱ，Ⅲ",
      "answers": [
        "B"
      ],
      "explanationHtml": "<span><p>无向连通图G中各边的权值均为1，图G可看作无权图，可以采用图的广度优先搜算法求单源最短路径，在求无权图的单源最短路径问题中，图的广度优先搜索算法比迪杰斯特拉(Djkstra)算法更加高效，Ⅲ正确。而普里姆(Prim)算法和克鲁斯卡尔(Kruskal)算法都是图的最小生成树算法，最小生成树中某顶点到其余各顶点的路径不一定具有最短路径的性质Ⅰ和Ⅱ错误。</p></span>",
      "explanationText": "无向连通图G中各边的权值均为1，图G可看作无权图，可以采用图的广度优先搜算法求单源最短路径，在求无权图的单源最短路径问题中，图的广度优先搜索算法比迪杰斯特拉(Djkstra)算法更加高效，Ⅲ正确。而普里姆(Prim)算法和克鲁斯卡尔(Kruskal)算法都是图的最小生成树算法，最小生成树中某顶点到其余各顶点的路径不一定具有最短路径的性质Ⅰ和Ⅱ错误。",
      "explanationSource": "原题解析",
      "chapter": 8,
      "tags": [
        "最短路径"
      ],
      "knowledgePoints": [
        "DS08-040"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0137",
      "sourceNumber": 137,
      "sourceId": "19775",
      "kind": "choice",
      "bodyHtml": "<div><p>28. (全国联考2011年)已知一棵有 2 011 个节点的树，其中节点个数为 116，该树对应的二叉树中无右孩子的节点个数是(<span class=\"blank\">____</span> )。<br></p><p>A.  115<br></p><p>B.  116<br></p><p>C.  1 895<br></p><p>D.  1 896<br></p></div>",
      "text": "28. (全国联考2011年)已知一棵有 2 011 个节点的树，其中节点个数为 116，该树对应的二叉树中无右孩子的节点个数是(____ )。\nA.  115\nB.  116\nC.  1 895\nD.  1 896",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>在树转换为对应的二叉树后，树中的每一个非叶节点的所有子节点中的最右子节点在对应的二叉树中无右孩子，根节点也无右孩子，因此该树对应的二叉树中无右孩子的节点个数=非叶节点个数+1=2 011-116+1=1 896。</p></span>",
      "explanationText": "在树转换为对应的二叉树后，树中的每一个非叶节点的所有子节点中的最右子节点在对应的二叉树中无右孩子，根节点也无右孩子，因此该树对应的二叉树中无右孩子的节点个数=非叶节点个数+1=2 011-116+1=1 896。",
      "explanationSource": "原题解析",
      "chapter": 7,
      "tags": [
        "树的基本性质"
      ],
      "knowledgePoints": [
        "DS07-005"
      ],
      "reviewNote": "题干“其中节点个数为116”漏掉了叶结点的限定；原解析按116个叶结点处理。",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 34,
          "sourceTitle": "KAOYAN_CH3T28",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=34&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0138",
      "sourceNumber": 138,
      "sourceId": "19774",
      "kind": "choice",
      "bodyHtml": "<div><p>29. (全国联考2010年)下列线索二叉树中（用虚线表示线索），符合后序线索树定义的是(<span class=\"blank\">____</span> )。<br></p><p>A. <img src=\"assets/bac2efc0d3d59970.jpg\" alt=\"题目配图\" loading=\"lazy\"><br></p><p>B. <img src=\"assets/f188e5feaddd051c.jpg\" alt=\"题目配图\" loading=\"lazy\"><br></p><p>C. <img src=\"assets/11c8c3610bd9eb9c.jpg\" alt=\"题目配图\" loading=\"lazy\"><br></p><p>D. <img src=\"assets/f5ea45120c4dfbc7.jpg\" alt=\"题目配图\" loading=\"lazy\"><br></p></div>",
      "text": "29. (全国联考2010年)下列线索二叉树中（用虚线表示线索），符合后序线索树定义的是(____ )。\nA. \nB. \nC. \nD.",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>该线索二叉树的后序遍历序列是 d, b, c, a。节点 d 是叶节点，其左、右链域都为空，在转变成线索二叉树后，其左链域指向前驱节点，但是节点 d 没有前驱节点，因此左链域为 Null，排除 B、C 两项，右链域指向后继节点 b，排除选项 A。选项 D 符合后序线索树定义。</p></span>",
      "explanationText": "该线索二叉树的后序遍历序列是 d, b, c, a。节点 d 是叶节点，其左、右链域都为空，在转变成线索二叉树后，其左链域指向前驱节点，但是节点 d 没有前驱节点，因此左链域为 Null，排除 B、C 两项，右链域指向后继节点 b，排除选项 A。选项 D 符合后序线索树定义。",
      "explanationSource": "原题解析",
      "chapter": 7,
      "tags": [
        "线索二叉树"
      ],
      "knowledgePoints": [
        "DS07-057"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 47,
          "sourceTitle": "KAOYAN_CH3T29",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=47&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0139",
      "sourceNumber": 139,
      "sourceId": "19773",
      "kind": "choice",
      "bodyHtml": "<div><p>30. (全国联考2010年)在一棵度为 4 的树  T  中，若有 20 个度为 4 的节点，10 个度为 3 的节点，1 个度为 2 的节点，10 个度为 1 的节点，则树 T 的叶节点个数是(<span class=\"blank\">____</span> )。<br></p><p>A.  41<br></p><p>B.  82<br></p><p>C.  113<br></p><p>D.  122<br></p></div>",
      "text": "30. (全国联考2010年)在一棵度为 4 的树  T  中，若有 20 个度为 4 的节点，10 个度为 3 的节点，1 个度为 2 的节点，10 个度为 1 的节点，则树 T 的叶节点个数是(____ )。\nA.  41\nB.  82\nC.  113\nD.  122",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>设叶子数为n₀。树的边数等于各结点度数之和，也等于总结点数减1，因此n₀=1+Σ(d−1)n_d=1+3×20+2×10+1×1=82，选 B。度为1的结点不改变叶子数。</p>",
      "explanationText": "设叶子数为n₀。树的边数等于各结点度数之和，也等于总结点数减1，因此n₀=1+Σ(d−1)n_d=1+3×20+2×10+1×1=82，选 B。度为1的结点不改变叶子数。",
      "explanationSource": "整理补充解析（作业逐题核对）",
      "chapter": 7,
      "tags": [
        "结点度数关系"
      ],
      "knowledgePoints": [
        "DS07-014"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 35,
          "sourceTitle": "KAOYAN_CH3T30",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=35&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0140",
      "sourceNumber": 140,
      "sourceId": "19772",
      "kind": "choice",
      "bodyHtml": "<div><p>31.(全国联考2010年)对 n (n<img src=\"assets/69ba89a9e2c0b387.png\" alt=\"题目配图\" loading=\"lazy\">2)个权值均不相同的字符构造成哈夫曼树，下列关于该哈夫曼树的叙述中，错误的是(</p>)。<br><p>A.  该树一定是一棵完全二叉树<br></p><p>B.  树中一定没有度为 1 的节点<br></p><p>C.  树中两个权值最小的节点一定是兄弟节点<br></p><p>D.  树中任一非叶节点的权值一定不小于下一层任一节点的权值<br></p><span class=\"blank\">____</span> </div>",
      "text": "31.(全国联考2010年)对 n (n2)个权值均不相同的字符构造成哈夫曼树，下列关于该哈夫曼树的叙述中，错误的是(\n)。\nA.  该树一定是一棵完全二叉树\nB.  树中一定没有度为 1 的节点\nC.  树中两个权值最小的节点一定是兄弟节点\nD.  树中任一非叶节点的权值一定不小于下一层任一节点的权值\n____",
      "answers": [
        "A"
      ],
      "explanationHtml": "<span><p>哈夫曼树是带权路径长度最小的扩充二叉树，但不一定是完全二叉树。依据哈夫曼树的特性，在哈夫曼树中，没有度为 1 的节点。在构造哈夫曼树过程中，首先选取权值最小的两个节点作为左、右子树，构造一棵新的二叉树，因此树中两个权值最小的节点一定是兄弟节点。哈夫曼树中任一非叶节点A的权值为其左、右子树根节点权值之和，其权值不小于其左、右子树根节点的权值，若在节点 A的下一层中存在节点 B，节点B的权值大于节点A的权值，则节点B的兄弟节点应该与节点A作为左、右子树，构造一棵新的二叉树。因此，哈夫曼树中任一非叶节点的权值一定不小于下一层任一节点的权值。</p></span>",
      "explanationText": "哈夫曼树是带权路径长度最小的扩充二叉树，但不一定是完全二叉树。依据哈夫曼树的特性，在哈夫曼树中，没有度为 1 的节点。在构造哈夫曼树过程中，首先选取权值最小的两个节点作为左、右子树，构造一棵新的二叉树，因此树中两个权值最小的节点一定是兄弟节点。哈夫曼树中任一非叶节点A的权值为其左、右子树根节点权值之和，其权值不小于其左、右子树根节点的权值，若在节点 A的下一层中存在节点 B，节点B的权值大于节点A的权值，则节点B的兄弟节点应该与节点A作为左、右子树，构造一棵新的二叉树。因此，哈夫曼树中任一非叶节点的权值一定不小于下一层任一节点的权值。",
      "explanationSource": "原题解析",
      "chapter": 7,
      "tags": [
        "哈夫曼树与编码"
      ],
      "knowledgePoints": [
        "DS07-062"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 53,
          "sourceTitle": "KAOYAN_CH3T31",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=53&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0141",
      "sourceNumber": 141,
      "sourceId": "19771",
      "kind": "choice",
      "bodyHtml": "<div><p>32. (全国联考 2009 年)给定二叉树如下图所示。设 N 代表二叉树的根，L 代表根节点的左子树，R 代表根节点的右子树。若遍历后的节点序列是 3,1,7,5,6,2,4，则其遍历方式是(<span class=\"blank\">____</span> )。<br></p><p><img src=\"assets/9d5a2e2fd9a4e41f.png\" alt=\"blob.png\" loading=\"lazy\"></p><p>A.  LRN<br></p><p>B.  NRL<br></p><p>C.  RLN<br></p><p>D.  RNL<br></p></div>",
      "text": "32. (全国联考 2009 年)给定二叉树如下图所示。设 N 代表二叉树的根，L 代表根节点的左子树，R 代表根节点的右子树。若遍历后的节点序列是 3,1,7,5,6,2,4，则其遍历方式是(____ )。\nA.  LRN\nB.  NRL\nC.  RLN\nD.  RNL",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>如题所述，可知 LRN 是先 LRN 遍历左子树，再 LRN 遍历右子树，最后访问根节点；NRL 是先访问根节点，再 NRL 遍历右子树，最后 NRL 遍历左子树；RLN 是先 RLN 遍历右子树，再 RLN 遍历左子树，最后访问根节点；RNL 是先 RNL 遍历右子树，再访问根节点，最后 RNL 遍历左子树。 用以上四种方式对题图中二叉树进行遍历，得到的遍历序列分别为：①LRN，4，6，7，5，2，3，1；②NRL，1，3，2，5，7，6，4；③RLN，3，7，6，5，4，2，1；④RNL，3，1，7，5，6，2，4。因此，RNL 遍历序列与题中遍历后的节点序列吻合，选项 D 正确。</p></span>",
      "explanationText": "如题所述，可知 LRN 是先 LRN 遍历左子树，再 LRN 遍历右子树，最后访问根节点；NRL 是先访问根节点，再 NRL 遍历右子树，最后 NRL 遍历左子树；RLN 是先 RLN 遍历右子树，再 RLN 遍历左子树，最后访问根节点；RNL 是先 RNL 遍历右子树，再访问根节点，最后 RNL 遍历左子树。 用以上四种方式对题图中二叉树进行遍历，得到的遍历序列分别为：①LRN，4，6，7，5，2，3，1；②NRL，1，3，2，5，7，6，4；③RLN，3，7，6，5，4，2，1；④RNL，3，1，7，5，6，2，4。因此，RNL 遍历序列与题中遍历后的节点序列吻合，选项 D 正确。",
      "explanationSource": "原题解析",
      "chapter": 7,
      "tags": [
        "遍历与树形重建"
      ],
      "knowledgePoints": [
        "DS07-051"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 39,
          "sourceTitle": "KAOYAN_CH3T32",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=39&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0142",
      "sourceNumber": 142,
      "sourceId": "19770",
      "kind": "choice",
      "bodyHtml": "<div><p>33. (全国联考 2009 年)已知一棵完全二叉树的第 6 层（设根为第 1 层）有 8 个叶节点，则该完全二叉树的节点个数最多是(<span class=\"blank\">____</span> )。<br></p><p>A.  39<br></p><p>B.  52<br></p><p>C.  111<br></p><p>D.  119<br></p></div>",
      "text": "33. (全国联考 2009 年)已知一棵完全二叉树的第 6 层（设根为第 1 层）有 8 个叶节点，则该完全二叉树的节点个数最多是(____ )。\nA.  39\nB.  52\nC.  111\nD.  119",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>要使总结点数最多，让第6层的32个位置全部存在，其中8个为叶子，另外24个各有两个孩子。第7层最多48个结点，前6层共63个，合计63+48=111，选 C。</p>",
      "explanationText": "要使总结点数最多，让第6层的32个位置全部存在，其中8个为叶子，另外24个各有两个孩子。第7层最多48个结点，前6层共63个，合计63+48=111，选 C。",
      "explanationSource": "整理补充解析（作业逐题核对）",
      "chapter": 7,
      "tags": [
        "完全二叉树性质"
      ],
      "knowledgePoints": [
        "DS07-018"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 41,
          "sourceTitle": "KAOYAN_CH3T33",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=41&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0143",
      "sourceNumber": 143,
      "sourceId": "19769",
      "kind": "choice",
      "bodyHtml": "<div><p>34. (全国联考 2009 年)将森林转换为对应的二叉树，若在二叉树中，节点u是节点v的父节点的父节点，则在原来的森林中，u 和 v 可能具有的关系是(<span class=\"blank\">____</span> )。<br>I. 父子关系<br>II. 兄弟关系<br>III. u 的父节点与 v 的父节点是兄弟关系<br></p><p>A.  只有 II<br></p><p>B.  I 和 II<br></p><p>C.  I 和 III<br></p><p>D.  I、II 和 III<br></p></div>",
      "text": "34. (全国联考 2009 年)将森林转换为对应的二叉树，若在二叉树中，节点u是节点v的父节点的父节点，则在原来的森林中，u 和 v 可能具有的关系是(____ )。\nI. 父子关系\nII. 兄弟关系\nIII. u 的父节点与 v 的父节点是兄弟关系\nA.  只有 II\nB.  I 和 II\nC.  I 和 III\nD.  I、II 和 III",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>二叉树中u到v的两条边可以是左后右、右后右等。左后右表示先到u的第一个孩子，再到其下一兄弟，因此u与v是父子；右后右表示沿两个兄弟指针，因此u与v是兄弟。若u、v的父结点是兄弟，二者是同辈堂兄弟，不能由这两条孩子/兄弟边得到。故I、II可能，选 B。</p>",
      "explanationText": "二叉树中u到v的两条边可以是左后右、右后右等。左后右表示先到u的第一个孩子，再到其下一兄弟，因此u与v是父子；右后右表示沿两个兄弟指针，因此u与v是兄弟。若u、v的父结点是兄弟，二者是同辈堂兄弟，不能由这两条孩子/兄弟边得到。故I、II可能，选 B。",
      "explanationSource": "整理补充解析（作业逐题核对）",
      "chapter": 7,
      "tags": [
        "树与森林转换"
      ],
      "knowledgePoints": [
        "DS07-069"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 42,
          "sourceTitle": "KAOYAN_CH3T34",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=42&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0144",
      "sourceNumber": 144,
      "sourceId": "19768",
      "kind": "choice",
      "bodyHtml": "<div><p>35. (广东财经大学 2022 年)按照满二叉树的编号顺序对深度为 k 的完全二叉树编号，则编号最小的叶节点的编号是(<span class=\"blank\">____</span> )。<br></p><p>A.  <img src=\"assets/475369d0e48f1e7f.png\" alt=\"题目配图\" loading=\"lazy\"> - 1<br></p><p>B.  <img src=\"assets/475369d0e48f1e7f.png\" alt=\"题目配图\" loading=\"lazy\"><br></p><p>C.  <img src=\"assets/98b0c7e63c68c2f4.png\" alt=\"题目配图\" loading=\"lazy\"> + 1<br></p><p>D.  <img src=\"assets/e1a2b4b8da833f22.png\" alt=\"题目配图\" loading=\"lazy\"> - 1<br></p></div>",
      "text": "35. (广东财经大学 2022 年)按照满二叉树的编号顺序对深度为 k 的完全二叉树编号，则编号最小的叶节点的编号是(____ )。\nA.   - 1\nB.  \nC.   + 1\nD.   - 1",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>若完全二叉树有n个结点，编号最小的叶子实际为⌊n/2⌋+1。只给深度k不能确定这个具体编号。按原解析“在所有深度为k的完全二叉树中取最小可能编号”的意思，k≥2时n最少为2^(k−1)，得到2^(k−2)+1，对应 C。若末层全满，最小叶子编号是2^(k−1)，所以题干应补充“可能的最小值”。</p>",
      "explanationText": "若完全二叉树有n个结点，编号最小的叶子实际为⌊n/2⌋+1。只给深度k不能确定这个具体编号。按原解析“在所有深度为k的完全二叉树中取最小可能编号”的意思，k≥2时n最少为2^(k−1)，得到2^(k−2)+1，对应 C。若末层全满，最小叶子编号是2^(k−1)，所以题干应补充“可能的最小值”。",
      "explanationSource": "整理补充解析（作业逐题核对）",
      "chapter": 7,
      "tags": [
        "完全二叉树性质"
      ],
      "knowledgePoints": [
        "DS07-018"
      ],
      "reviewNote": "仅给深度不能确定具体树的最小叶子编号。原答案C应按k≥2时“所有可能树形中的最小可能编号”理解；具体树应使用⌊n/2⌋+1。",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 45,
          "sourceTitle": "KAOYAN_CH3T35",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=45&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0145",
      "sourceNumber": 145,
      "sourceId": "19767",
      "kind": "choice",
      "bodyHtml": "<div><p>36. (暨南大学 2022 年)在含有 N 个节点的线索二叉树中线索的数目为(<span class=\"blank\">____</span> )。<br></p><p>A.  2N<br></p><p>B.  N<br></p><p>C.  N - 1<br></p><p>D.  N + 1<br></p></div>",
      "text": "36. (暨南大学 2022 年)在含有 N 个节点的线索二叉树中线索的数目为(____ )。\nA.  2N\nB.  N\nC.  N - 1\nD.  N + 1",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>采用二叉链表存储含有N个节点的二叉树时，有 N+1个指针域必定为空，线索二叉树中，用这N+1个空指针域存放指向节点的直接前驱和直接后继的指针，这种指针称为线索，因此线索有N+1个。</p></span>",
      "explanationText": "采用二叉链表存储含有N个节点的二叉树时，有 N+1个指针域必定为空，线索二叉树中，用这N+1个空指针域存放指向节点的直接前驱和直接后继的指针，这种指针称为线索，因此线索有N+1个。",
      "explanationSource": "原题解析",
      "chapter": 7,
      "tags": [
        "线索二叉树"
      ],
      "knowledgePoints": [
        "DS07-057"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 44,
          "sourceTitle": "KAOYAN_CH3T36",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=44&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0146",
      "sourceNumber": 146,
      "sourceId": "19766",
      "kind": "choice",
      "bodyHtml": "<div><p>25.【浙江理工大学2019年】设计一个判别表达式中括号是否匹对的算法，采用(<span class=\"blank\">____</span> )数据结构最佳。<br></p><p>A.  顺序表<br></p><p>B.  链表<br></p><p>C.  队列<br></p><p>D.  栈<br></p></div>",
      "text": "25.【浙江理工大学2019年】设计一个判别表达式中括号是否匹对的算法，采用(____ )数据结构最佳。\nA.  顺序表\nB.  链表\nC.  队列\nD.  栈",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>表达式中左、右括号以成对形式出现，多层括号嵌套时，第一个左括号需要与最后一个对应右括号匹配，每次出现右括号则与距最最近的对应左括号进行匹配。这个匹配过程恰好与栈的先出后进特性相吻合。采用栈存储时，从左向右扫描表达式，若遇到左括号，则该左括号入栈；若遇到右括号，则与栈顶左括号进行比较，匹配时栈顶左括号出栈，不匹配或栈为空时匹配失败；若扫描结束，栈中还有未匹配的左括号，则匹配失败。</p></span>",
      "explanationText": "表达式中左、右括号以成对形式出现，多层括号嵌套时，第一个左括号需要与最后一个对应右括号匹配，每次出现右括号则与距最最近的对应左括号进行匹配。这个匹配过程恰好与栈的先出后进特性相吻合。采用栈存储时，从左向右扫描表达式，若遇到左括号，则该左括号入栈；若遇到右括号，则与栈顶左括号进行比较，匹配时栈顶左括号出栈，不匹配或栈为空时匹配失败；若扫描结束，栈中还有未匹配的左括号，则匹配失败。",
      "explanationSource": "原题解析",
      "chapter": 3,
      "tags": [
        "括号匹配"
      ],
      "knowledgePoints": [
        "DS03-007"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0147",
      "sourceNumber": 147,
      "sourceId": "19765",
      "kind": "choice",
      "bodyHtml": "<div><p>26. 【烟台大学2019年】设有数组 A[i,j]，数组的每个元素长度为3字节，i 的值为1到8，j 的值为1到10，数组从内存首地址 adr 开始顺序存放，当用以列为主存放时，元素 A[5,8] 的存储首地址为(<span class=\"blank\">____</span> )。<br></p><p>A.   adr+141<br></p><p>B.  adr+180<br></p><p>C.  adr+222<br></p><p>D.  adr+225<br></p></div>",
      "text": "26. 【烟台大学2019年】设有数组 A[i,j]，数组的每个元素长度为3字节，i 的值为1到8，j 的值为1到10，数组从内存首地址 adr 开始顺序存放，当用以列为主存放时，元素 A[5,8] 的存储首地址为(____ )。\nA.   adr+141\nB.  adr+180\nC.  adr+222\nD.  adr+225",
      "answers": [
        "B"
      ],
      "explanationHtml": "<span><p>设数组有?n个行向量和?n?个列向量，l为数组中每个元素的长度，则本题中?m=8,n=10,l=3。当用以列为主存放时，数组A[m,n]中的任一元素A[i,j]?的存储地址?LOC(A[i,j])=LOC(A[1,1])+[(j-1)×m+(i-1)]×l。元素A[5,8]的存储地址LOC(A[5,8])=adr+[(8-1)×8+(5-1)]×3=adr+180。</p></span>",
      "explanationText": "设数组有?n个行向量和?n?个列向量，l为数组中每个元素的长度，则本题中?m=8,n=10,l=3。当用以列为主存放时，数组A[m,n]中的任一元素A[i,j]?的存储地址?LOC(A[i,j])=LOC(A[1,1])+[(j-1)×m+(i-1)]×l。元素A[5,8]的存储地址LOC(A[5,8])=adr+[(8-1)×8+(5-1)]×3=adr+180。",
      "explanationSource": "原题解析",
      "chapter": 5,
      "tags": [
        "列优先地址计算"
      ],
      "knowledgePoints": [
        "DS05-005"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0148",
      "sourceNumber": 148,
      "sourceId": "19764",
      "kind": "choice",
      "bodyHtml": "<div><p>27. 【中国计量大学2019年】在软件的操作过程中，一般都有撤销或返回的操作，如果要实现该功能，必须保存历史操作的信息，应该用什么数据结构来保存这些历史操作信息？(<span class=\"blank\">____</span> )<br></p><p>A.  队列<br></p><p>B.  查找二叉树<br></p><p>C.  有向图<br></p><p>D.  栈<br></p></div>",
      "text": "27. 【中国计量大学2019年】在软件的操作过程中，一般都有撤销或返回的操作，如果要实现该功能，必须保存历史操作的信息，应该用什么数据结构来保存这些历史操作信息？(____ )\nA.  队列\nB.  查找二叉树\nC.  有向图\nD.  栈",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>撤销或返回都是先撤销或返回最近的历史操作，再逐次撤销或返回较久远的历史操作，即越早撤销或返回的历史操作信息越晚被调用，栈的先进后出特点满足这一需求，因此应该用栈来保存这些历史操作信息。</p></span>",
      "explanationText": "撤销或返回都是先撤销或返回最近的历史操作，再逐次撤销或返回较久远的历史操作，即越早撤销或返回的历史操作信息越晚被调用，栈的先进后出特点满足这一需求，因此应该用栈来保存这些历史操作信息。",
      "explanationSource": "原题解析",
      "chapter": 3,
      "tags": [
        "栈与队列"
      ],
      "knowledgePoints": [
        "DS03-001"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 49,
          "sourceTitle": "KAOYAN_CH2T27",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=49&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0149",
      "sourceNumber": 149,
      "sourceId": "19763",
      "kind": "choice",
      "bodyHtml": "<div><p>28. 【青岛科技大学2017年】链栈和顺序栈相比，一个比较明显的优势是(<span class=\"blank\">____</span> )。<br></p><p>A.  插入操作更加方便<br></p><p>B.  删除操作更加方便<br></p><p>C.  不会出现栈空的情况<br></p><p>D.  通常不会出现栈满的情况<br></p></div>",
      "text": "28. 【青岛科技大学2017年】链栈和顺序栈相比，一个比较明显的优势是(____ )。\nA.  插入操作更加方便\nB.  删除操作更加方便\nC.  不会出现栈空的情况\nD.  通常不会出现栈满的情况",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>栈是只允许在表的一端进行插入和删除操作的线性表。允许插入和删除的一端称为栈顶。因此，无论是顺序栈，还是链表，插入和删除操作都是在栈顶进行，顺序栈不需要移动其他元素。顺序栈和链表都会出现栈空的情况。顺序栈需要事先申请一片连续的存储空间，会出现栈满的情况；链表是动态分配存储空间的，只要还有剩余的存储空间可分配，就不会出现栈满的情况。</p></span>",
      "explanationText": "栈是只允许在表的一端进行插入和删除操作的线性表。允许插入和删除的一端称为栈顶。因此，无论是顺序栈，还是链表，插入和删除操作都是在栈顶进行，顺序栈不需要移动其他元素。顺序栈和链表都会出现栈空的情况。顺序栈需要事先申请一片连续的存储空间，会出现栈满的情况；链表是动态分配存储空间的，只要还有剩余的存储空间可分配，就不会出现栈满的情况。",
      "explanationSource": "原题解析",
      "chapter": 3,
      "tags": [
        "链栈结构"
      ],
      "knowledgePoints": [
        "DS03-014"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0150",
      "sourceNumber": 150,
      "sourceId": "19762",
      "kind": "choice",
      "bodyHtml": "<div><p>29. 【中国科学院大学2015年】若一个栈以向量 V[1 ... n] 存储，初始栈顶指针 top 为n+1，则下面 x 入栈的正确操作是(<span class=\"blank\">____</span> )。<br></p><p>A.  top = top + 1; V[top] = x;<br></p><p>B.  V[top]=x;top=top+1;<br></p><p>C.  top=top-1;V[top]=x;<br></p><p>D.  V[top]=x;top=top-1;<br></p></div>",
      "text": "29. 【中国科学院大学2015年】若一个栈以向量 V[1 ... n] 存储，初始栈顶指针 top 为n+1，则下面 x 入栈的正确操作是(____ )。\nA.  top = top + 1; V[top] = x;\nB.  V[top]=x;top=top+1;\nC.  top=top-1;V[top]=x;\nD.  V[top]=x;top=top-1;",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span><p>初始时为空栈，栈顶指针 top 为 n+1，说明该向量将栈底放在了下标大的一端，是向下存储的，因此在进行入栈操作时，先移动栈顶指针，top 指针应该进行减1操作，再存入元素 x0。</p></span>",
      "explanationText": "初始时为空栈，栈顶指针 top 为 n+1，说明该向量将栈底放在了下标大的一端，是向下存储的，因此在进行入栈操作时，先移动栈顶指针，top 指针应该进行减1操作，再存入元素 x0。",
      "explanationSource": "原题解析",
      "chapter": 3,
      "tags": [
        "出入栈序列"
      ],
      "knowledgePoints": [
        "DS03-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0151",
      "sourceNumber": 151,
      "sourceId": "19761",
      "kind": "choice",
      "bodyHtml": "<div><p>30. 【桂林电子科技大学2015年】若出栈的顺序是  a, b, c, d, e ，则入栈的顺序不可能是(<span class=\"blank\">____</span> )。<br></p><p>A.  a, b, c, d, e<br></p><p>B.  e, d, c, b, a<br></p><p>C.  d, e, c, b, a<br></p><p>D.  a, e, d, c, b<br></p></div>",
      "text": "30. 【桂林电子科技大学2015年】若出栈的顺序是  a, b, c, d, e ，则入栈的顺序不可能是(____ )。\nA.  a, b, c, d, e\nB.  e, d, c, b, a\nC.  d, e, c, b, a\nD.  a, e, d, c, b",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span><p>选项A，每个元素入栈后立即出栈，则出栈顺序是 a, b, c, d，与题意相符。选项B，元素全部入栈，再依次出栈，则出栈顺序是 a, b, c, d，与题意相符。选项C，最后一个人栈的元素是 a，而第一个出栈的元素也是 a，说明元素是全部入栈后再依次出栈的，则出栈顺序是 a, b, c, d，与题意不符。选项D，元素a入栈后立即出栈，其余4个元素是全部入栈后再依次出栈的，则出栈顺序是 a, b, c, d，与题意相符。</p></span>",
      "explanationText": "选项A，每个元素入栈后立即出栈，则出栈顺序是 a, b, c, d，与题意相符。选项B，元素全部入栈，再依次出栈，则出栈顺序是 a, b, c, d，与题意相符。选项C，最后一个人栈的元素是 a，而第一个出栈的元素也是 a，说明元素是全部入栈后再依次出栈的，则出栈顺序是 a, b, c, d，与题意不符。选项D，元素a入栈后立即出栈，其余4个元素是全部入栈后再依次出栈的，则出栈顺序是 a, b, c, d，与题意相符。",
      "explanationSource": "原题解析",
      "chapter": 3,
      "tags": [
        "出入栈序列"
      ],
      "knowledgePoints": [
        "DS03-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0152",
      "sourceNumber": 152,
      "sourceId": "19760",
      "kind": "choice",
      "bodyHtml": "<div><p>31. 【桂林电子科技大学2015年】常用于函数调用的数据结构是(<span class=\"blank\">____</span> )。<br></p><p>A.  栈<br></p><p>B.  队列<br></p><p>C.  链表<br></p><p>D.  数组<br></p></div>",
      "text": "31. 【桂林电子科技大学2015年】常用于函数调用的数据结构是(____ )。\nA.  栈\nB.  队列\nC.  链表\nD.  数组",
      "answers": [
        "A"
      ],
      "explanationHtml": "<span><p>栈是一种特殊的线性表，它只允许在一端进行插入和删除操作，因此具有先进后的特点。函数调用是一个递归过程，后调用的先返回，先调用的后返回，因此可以使用栈来实现。</p></span>",
      "explanationText": "栈是一种特殊的线性表，它只允许在一端进行插入和删除操作，因此具有先进后的特点。函数调用是一个递归过程，后调用的先返回，先调用的后返回，因此可以使用栈来实现。",
      "explanationSource": "原题解析",
      "chapter": 3,
      "tags": [
        "栈与队列"
      ],
      "knowledgePoints": [
        "DS03-001"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0153",
      "sourceNumber": 153,
      "sourceId": "19759",
      "kind": "choice",
      "bodyHtml": "<div><p>32. 【暨南大学2022年】若有一个栈的输入序列是  1, 2, 3, ..., n ，输出序列的第一个元素是 n ，则第 i 个输出元素是(<span class=\"blank\">____</span> )。<br></p><p>A.   n-i<br></p><p>B.   n-i-1<br></p><p>C.   n-i+1<br></p><p>D.  不确定<br></p></div>",
      "text": "32. 【暨南大学2022年】若有一个栈的输入序列是  1, 2, 3, ..., n ，输出序列的第一个元素是 n ，则第 i 个输出元素是(____ )。\nA.   n-i\nB.   n-i-1\nC.   n-i+1\nD.  不确定",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span><p>栈具有先进后的特点。由输出序列的第一个元素是 n 可知，该栈是所有元素都入栈之后才开始出栈的，因此输出序列与输入序列完全相反，即输出序列为 n, n-1, ..., 3, 2, 1。分析输出序列可知，输出第 i 个元素是 n-i+1。</p></span>",
      "explanationText": "栈具有先进后的特点。由输出序列的第一个元素是 n 可知，该栈是所有元素都入栈之后才开始出栈的，因此输出序列与输入序列完全相反，即输出序列为 n, n-1, ..., 3, 2, 1。分析输出序列可知，输出第 i 个元素是 n-i+1。",
      "explanationSource": "原题解析",
      "chapter": 3,
      "tags": [
        "出入栈序列"
      ],
      "knowledgePoints": [
        "DS03-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0154",
      "sourceNumber": 154,
      "sourceId": "19753",
      "kind": "choice",
      "bodyHtml": "<div>10. [全国联考 2019 年]若将一棵树 T 转化为对应的二叉树 BT，则下列对 BT 的遍历中，其遍历序列与 T 的后根遍历序列相同的是(<span class=\"blank\">____</span> )。<br><p>A.  先序遍历<br></p><p>B.  中序遍历<br></p><p>C.  后序遍历<br></p><p>D.  按层遍历<br></p></div>",
      "text": "10. [全国联考 2019 年]若将一棵树 T 转化为对应的二叉树 BT，则下列对 BT 的遍历中，其遍历序列与 T 的后根遍历序列相同的是(____ )。\nA.  先序遍历\nB.  中序遍历\nC.  后序遍历\nD.  按层遍历",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>长子兄弟转换把孩子变为左链、兄弟变为右链。二叉树中序先遍历孩子对应结构再访问根，恰对应原树后根遍历。</p>",
      "explanationText": "长子兄弟转换把孩子变为左链、兄弟变为右链。二叉树中序先遍历孩子对应结构再访问根，恰对应原树后根遍历。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "树与森林转换"
      ],
      "knowledgePoints": [
        "DS07-069"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 37,
          "sourceTitle": "KAOYAN_CH3T10",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=37&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0155",
      "sourceNumber": 155,
      "sourceId": "19752",
      "kind": "choice",
      "bodyHtml": "<div>11. 对 n 个互不相同的符号进行哈夫曼编码。若生成的哈夫曼树共有 115 个节点，则 n 的值是(<span class=\"blank\">____</span> )。<br><p>A.  56<br></p><p>B.  57<br></p><p>C.  58<br></p><p>D.  60<br></p></div>",
      "text": "11. 对 n 个互不相同的符号进行哈夫曼编码。若生成的哈夫曼树共有 115 个节点，则 n 的值是(____ )。\nA.  56\nB.  57\nC.  58\nD.  60",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>二叉哈夫曼树总结点数为2n−1，故2n−1=115，得到n=58。</p>",
      "explanationText": "二叉哈夫曼树总结点数为2n−1，故2n−1=115，得到n=58。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "哈夫曼树与编码"
      ],
      "knowledgePoints": [
        "DS07-062"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 51,
          "sourceTitle": "KAOYAN_CH3T11",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=51&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0156",
      "sourceNumber": 156,
      "sourceId": "19751",
      "kind": "choice",
      "bodyHtml": "<div>12. 设一棵非空完全二叉树 T 的所有叶节点均位于同一层，且每个非叶节点都有 2 个子节点。若 T 有 k 个叶节点，则 T 的节点总数是(<span class=\"blank\">____</span> )。<br><p>A.  2k-1<br></p><p>B.  2k<br></p><p>C.  k^2<br></p><p>D.  2^k-1<br></p></div>",
      "text": "12. 设一棵非空完全二叉树 T 的所有叶节点均位于同一层，且每个非叶节点都有 2 个子节点。若 T 有 k 个叶节点，则 T 的节点总数是(____ )。\nA.  2k-1\nB.  2k\nC.  k^2\nD.  2^k-1",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>每个非叶结点有两个孩子，n₀=n₂+1，故总数k+(k−1)=2k−1。</p>",
      "explanationText": "每个非叶结点有两个孩子，n₀=n₂+1，故总数k+(k−1)=2k−1。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "完全二叉树性质"
      ],
      "knowledgePoints": [
        "DS07-018"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 52,
          "sourceTitle": "KAOYAN_CH3T12",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=52&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0157",
      "sourceNumber": 157,
      "sourceId": "19750",
      "kind": "choice",
      "bodyHtml": "<div>13. 已知字符集 {a, b, c, d, e, f}，若各字符串出现的次数分别为 6, 3, 8, 2, 10, 4，则对应字符串中的各字符串的哈夫曼编码可能是(<span class=\"blank\">____</span> )。<br><p>A.  00, 1011, 01, 1010, 11, 100<br></p><p>B.  00, 100, 110, 000, 0010, 01<br></p><p>C.  10, 1011, 11, 0011, 00, 010<br></p><p>D.  0011, 10, 11, 0010, 01, 000<br></p></div>",
      "text": "13. 已知字符集 {a, b, c, d, e, f}，若各字符串出现的次数分别为 6, 3, 8, 2, 10, 4，则对应字符串中的各字符串的哈夫曼编码可能是(____ )。\nA.  00, 1011, 01, 1010, 11, 100\nB.  00, 100, 110, 000, 0010, 01\nC.  10, 1011, 11, 0011, 00, 010\nD.  0011, 10, 11, 0010, 01, 000",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>依次合并最小权：2+3=5，4+5=9，6+8=14，9+10=19，14+19=33。A对应此树的一种左右编码安排，且无任何码字是另一项的前缀。</p>",
      "explanationText": "依次合并最小权：2+3=5，4+5=9，6+8=14，9+10=19，14+19=33。A对应此树的一种左右编码安排，且无任何码字是另一项的前缀。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "哈夫曼树与编码"
      ],
      "knowledgePoints": [
        "DS07-062"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 63,
          "sourceTitle": "KAOYAN_CH3T13",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=63&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0158",
      "sourceNumber": 158,
      "sourceId": "19749",
      "kind": "choice",
      "bodyHtml": "<div>14. 要使一棵非空二叉树的先序序列与中序序列相同，其所有非叶节点须满足的条件是(<span class=\"blank\">____</span> )。<br><p>A.  只有左子树<br></p><p>B.  只有右子树<br></p><p>C.  节点的度均为1<br></p><p>D.  节点的度均为2<br></p></div>",
      "text": "14. 要使一棵非空二叉树的先序序列与中序序列相同，其所有非叶节点须满足的条件是(____ )。\nA.  只有左子树\nB.  只有右子树\nC.  节点的度均为1\nD.  节点的度均为2",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>先序先访问根，中序在左子树之后才访问根。要两序列相同，每个结点都不能有左孩子，只能沿右孩子形成链。</p>",
      "explanationText": "先序先访问根，中序在左子树之后才访问根。要两序列相同，每个结点都不能有左孩子，只能沿右孩子形成链。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "遍历与树形重建"
      ],
      "knowledgePoints": [
        "DS07-051"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 55,
          "sourceTitle": "KAOYAN_CH3T14",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=55&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0159",
      "sourceNumber": 159,
      "sourceId": "19748",
      "kind": "choice",
      "bodyHtml": "<div><p>15. 已知一棵二叉树的树形如下图所示，其后序序列为 e,a,c,b,d,g,f，树中与节点 a 同层的节点是(<span class=\"blank\">____</span> )。<br></p><p><img src=\"assets/30dcf47f3d36587b.png\" alt=\"image.png\" loading=\"lazy\"></p><p>A.  c<br></p><p>B.  d<br></p><p>C.  f<br></p><p>D.  g<br></p></div>",
      "text": "15. 已知一棵二叉树的树形如下图所示，其后序序列为 e,a,c,b,d,g,f，树中与节点 a 同层的节点是(____ )。\nA.  c\nB.  d\nC.  f\nD.  g",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>按树形后序标号：左侧从叶到上为e,a,c，右侧从叶到上为b,d,g，根为f。a和d都位于第3层。</p>",
      "explanationText": "按树形后序标号：左侧从叶到上为e,a,c，右侧从叶到上为b,d,g，根为f。a和d都位于第3层。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "遍历与树形重建"
      ],
      "knowledgePoints": [
        "DS07-051"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 56,
          "sourceTitle": "KAOYAN_CH3T15",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=56&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0160",
      "sourceNumber": 160,
      "sourceId": "19747",
      "kind": "choice",
      "bodyHtml": "<div>16. 已知字符串 {a,b,c,d,e,f,g,h}，若各字符的哈夫曼编码依次是 0100,10,0000,0101,001,011,11,0001，则编码序列 01000110010011110101 的译码结果是(<span class=\"blank\">____</span> )。<br><p>A.  a,c,g,a,b,f,h<br></p><p>B.  a,d,b,a,g,b,b<br></p><p>C.  a,f,b,e,a,g,d<br></p><p>D.  a,f,e,e,f,g,d<br></p></div>",
      "text": "16. 已知字符串 {a,b,c,d,e,f,g,h}，若各字符的哈夫曼编码依次是 0100,10,0000,0101,001,011,11,0001，则编码序列 01000110010011110101 的译码结果是(____ )。\nA.  a,c,g,a,b,f,h\nB.  a,d,b,a,g,b,b\nC.  a,f,b,e,a,g,d\nD.  a,f,e,e,f,g,d",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>利用前缀编码从左到右匹配到一个完整码字就截断：0100|011|001|001|011|11|0101，对应a,f,e,e,f,g,d。</p>",
      "explanationText": "利用前缀编码从左到右匹配到一个完整码字就截断：0100|011|001|001|011|11|0101，对应a,f,e,e,f,g,d。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "哈夫曼树与编码"
      ],
      "knowledgePoints": [
        "DS07-062"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 60,
          "sourceTitle": "KAOYAN_CH3T16",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=60&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0161",
      "sourceNumber": 161,
      "sourceId": "19746",
      "kind": "choice",
      "bodyHtml": "<div>17. 若森林 F 有15条边、25个节点，则 F 包含树的个数是(<span class=\"blank\">____</span> )。<br><p>A.  8<br></p><p>B.  9<br></p><p>C.  10<br></p><p>D.  11<br></p></div>",
      "text": "17. 若森林 F 有15条边、25个节点，则 F 包含树的个数是(____ )。\nA.  8\nB.  9\nC.  10\nD.  11",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>每棵树有“结点数−1”条边，森林树数=总结点数−总边数=25−15=10。</p>",
      "explanationText": "每棵树有“结点数−1”条边，森林树数=总结点数−总边数=25−15=10。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "树与森林转换"
      ],
      "knowledgePoints": [
        "DS07-069"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 58,
          "sourceTitle": "KAOYAN_CH3T17",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=58&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0162",
      "sourceNumber": 162,
      "sourceId": "19745",
      "kind": "choice",
      "bodyHtml": "<div>18. 先序序列为 a,b,c,d 的不同二叉树的个数是(<span class=\"blank\">____</span> )。<br><p>A.  13<br></p><p>B.  14<br></p><p>C.  15<br></p><p>D.  16<br></p></div>",
      "text": "18. 先序序列为 a,b,c,d 的不同二叉树的个数是(____ )。\nA.  13\nB.  14\nC.  15\nD.  16",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>固定先序标号后，问题等价于4个结点的二叉树形状数，为Catalan数C₄=14；仅先序不能唯一确定树形。</p>",
      "explanationText": "固定先序标号后，问题等价于4个结点的二叉树形状数，为Catalan数C₄=14；仅先序不能唯一确定树形。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "遍历与树形重建"
      ],
      "knowledgePoints": [
        "DS07-051"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 61,
          "sourceTitle": "KAOYAN_CH3T18",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=61&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0163",
      "sourceNumber": 163,
      "sourceId": "19744",
      "kind": "choice",
      "bodyHtml": "<div>9. [全国联考2018年] 设有一个 12x12 的对称矩阵 M，将其上三角部分的元素 m[i][j] (1 ≤ i ≤ j ≤ 12) 按行优先存入 C 语言的一维数组 N 中，元素 m[6][6] 在 N 中的下标是(<span class=\"blank\">____</span> )。<br><p>A.  50<br></p><p>B.  51<br></p><p>C.  55<br></p><p>D.  66<br></p></div>",
      "text": "9. [全国联考2018年] 设有一个 12x12 的对称矩阵 M，将其上三角部分的元素 m[i][j] (1 ≤ i ≤ j ≤ 12) 按行优先存入 C 语言的一维数组 N 中，元素 m[6][6] 在 N 中的下标是(____ )。\nA.  50\nB.  51\nC.  55\nD.  66",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>上三角按行存储，前5行分别有12、11、10、9、8个元素，共50个。m[6][6]是第6行首项，0基下标为50。</p>",
      "explanationText": "上三角按行存储，前5行分别有12、11、10、9、8个元素，共50个。m[6][6]是第6行首项，0基下标为50。",
      "explanationSource": "整理补充解析",
      "chapter": 5,
      "tags": [
        "对称矩阵压缩"
      ],
      "knowledgePoints": [
        "DS05-010"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0164",
      "sourceNumber": 164,
      "sourceId": "19743",
      "kind": "choice",
      "bodyHtml": "<div>10. [全国联考2017年] 下列关于栈的叙述中，错误的是(<span class=\"blank\">____</span> )。<br>I. 采用非递归方式重写递归程序时必须使用栈<br>II. 函数调用时，系统要用栈保存必要的信息<br>III. 只要确定了入栈次序，即可确定出栈次序<br>IV. 栈是一种受限的线性表，允许在其两端进行操作<br><p>A.  仅Ⅰ<br></p><p>B.  仅Ⅰ、Ⅱ、Ⅲ<br></p><p>C.  仅Ⅰ、Ⅲ、Ⅳ<br></p><p>D.  仅Ⅱ、Ⅲ、Ⅳ<br></p></div>",
      "text": "10. [全国联考2017年] 下列关于栈的叙述中，错误的是(____ )。\nI. 采用非递归方式重写递归程序时必须使用栈\nII. 函数调用时，系统要用栈保存必要的信息\nIII. 只要确定了入栈次序，即可确定出栈次序\nIV. 栈是一种受限的线性表，允许在其两端进行操作\nA.  仅Ⅰ\nB.  仅Ⅰ、Ⅱ、Ⅲ\nC.  仅Ⅰ、Ⅲ、Ⅳ\nD.  仅Ⅱ、Ⅲ、Ⅳ",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>Ⅰ错误：尾递归等可直接改循环，不总需要显式栈。Ⅱ成立。Ⅲ错误：入栈出栈可交错。Ⅳ错误：栈只在同一端操作，故错的是Ⅰ、Ⅲ、Ⅳ。</p>",
      "explanationText": "Ⅰ错误：尾递归等可直接改循环，不总需要显式栈。Ⅱ成立。Ⅲ错误：入栈出栈可交错。Ⅳ错误：栈只在同一端操作，故错的是Ⅰ、Ⅲ、Ⅳ。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "受限双端队列"
      ],
      "knowledgePoints": [
        "DS03-039"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0165",
      "sourceNumber": 165,
      "sourceId": "19742",
      "kind": "choice",
      "bodyHtml": "<div>11. [全国联考2015年] 已知程序如下：<br>int S(int n) {<br>return (n&lt;=0)? 0: S(n-1)+n;<br>}<br>void main() {<br>cout&lt;&lt;S(1);<br>}<br>程序运行时使用栈来保存调用过程的信息，自栈底到栈顶保存的信息依次对应的是(<span class=\"blank\">____</span> )。<br><p>A.  main()→S(1)→S(0)<br></p><p>B.  S(0)→S(1)→main()<br></p><p>C.  main()→S(0)→S(1)<br></p><p>D.  S(1)→S(0)→main()<br></p></div>",
      "text": "11. [全国联考2015年] 已知程序如下：\nint S(int n) {\nreturn (n<=0)? 0: S(n-1)+n;\n}\nvoid main() {\ncout<<S(1);\n}\n程序运行时使用栈来保存调用过程的信息，自栈底到栈顶保存的信息依次对应的是(____ )。\nA.  main()→S(1)→S(0)\nB.  S(0)→S(1)→main()\nC.  main()→S(0)→S(1)\nD.  S(1)→S(0)→main()",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>调用尚未返回时，main先入栈，随后S(1)、S(0)依次压入。栈底到栈顶为main→S(1)→S(0)，返回时次序相反。</p>",
      "explanationText": "调用尚未返回时，main先入栈，随后S(1)、S(0)依次压入。栈底到栈顶为main→S(1)→S(0)，返回时次序相反。",
      "explanationSource": "整理补充解析",
      "chapter": 6,
      "tags": [
        "递归调用与工作栈"
      ],
      "knowledgePoints": [
        "DS06-009"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0166",
      "sourceNumber": 166,
      "sourceId": "19741",
      "kind": "choice",
      "bodyHtml": "<div>12. [全国联考2014年] 假设栈初始为空，将中级表达式 a/b+(c*d-e*f)/g 转换为等价的后缀表达式的过程中，当扫描到 f 时，栈中的元素依次是(<span class=\"blank\">____</span> )。<br><p>A.  + ( * -</p><p>B.  + ( - *</p><p>C.  / + ( * - *</p><p>D.  / + - *<br></p></div>",
      "text": "12. [全国联考2014年] 假设栈初始为空，将中级表达式 a/b+(c*d-e*f)/g 转换为等价的后缀表达式的过程中，当扫描到 f 时，栈中的元素依次是(____ )。\nA.  + ( * -\nB.  + ( - *\nC.  / + ( * - *\nD.  / + - *",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>扫描到f时，a/b对应的/以及c*d对应的*已弹出；当前尚未处理的运算符从栈底到栈顶是+、(、−、*。不要把操作数也放进运算符栈。</p>",
      "explanationText": "扫描到f时，a/b对应的/以及c*d对应的*已弹出；当前尚未处理的运算符从栈底到栈顶是+、(、−、*。不要把操作数也放进运算符栈。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "表达式与运算符栈"
      ],
      "knowledgePoints": [
        "DS03-018"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0167",
      "sourceNumber": 167,
      "sourceId": "19740",
      "kind": "choice",
      "bodyHtml": "<div>13. [全国联考2013年] 一个栈的入栈序列为 1,2,3,...,n，其出栈序列是 p_1,p_2,p_3,...,p_n。若 p_2=3，则 p_3 可能取值的个数是(<span class=\"blank\">____</span> )。<br><p>A.  n-3<br></p><p>B.  n-2<br></p><p>C.  n-1<br></p><p>D.  无法确定<br></p></div>",
      "text": "13. [全国联考2013年] 一个栈的入栈序列为 1,2,3,...,n，其出栈序列是 p_1,p_2,p_3,...,p_n。若 p_2=3，则 p_3 可能取值的个数是(____ )。\nA.  n-3\nB.  n-2\nC.  n-1\nD.  无法确定",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>若第二个出栈的是3，第三个可以是除3以外的任一元素。要第三个为1可先出2；要第三个为2可先出1；要第三个为k&gt;3可先出1、再出3后压到k。共n−1种。</p>",
      "explanationText": "若第二个出栈的是3，第三个可以是除3以外的任一元素。要第三个为1可先出2；要第三个为2可先出1；要第三个为k>3可先出1、再出3后压到k。共n−1种。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "出入栈序列"
      ],
      "knowledgePoints": [
        "DS03-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0168",
      "sourceNumber": 168,
      "sourceId": "19739",
      "kind": "choice",
      "bodyHtml": "<div>14. [全国联考2012年] 已知操作符包括 &quot;+&quot;、&quot;-&quot;、&quot;*&quot;、&quot;/&quot;、&quot;(&quot; 和 &quot;)&quot;。将中级表达式 a+b-a*（(c+d)/e-f)+g 转换为等价的后缀表达式 ab+acd+e/f-*-g+时，用栈来存放暂时还不能确定运算次序的操作符。若栈初始为空，则转换过程中同时保存在栈中的操作符的最大个数是(<span class=\"blank\">____</span> )。<br><p>A.  5<br></p><p>B.  7<br></p><p>C.  8<br></p><p>D.  11<br></p></div>",
      "text": "14. [全国联考2012年] 已知操作符包括 \"+\"、\"-\"、\"*\"、\"/\"、\"(\" 和 \")\"。将中级表达式 a+b-a*（(c+d)/e-f)+g 转换为等价的后缀表达式 ab+acd+e/f-*-g+时，用栈来存放暂时还不能确定运算次序的操作符。若栈初始为空，则转换过程中同时保存在栈中的操作符的最大个数是(____ )。\nA.  5\nB.  7\nC.  8\nD.  11",
      "answers": [
        "A"
      ],
      "explanationHtml": "<span>在转换过程中，栈中同时保存的操作符的最大个数为5。\n\n</span>",
      "explanationText": "在转换过程中，栈中同时保存的操作符的最大个数为5。",
      "explanationSource": "原题解析",
      "chapter": 3,
      "tags": [
        "表达式与运算符栈"
      ],
      "knowledgePoints": [
        "DS03-018"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0169",
      "sourceNumber": 169,
      "sourceId": "19738",
      "kind": "choice",
      "bodyHtml": "<div>15. [全国联考] 元素 a,b,c,d,e 依次进入初始为空的栈中，若元素进栈后可停留，可出栈，直到所有元素都出栈，则在所有可能的出栈序列中，以元素 d 开头的序列个数是(<span class=\"blank\">____</span> )。<br><p>A.  3<br></p><p>B.  4<br></p><p>C.  5<br></p><p>D.  6<br></p></div>",
      "text": "15. [全国联考] 元素 a,b,c,d,e 依次进入初始为空的栈中，若元素进栈后可停留，可出栈，直到所有元素都出栈，则在所有可能的出栈序列中，以元素 d 开头的序列个数是(____ )。\nA.  3\nB.  4\nC.  5\nD.  6",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>d先出意味着a,b,c已压栈。剩余的c,b,a必须按此相对次序弹出，新元素e可插在这3项之前、之间或之后，共4种。</p>",
      "explanationText": "d先出意味着a,b,c已压栈。剩余的c,b,a必须按此相对次序弹出，新元素e可插在这3项之前、之间或之后，共4种。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "出入栈序列"
      ],
      "knowledgePoints": [
        "DS03-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0170",
      "sourceNumber": 170,
      "sourceId": "19737",
      "kind": "choice",
      "bodyHtml": "<div>16. [全国联考2010年] 若元素 a,b,c,d,e,f 依次进栈，允许进栈、退栈操作交替进行，但不允许连续三次进行退栈操作，则不可能得到的出栈序列是(<span class=\"blank\">____</span> )。<br><p>A.  d,c,e,b,f,a<br></p><p>B.  c,b,d,a,e,f<br></p><p>C.  b,c,a,e,f,d<br></p><p>D.  a,f,e,d,c,b<br></p></div>",
      "text": "16. [全国联考2010年] 若元素 a,b,c,d,e,f 依次进栈，允许进栈、退栈操作交替进行，但不允许连续三次进行退栈操作，则不可能得到的出栈序列是(____ )。\nA.  d,c,e,b,f,a\nB.  c,b,d,a,e,f\nC.  b,c,a,e,f,d\nD.  a,f,e,d,c,b",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>D先输出a再输出f，意味着b,c,d,e,f都已入栈；f之后再连续输出e、d、c、b，没有新元素可压栈打断，必然违反不能连续3次出栈的限制。</p>",
      "explanationText": "D先输出a再输出f，意味着b,c,d,e,f都已入栈；f之后再连续输出e、d、c、b，没有新元素可压栈打断，必然违反不能连续3次出栈的限制。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "出入栈序列"
      ],
      "knowledgePoints": [
        "DS03-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0171",
      "sourceNumber": 171,
      "sourceId": "19733",
      "kind": "choice",
      "bodyHtml": "<div><p>19. 下列选项给出的是从根分别到达两个叶节点路径上的权值序列，能属于同一棵哈夫曼树的是()<br></p><p>A.  24,10,5 和 24,10,7<br></p><p>B.  24,10,5 和 24,12,7<br></p><p>C.  24,10,10 和 24,14,11<br></p><p>D.  24,10,5 和 24,14,6<br></p><p><br></p></div>",
      "text": "19. 下列选项给出的是从根分别到达两个叶节点路径上的权值序列，能属于同一棵哈夫曼树的是()\nA.  24,10,5 和 24,10,7\nB.  24,10,5 和 24,12,7\nC.  24,10,10 和 24,14,11\nD.  24,10,5 和 24,14,6",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>D可由叶权5、5、6、8构成：先合并5+5=10，再合并6+8=14，最后10+14=24，两条路径恰为24,10,5和24,14,6。</p>",
      "explanationText": "D可由叶权5、5、6、8构成：先合并5+5=10，再合并6+8=14，最后10+14=24，两条路径恰为24,10,5和24,14,6。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "哈夫曼树与编码"
      ],
      "knowledgePoints": [
        "DS07-062"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 62,
          "sourceTitle": "KAOYAN_CH3T19",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=62&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0172",
      "sourceNumber": 172,
      "sourceId": "19732",
      "kind": "choice",
      "bodyHtml": "<div><p>20. 若对如下图所示的二叉树进行中序线索化，则节点 x 的左、右线索指向的节点分别是()<br></p><p>A.  e, c<br></p><p>B.  e, a<br></p><p>C.  d, c<br></p><p>D.  b, a<br></p><p><img src=\"assets/071b2fb5f8a5aff6.png\" alt=\"blob.png\" loading=\"lazy\"></p></div>",
      "text": "20. 若对如下图所示的二叉树进行中序线索化，则节点 x 的左、右线索指向的节点分别是()\nA.  e, c\nB.  e, a\nC.  d, c\nD.  b, a",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>中序遍历为 d,e,b,x,a,c。叶结点 x 的左线索指向中序前驱 b，右线索指向中序后继 a，因此选 D。原归档答案标为 D，但原解析误写为 A；这里按配图纠正解析。</p>",
      "explanationText": "中序遍历为 d,e,b,x,a,c。叶结点 x 的左线索指向中序前驱 b，右线索指向中序后继 a，因此选 D。原归档答案标为 D，但原解析误写为 A；这里按配图纠正解析。",
      "explanationSource": "整理补充解析（作业逐题核对）",
      "chapter": 7,
      "tags": [
        "线索二叉树"
      ],
      "knowledgePoints": [
        "DS07-057"
      ],
      "reviewNote": "原归档的答案D与配图一致，但原解析末句误写“A选项正确”，已补充纠正解析，判题答案未改变。",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 8,
          "sourceTitle": "KAOYAN_CH3T20",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=8&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0173",
      "sourceNumber": 173,
      "sourceId": "19731",
      "kind": "choice",
      "bodyHtml": "<div><p>21. 将森林 F 转换为对应的二叉树 T，F 中叶节点的个数等于()。(全国联考 2014 年)<br></p><p>A.  T 中叶节点的个数<br></p><p>B.  T 中度为 1 的节点个数<br></p><p>C.  T 中左孩子指针为空的节点个数<br></p><p>D.  T 中右孩子指针为空的节点个数<br></p><p><br></p></div>",
      "text": "21. 将森林 F 转换为对应的二叉树 T，F 中叶节点的个数等于()。(全国联考 2014 年)\nA.  T 中叶节点的个数\nB.  T 中度为 1 的节点个数\nC.  T 中左孩子指针为空的节点个数\nD.  T 中右孩子指针为空的节点个数",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>采用左孩子、右兄弟转换：二叉树的左指针表示原森林中结点的第一个孩子。原森林叶子没有孩子，恰好对应转换后二叉树中左孩子指针为空的结点，选 C。</p>",
      "explanationText": "采用左孩子、右兄弟转换：二叉树的左指针表示原森林中结点的第一个孩子。原森林叶子没有孩子，恰好对应转换后二叉树中左孩子指针为空的结点，选 C。",
      "explanationSource": "整理补充解析（作业逐题核对）",
      "chapter": 7,
      "tags": [
        "树与森林转换"
      ],
      "knowledgePoints": [
        "DS07-069"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 36,
          "sourceTitle": "KAOYAN_CH3T21",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=36&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0174",
      "sourceNumber": 174,
      "sourceId": "19730",
      "kind": "choice",
      "bodyHtml": "<div><p>22. 5 个字符有如下 4 种编码方案，不是前缀编码的是()。(全国联考 2014 年)<br></p><p>A.  01,0000,0001,001,1<br></p><p>B.  011,000,001,010,1<br></p><p>C.  000,001,010,011,100<br></p><p>D.  0,100,110,1110,1100<br></p><p><br></p></div>",
      "text": "22. 5 个字符有如下 4 种编码方案，不是前缀编码的是()。(全国联考 2014 年)\nA.  01,0000,0001,001,1\nB.  011,000,001,010,1\nC.  000,001,010,011,100\nD.  0,100,110,1110,1100",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>前缀编码要求任何一个编码都不是另一个编码的前缀。</p></span>",
      "explanationText": "前缀编码要求任何一个编码都不是另一个编码的前缀。",
      "explanationSource": "原题解析",
      "chapter": 7,
      "tags": [
        "哈夫曼树与编码"
      ],
      "knowledgePoints": [
        "DS07-062"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0175",
      "sourceNumber": 175,
      "sourceId": "19729",
      "kind": "choice",
      "bodyHtml": "<div><p>23. 已知二叉树 T 中 6 个叶节点的权分别是 2,3,4,5,6,7，T 的带权（外部）路径长度最小是()（本题求构建出来的哈夫曼三叉树）<br></p><p>A.  27<br></p><p>B.  46<br></p><p>C.  54<br></p><p>D.  56<br></p><p><br></p></div>",
      "text": "23. 已知二叉树 T 中 6 个叶节点的权分别是 2,3,4,5,6,7，T 的带权（外部）路径长度最小是()（本题求构建出来的哈夫曼三叉树）\nA.  27\nB.  46\nC.  54\nD.  56",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>按括注要求构造三叉哈夫曼树。三叉树叶子总数须为奇数，先补一个权0的虚叶，再依次合并0+2+3=5，4+5+5=14，6+7+14=27。最小WPL为5+14+27=46，选 B。若按正文的二叉树理解，合并权为5、9、11、16、27，WPL为68，选项中没有。</p>",
      "explanationText": "按括注要求构造三叉哈夫曼树。三叉树叶子总数须为奇数，先补一个权0的虚叶，再依次合并0+2+3=5，4+5+5=14，6+7+14=27。最小WPL为5+14+27=46，选 B。若按正文的二叉树理解，合并权为5、9、11、16、27，WPL为68，选项中没有。",
      "explanationSource": "整理补充解析（作业逐题核对）",
      "chapter": 7,
      "tags": [
        "哈夫曼树与编码"
      ],
      "knowledgePoints": [
        "DS07-062",
        "DS10-061"
      ],
      "reviewNote": "题干同时写“二叉树”和括注“哈夫曼三叉树”。原答案46对应三叉构造；二叉构造的最小WPL为68。",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 48,
          "sourceTitle": "KAOYAN_CH3T23",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=48&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0176",
      "sourceNumber": 176,
      "sourceId": "19728",
      "kind": "choice",
      "bodyHtml": "<div><p>24. 若 X 是后序线索二叉树中的叶节点，且 X 存在左兄弟节点 Y，则 X 的右线索指向的是()。<br></p><p>A.  X 的父节点<br></p><p>B.  以 Y 为根的子树的最左下节点<br></p><p>C.  X 的左兄弟节点 Y<br></p><p>D.  以 Y 为根的子树的最右下节点<br></p><p><br></p></div>",
      "text": "24. 若 X 是后序线索二叉树中的叶节点，且 X 存在左兄弟节点 Y，则 X 的右线索指向的是()。\nA.  X 的父节点\nB.  以 Y 为根的子树的最左下节点\nC.  X 的左兄弟节点 Y\nD.  以 Y 为根的子树的最右下节点",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>X有左兄弟Y，说明X是双亲的右孩子。后序先访问Y子树，再访问X子树，最后访问双亲；X自身又是叶子，所以访问X之后立即访问其双亲。右线索指向后序后继，即X的父结点，选 A。</p>",
      "explanationText": "X有左兄弟Y，说明X是双亲的右孩子。后序先访问Y子树，再访问X子树，最后访问双亲；X自身又是叶子，所以访问X之后立即访问其双亲。右线索指向后序后继，即X的父结点，选 A。",
      "explanationSource": "整理补充解析（作业逐题核对）",
      "chapter": 7,
      "tags": [
        "线索二叉树"
      ],
      "knowledgePoints": [
        "DS07-057"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 38,
          "sourceTitle": "KAOYAN_CH3T24",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=38&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0177",
      "sourceNumber": 177,
      "sourceId": "19727",
      "kind": "choice",
      "bodyHtml": "<div><p>25. 若一棵二叉树的前序遍历序列为 a, e, b, d, c，后序遍历序列为 b, c, d, e, a，则根节点的孩子节点()。<br></p><p>A.  只有 e<br></p><p>B.  有 e, b<br></p><p>C.  有 e, c<br></p><p>D.  无法确定<br></p><p><br></p></div>",
      "text": "25. 若一棵二叉树的前序遍历序列为 a, e, b, d, c，后序遍历序列为 b, c, d, e, a，则根节点的孩子节点()。\nA.  只有 e\nB.  有 e, b\nC.  有 e, c\nD.  无法确定",
      "answers": [
        "A"
      ],
      "explanationHtml": "<span><p>前序遍历的第一个元素为根节点 a，后序遍历的最后一个元素也是 a，结合遍历性质可确定 e 是 a 唯一的直接孩子。</p></span>",
      "explanationText": "前序遍历的第一个元素为根节点 a，后序遍历的最后一个元素也是 a，结合遍历性质可确定 e 是 a 唯一的直接孩子。",
      "explanationSource": "原题解析",
      "chapter": 7,
      "tags": [
        "遍历与树形重建"
      ],
      "knowledgePoints": [
        "DS07-051"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 17,
          "sourceTitle": "KAOYAN_CH3T25",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=17&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0178",
      "sourceNumber": 178,
      "sourceId": "19726",
      "kind": "choice",
      "bodyHtml": "<div><p>26. 若一棵完全二叉树有 768 个节点，则该二叉树中叶节点的个数是()。<br></p><p>A.  257<br></p><p>B.  258<br></p><p>C.  384<br></p><p>D.  385<br></p><p><br></p></div>",
      "text": "26. 若一棵完全二叉树有 768 个节点，则该二叉树中叶节点的个数是()。\nA.  257\nB.  258\nC.  384\nD.  385",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>完全二叉树编号从1开始，最后一个分支结点编号为⌊n/2⌋，其后都是叶子。因此叶子数为n−⌊n/2⌋=768−384=384，选 C。</p>",
      "explanationText": "完全二叉树编号从1开始，最后一个分支结点编号为⌊n/2⌋，其后都是叶子。因此叶子数为n−⌊n/2⌋=768−384=384，选 C。",
      "explanationSource": "整理补充解析（作业逐题核对）",
      "chapter": 7,
      "tags": [
        "完全二叉树性质"
      ],
      "knowledgePoints": [
        "DS07-018"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 18,
          "sourceTitle": "KAOYAN_CH3T26",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=18&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0179",
      "sourceNumber": 179,
      "sourceId": "19725",
      "kind": "choice",
      "bodyHtml": "<div><p>27. 若一棵二叉树的前序遍历序列和后序遍历序列分别为 1,2,3,4 和 4,3,2,1，则该二叉树的中序遍历序列不会是()。<br></p><p>A.  1,2,3,4<br></p><p>B.  2,3,4,1<br></p><p>C.  3,2,4,1<br></p><p>D.  4,3,2,1<br></p><p><br></p></div>",
      "text": "27. 若一棵二叉树的前序遍历序列和后序遍历序列分别为 1,2,3,4 和 4,3,2,1，则该二叉树的中序遍历序列不会是()。\nA.  1,2,3,4\nB.  2,3,4,1\nC.  3,2,4,1\nD.  4,3,2,1",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>先序与后序互为逆序，说明树是一条单分支链。每个结点在中序序列所对应的子区间中只能处于首端或末端。C中去掉末尾根1后得到3,2,4，下一层根2位于中间，必须同时具有左右子树，与单链矛盾。</p>",
      "explanationText": "先序与后序互为逆序，说明树是一条单分支链。每个结点在中序序列所对应的子区间中只能处于首端或末端。C中去掉末尾根1后得到3,2,4，下一层根2位于中间，必须同时具有左右子树，与单链矛盾。",
      "explanationSource": "整理补充解析（作业逐题核对）",
      "chapter": 7,
      "tags": [
        "遍历与树形重建"
      ],
      "knowledgePoints": [
        "DS07-051"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 20,
          "sourceTitle": "KAOYAN_CH3T27",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=20&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0180",
      "sourceNumber": 180,
      "sourceId": "19724",
      "kind": "choice",
      "bodyHtml": "<div><p>17. 某队列允许在其两端进行入队操作，但仅允许在一端进行出队操作。若元素 a, b, c, d 依次从此队列后再进行出队操作，则不可能得到的出队序列是(<span class=\"blank\">____</span> )。(全国联考 2010 年)<br></p><p>A.  b, a, c, d, e<br></p><p>B.  d, b, a, c, e<br></p><p>C.  d, b, c, a, e<br></p><p>D.  e, c, b, a, d<br></p></div>",
      "text": "17. 某队列允许在其两端进行入队操作，但仅允许在一端进行出队操作。若元素 a, b, c, d 依次从此队列后再进行出队操作，则不可能得到的出队序列是(____ )。(全国联考 2010 年)\nA.  b, a, c, d, e\nB.  d, b, a, c, e\nC.  d, b, c, a, e\nD.  e, c, b, a, d",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span><p>该队列允许从两端入队，但仅能从一端出队，因此出队顺序必须符合先进先出的原则。选项 C 违反了这一原则，因此是不可能的。</p></span>",
      "explanationText": "该队列允许从两端入队，但仅能从一端出队，因此出队顺序必须符合先进先出的原则。选项 C 违反了这一原则，因此是不可能的。",
      "explanationSource": "原题解析",
      "chapter": 3,
      "tags": [
        "受限双端队列"
      ],
      "knowledgePoints": [
        "DS03-039"
      ],
      "reviewNote": "题干入队元素漏写e，但选项包含e；可对照完整重复题Q0304。",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0181",
      "sourceNumber": 181,
      "sourceId": "19723",
      "kind": "choice",
      "bodyHtml": "<div><p>18. 为解决计算机主机与打印机之间速度不匹配问题，通常设置一个打印数据缓冲区，主机将要输出的数据依次写入该缓冲区，而打印机则依次从该缓冲区中取出数据。该缓冲区的逻辑结构应该是(<span class=\"blank\">____</span> )。(全国联考 2009 年)<br></p><p>A.  栈<br></p><p>B.  队列<br></p><p>C.  树<br></p><p>D.  图<br></p></div>",
      "text": "18. 为解决计算机主机与打印机之间速度不匹配问题，通常设置一个打印数据缓冲区，主机将要输出的数据依次写入该缓冲区，而打印机则依次从该缓冲区中取出数据。该缓冲区的逻辑结构应该是(____ )。(全国联考 2009 年)\nA.  栈\nB.  队列\nC.  树\nD.  图",
      "answers": [
        "B"
      ],
      "explanationHtml": "<span><p>缓冲区应采用先进先出的策略，因此最适合的逻辑结构是队列。</p></span>",
      "explanationText": "缓冲区应采用先进先出的策略，因此最适合的逻辑结构是队列。",
      "explanationSource": "原题解析",
      "chapter": 3,
      "tags": [
        "队列应用"
      ],
      "knowledgePoints": [
        "DS03-024"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 1,
          "sourceTitle": "KAOYAN_CH2T18",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=1&assignID=6310"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0182",
      "sourceNumber": 182,
      "sourceId": "19722",
      "kind": "choice",
      "bodyHtml": "<div><p>19. 设栈 S 和队列 Q 的初始状态均为空，元素 a, b, c, d, e, f, g 依次进入栈 S。若每个元素出栈后立即进入队列 Q，且 7 个元素出队的顺序是 b, d, c, f, e, a, g，则栈 S 的容量至少是(<span class=\"blank\">____</span> )。(全国联考 2009 年)<br></p><p>A.  1<br></p><p>B.  2<br></p><p>C.  3<br></p><p>D.  4<br></p></div>",
      "text": "19. 设栈 S 和队列 Q 的初始状态均为空，元素 a, b, c, d, e, f, g 依次进入栈 S。若每个元素出栈后立即进入队列 Q，且 7 个元素出队的顺序是 b, d, c, f, e, a, g，则栈 S 的容量至少是(____ )。(全国联考 2009 年)\nA.  1\nB.  2\nC.  3\nD.  4",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span><p>根据出队顺序分析，栈 S 需要至少存储 3 个元素才能形成符合的出栈顺序。</p></span>",
      "explanationText": "根据出队顺序分析，栈 S 需要至少存储 3 个元素才能形成符合的出栈顺序。",
      "explanationSource": "原题解析",
      "chapter": 3,
      "tags": [
        "出入栈序列"
      ],
      "knowledgePoints": [
        "DS03-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0183",
      "sourceNumber": 183,
      "sourceId": "19721",
      "kind": "choice",
      "bodyHtml": "<div><p>20. 在容量为 n 的循环队列中，f 指向第一个元素，r 指向队尾插入位置，则队列中元素个数为(<span class=\"blank\">____</span> )。(北京邮电大学 2022 年)<br></p><p>A.  r-f<br></p><p>B.  r-f+1<br></p><p>C.  (r-f) mod n+1<br></p><p>D.  (r-f+n) mod n<br></p></div>",
      "text": "20. 在容量为 n 的循环队列中，f 指向第一个元素，r 指向队尾插入位置，则队列中元素个数为(____ )。(北京邮电大学 2022 年)\nA.  r-f\nB.  r-f+1\nC.  (r-f) mod n+1\nD.  (r-f+n) mod n",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>在循环队列中，元素个数可通过 (r-f+n) mod n 计算，以避免负值出现。</p></span>",
      "explanationText": "在循环队列中，元素个数可通过 (r-f+n) mod n 计算，以避免负值出现。",
      "explanationSource": "原题解析",
      "chapter": 3,
      "tags": [
        "循环队列边界"
      ],
      "knowledgePoints": [
        "DS03-028"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0184",
      "sourceNumber": 184,
      "sourceId": "19720",
      "kind": "choice",
      "bodyHtml": "<div><p>21. 若顺序栈 S 存储在数组 stack[MAXSIZE] 中，栈顶位置 top 初值为 -1，则元素 e 进栈的操作是(<span class=\"blank\">____</span> )。(广东财经大学 2022 年)<br></p><p>A.  S.stack[S.top++]=e;<br></p><p>B.  S.stack[++S.top]=e;<br></p><p>C.  S.stack[S.top--]=e;<br></p><p>D.  S.stack[-S.top]=e;<br></p></div>",
      "text": "21. 若顺序栈 S 存储在数组 stack[MAXSIZE] 中，栈顶位置 top 初值为 -1，则元素 e 进栈的操作是(____ )。(广东财经大学 2022 年)\nA.  S.stack[S.top++]=e;\nB.  S.stack[++S.top]=e;\nC.  S.stack[S.top--]=e;\nD.  S.stack[-S.top]=e;",
      "answers": [
        "B"
      ],
      "explanationHtml": "<span><p>在栈的入栈操作中，先增加 top 值，再将元素 e 赋值给 stack[top]，因此应选 B。</p></span>",
      "explanationText": "在栈的入栈操作中，先增加 top 值，再将元素 e 赋值给 stack[top]，因此应选 B。",
      "explanationSource": "原题解析",
      "chapter": 3,
      "tags": [
        "出入栈序列"
      ],
      "knowledgePoints": [
        "DS03-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0185",
      "sourceNumber": 185,
      "sourceId": "19719",
      "kind": "choice",
      "bodyHtml": "<div><p>22. 设数组 data[m] 作为循环队列 Q 的存储空间，front 为队头指针，rear 为队尾指针，则执行出队操作后，其从头指针 front 值为(<span class=\"blank\">____</span> )。(河北建筑工程学院 2021 年)<br></p><p>A.  front=front+1<br></p><p>B.  front=(front+1)%(m-1)<br></p><p>C.  front=(front-1)%m<br></p><p>D.  front=(front+1)%m<br></p></div>",
      "text": "22. 设数组 data[m] 作为循环队列 Q 的存储空间，front 为队头指针，rear 为队尾指针，则执行出队操作后，其从头指针 front 值为(____ )。(河北建筑工程学院 2021 年)\nA.  front=front+1\nB.  front=(front+1)%(m-1)\nC.  front=(front-1)%m\nD.  front=(front+1)%m",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>循环队列中，出队时 front 需要按照 (front+1) % m 计算，以保持循环特性。</p></span>",
      "explanationText": "循环队列中，出队时 front 需要按照 (front+1) % m 计算，以保持循环特性。",
      "explanationSource": "原题解析",
      "chapter": 3,
      "tags": [
        "循环队列边界"
      ],
      "knowledgePoints": [
        "DS03-028"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0186",
      "sourceNumber": 186,
      "sourceId": "19718",
      "kind": "choice",
      "bodyHtml": "<div><p>23. 栈和队列都是(<span class=\"blank\">____</span> )。(河北建筑工程学院 2020 年)<br></p><p>A.  顺序存储的线性结构<br></p><p>B.  链式存储的非线性结构<br></p><p>C.  限制存取点的非线性结构<br></p><p>D.  限制存取点的线性结构<br></p></div>",
      "text": "23. 栈和队列都是(____ )。(河北建筑工程学院 2020 年)\nA.  顺序存储的线性结构\nB.  链式存储的非线性结构\nC.  限制存取点的非线性结构\nD.  限制存取点的线性结构",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>栈和队列都是线性结构，但由于它们对数据访问有严格限制，因此属于“限制存取点的线性结构”。</p></span>",
      "explanationText": "栈和队列都是线性结构，但由于它们对数据访问有严格限制，因此属于“限制存取点的线性结构”。",
      "explanationSource": "原题解析",
      "chapter": 3,
      "tags": [
        "队列与先进先出"
      ],
      "knowledgePoints": [
        "DS03-024"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0187",
      "sourceNumber": 187,
      "sourceId": "19717",
      "kind": "choice",
      "bodyHtml": "<div><p>24. 已知一个栈的进栈序列为 a1, a2, …, an，输出为 1, 2, …, n。若 a3 = 1，则 a1(<span class=\"blank\">____</span> )。(河北师范大学 2020 年)<br></p><p>A.  可能是 2<br></p><p>B.  一定是 2<br></p><p>C.  不可能是 2<br></p><p>D.  不可能是 3<br></p></div>",
      "text": "24. 已知一个栈的进栈序列为 a1, a2, …, an，输出为 1, 2, …, n。若 a3 = 1，则 a1(____ )。(河北师范大学 2020 年)\nA.  可能是 2\nB.  一定是 2\nC.  不可能是 2\nD.  不可能是 3",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span><p>无</p></span>",
      "explanationText": "无",
      "explanationSource": "原题解析",
      "chapter": 3,
      "tags": [
        "出入栈序列"
      ],
      "knowledgePoints": [
        "DS03-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0188",
      "sourceNumber": 188,
      "sourceId": "19700",
      "kind": "choice",
      "bodyHtml": "<div><p>1.[电子科技大学2014年] 一个栈的输入序列为1,2,3,4,5，则下列序列中不可能是栈的输出序列的是(<span class=\"blank\">____</span> )。<br></p><p>A.  2,3,4,1,5<br></p><p>B.  5,4,1,3,2<br></p><p>C.  2,3,1,4,5<br></p><p>D.  1,5,4,3,2<br></p></div>",
      "text": "1.[电子科技大学2014年] 一个栈的输入序列为1,2,3,4,5，则下列序列中不可能是栈的输出序列的是(____ )。\nA.  2,3,4,1,5\nB.  5,4,1,3,2\nC.  2,3,1,4,5\nD.  1,5,4,3,2",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>输出5、4后，栈顶仍是3，不能先弹出1。因此5,4,1,3,2不合法；判断时要始终遵守栈顶唯一可出。</p>",
      "explanationText": "输出5、4后，栈顶仍是3，不能先弹出1。因此5,4,1,3,2不合法；判断时要始终遵守栈顶唯一可出。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "出入栈序列"
      ],
      "knowledgePoints": [
        "DS03-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0189",
      "sourceNumber": 189,
      "sourceId": "19699",
      "kind": "choice",
      "bodyHtml": "<div><p>2.[广东工业大学2017年] 假设栈的入栈序列为1,2,3,...,n，出栈序列为p1,p2,p3,...,pn。若p2=2，则p3可能取值的个数是(<span class=\"blank\">____</span> )。</p><p>A.  n-1<br></p><p>B.  n-2<br></p><p>C.  n-3<br></p><p>D.  无法确定<br></p></div>",
      "text": "2.[广东工业大学2017年] 假设栈的入栈序列为1,2,3,...,n，出栈序列为p1,p2,p3,...,pn。若p2=2，则p3可能取值的个数是(____ )。\nA.  n-1\nB.  n-2\nC.  n-3\nD.  无法确定",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>第二次出栈为2，第三次除2以外都可能：可先弹出3再弹2使1第三出；也可先弹1、2，再将任意k≥3压到栈顶输出。共有n−1种。</p>",
      "explanationText": "第二次出栈为2，第三次除2以外都可能：可先弹出3再弹2使1第三出；也可先弹1、2，再将任意k≥3压到栈顶输出。共有n−1种。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "出入栈序列"
      ],
      "knowledgePoints": [
        "DS03-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0190",
      "sourceNumber": 190,
      "sourceId": "19698",
      "kind": "choice",
      "bodyHtml": "<div><p>3.设有如下图所示的火车车轨，入口到出口之间有n条轨道，列车的行进方向均为从左至右，列车可驶入任意一条轨道。现有编号为1~9的9列列车，驶入的次序依次是8,4,2,5,3,9,1,6,7。若期望驶出的次序依次为1~9，则n至少是(<span class=\"blank\">____</span> )。<br></p><p>A.  2<br></p><p>B.  3<br></p><p>C.  4<br></p><p>D.  5<br></p></div>",
      "text": "3.设有如下图所示的火车车轨，入口到出口之间有n条轨道，列车的行进方向均为从左至右，列车可驶入任意一条轨道。现有编号为1~9的9列列车，驶入的次序依次是8,4,2,5,3,9,1,6,7。若期望驶出的次序依次为1~9，则n至少是(____ )。\nA.  2\nB.  3\nC.  4\nD.  5",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>每条轨道内部保持先进先出，需要将输入划分成递增子序列。8,4,2,1是长度4的递减子序列，至少需4轨；可分成[8,9]、[4,5,6,7]、[2,3]、[1]，4轨也足够。</p>",
      "explanationText": "每条轨道内部保持先进先出，需要将输入划分成递增子序列。8,4,2,1是长度4的递减子序列，至少需4轨；可分成[8,9]、[4,5,6,7]、[2,3]、[1]，4轨也足够。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "队列应用"
      ],
      "knowledgePoints": [
        "DS03-024"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0191",
      "sourceNumber": 191,
      "sourceId": "19697",
      "kind": "choice",
      "bodyHtml": "<div><p>4.[全国联考2014年] 循环队列存放在一维数组 A[0..M-1] 中，end1 指向队头元素，end2 指向队尾元素的下一个位置。假设队列两端均可进行入队和出队操作，队列中最多能容纳 M-1 个元素，初始时为空。下列判断队空和队满的条件中，正确的是(<span class=\"blank\">____</span> )。<br></p><p>A.  队空：end1==end2；队满：end1==(end2+1)mod M<br></p><p>B.  队空：end1==end2；队满：end2==(end1+1)mod(M-1)<br></p><p>C.  队空：end2==(end1+1)mod M；队满：end1==(end2+1)mod M<br></p><p>D.  队空：end1==(end2+1)mod M；队满：end2==(end1+1)mod(M-1)<br></p></div>",
      "text": "4.[全国联考2014年] 循环队列存放在一维数组 A[0..M-1] 中，end1 指向队头元素，end2 指向队尾元素的下一个位置。假设队列两端均可进行入队和出队操作，队列中最多能容纳 M-1 个元素，初始时为空。下列判断队空和队满的条件中，正确的是(____ )。\nA.  队空：end1==end2；队满：end1==(end2+1)mod M\nB.  队空：end1==end2；队满：end2==(end1+1)mod(M-1)\nC.  队空：end2==(end1+1)mod M；队满：end1==(end2+1)mod M\nD.  队空：end1==(end2+1)mod M；队满：end2==(end1+1)mod(M-1)",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>保留一个空位：队空时两指针相等；队满时队尾下一位置与队头相等，即(end2+1)%M=end1。允许两端操作不改变这种边界表示。</p>",
      "explanationText": "保留一个空位：队空时两指针相等；队满时队尾下一位置与队头相等，即(end2+1)%M=end1。允许两端操作不改变这种边界表示。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "循环队列边界"
      ],
      "knowledgePoints": [
        "DS03-028"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0192",
      "sourceNumber": 192,
      "sourceId": "19696",
      "kind": "choice",
      "bodyHtml": "<div><p>5.[全国联考2011年] 已知循环队列存储在一维数组 A[0..n-1] 中，且队列非空时，front 和 rear 分别指向队头元素和队尾元素。若初始时队列为空，且要求第 1 个进入队列的元素存储在 A[0] 处，则初始时 front 和 rear 的值分别是(<span class=\"blank\">____</span> )。<br></p><p>A.  0,0<br></p><p>B.  0,n-1<br></p><p>C.  n-1,0<br></p><p>D.  n-1,n-1<br></p></div>",
      "text": "5.[全国联考2011年] 已知循环队列存储在一维数组 A[0..n-1] 中，且队列非空时，front 和 rear 分别指向队头元素和队尾元素。若初始时队列为空，且要求第 1 个进入队列的元素存储在 A[0] 处，则初始时 front 和 rear 的值分别是(____ )。\nA.  0,0\nB.  0,n-1\nC.  n-1,0\nD.  n-1,n-1",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>front要指向首元素A[0]，初值设0；rear指向实际队尾，入队时先向前循环移动，所以初值为n−1，首次加一取模后为0。</p>",
      "explanationText": "front要指向首元素A[0]，初值设0；rear指向实际队尾，入队时先向前循环移动，所以初值为n−1，首次加一取模后为0。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "循环队列边界"
      ],
      "knowledgePoints": [
        "DS03-028"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0193",
      "sourceNumber": 193,
      "sourceId": "19695",
      "kind": "choice",
      "bodyHtml": "<div><p>6.[中国计量大学2017年] 往队列中输入序列 {1,2,3,4}，然后出队 1 个数字，则出队的数字是(<span class=\"blank\">____</span> )。<br></p><p>A.  4<br></p><p>B.  3<br></p><p>C.  1<br></p><p>D.  不确定<br></p></div>",
      "text": "6.[中国计量大学2017年] 往队列中输入序列 {1,2,3,4}，然后出队 1 个数字，则出队的数字是(____ )。\nA.  4\nB.  3\nC.  1\nD.  不确定",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>队列先进先出，第一个入队的是1，因此第一个出队仍是1。</p>",
      "explanationText": "队列先进先出，第一个入队的是1，因此第一个出队仍是1。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "出入栈序列"
      ],
      "knowledgePoints": [
        "DS03-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0194",
      "sourceNumber": 194,
      "sourceId": "19694",
      "kind": "choice",
      "bodyHtml": "<div><p>7.[广东工业大学2017年] 下列操作中，不属于队列基本操作的是(<span class=\"blank\">____</span> )。<br></p><p>A.  取队头元素<br></p><p>B.  删除队头元素<br></p><p>C.  取队尾元素<br></p><p>D.  插入队尾元素<br></p></div>",
      "text": "7.[广东工业大学2017年] 下列操作中，不属于队列基本操作的是(____ )。\nA.  取队头元素\nB.  删除队头元素\nC.  取队尾元素\nD.  插入队尾元素",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>本题采用的基础队列ADT包括入队尾、出队头及取队头，未包含取队尾。某些库额外提供back接口，不应混淆具体题目的ADT约定。</p>",
      "explanationText": "本题采用的基础队列ADT包括入队尾、出队头及取队头，未包含取队尾。某些库额外提供back接口，不应混淆具体题目的ADT约定。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "队列与先进先出"
      ],
      "knowledgePoints": [
        "DS03-024"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0195",
      "sourceNumber": 195,
      "sourceId": "19693",
      "kind": "choice",
      "bodyHtml": "<div><p>8.[电子科技大学2014年] 最大容量为 n 的循环队列，队尾指针是 rear，队头指针是 front，则队满的条件是(<span class=\"blank\">____</span> )。<br></p><p>A.  (rear+1) mod n == front<br></p><p>B.  rear == front<br></p><p>C.  rear+1 == front<br></p><p>D.  (rear-1) mod n == front<br></p></div>",
      "text": "8.[电子科技大学2014年] 最大容量为 n 的循环队列，队尾指针是 rear，队头指针是 front，则队满的条件是(____ )。\nA.  (rear+1) mod n == front\nB.  rear == front\nC.  rear+1 == front\nD.  (rear-1) mod n == front",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>题目把n视为存储数组长度，采用留空一格区分空满，故队满条件为(rear+1)%n=front，实际最多存n−1个元素。</p>",
      "explanationText": "题目把n视为存储数组长度，采用留空一格区分空满，故队满条件为(rear+1)%n=front，实际最多存n−1个元素。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "循环队列边界"
      ],
      "knowledgePoints": [
        "DS03-028"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0196",
      "sourceNumber": 196,
      "sourceId": "19692",
      "kind": "choice",
      "bodyHtml": "<div><p>9.[昆明理工大学2021年] 二叉树的第 k 层上最多含有节点数为(<span class=\"blank\">____</span> )。<br></p><p>A.  2^k<br></p><p>B.  2^(k-1)-1<br></p><p>C.  2^(k-1)<br></p><p>D.  2^k-1<br></p></div>",
      "text": "9.[昆明理工大学2021年] 二叉树的第 k 层上最多含有节点数为(____ )。\nA.  2^k\nB.  2^(k-1)-1\nC.  2^(k-1)\nD.  2^k-1",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>根为第1层，第k层最多为前一层的两倍，因此上界为2^(k−1)。</p>",
      "explanationText": "根为第1层，第k层最多为前一层的两倍，因此上界为2^(k−1)。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "树高与结点数量"
      ],
      "knowledgePoints": [
        "DS07-015"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 11,
          "sourceTitle": "KAOYAN_CH3T37",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=11&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0197",
      "sourceNumber": 197,
      "sourceId": "19691",
      "kind": "choice",
      "bodyHtml": "<div><p>10.[河北师范大学2020年] 若一棵高度为6的完全二叉树的第6层有3个叶子节点，则该二叉树叶节点数目是(<span class=\"blank\">____</span> )。<br></p><p>A.  17<br></p><p>B.  18<br></p><p>C.  19<br></p><p>D.  20<br></p></div>",
      "text": "10.[河北师范大学2020年] 若一棵高度为6的完全二叉树的第6层有3个叶子节点，则该二叉树叶节点数目是(____ )。\nA.  17\nB.  18\nC.  19\nD.  20",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>前5层共31个结点，加第6层3个，共34个。完全二叉树叶子数为⌈34/2⌉=17；第5层也有叶子，不能只数最底层。</p>",
      "explanationText": "前5层共31个结点，加第6层3个，共34个。完全二叉树叶子数为⌈34/2⌉=17；第5层也有叶子，不能只数最底层。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "完全二叉树性质"
      ],
      "knowledgePoints": [
        "DS07-018"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 13,
          "sourceTitle": "KAOYAN_CH3T38",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=13&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0198",
      "sourceNumber": 198,
      "sourceId": "19690",
      "kind": "choice",
      "bodyHtml": "<div><p>11.[暨南大学2020年] 若一棵二叉树具有15个度为2的节点，10个度为1的节点，则度为0的节点个数是(<span class=\"blank\">____</span> )。<br></p><p>A.  16<br></p><p>B.  25<br></p><p>C.  40<br></p><p>D.  不确定<br></p></div>",
      "text": "11.[暨南大学2020年] 若一棵二叉树具有15个度为2的节点，10个度为1的节点，则度为0的节点个数是(____ )。\nA.  16\nB.  25\nC.  40\nD.  不确定",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>任何非空二叉树都有n₀=n₂+1，与度1结点数无关，所以叶子数为15+1=16。</p>",
      "explanationText": "任何非空二叉树都有n₀=n₂+1，与度1结点数无关，所以叶子数为15+1=16。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "结点度数关系"
      ],
      "knowledgePoints": [
        "DS07-014"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 14,
          "sourceTitle": "KAOYAN_CH3T39",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=14&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0199",
      "sourceNumber": 199,
      "sourceId": "19689",
      "kind": "choice",
      "bodyHtml": "<div><p>12.[暨南大学2020年] 根据使用频率，为5个字符设计的哈夫曼编码不可能是(<span class=\"blank\">____</span> )。<br></p><p>A.  000,001,010,011,1<br></p><p>B.  000,001,01,10,11<br></p><p>C.  00,100,101,110,111<br></p><p>D.  0000,0001,001,01,1<br></p></div>",
      "text": "12.[暨南大学2020年] 根据使用频率，为5个字符设计的哈夫曼编码不可能是(____ )。\nA.  000,001,010,011,1\nB.  000,001,01,10,11\nC.  00,100,101,110,111\nD.  0000,0001,001,01,1",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>二叉哈夫曼树应没有度1内部结点。C的00会使根的左子树只有一条继续到叶子的分支，尚有缩短码字的空间，因此不是二叉哈夫曼编码。</p>",
      "explanationText": "二叉哈夫曼树应没有度1内部结点。C的00会使根的左子树只有一条继续到叶子的分支，尚有缩短码字的空间，因此不是二叉哈夫曼编码。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "哈夫曼树与编码"
      ],
      "knowledgePoints": [
        "DS07-062"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 59,
          "sourceTitle": "KAOYAN_CH3T40",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=59&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0200",
      "sourceNumber": 200,
      "sourceId": "19688",
      "kind": "choice",
      "bodyHtml": "<div><p>13.[广东财经大学2021年] 按照从上至下、由左至右的顺序依次编号，深度为7的完全二叉树编号最大的叶节点编号是(<span class=\"blank\">____</span> )。<br></p><p>A.  63<br></p><p>B.  64<br></p><p>C.  126<br></p><p>D.  127<br></p></div>",
      "text": "13.[广东财经大学2021年] 按照从上至下、由左至右的顺序依次编号，深度为7的完全二叉树编号最大的叶节点编号是(____ )。\nA.  63\nB.  64\nC.  126\nD.  127",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>深度7只能推出结点编号上界为2⁷−1=127；完全二叉树最后一层可以未满。原答案D应理解为“最大可能编号”，若问具体树的最大编号，条件不足。</p>",
      "explanationText": "深度7只能推出结点编号上界为2⁷−1=127；完全二叉树最后一层可以未满。原答案D应理解为“最大可能编号”，若问具体树的最大编号，条件不足。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "完全二叉树性质"
      ],
      "knowledgePoints": [
        "DS07-015"
      ],
      "reviewNote": "深度只能确定最大可能编号127，不能确定具体完全二叉树的最大编号。",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 15,
          "sourceTitle": "KAOYAN_CH3T41",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=15&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0201",
      "sourceNumber": 201,
      "sourceId": "19687",
      "kind": "choice",
      "bodyHtml": "<div><p>14.[上海科技大学2019年] 满二叉树的所有中间节点都有两个孩子节点。一个有500个叶子节点的满二叉树有多少个中间节点？(<span class=\"blank\">____</span> )<br></p><p>A.  250<br></p><p>B.  499<br></p><p>C.  500<br></p><p>D.  501<br></p><p>E.  1000<br></p></div>",
      "text": "14.[上海科技大学2019年] 满二叉树的所有中间节点都有两个孩子节点。一个有500个叶子节点的满二叉树有多少个中间节点？(____ )\nA.  250\nB.  499\nC.  500\nD.  501\nE.  1000",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>题目这里把“每个分支均有两个孩子”的正则二叉树称为满二叉树。由叶子数=分支数+1，500个叶子对应499个分支；不必用2^h−1套用。</p>",
      "explanationText": "题目这里把“每个分支均有两个孩子”的正则二叉树称为满二叉树。由叶子数=分支数+1，500个叶子对应499个分支；不必用2^h−1套用。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "结点度数关系"
      ],
      "knowledgePoints": [
        "DS07-014"
      ],
      "reviewNote": "本题用“满二叉树”指每个分支结点均有两个孩子的正则二叉树。若严格采用课程中所有层均满的定义，500不是2的幂，题设不成立；按题目明示的分支条件选B。",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 4,
          "sourceTitle": "KAOYAN_CH3T42",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=4&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0202",
      "sourceNumber": 202,
      "sourceId": "19686",
      "kind": "choice",
      "bodyHtml": "<div><p>15.[烟台大学2019年] 已知二叉树中叶子数为40，仅有一个孩子的节点数为20，则总节点数为(<span class=\"blank\">____</span> )。<br></p><p>A.  91<br></p><p>B.  92<br></p><p>C.  98<br></p><p>D.  99<br></p></div>",
      "text": "15.[烟台大学2019年] 已知二叉树中叶子数为40，仅有一个孩子的节点数为20，则总节点数为(____ )。\nA.  91\nB.  92\nC.  98\nD.  99",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>度2结点数为40−1=39，总结点数=40+20+39=99。</p>",
      "explanationText": "度2结点数为40−1=39，总结点数=40+20+39=99。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "结点度数关系"
      ],
      "knowledgePoints": [
        "DS07-014"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 16,
          "sourceTitle": "KAOYAN_CH3T43",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=16&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0203",
      "sourceNumber": 203,
      "sourceId": "19685",
      "kind": "choice",
      "bodyHtml": "<div><p>16.[电子科技大学2014年] 一棵非空的二叉树的先序遍历序列与后序遍历序列正好相反，则该二叉树一定是(<span class=\"blank\">____</span> )。<br></p><p>A.  完全二叉树<br></p><p>B.  只有一个节点<br></p><p>C.  高度等于其节点数<br></p><p>D.  二叉排序树<br></p></div>",
      "text": "16.[电子科技大学2014年] 一棵非空的二叉树的先序遍历序列与后序遍历序列正好相反，则该二叉树一定是(____ )。\nA.  完全二叉树\nB.  只有一个节点\nC.  高度等于其节点数\nD.  二叉排序树",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>存在两个非空子树时，先序与后序的相对排列不能完全逆转。只能每个分支结点至多一个孩子，形成一条链，高度等于结点数。</p>",
      "explanationText": "存在两个非空子树时，先序与后序的相对排列不能完全逆转。只能每个分支结点至多一个孩子，形成一条链，高度等于结点数。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "遍历与树形重建"
      ],
      "knowledgePoints": [
        "DS07-051"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 19,
          "sourceTitle": "KAOYAN_CH3T44",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=19&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0204",
      "sourceNumber": 204,
      "sourceId": "19684",
      "kind": "choice",
      "bodyHtml": "<div><p>17.[上海海事大学2016年] 假定一棵三叉树的节点数为50，则它的最小高度为(<span class=\"blank\">____</span> )。<br></p><p>A.  3<br></p><p>B.  4<br></p><p>C.  5<br></p><p>D.  6<br></p></div>",
      "text": "17.[上海海事大学2016年] 假定一棵三叉树的节点数为50，则它的最小高度为(____ )。\nA.  3\nB.  4\nC.  5\nD.  6",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>高度4的三叉树最多(3⁴−1)/2=40个结点，容不下50；高度5最多121个，所以最小高度为5。</p>",
      "explanationText": "高度4的三叉树最多(3⁴−1)/2=40个结点，容不下50；高度5最多121个，所以最小高度为5。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "结点度数关系"
      ],
      "knowledgePoints": [
        "DS07-014"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 7,
          "sourceTitle": "KAOYAN_CH3T45",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=7&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0205",
      "sourceNumber": 205,
      "sourceId": "19681",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>已知森林F以及与之对应的二叉树T，若F的先根遍历序列是a,b,c,d,e,f，后根遍历序列是b,a,d,f,e,c，则T的后序遍历序列是<span class=\"blank\">____</span> <br>A. b,a,d,f,e,c<br>B. b,d,f,e,c,a<br>C. b,f,e,d,c,a<br>D. f,e,d,c,b,a</p></div></div></div></div>",
      "text": "已知森林F以及与之对应的二叉树T，若F的先根遍历序列是a,b,c,d,e,f，后根遍历序列是b,a,d,f,e,c，则T的后序遍历序列是____ \nA. b,a,d,f,e,c\nB. b,d,f,e,c,a\nC. b,f,e,d,c,a\nD. f,e,d,c,b,a",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>森林先根等于转换后二叉树先序，森林后根等于二叉树中序。以a,b,c,d,e,f及b,a,d,f,e,c重建，二叉树后序为b,f,e,d,c,a。</p>",
      "explanationText": "森林先根等于转换后二叉树先序，森林后根等于二叉树中序。以a,b,c,d,e,f及b,a,d,f,e,c重建，二叉树后序为b,f,e,d,c,a。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "树与森林转换"
      ],
      "knowledgePoints": [
        "DS07-069"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 40,
          "sourceTitle": "KAOYAN_CH3T9",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=40&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0206",
      "sourceNumber": 206,
      "sourceId": "19679",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>对于任意一棵高度为5且有10个结点的二叉树，若采用顺序存储结构，每个结点占1个存储单元（仅存放结点的数据信息），则存放该二叉树需要的存储单元的数量至少是<span class=\"blank\">____</span> <br>A. 31<br>B. 16<br>C. 15<br>D. 10</p></div></div></div></div>",
      "text": "对于任意一棵高度为5且有10个结点的二叉树，若采用顺序存储结构，每个结点占1个存储单元（仅存放结点的数据信息），则存放该二叉树需要的存储单元的数量至少是____ \nA. 31\nB. 16\nC. 15\nD. 10",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>若要求一段固定容量能存放“任意形状”的5层二叉树，最右位置编号可到31，需预留31格。若只为某一棵具体树分配，不能仅由高度和结点数断定恰需31格。</p>",
      "explanationText": "若要求一段固定容量能存放“任意形状”的5层二叉树，最右位置编号可到31，需预留31格。若只为某一棵具体树分配，不能仅由高度和结点数断定恰需31格。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "二叉树顺序存储"
      ],
      "knowledgePoints": [
        "DS07-019"
      ],
      "reviewNote": "31是为所有可能树形预留空间的容量，不是每一棵具体树必需的格数。",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 9,
          "sourceTitle": "KAOYAN_CH3T8",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=9&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0207",
      "sourceNumber": 207,
      "sourceId": "19678",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>若某二叉树有5个叶子结点，权值分别是10,12,16,21,30，则其中最小的带权路径长度是<span class=\"blank\">____</span> <br>A. 89<br>B. 200<br>C. 208<br>D. 289</p></div></div></div></div>",
      "text": "若某二叉树有5个叶子结点，权值分别是10,12,16,21,30，则其中最小的带权路径长度是____ \nA. 89\nB. 200\nC. 208\nD. 289",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>哈夫曼合并：10+12=22，16+21=37，22+30=52，37+52=89。最小WPL为所有合并权值之和22+37+52+89=200。</p>",
      "explanationText": "哈夫曼合并：10+12=22，16+21=37，22+30=52，37+52=89。最小WPL为所有合并权值之和22+37+52+89=200。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "哈夫曼树与编码"
      ],
      "knowledgePoints": [
        "DS07-062"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 12,
          "sourceTitle": "KAOYAN_CH3T7",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=12&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0208",
      "sourceNumber": 208,
      "sourceId": "19677",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>若森林F对应的二叉树为T，若T的先序遍历序列是a,b,d,c,e,g,f。中序遍历序列是b,d,a,e,g,c,f，则F中树的棵数是<span class=\"blank\">____</span> <br>A. 1<br>B. 2<br>C. 3<br>D. 4</p></div></div></div></div>",
      "text": "若森林F对应的二叉树为T，若T的先序遍历序列是a,b,d,c,e,g,f。中序遍历序列是b,d,a,e,g,c,f，则F中树的棵数是____ \nA. 1\nB. 2\nC. 3\nD. 4",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>由先序和中序恢复二叉树，其根沿右孩子依次为a、c、f。长子兄弟表示中根的右链对应森林各棵树的根，所以有3棵树。</p>",
      "explanationText": "由先序和中序恢复二叉树，其根沿右孩子依次为a、c、f。长子兄弟表示中根的右链对应森林各棵树的根，所以有3棵树。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "树与森林转换"
      ],
      "knowledgePoints": [
        "DS07-069"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 43,
          "sourceTitle": "KAOYAN_CH3T6",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=43&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0209",
      "sourceNumber": 209,
      "sourceId": "19676",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>对任意给定的含n个(n&gt;2)字符的有限集合S，用二叉树表示S的哈夫曼编码集和定长编码集，分别得到<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>T</mi><mn>1</mn></msub><mo>,</mo><msub><mi>T</mi><mn>2</mn></msub></mrow></semantics></math></span></span></span>，则下列说法正确的是<span class=\"blank\">____</span> <br>A. <span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>T</mi><mn>1</mn></msub><mo>,</mo><msub><mi>T</mi><mn>2</mn></msub></mrow></semantics></math></span></span></span>的结点数量相同<br>B. <span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>T</mi><mn>1</mn></msub></mrow></semantics></math></span></span></span>比<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>T</mi><mn>2</mn></msub></mrow></semantics></math></span></span></span>高度更大<br>C. 出现频次不同的字符在<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>T</mi><mn>1</mn></msub></mrow></semantics></math></span></span></span>中处于不同的层 <br>D. 出现频次不同的字符在<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>T</mi><mn>2</mn></msub></mrow></semantics></math></span></span></span>中处于相同的层</p></div></div></div></div>",
      "text": "对任意给定的含n个(n>2)字符的有限集合S，用二叉树表示S的哈夫曼编码集和定长编码集，分别得到T1,T2，则下列说法正确的是____ \nA. T1,T2的结点数量相同\nB. T1比T2高度更大\nC. 出现频次不同的字符在T1中处于不同的层 \nD. 出现频次不同的字符在T2中处于相同的层",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>定长编码每个字符的码字长度相同，对应叶子在同一层；字符频率不同不影响定长码长度。哈夫曼码则允许不同频率的字符具有相同码长。</p>",
      "explanationText": "定长编码每个字符的码字长度相同，对应叶子在同一层；字符频率不同不影响定长码长度。哈夫曼码则允许不同频率的字符具有相同码长。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "哈夫曼树与编码"
      ],
      "knowledgePoints": [
        "DS07-062"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 46,
          "sourceTitle": "KAOYAN_CH3T5",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=46&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0210",
      "sourceNumber": 210,
      "sourceId": "19675",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>若三叉树T中有244个结点（叶子结点的高度是1），则T的高度至少是<span class=\"blank\">____</span> <br>A. 8 <br>B.  7<br>C.  6<br>D. 5</p></div></div></div></div>",
      "text": "若三叉树T中有244个结点（叶子结点的高度是1），则T的高度至少是____ \nA. 8 \nB.  7\nC.  6\nD. 5",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>高度5的三叉树最多(3⁵−1)/2=121个结点，仍小于244；高度6最多364个，因此至少6层。</p>",
      "explanationText": "高度5的三叉树最多(3⁵−1)/2=121个结点，仍小于244；高度6最多364个，因此至少6层。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "结点度数关系"
      ],
      "knowledgePoints": [
        "DS07-014"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 2,
          "sourceTitle": "KAOYAN_CH3T4",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=2&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0211",
      "sourceNumber": 211,
      "sourceId": "19673",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>若结点p和q在二叉树T的中序遍历序列中相邻，且p在q之前，则下列说法不可能正确的是<span class=\"blank\">____</span> <br>\t1. q是p的双亲<br>\t2. q是p的右孩子<br>\t3. q是p的右兄弟<br>\t4. q是p的双亲的双亲<br>A. 仅1<br>B. 仅3<br>C. 仅2,3<br>D. 仅2,4</p></div></div></div></div>",
      "text": "若结点p和q在二叉树T的中序遍历序列中相邻，且p在q之前，则下列说法不可能正确的是____ \n\t1. q是p的双亲\n\t2. q是p的右孩子\n\t3. q是p的右兄弟\n\t4. q是p的双亲的双亲\nA. 仅1\nB. 仅3\nC. 仅2,3\nD. 仅2,4",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>若p和q是左右兄弟，中序遍历一定在它们之间访问共同双亲，不能直接相邻。其余关系可构造相邻实例。</p>",
      "explanationText": "若p和q是左右兄弟，中序遍历一定在它们之间访问共同双亲，不能直接相邻。其余关系可构造相邻实例。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "遍历与树形重建"
      ],
      "knowledgePoints": [
        "DS07-051"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 3,
          "sourceTitle": "KAOYAN_CH3T3",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=3&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0212",
      "sourceNumber": 212,
      "sourceId": "19671",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>已知一个二叉树共有6个结点，其中有3个叶子结点，且3个叶子结点均为右孩子结点，其后序遍历序列是f,d,b,e,c,a，则其前序遍历序列是<span class=\"blank\">____</span> <br>A. a,e,d,f,b,c<br>B. a,c,e,b,d,f<br>C. c,a,b,e,f,d<br>D. d,f,e,b,a,c</p></div></div></div></div>",
      "text": "已知一个二叉树共有6个结点，其中有3个叶子结点，且3个叶子结点均为右孩子结点，其后序遍历序列是f,d,b,e,c,a，则其前序遍历序列是____ \nA. a,e,d,f,b,c\nB. a,c,e,b,d,f\nC. c,a,b,e,f,d\nD. d,f,e,b,a,c",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>3个叶子都为右孩子，因此不能有作为叶子的左孩子。按后序f,d,b,e,c,a恢复后，根a的左孩子e、右孩子c；e左d右b；d右f。前序是a,e,d,f,b,c。</p>",
      "explanationText": "3个叶子都为右孩子，因此不能有作为叶子的左孩子。按后序f,d,b,e,c,a恢复后，根a的左孩子e、右孩子c；e左d右b；d右f。前序是a,e,d,f,b,c。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "遍历与树形重建"
      ],
      "knowledgePoints": [
        "DS07-051"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 5,
          "sourceTitle": "KAOYAN_CH3T2",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=5&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0213",
      "sourceNumber": 213,
      "sourceId": "19669",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>在由6个字符组成的字符集<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>S</mi></mrow></semantics></math></span></span></span>中，各字符出现的频次分别为3,4,5,6,8,10,为<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>S</mi></mrow></semantics></math></span></span></span>构造的哈夫曼编码加权平均长度是<span class=\"blank\">____</span> <br>A. 2.4<br>B. 2.5<br>C. 2.67<br>D. 2.75</p></div></div></div></div>",
      "text": "在由6个字符组成的字符集S中，各字符出现的频次分别为3,4,5,6,8,10,为S构造的哈夫曼编码加权平均长度是____ \nA. 2.4\nB. 2.5\nC. 2.67\nD. 2.75",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>最小权合并得到7、11、15、21、36，WPL=90，总权36，所以加权平均码长为90/36=2.5。</p>",
      "explanationText": "最小权合并得到7、11、15、21、36，WPL=90，总权36，所以加权平均码长为90/36=2.5。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "哈夫曼树与编码"
      ],
      "knowledgePoints": [
        "DS07-062"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 57,
          "sourceTitle": "KAOYAN_CH3T1",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=57&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0214",
      "sourceNumber": 214,
      "sourceId": "19668",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>现有队列<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Q</mi></mrow></semantics></math></span></span></span>和栈<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>S</mi></mrow></semantics></math></span></span></span>，初始时<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Q</mi></mrow></semantics></math></span></span></span>中的元素依次是1,2,3,4,5,6（1在队头），<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>S</mi></mrow></semantics></math></span></span></span>为空。仅允许进行以下操作1-3，则不能得到的输出序列是<span class=\"blank\">____</span> <br>\t1. 出队并输出出队元素<br>\t2. 出队并将出队元素入栈<br>\t3. 出栈并输出出栈元素<br>A. 1,2,5,6,4,3<br>B. 2,3,4,5,6,1<br>C. 3,4,5,6,1,2<br>D. 6,5,4,3,2,1</p></div></div></div></div>",
      "text": "现有队列Q和栈S，初始时Q中的元素依次是1,2,3,4,5,6（1在队头），S为空。仅允许进行以下操作1-3，则不能得到的输出序列是____ \n\t1. 出队并输出出队元素\n\t2. 出队并将出队元素入栈\n\t3. 出栈并输出出栈元素\nA. 1,2,5,6,4,3\nB. 2,3,4,5,6,1\nC. 3,4,5,6,1,2\nD. 6,5,4,3,2,1",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>若先输出3、4、5、6，1、2此前已依次压入栈，栈顶为2。它们最后只能按2、1弹出，不能得到C中的1、2。</p>",
      "explanationText": "若先输出3、4、5、6，1、2此前已依次压入栈，栈顶为2。它们最后只能按2、1弹出，不能得到C中的1、2。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "出入栈序列"
      ],
      "knowledgePoints": [
        "DS03-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0215",
      "sourceNumber": 215,
      "sourceId": "19667",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>若栈<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mn>1</mn></msub></mrow></semantics></math></span></span></span>中保存整数，栈<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mn>2</mn></msub></mrow></semantics></math></span></span></span>保存运算符，函数F()依次进行操作1-4，假定<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mn>1</mn></msub></mrow></semantics></math></span></span></span>中的操作数依次是5,8,3,2（2在栈顶），<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mn>2</mn></msub></mrow></semantics></math></span></span></span>中的运算符依次为<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>∗</mo><mo>,</mo><mo>−</mo><mo>,</mo><mo>+</mo><mo>(</mo><mo>+</mo><mtext>在栈顶</mtext><mo>)</mo></mrow></semantics></math></span></span></span>，调用3次F()后，<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mn>1</mn></msub></mrow></semantics></math></span></span></span>栈顶保存的值是<span class=\"blank\">____</span> <br>\t1. 从<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mn>1</mn></msub></mrow></semantics></math></span></span></span>中依次弹出两个操作数a和b<br>\t2. 从<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mn>2</mn></msub></mrow></semantics></math></span></span></span>中弹出一个运算符op<br>\t3. 执行相应运算b op a<br>\t4. 将运算结果压入<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mn>1</mn></msub></mrow></semantics></math></span></span></span>中<br>A. -15<br>B. 15<br>C. -20<br>D. 20</p></div></div></div></div>",
      "text": "若栈S1中保存整数，栈S2保存运算符，函数F()依次进行操作1-4，假定S1中的操作数依次是5,8,3,2（2在栈顶），S2中的运算符依次为∗,−,+(+在栈顶)，调用3次F()后，S1栈顶保存的值是____ \n\t1. 从S1中依次弹出两个操作数a和b\n\t2. 从S2中弹出一个运算符op\n\t3. 执行相应运算b op a\n\t4. 将运算结果压入S1中\nA. -15\nB. 15\nC. -20\nD. 20",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>先弹a再弹b，计算的是b op a。三次运算依次为3+2=5，8−5=3，5×3=15。减法次序是易错点。</p>",
      "explanationText": "先弹a再弹b，计算的是b op a。三次运算依次为3+2=5，8−5=3，5×3=15。减法次序是易错点。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "表达式与运算符栈"
      ],
      "knowledgePoints": [
        "DS03-018"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0216",
      "sourceNumber": 216,
      "sourceId": "19666",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>对空栈<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>S</mi></mrow></semantics></math></span></span></span>进行Push和Pop操作，入栈序列是a,b,c,d,e，经过Push, Push, Pop, Push, Pop, Push, Push, Pop操作后，得到的出栈序列是<span class=\"blank\">____</span> <br>A. b,a,c<br>B. b,a,e<br>C. b,c,a<br>D. b,c,e</p></div></div></div></div>",
      "text": "对空栈S进行Push和Pop操作，入栈序列是a,b,c,d,e，经过Push, Push, Pop, Push, Pop, Push, Push, Pop操作后，得到的出栈序列是____ \nA. b,a,c\nB. b,a,e\nC. b,c,a\nD. b,c,e",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>按操作逐步追踪：压a、压b、弹b；压c、弹c；压d、压e、弹e，因此输出b,c,e。</p>",
      "explanationText": "按操作逐步追踪：压a、压b、弹b；压c、弹c；压d、压e、弹e，因此输出b,c,e。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "出入栈序列"
      ],
      "knowledgePoints": [
        "DS03-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0217",
      "sourceNumber": 217,
      "sourceId": "19665",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>将一个<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>10</mn><mo>×</mo><mn>10</mn></mrow></semantics></math></span></span></span>对称矩阵<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi></mrow></semantics></math></span></span></span>的上三角部分元素<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mrow><mi>i</mi><mo>,</mo><mi>j</mi></mrow></msub><mo>(</mo><mn>1</mn><mo>≤</mo><mi>i</mi><mo>≤</mo><mi>j</mi><mo>≤</mo><mn>10</mn><mo>)</mo></mrow></semantics></math></span></span></span>按照列优先存入一个C语言的一维数组<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi></mrow></semantics></math></span></span></span>中，则元素<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mrow><mn>7</mn><mo>,</mo><mn>2</mn></mrow></msub></mrow></semantics></math></span></span></span>在<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi></mrow></semantics></math></span></span></span>中的下标是<span class=\"blank\">____</span> <br>A. 15<br>B. 16<br>C. 22<br>D. 23</p></div></div></div></div>",
      "text": "将一个10×10对称矩阵M的上三角部分元素mi,j(1≤i≤j≤10)按照列优先存入一个C语言的一维数组N中，则元素m7,2在N中的下标是____ \nA. 15\nB. 16\nC. 22\nD. 23",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>利用对称性m[7][2]=m[2][7]。上三角按列存储，第7列之前有1+…+6=21项，再偏移第2行的1项，0基下标22。</p>",
      "explanationText": "利用对称性m[7][2]=m[2][7]。上三角按列存储，第7列之前有1+…+6=21项，再偏移第2行的1项，0基下标22。",
      "explanationSource": "整理补充解析",
      "chapter": 5,
      "tags": [
        "对称矩阵压缩"
      ],
      "knowledgePoints": [
        "DS05-010"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0218",
      "sourceNumber": 218,
      "sourceId": "19664",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>对于二维数组<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>A</mi></mrow></semantics></math></span></span></span>按照行优先存储，每个元素占1个存储单位，若元素<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>A</mi><mo>[</mo><mn>0</mn><mo>]</mo><mo>[</mo><mn>0</mn><mo>]</mo></mrow></semantics></math></span></span></span>的存储地址是100，<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>A</mi><mo>[</mo><mn>3</mn><mo>]</mo><mo>[</mo><mn>3</mn><mo>]</mo></mrow></semantics></math></span></span></span>的存储地址是220，则<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>A</mi><mo>[</mo><mn>5</mn><mo>]</mo><mo>[</mo><mn>5</mn><mo>]</mo></mrow></semantics></math></span></span></span>的存储地址是<span class=\"blank\">____</span> <br>A. 295<br>B. 300<br>C. 301<br>D. 306</p></div></div></div></div>",
      "text": "对于二维数组A按照行优先存储，每个元素占1个存储单位，若元素A[0][0]的存储地址是100，A[3][3]的存储地址是220，则A[5][5]的存储地址是____ \nA. 295\nB. 300\nC. 301\nD. 306",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>设每行有c个元素，3c+3=220−100=120，解得c=39。A[5][5]地址为100+5×39+5=300。</p>",
      "explanationText": "设每行有c个元素，3c+3=220−100=120，解得c=39。A[5][5]地址为100+5×39+5=300。",
      "explanationSource": "整理补充解析",
      "chapter": 5,
      "tags": [
        "行优先地址计算"
      ],
      "knowledgePoints": [
        "DS05-004"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0219",
      "sourceNumber": 219,
      "sourceId": "19663",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>对于一个初始为空的队列<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Q</mi></mrow></semantics></math></span></span></span>，一端只能入队，一端既能入队也能出队，若<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Q</mi></mrow></semantics></math></span></span></span>的入队序列是1,2,3,4,5，则出队序列不可能是<span class=\"blank\">____</span> <br>A. 5,4,3,1,2<br>B. 5,3,1,2,4<br>C. 4,2,1,3,5<br>D. 4,1,3,2,5</p></div></div></div></div>",
      "text": "对于一个初始为空的队列Q，一端只能入队，一端既能入队也能出队，若Q的入队序列是1,2,3,4,5，则出队序列不可能是____ \nA. 5,4,3,1,2\nB. 5,3,1,2,4\nC. 4,2,1,3,5\nD. 4,1,3,2,5",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>为先输出4，1、2、3必须暂留队内，剩余相对序列若要成为1,3,2，则在依次从两端插入1,2,3时无法构成：3最后插入，只能位于两端，不能在中间。故4,1,3,2,5不可能。</p>",
      "explanationText": "为先输出4，1、2、3必须暂留队内，剩余相对序列若要成为1,3,2，则在依次从两端插入1,2,3时无法构成：3最后插入，只能位于两端，不能在中间。故4,1,3,2,5不可能。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "受限双端队列"
      ],
      "knowledgePoints": [
        "DS03-039"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0220",
      "sourceNumber": 220,
      "sourceId": "19662",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>给定有限符号集<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>S</mi></mrow></semantics></math></span></span></span>，in和out均为<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>S</mi></mrow></semantics></math></span></span></span>中所有元素的任意排列，对于初始为空的栈<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>S</mi><mi>T</mi></mrow></semantics></math></span></span></span>，下列说法正确的是<span class=\"blank\">____</span> <br>A. 若in是入栈序列，则不能判断out是否是其可能的出栈序列<br>B. 若out是出栈序列，则不能判断in是否是其可能的入栈序列<br>C. 若in是入栈序列，out是in对应的出栈序列，则in与out一定不同<br>D.若in是入栈序列，out是in对应的出栈序列，则in与out可能倒序</p></div></div></div></div>",
      "text": "给定有限符号集S，in和out均为S中所有元素的任意排列，对于初始为空的栈ST，下列说法正确的是____ \nA. 若in是入栈序列，则不能判断out是否是其可能的出栈序列\nB. 若out是出栈序列，则不能判断in是否是其可能的入栈序列\nC. 若in是入栈序列，out是in对应的出栈序列，则in与out一定不同\nD.若in是入栈序列，out是in对应的出栈序列，则in与out可能倒序",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>全部元素先入栈再连续出栈，就能得到输入的逆序；逐个入栈后立即出栈，又能得到原序。给定输入输出序列可以通过栈模拟判断是否合法。</p>",
      "explanationText": "全部元素先入栈再连续出栈，就能得到输入的逆序；逐个入栈后立即出栈，又能得到原序。给定输入输出序列可以通过栈模拟判断是否合法。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "出入栈序列"
      ],
      "knowledgePoints": [
        "DS03-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0221",
      "sourceNumber": 221,
      "sourceId": "19661",
      "kind": "choice",
      "bodyHtml": "<div><div><div><div><p>采用三元组表存储结构存储稀疏矩阵<span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi></mrow></semantics></math></span></span></span>，除了三元组表之外，还需要存储的是：<span class=\"blank\">____</span> </p><ol><li><p><span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi></mrow></semantics></math></span></span></span>的行数</p></li><li><p><span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi></mrow></semantics></math></span></span></span>中包含非零元素的行数</p></li><li><p><span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi></mrow></semantics></math></span></span></span>的列数</p></li><li><p><span><span><span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi></mrow></semantics></math></span></span></span>中包含非零元素的行数<br>A.   1,3<br>B. 1,4<br>C. 2,4<br>D.1,2,3,4</p></li></ol></div></div></div></div>",
      "text": "采用三元组表存储结构存储稀疏矩阵M，除了三元组表之外，还需要存储的是：____ \nM的行数\nM中包含非零元素的行数\nM的列数\nM中包含非零元素的行数\nA.   1,3\nB. 1,4\nC. 2,4\nD.1,2,3,4",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>三元组保存每个非零元的位置和值，无法确定末尾全零行、全零列的数量，必须另外保存总行数和总列数；实现中通常也记录非零元个数。</p>",
      "explanationText": "三元组保存每个非零元的位置和值，无法确定末尾全零行、全零列的数量，必须另外保存总行数和总列数；实现中通常也记录非零元个数。",
      "explanationSource": "整理补充解析",
      "chapter": 5,
      "tags": [
        "稀疏矩阵表示"
      ],
      "knowledgePoints": [
        "DS05-018"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0222",
      "sourceNumber": 222,
      "sourceId": "19623",
      "kind": "choice",
      "bodyHtml": "<div><p>30.[全国联考2016年] 已知一个带有表头节点的双向循环链表 L，节点结构为</p><table><tbody><tr><td>prev</td><td>data</td><td>next</td></tr></tbody></table><p>其中，prev 和 next 分别是指向其直接前驱和直接后继节点的指针。现要删除指针 p 所指的节点，正确的语句序列是(<span class=\"blank\">____</span> )。<br></p><p>A.  p-&gt;next-&gt;prev=p-&gt;prev; p-&gt;prev-&gt;next=p-&gt;prev; free(p);<br></p><p>B.  p-&gt;next-&gt;prev=p-&gt;next; p-&gt;prev-&gt;next=p-&gt;next; free(p);<br></p><p>C.  p-&gt;next-&gt;prev=p-&gt;next; p-&gt;prev-&gt;next=p-&gt;prev; free(p);<br></p><p>D.  p-&gt;next-&gt;prev=p-&gt;prev; p-&gt;prev-&gt;next=p-&gt;next; free(p);<br></p></div>",
      "text": "30.[全国联考2016年] 已知一个带有表头节点的双向循环链表 L，节点结构为\nprevdatanext\n其中，prev 和 next 分别是指向其直接前驱和直接后继节点的指针。现要删除指针 p 所指的节点，正确的语句序列是(____ )。\nA.  p->next->prev=p->prev; p->prev->next=p->prev; free(p);\nB.  p->next->prev=p->next; p->prev->next=p->next; free(p);\nC.  p->next->prev=p->next; p->prev->next=p->prev; free(p);\nD.  p->next->prev=p->prev; p->prev->next=p->next; free(p);",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span><p>双向循环链表的删除操作与单链表类似，都是使得链表不断开。设指针 p 所指的节点为 x，则要删除 x，需修改指向 x 的指针，即 x 的直接后继的前驱指针和 x 的直接前驱的后继指针。删除过程分为三个步骤： (1). x 的直接后继的前驱指针指向 x 的直接前驱，即p→next→prev=p→prev； (2).将 x 的直接前驱的后继指针指向 x 的直接后继，即 p→prev→next=p→next； (3).删除 x，即 free(p)；此时会删除 x 的数据域 data，以及两个指针域 prev 和 next。</p></span>",
      "explanationText": "双向循环链表的删除操作与单链表类似，都是使得链表不断开。设指针 p 所指的节点为 x，则要删除 x，需修改指向 x 的指针，即 x 的直接后继的前驱指针和 x 的直接前驱的后继指针。删除过程分为三个步骤： (1). x 的直接后继的前驱指针指向 x 的直接前驱，即p→next→prev=p→prev； (2).将 x 的直接前驱的后继指针指向 x 的直接后继，即 p→prev→next=p→next； (3).删除 x，即 free(p)；此时会删除 x 的数据域 data，以及两个指针域 prev 和 next。",
      "explanationSource": "原题解析",
      "chapter": 2,
      "tags": [
        "双链表改链"
      ],
      "knowledgePoints": [
        "DS02-039"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0223",
      "sourceNumber": 223,
      "sourceId": "19622",
      "kind": "choice",
      "bodyHtml": "<div>31. [暨南大学2020年]某线性表中最常用的操作是在最后一个元素之后插入一个元素和删除第一个元素，则采用(<span class=\"blank\">____</span> )存储方式最节省运算时间。<br><p>A.  单链表<br></p><p>B.  仅有头指针的单向循环链表<br></p><p>C.  双链表<br></p><p>D.  仅有尾指针的单向循环链表<br></p></div>",
      "text": "31. [暨南大学2020年]某线性表中最常用的操作是在最后一个元素之后插入一个元素和删除第一个元素，则采用(____ )存储方式最节省运算时间。\nA.  单链表\nB.  仅有头指针的单向循环链表\nC.  双链表\nD.  仅有尾指针的单向循环链表",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span>采用带有尾指针的链表可以快速找到表中最后一个节点，方便在线性表的最后一个元素之后插入一个元素。采用仅有尾指针的单向循环链表，表中最后一个节点的下一个节点就是头节点，可以快速删除第一个元素。因此，采用仅有尾指针的单向循环链表时，在最后一个元素之后插入一个元素和删除第一个元素的时间复杂度都是 O(1)，最节省运算时间。\n\n</span>",
      "explanationText": "采用带有尾指针的链表可以快速找到表中最后一个节点，方便在线性表的最后一个元素之后插入一个元素。采用仅有尾指针的单向循环链表，表中最后一个节点的下一个节点就是头节点，可以快速删除第一个元素。因此，采用仅有尾指针的单向循环链表时，在最后一个元素之后插入一个元素和删除第一个元素的时间复杂度都是 O(1)，最节省运算时间。",
      "explanationSource": "原题解析",
      "chapter": 2,
      "tags": [
        "插入与指针操作"
      ],
      "knowledgePoints": [
        "DS02-028"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0224",
      "sourceNumber": 224,
      "sourceId": "19621",
      "kind": "choice",
      "bodyHtml": "<div>32. [电子科技大学2016年]下述哪一条是链式存储结构的优点？(<span class=\"blank\">____</span> )<br><p>A.  存储密度大<br></p><p>B.  插入、删除运算方便<br></p><p>C.  存储单元连续<br></p><p>D.  随机存取第 i 个元素方便<br></p></div>",
      "text": "32. [电子科技大学2016年]下述哪一条是链式存储结构的优点？(____ )\nA.  存储密度大\nB.  插入、删除运算方便\nC.  存储单元连续\nD.  随机存取第 i 个元素方便",
      "answers": [
        "B"
      ],
      "explanationHtml": "<span>链式存储结构需要分配指针域，因此比顺序存储结构的存储密度小；链式存储结构进行插入、删除运算时，只需要修改相关节点的指针域即可，十分方便；链式存储结构数据元素的逻辑顺序可能与物理顺序不一致，存储单元可能不连续；链式存储结构无法随机存取某一个元素。\n</span>",
      "explanationText": "链式存储结构需要分配指针域，因此比顺序存储结构的存储密度小；链式存储结构进行插入、删除运算时，只需要修改相关节点的指针域即可，十分方便；链式存储结构数据元素的逻辑顺序可能与物理顺序不一致，存储单元可能不连续；链式存储结构无法随机存取某一个元素。",
      "explanationSource": "原题解析",
      "chapter": 2,
      "tags": [
        "顺序表与链表"
      ],
      "knowledgePoints": [
        "DS02-049"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0225",
      "sourceNumber": 225,
      "sourceId": "19620",
      "kind": "choice",
      "bodyHtml": "<div>33. [电子科技大学2015年]  具有 n 个元素的线性表采用顺序存储结构，在其第 i(1≤i≤n+1) 个位置插入一个新元素的算法时间复杂度为(<span class=\"blank\">____</span> )。<br><p>A.  O(1)<br></p><p>B.  O(i)<br></p><p>C.  O(n)<br></p><p>D.  O(n^2)<br></p></div>",
      "text": "33. [电子科技大学2015年]  具有 n 个元素的线性表采用顺序存储结构，在其第 i(1≤i≤n+1) 个位置插入一个新元素的算法时间复杂度为(____ )。\nA.  O(1)\nB.  O(i)\nC.  O(n)\nD.  O(n^2)",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span>在采用顺序存储结构的线性表中第 i 个位置插入一个新元素，需要将第 i 个至第 n 个元素依次向后移动一个位置，因此时间复杂度为 O(n)。\n</span>",
      "explanationText": "在采用顺序存储结构的线性表中第 i 个位置插入一个新元素，需要将第 i 个至第 n 个元素依次向后移动一个位置，因此时间复杂度为 O(n)。",
      "explanationSource": "原题解析",
      "chapter": 2,
      "tags": [
        "插入与指针操作"
      ],
      "knowledgePoints": [
        "DS02-007"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0226",
      "sourceNumber": 226,
      "sourceId": "19619",
      "kind": "choice",
      "bodyHtml": "<div>34. [广东工业大学2017年]线性表采用顺序存储结构时，其元素地址(<span class=\"blank\">____</span> )。<br><p>A.  必须是连续的<br></p><p>B.  部分地址必须是连续的<br></p><p>C.  一定是不连续的<br></p><p>D.  连续不连续都可以<br></p></div>",
      "text": "34. [广东工业大学2017年]线性表采用顺序存储结构时，其元素地址(____ )。\nA.  必须是连续的\nB.  部分地址必须是连续的\nC.  一定是不连续的\nD.  连续不连续都可以",
      "answers": [
        "A"
      ],
      "explanationHtml": "<span>采用顺序存储结构的线性表称为顺序表。在顺序表中，元素的逻辑地址与其物理地址一致，即逻辑上相邻的元素物理位置上也相邻。顺序表按照逻辑顺序将所有元素存储在一块连续的存储空间中，因此元素地址必须是连续的。\n\n</span>",
      "explanationText": "采用顺序存储结构的线性表称为顺序表。在顺序表中，元素的逻辑地址与其物理地址一致，即逻辑上相邻的元素物理位置上也相邻。顺序表按照逻辑顺序将所有元素存储在一块连续的存储空间中，因此元素地址必须是连续的。",
      "explanationSource": "原题解析",
      "chapter": 2,
      "tags": [
        "顺序表与链表"
      ],
      "knowledgePoints": [
        "DS02-049"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0227",
      "sourceNumber": 227,
      "sourceId": "19617",
      "kind": "choice",
      "bodyHtml": "<div><p>29.[全国联考2016年]已知表头元素为 c 的单链表在内存中的存储状态如下表所示。</p><table><tbody><tr><td>                      地址<br></td><td>                     元素</td><td>                    链接地址</td></tr><tr><td>                     1000H</td><td><span>                     a</span></td><td><span>                     1010H</span></td></tr><tr><td> <span>                    1004H</span></td><td><span>                     b</span></td><td><span>                     100CH</span></td></tr><tr><td><span>                     1008H</span></td><td><span>                     c</span></td><td><span>                     1000H</span></td></tr><tr><td><span>                     100CH</span></td><td><span>                     d</span></td><td><span>                     NULL</span></td></tr><tr><td><span>                     1000H</span></td><td><span>                     e</span></td><td><span>                     1004H</span></td></tr><tr><td><span>                     1004H</span></td><td><br></td><td><br></td></tr></tbody></table><p>现将 f 存放于 1014H 处并插入到单链表中，若 f 在逻辑上位于 a 和 e 之间，则 a,e,f 的链接地址依次是（<span class=\"blank\">____</span> ）。</p><p>A.1010H, 1014H, 1004H <br>B.1010H, 1004H, 1014H <br> C.1014H, 1010H, 1004H <br> D.1014H, 1004H, 1010H</p></div>",
      "text": "29.[全国联考2016年]已知表头元素为 c 的单链表在内存中的存储状态如下表所示。\n                      地址\n                     元素                    链接地址\n                     1000H                     a                     1010H\n                     1004H                     b                     100CH\n                     1008H                     c                     1000H\n                     100CH                     d                     NULL\n                     1000H                     e                     1004H\n                     1004H\n现将 f 存放于 1014H 处并插入到单链表中，若 f 在逻辑上位于 a 和 e 之间，则 a,e,f 的链接地址依次是（____ ）。\nA.1010H, 1014H, 1004H \nB.1010H, 1004H, 1014H \n C.1014H, 1010H, 1004H \n D.1014H, 1004H, 1010H",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>在a与e之间插入f，应令a.next指向f的地址1014H，f.next指向e的地址1010H；e.next不变，仍为1004H。因此按a,e,f的次序为1014H、1004H、1010H。</p>",
      "explanationText": "在a与e之间插入f，应令a.next指向f的地址1014H，f.next指向e的地址1010H；e.next不变，仍为1004H。因此按a,e,f的次序为1014H、1004H、1010H。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "插入与指针操作"
      ],
      "knowledgePoints": [
        "DS02-028"
      ],
      "reviewNote": "原表e的地址误写为1000H；按前后链接应为1010H，可对照Q0312。",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0228",
      "sourceNumber": 228,
      "sourceId": "19576",
      "kind": "choice",
      "bodyHtml": "<div><p>1. [桂林电子科技大学 2015 年]关于顺序表和链表的描述，错误的是 (<span class=\"blank\">____</span> )。<br></p><p>A.  顺序表和链表是线性表的不同存储结构实现<br></p><p>B.  顺序表将线性表中数据元素之间的相邻关系映射为数据物理位置上的相邻关系<br></p><p>C.  分别在具有 n 个数据元素的顺序表和链表中查找数据元素 K，链表的查找效率要高于顺序表<br></p><p>D.  数组可以作为线性表的一种顺序表实现<br></p></div>",
      "text": "1. [桂林电子科技大学 2015 年]关于顺序表和链表的描述，错误的是 (____ )。\nA.  顺序表和链表是线性表的不同存储结构实现\nB.  顺序表将线性表中数据元素之间的相邻关系映射为数据物理位置上的相邻关系\nC.  分别在具有 n 个数据元素的顺序表和链表中查找数据元素 K，链表的查找效率要高于顺序表\nD.  数组可以作为线性表的一种顺序表实现",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>按值查找一般都要逐个比较，顺序表与单链表均可为O(n)，不能断言链表更高效；按序号访问反而是顺序表更方便。</p>",
      "explanationText": "按值查找一般都要逐个比较，顺序表与单链表均可为O(n)，不能断言链表更高效；按序号访问反而是顺序表更方便。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "顺序表与链表"
      ],
      "knowledgePoints": [
        "DS02-049"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0229",
      "sourceNumber": 229,
      "sourceId": "19575",
      "kind": "choice",
      "bodyHtml": "<div>2. [河南财经政法大学 2015 年]在一个有 127 个元素的顺序表中插入一个新元素并保持原来顺序不变，平均要移动 (<span class=\"blank\">____</span> ) 个元素。<br><p>A.  8<br></p><p>B.  63.5<br></p><p>C.  63<br></p><p>D.  7<br></p></div>",
      "text": "2. [河南财经政法大学 2015 年]在一个有 127 个元素的顺序表中插入一个新元素并保持原来顺序不变，平均要移动 (____ ) 个元素。\nA.  8\nB.  63.5\nC.  63\nD.  7",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>127个元素有128个等概率插入位置，移动次数为127到0，平均为127/2=63.5。</p>",
      "explanationText": "127个元素有128个等概率插入位置，移动次数为127到0，平均为127/2=63.5。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "插入与指针操作"
      ],
      "knowledgePoints": [
        "DS02-007"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0230",
      "sourceNumber": 230,
      "sourceId": "19574",
      "kind": "choice",
      "bodyHtml": "<div>3. [桂林电子科技大学 2015 年]在单链表中，存储每个节点有两个域，一个是数据域，另一个是指针域，指针域指向该节点的 (<span class=\"blank\">____</span> )。<br><p>A.  直接前驱<br></p><p>B.  直接后继<br></p><p>C.  开始节点<br></p><p>D.  终端节点<br></p></div>",
      "text": "3. [桂林电子科技大学 2015 年]在单链表中，存储每个节点有两个域，一个是数据域，另一个是指针域，指针域指向该节点的 (____ )。\nA.  直接前驱\nB.  直接后继\nC.  开始节点\nD.  终端节点",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>单链表结点的next域保存直接后继的地址，通过逐次访问next维持逻辑次序；它不保存前驱地址。</p>",
      "explanationText": "单链表结点的next域保存直接后继的地址，通过逐次访问next维持逻辑次序；它不保存前驱地址。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "顺序表与链表"
      ],
      "knowledgePoints": [
        "DS02-049"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0231",
      "sourceNumber": 231,
      "sourceId": "19573",
      "kind": "choice",
      "bodyHtml": "<div>4. [桂林电子科技大学 2015 年]在已知头指针的单链表中，要在其尾部插入一新节点，其算法的时间复杂度为 (<span class=\"blank\">____</span> )。<br><p>A.  O (1)<br></p><p>B.  O (log₂n)<br></p><p>C.  O (n)<br></p><p>D.  O (n²)<br></p></div>",
      "text": "4. [桂林电子科技大学 2015 年]在已知头指针的单链表中，要在其尾部插入一新节点，其算法的时间复杂度为 (____ )。\nA.  O (1)\nB.  O (log₂n)\nC.  O (n)\nD.  O (n²)",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>只有头指针时，需要沿next逐个找到尾结点，时间O(n)；若另有尾指针，尾插的改链部分才可O(1)。</p>",
      "explanationText": "只有头指针时，需要沿next逐个找到尾结点，时间O(n)；若另有尾指针，尾插的改链部分才可O(1)。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "插入与指针操作"
      ],
      "knowledgePoints": [
        "DS02-028"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0232",
      "sourceNumber": 232,
      "sourceId": "19572",
      "kind": "choice",
      "bodyHtml": "<div>5. [桂林电子科技大学 2015 年]指针 p1 和 p2 分别指向两个无头节点的非空单循环链表中的尾节点，要将两个链表链接成一个新的单循环链表，应执行的操作为 (<span class=\"blank\">____</span> )。<br><p>A.  p1-&gt;next = p2-&gt;next; p2-&gt;next = p1-&gt;next;<br></p><p>B.  p2-&gt;next = p1-&gt;next; p1-&gt;next = p2-&gt;next;<br></p><p>C.  p = p2-&gt;next; p1-&gt;next = p; p2-&gt;next = p1-&gt;next;<br></p><p>D.  p = p1-&gt;next; p1-&gt;next = p2-&gt;next; p2-&gt;next = p;<br></p></div>",
      "text": "5. [桂林电子科技大学 2015 年]指针 p1 和 p2 分别指向两个无头节点的非空单循环链表中的尾节点，要将两个链表链接成一个新的单循环链表，应执行的操作为 (____ )。\nA.  p1->next = p2->next; p2->next = p1->next;\nB.  p2->next = p1->next; p1->next = p2->next;\nC.  p = p2->next; p1->next = p; p2->next = p1->next;\nD.  p = p1->next; p1->next = p2->next; p2->next = p;",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>先保存第一条链的首结点p=p1-&gt;next，再令p1-&gt;next=p2-&gt;next，最后令p2-&gt;next=p。若不暂存就覆盖，可能丢失原首结点而接错环。</p>",
      "explanationText": "先保存第一条链的首结点p=p1->next，再令p1->next=p2->next，最后令p2->next=p。若不暂存就覆盖，可能丢失原首结点而接错环。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "循环链表"
      ],
      "knowledgePoints": [
        "DS02-044"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0233",
      "sourceNumber": 233,
      "sourceId": "19571",
      "kind": "choice",
      "bodyHtml": "<div>6. [桂林电子科技大学 2015 年]每个节点有多个后继节点的数据结构有 (<span class=\"blank\">____</span> )。<br><p>A.  线性表<br></p><p>B.  队列<br></p><p>C.  图<br></p><p>D.  栈<br></p></div>",
      "text": "6. [桂林电子科技大学 2015 年]每个节点有多个后继节点的数据结构有 (____ )。\nA.  线性表\nB.  队列\nC.  图\nD.  栈",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>图中一个顶点可以有多个直接后继。线性表、栈、队列的逻辑关系均为一对一，不因其操作限制而改变。</p>",
      "explanationText": "图中一个顶点可以有多个直接后继。线性表、栈、队列的逻辑关系均为一对一，不因其操作限制而改变。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "逻辑结构分类"
      ],
      "knowledgePoints": [
        "DS01-005"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0234",
      "sourceNumber": 234,
      "sourceId": "19513",
      "kind": "choice",
      "bodyHtml": "<div>1.[中国科学院大学2020年]22.用单链表形式的链式存储结构的线性表来存储元素时，以下描述中错误的是(<span class=\"blank\">____</span> )<br><p>A. 添加元素时不需要移动其他元素<br></p><p>B. 删除元素时不需要移动其他元素<br></p><p>C. 逻辑上相邻的元素在物理位置上也相邻<br></p><p>D. 无法随机访问元素<br></p></div>",
      "text": "1.[中国科学院大学2020年]22.用单链表形式的链式存储结构的线性表来存储元素时，以下描述中错误的是(____ )\nA. 添加元素时不需要移动其他元素\nB. 删除元素时不需要移动其他元素\nC. 逻辑上相邻的元素在物理位置上也相邻\nD. 无法随机访问元素",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span>链式存储结构的特点包括逻辑相邻元素物理位置不一定相邻，插入删除操作不需要移动元素，但无法直接随机访问。选项C描述的是顺序存储结构的特征。\n\n</span>",
      "explanationText": "链式存储结构的特点包括逻辑相邻元素物理位置不一定相邻，插入删除操作不需要移动元素，但无法直接随机访问。选项C描述的是顺序存储结构的特征。",
      "explanationSource": "原题解析",
      "chapter": 2,
      "tags": [
        "顺序表与链表"
      ],
      "knowledgePoints": [
        "DS02-049"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0235",
      "sourceNumber": 235,
      "sourceId": "19512",
      "kind": "choice",
      "bodyHtml": "<div>2.[河北师范大学2020年]23.若线性表最常用的操作是存取第i个元素及其前驱和后继元素的值，为了提高效率，应采用的存储方式是(<span class=\"blank\">____</span> )<br><p>A. 单链表<br></p><p>B. 双向链表<br></p><p>C. 单循环链表<br></p><p>D. 顺序表<br></p></div>",
      "text": "2.[河北师范大学2020年]23.若线性表最常用的操作是存取第i个元素及其前驱和后继元素的值，为了提高效率，应采用的存储方式是(____ )\nA. 单链表\nB. 双向链表\nC. 单循环链表\nD. 顺序表",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span>顺序表支持O(1)时间复杂度的随机访问，可直接定位第i个元素及其相邻元素，而链表需要遍历访问。\n\n</span>",
      "explanationText": "顺序表支持O(1)时间复杂度的随机访问，可直接定位第i个元素及其相邻元素，而链表需要遍历访问。",
      "explanationSource": "原题解析",
      "chapter": 2,
      "tags": [
        "随机访问与顺序访问"
      ],
      "knowledgePoints": [
        "DS02-049"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0236",
      "sourceNumber": 236,
      "sourceId": "19511",
      "kind": "choice",
      "bodyHtml": "<div>3.[浙江理工大学2019年]24.设线性表有n个元素，以下算法中，(<span class=\"blank\">____</span> )在顺序表上实现比在链表上实现效率更高。<br><p>A. 交换第0个元素与第1个元素的值<br></p><p>B. 顺序输出这n个元素的值<br></p><p>C. 输出第i(0≤i≤n-1)个元素值<br></p><p>D. 输出与给定值x相等的元素在线性表中的序号<br></p></div>",
      "text": "3.[浙江理工大学2019年]24.设线性表有n个元素，以下算法中，(____ )在顺序表上实现比在链表上实现效率更高。\nA. 交换第0个元素与第1个元素的值\nB. 顺序输出这n个元素的值\nC. 输出第i(0≤i≤n-1)个元素值\nD. 输出与给定值x相等的元素在线性表中的序号",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span>顺序表通过下标可直接访问元素（时间复杂度O(1)），而链表需要从头结点开始遍历（时间复杂度O(n)）。其他选项操作在两种结构上效率相近。\n\n</span>",
      "explanationText": "顺序表通过下标可直接访问元素（时间复杂度O(1)），而链表需要从头结点开始遍历（时间复杂度O(n)）。其他选项操作在两种结构上效率相近。",
      "explanationSource": "原题解析",
      "chapter": 2,
      "tags": [
        "顺序表与链表"
      ],
      "knowledgePoints": [
        "DS02-049"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0237",
      "sourceNumber": 237,
      "sourceId": "19510",
      "kind": "choice",
      "bodyHtml": "<div>4.[中国计量大学2019年]25.下列关于线性表的描述，错误的是(<span class=\"blank\">____</span> )<br><p>A. 顺序表不能进行插入操作<br></p><p>B. 顺序表可以进行插入操作<br></p><p>C. 顺序表适宜于随机存取<br></p><p>D. 链表适宜于顺序存取<br></p></div>",
      "text": "4.[中国计量大学2019年]25.下列关于线性表的描述，错误的是(____ )\nA. 顺序表不能进行插入操作\nB. 顺序表可以进行插入操作\nC. 顺序表适宜于随机存取\nD. 链表适宜于顺序存取",
      "answers": [
        "A"
      ],
      "explanationHtml": "<span>顺序表支持插入操作，但需要移动后续元素（时间复杂度O(n)）。选项A的绝对化表述&quot;不能进行&quot;错误，选项B的正确表述应为&quot;可以进行但效率较低&quot;。\n\n</span>",
      "explanationText": "顺序表支持插入操作，但需要移动后续元素（时间复杂度O(n)）。选项A的绝对化表述\"不能进行\"错误，选项B的正确表述应为\"可以进行但效率较低\"。",
      "explanationSource": "原题解析",
      "chapter": 2,
      "tags": [
        "顺序表与链表"
      ],
      "knowledgePoints": [
        "DS02-049"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0238",
      "sourceNumber": 238,
      "sourceId": "19509",
      "kind": "choice",
      "bodyHtml": "<div>5.[中国科学院大学2013年]26.下列关于数据的逻辑结构的叙述中，不正确的是(<span class=\"blank\">____</span> )<br><p>A. 数据的逻辑结构是数据间关系的描述<br></p><p>B. 线性表是典型的线性结构<br></p><p>C. 数据的逻辑结构分为线性结构和非线性结构<br></p><p>D. 数据的逻辑结构不仅反映数据间的逻辑关系而且包含其在计算机中的存储方式<br></p></div>",
      "text": "5.[中国科学院大学2013年]26.下列关于数据的逻辑结构的叙述中，不正确的是(____ )\nA. 数据的逻辑结构是数据间关系的描述\nB. 线性表是典型的线性结构\nC. 数据的逻辑结构分为线性结构和非线性结构\nD. 数据的逻辑结构不仅反映数据间的逻辑关系而且包含其在计算机中的存储方式",
      "answers": [
        "D"
      ],
      "explanationHtml": "<span>逻辑结构独立于存储方式，选项D将物理存储特征混入逻辑结构定义，违反数据结构分层理论（逻辑结构-&gt;存储结构-&gt;算法）。\n\n</span>",
      "explanationText": "逻辑结构独立于存储方式，选项D将物理存储特征混入逻辑结构定义，违反数据结构分层理论（逻辑结构->存储结构->算法）。",
      "explanationSource": "原题解析",
      "chapter": 1,
      "tags": [
        "数据结构基本概念"
      ],
      "knowledgePoints": [
        "DS01-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0239",
      "sourceNumber": 239,
      "sourceId": "19508",
      "kind": "choice",
      "bodyHtml": "<div>6.[桂林电子科技大学2015年]27.关于数据结构的描述，正确的是(<span class=\"blank\">____</span> )<br><p>A. 数据的逻辑结构可以划分为线性结构、树形结构和索引结构<br></p><p>B. 一种逻辑结构可采用多种存储结构实现<br></p><p>C. 一种存储结构只能实现一种逻辑结构<br></p><p>D. 现实世界中数据对象的一对多联系可以采用线性结构表达<br></p></div>",
      "text": "6.[桂林电子科技大学2015年]27.关于数据结构的描述，正确的是(____ )\nA. 数据的逻辑结构可以划分为线性结构、树形结构和索引结构\nB. 一种逻辑结构可采用多种存储结构实现\nC. 一种存储结构只能实现一种逻辑结构\nD. 现实世界中数据对象的一对多联系可以采用线性结构表达",
      "answers": [
        "B"
      ],
      "explanationHtml": "<span>同一逻辑结构（如树）可用不同存储结构（孩子表示法/双亲表示法）实现。选项A错误在于索引结构属于存储结构，选项D错误因一对多关系需用树形结构。\n\n</span>",
      "explanationText": "同一逻辑结构（如树）可用不同存储结构（孩子表示法/双亲表示法）实现。选项A错误在于索引结构属于存储结构，选项D错误因一对多关系需用树形结构。",
      "explanationSource": "原题解析",
      "chapter": 1,
      "tags": [
        "数据结构基本概念"
      ],
      "knowledgePoints": [
        "DS01-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0240",
      "sourceNumber": 240,
      "sourceId": "19507",
      "kind": "choice",
      "bodyHtml": "<div>7.[中国科学院大学2013年]28.链表不具有的特点是(<span class=\"blank\">____</span> )<br><p>A. 插入、删除操作不需要移动元素<br></p><p>B. 可随机访问任一元素<br></p><p>C. 不必事先估计存储空间<br></p><p>D. 所需空间与线性表长度成正比<br></p></div>",
      "text": "7.[中国科学院大学2013年]28.链表不具有的特点是(____ )\nA. 插入、删除操作不需要移动元素\nB. 可随机访问任一元素\nC. 不必事先估计存储空间\nD. 所需空间与线性表长度成正比",
      "answers": [
        "B"
      ],
      "explanationHtml": "<span>链表通过指针实现顺序存取，随机访问需要遍历（时间复杂度O(n)）。顺序表支持随机访问（时间复杂度O(1)），此为两者核心区别。\n</span>",
      "explanationText": "链表通过指针实现顺序存取，随机访问需要遍历（时间复杂度O(n)）。顺序表支持随机访问（时间复杂度O(1)），此为两者核心区别。",
      "explanationSource": "原题解析",
      "chapter": 2,
      "tags": [
        "顺序表与链表"
      ],
      "knowledgePoints": [
        "DS02-049"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0241",
      "sourceNumber": 241,
      "sourceId": "19502",
      "kind": "choice",
      "bodyHtml": "<div><p>16.<span>[全国联考 2021年]</span> 已知头指针 h 指向一个带头节点的非空单循环链表，节点结构为 [data|next]，其中 next 是指向直接后继节点的指针，p 是尾指针，q 是临时指针。现要删除该链表的第一个元素，正确的语句序列是(<span class=\"blank\">____</span> )。<br><br></p><p>A.  h-&gt;next=h-&gt;next-&gt;next; q=h-&gt;next; free(q);<br></p><p>B.  q=h-&gt;next; h-&gt;next=h-&gt;next-&gt;next; free(q);<br></p><p>C.  q=h-&gt;next; h-&gt;next=q-&gt;next; if(p!=q)p=h; free(q);<br></p><p>D.  q=h-&gt;next; h-&gt;next=q-&gt;next; if(p==q)p=h; free(q);<br><br></p></div>",
      "text": "16.[全国联考 2021年] 已知头指针 h 指向一个带头节点的非空单循环链表，节点结构为 [data|next]，其中 next 是指向直接后继节点的指针，p 是尾指针，q 是临时指针。现要删除该链表的第一个元素，正确的语句序列是(____ )。\nA.  h->next=h->next->next; q=h->next; free(q);\nB.  q=h->next; h->next=h->next->next; free(q);\nC.  q=h->next; h->next=q->next; if(p!=q)p=h; free(q);\nD.  q=h->next; h->next=q->next; if(p==q)p=h; free(q);",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>先保存首元q=h-&gt;next，再让h-&gt;next=q-&gt;next。若q也是尾结点，删除后只剩头结点，必须p=h，最后释放q；要在释放前读取链接及判断。</p>",
      "explanationText": "先保存首元q=h->next，再让h->next=q->next。若q也是尾结点，删除后只剩头结点，必须p=h，最后释放q；要在释放前读取链接及判断。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "循环链表"
      ],
      "knowledgePoints": [
        "DS02-044"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0242",
      "sourceNumber": 242,
      "sourceId": "19501",
      "kind": "choice",
      "bodyHtml": "<div><p>17.<span>[常州大学 2022年]</span> 设某数据结构的二元组形式表示为 A=(D,R), D={01,02,03,04,05,06,07,08,09}, R={r}, r={&lt;01,02&gt;,&lt;01,03&gt;,&lt;01,04&gt;,&lt;02,05&gt;,&lt;02,06&gt;,&lt;03,07&gt;,&lt;03,08&gt;,&lt;03,09&gt;}，则数据结构 A 是(<span class=\"blank\">____</span> )。<br><br></p><p>A.  线性结构<br></p><p>B.  树形结构<br></p><p>C.  物理结构<br></p><p>D.  图形结构<br><br></p></div>",
      "text": "17.[常州大学 2022年] 设某数据结构的二元组形式表示为 A=(D,R), D={01,02,03,04,05,06,07,08,09}, R={r}, r={<01,02>,<01,03>,<01,04>,<02,05>,<02,06>,<03,07>,<03,08>,<03,09>}，则数据结构 A 是(____ )。\nA.  线性结构\nB.  树形结构\nC.  物理结构\nD.  图形结构",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>01是根，分别连接02、03、04，后两级各元素有唯一双亲，呈一对多的树形层次关系，属于树形结构。</p>",
      "explanationText": "01是根，分别连接02、03、04，后两级各元素有唯一双亲，呈一对多的树形层次关系，属于树形结构。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "数据结构基本概念"
      ],
      "knowledgePoints": [
        "DS01-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0243",
      "sourceNumber": 243,
      "sourceId": "19500",
      "kind": "choice",
      "bodyHtml": "<div><p>18. <span>[广东财经大学 2022年] </span>线性表的顺序存储结构中，数据元素的逻辑位置和物理位置的关系是(<span class=\"blank\">____</span> )。<br><br></p><p>A.  不一致的<br></p><p>B.  一致的<br></p><p>C.  大致相同<br></p><p>D.  个别元素相同<br><br></p></div>",
      "text": "18. [广东财经大学 2022年] 线性表的顺序存储结构中，数据元素的逻辑位置和物理位置的关系是(____ )。\nA.  不一致的\nB.  一致的\nC.  大致相同\nD.  个别元素相同",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>顺序存储用连续地址表示相邻元素，逻辑次序与物理存放次序一致。它不意味着元素值必须有序。</p>",
      "explanationText": "顺序存储用连续地址表示相邻元素，逻辑次序与物理存放次序一致。它不意味着元素值必须有序。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "顺序表与链表"
      ],
      "knowledgePoints": [
        "DS02-003"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0244",
      "sourceNumber": 244,
      "sourceId": "19499",
      "kind": "choice",
      "bodyHtml": "<div><p>19.[广东财经大学] 表长为 n 的顺序存储的线性表,当在任何位置删除一个元素的概率相等时,删除一个元素所需移动元素的平均个数为(<span class=\"blank\">____</span> )。<br><br></p><p>A.  (n-1)/2<br></p><p>B.  n/2<br></p><p>C.  (n+1)/2<br></p><p>D.  n<br><br></p></div>",
      "text": "19.[广东财经大学] 表长为 n 的顺序存储的线性表,当在任何位置删除一个元素的概率相等时,删除一个元素所需移动元素的平均个数为(____ )。\nA.  (n-1)/2\nB.  n/2\nC.  (n+1)/2\nD.  n",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>删除第i个元素要将后面n−i个元素前移。对i=1…n取等概率平均，得到(n−1)/2。</p>",
      "explanationText": "删除第i个元素要将后面n−i个元素前移。对i=1…n取等概率平均，得到(n−1)/2。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "删除与移动次数"
      ],
      "knowledgePoints": [
        "DS02-008"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0245",
      "sourceNumber": 245,
      "sourceId": "19498",
      "kind": "choice",
      "bodyHtml": "<div><p>20.<span><span></span><span>[河北建筑工程学院 2021 年]</span><span></span></span> 在单链表指针为 p 的节点之后插入指针为 s 的节点,正确的操作是(<span class=\"blank\">____</span> )。<br><br></p><p>A.  p-&gt;next=s; s-&gt;next=p-&gt;next;<br></p><p>B.  s-&gt;next=p-&gt;next; p-&gt;next=s;<br></p><p>C.  p-&gt;next=s; p-&gt;next=s-&gt;next;<br></p><p>D.  p-&gt;next=s-&gt;next; p-&gt;next=s;<br><br></p></div>",
      "text": "20.[河北建筑工程学院 2021 年] 在单链表指针为 p 的节点之后插入指针为 s 的节点,正确的操作是(____ )。\nA.  p->next=s; s->next=p->next;\nB.  s->next=p->next; p->next=s;\nC.  p->next=s; p->next=s->next;\nD.  p->next=s->next; p->next=s;",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>先令s-&gt;next保存p原来的后继，再令p-&gt;next=s。若先覆盖p-&gt;next再用它赋给s-&gt;next，会让s指向自身并丢失原后继。</p>",
      "explanationText": "先令s->next保存p原来的后继，再令p->next=s。若先覆盖p->next再用它赋给s->next，会让s指向自身并丢失原后继。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "插入与指针操作"
      ],
      "knowledgePoints": [
        "DS02-021"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0246",
      "sourceNumber": 246,
      "sourceId": "19497",
      "kind": "choice",
      "bodyHtml": "<div><p>21.<span><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mtext>[昆明理工大学 2021 年]</mtext></mrow></semantics></math></span> 以下数据结构中哪一个是非线性结构? (<span class=\"blank\">____</span> )<br><br></p><p>A.  队列<br></p><p>B.  栈<br></p><p>C.  线性表<br></p><p>D.  二叉树<br><br></p></div>",
      "text": "21.[昆明理工大学 2021 年] 以下数据结构中哪一个是非线性结构? (____ )\nA.  队列\nB.  栈\nC.  线性表\nD.  二叉树",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>二叉树允许一个结点有两个孩子，属于非线性结构；栈、队列虽限制操作位置，逻辑上仍是线性表。</p>",
      "explanationText": "二叉树允许一个结点有两个孩子，属于非线性结构；栈、队列虽限制操作位置，逻辑上仍是线性表。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "逻辑结构分类"
      ],
      "knowledgePoints": [
        "DS01-005"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 6,
          "sourceTitle": "数据结构类型判断",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=6&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0247",
      "sourceNumber": 247,
      "sourceId": "19496",
      "kind": "choice",
      "bodyHtml": "<div><p>1.[全国联考2023年] 现有非空双向链表 L，其节点结构为：[prev|data|next]，`prev` 是指向直接前驱节点的指针，`next` 是指向直接后继节点的指针。若要在 L 中指针 p 所指向的节点（非尾节点）之后插入指针 s 指向的新节点，则在执行了语句序列“s-&gt;next = p-&gt;next; p-&gt;next = s;”后，下列语句序列中还需要执行的是(<span class=\"blank\">____</span> )。<br></p><p>A.  s-&gt;next-&gt;prev = p; s-&gt;prev = p;<br></p><p>B.  p-&gt;next-&gt;prev = s; s-&gt;prev = p;<br></p><p>C.  s-&gt;prev = s-&gt;next-&gt;prev; s-&gt;next-&gt;prev = s;<br></p><p>D.  p-&gt;next-&gt;prev = s-&gt;prev; s-&gt;next-&gt;prev = p;<br></p></div>",
      "text": "1.[全国联考2023年] 现有非空双向链表 L，其节点结构为：[prev|data|next]，`prev` 是指向直接前驱节点的指针，`next` 是指向直接后继节点的指针。若要在 L 中指针 p 所指向的节点（非尾节点）之后插入指针 s 指向的新节点，则在执行了语句序列“s->next = p->next; p->next = s;”后，下列语句序列中还需要执行的是(____ )。\nA.  s->next->prev = p; s->prev = p;\nB.  p->next->prev = s; s->prev = p;\nC.  s->prev = s->next->prev; s->next->prev = s;\nD.  p->next->prev = s->prev; s->next->prev = p;",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>完成两个next赋值后，还要把s的前驱设为p，并让原后继的前驱改为s。C先通过s-&gt;next-&gt;prer取得仍为p的旧前驱，再修改后继的prer，保持双向关系。</p>",
      "explanationText": "完成两个next赋值后，还要把s的前驱设为p，并让原后继的前驱改为s。C先通过s->next->prer取得仍为p的旧前驱，再修改后继的prer，保持双向关系。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "双链表改链"
      ],
      "knowledgePoints": [
        "DS02-039"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0248",
      "sourceNumber": 248,
      "sourceId": "19489",
      "kind": "choice",
      "bodyHtml": "<div><p>7.求整数n(n≥0)阶乘的算法如下,其时间复杂度是<span class=\"blank\">____</span> </p><pre>int fact(int n){\n    if(n&lt;=1)\n        return 1;\n    return n*fact(n-1)\n}</pre><p>A.O(log2n)<br></p><p>B.O(n)</p><p>C.O(nlog2n)</p><p>D.O(n^2)</p></div>",
      "text": "7.求整数n(n≥0)阶乘的算法如下,其时间复杂度是____ \nint fact(int n){\n    if(n<=1)\n        return 1;\n    return n*fact(n-1)\n}\nA.O(log2n)\nB.O(n)\nC.O(nlog2n)\nD.O(n^2)",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>递归每次将n减1，到n≤1停止，调用次数与n成正比，每层除递归外只做常数工作，时间O(n)。调用栈空间也为O(n)。</p>",
      "explanationText": "递归每次将n减1，到n≤1停止，调用次数与n成正比，每层除递归外只做常数工作，时间O(n)。调用栈空间也为O(n)。",
      "explanationSource": "整理补充解析",
      "chapter": 6,
      "tags": [
        "递归复杂度"
      ],
      "knowledgePoints": [
        "DS06-014"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0249",
      "sourceNumber": 249,
      "sourceId": "19488",
      "kind": "choice",
      "bodyHtml": "<div><p>6.已知两个长度分别为m和n的升序链表,若将它们合并为一个长度为m+n的降序链表,则最坏情况下的时间复杂度是<span class=\"blank\">____</span> </p><p>A.O(n)</p><p>B.O(mn)</p><p>C.O(min(m,n))</p><p>D.O(max(m,n))</p></div>",
      "text": "6.已知两个长度分别为m和n的升序链表,若将它们合并为一个长度为m+n的降序链表,则最坏情况下的时间复杂度是____ \nA.O(n)\nB.O(mn)\nC.O(min(m,n))\nD.O(max(m,n))",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>两个升序链表同步比较，取较小值头插到结果表即可逆向合并；全部结点处理一次，为O(m+n)。因max(m,n)≤m+n≤2max(m,n)，选项中的O(max(m,n))与它同阶。</p>",
      "explanationText": "两个升序链表同步比较，取较小值头插到结果表即可逆向合并；全部结点处理一次，为O(m+n)。因max(m,n)≤m+n≤2max(m,n)，选项中的O(max(m,n))与它同阶。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "有序链表归并"
      ],
      "knowledgePoints": [
        "DS02-035"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0250",
      "sourceNumber": 250,
      "sourceId": "19487",
      "kind": "choice",
      "bodyHtml": "<div><p>5.下列程序段的时间复杂度是<span class=\"blank\">____</span> </p><pre>count=0;\nfor(k=1;k&lt;=n;k*=2)\n    for(j=1;j&lt;=n;j++)\n        count++;</pre><p>A.O(log2n)</p><p>B.O(n)</p><p>C.O(nlog2n)</p><p>D.O(n^2)</p></div>",
      "text": "5.下列程序段的时间复杂度是____ \ncount=0;\nfor(k=1;k<=n;k*=2)\n    for(j=1;j<=n;j++)\n        count++;\nA.O(log2n)\nB.O(n)\nC.O(nlog2n)\nD.O(n^2)",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>外层k每次乘2，共O(log n)轮，每轮内层都完整执行n次，乘积为O(n log n)。</p>",
      "explanationText": "外层k每次乘2，共O(log n)轮，每轮内层都完整执行n次，乘积为O(n log n)。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "时间复杂度"
      ],
      "knowledgePoints": [
        "DS01-025"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0251",
      "sourceNumber": 251,
      "sourceId": "19486",
      "kind": "choice",
      "bodyHtml": "<div><p>4.下列函数的时间复杂度是<span class=\"blank\">____</span> </p><pre>int func(int n){\n    int i=0,sum=0;\n    while(sum&lt;n)\n        sum+=++i;\n    return i;\n}</pre><p>A.O(log2n)</p><p>B.O(n^(1/2))</p><p>C.O(n)</p><p>D.O(nlog2n)</p></div>",
      "text": "4.下列函数的时间复杂度是____ \nint func(int n){\n    int i=0,sum=0;\n    while(sum<n)\n        sum+=++i;\n    return i;\n}\nA.O(log2n)\nB.O(n^(1/2))\nC.O(n)\nD.O(nlog2n)",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>执行k轮后sum=1+2+…+k=k(k+1)/2。达到n时k约为√(2n)，故时间O(√n)。</p>",
      "explanationText": "执行k轮后sum=1+2+…+k=k(k+1)/2。达到n时k约为√(2n)，故时间O(√n)。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "时间复杂度"
      ],
      "knowledgePoints": [
        "DS01-025"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0252",
      "sourceNumber": 252,
      "sourceId": "19485",
      "kind": "choice",
      "bodyHtml": "<div><p>3.设n是描述问题规模的非负整数,下列程序段的时间复杂度是<span class=\"blank\">____</span> </p><pre>x=0;\nwhile(n&gt;=(x+1)*(x+1))\n    x=x+1;</pre><p>A.O(log2n)<br></p><p>B.O(n^(1/2))</p><p>C.O(n)</p><p>D.O(n^2)</p></div>",
      "text": "3.设n是描述问题规模的非负整数,下列程序段的时间复杂度是____ \nx=0;\nwhile(n>=(x+1)*(x+1))\n    x=x+1;\nA.O(log2n)\nB.O(n^(1/2))\nC.O(n)\nD.O(n^2)",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>循环直到(x+1)²大于n，x约增加到√n，执行次数为O(√n)。</p>",
      "explanationText": "循环直到(x+1)²大于n，x约增加到√n，执行次数为O(√n)。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "时间复杂度"
      ],
      "knowledgePoints": [
        "DS01-025"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0253",
      "sourceNumber": 253,
      "sourceId": "19484",
      "kind": "choice",
      "bodyHtml": "<div><p>2.下列程序段的时间复杂度是<span class=\"blank\">____</span> </p><pre>int sum=0;\nfor(int i=1;i&lt;n;i*=2)\n    for(int j=0;j&lt;i;j++)\n        sum++;</pre><p>A.O(log2n)</p><p>B.O(n)</p><p>C.O(nlog2n)</p><p>D.O(n^2)</p></div>",
      "text": "2.下列程序段的时间复杂度是____ \nint sum=0;\nfor(int i=1;i<n;i*=2)\n    for(int j=0;j<i;j++)\n        sum++;\nA.O(log2n)\nB.O(n)\nC.O(nlog2n)\nD.O(n^2)",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>内层长度随外层i倍增，总执行次数为1+2+4+…，最大项小于n，总和小于2n，为O(n)，不能把每轮都当作n次。</p>",
      "explanationText": "内层长度随外层i倍增，总执行次数为1+2+4+…，最大项小于n，总和小于2n，为O(n)，不能把每轮都当作n次。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "时间复杂度"
      ],
      "knowledgePoints": [
        "DS01-025"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0254",
      "sourceNumber": 254,
      "sourceId": "19483",
      "kind": "choice",
      "bodyHtml": "<div><p>1.下列对顺序存储的有序表(长度为n)实现给定操作的算法中，平均时间复杂度为O(1)的是</p><p>A.查找包含指定值元素的算法</p><p>B.插人包含指定值元素的算法</p><p>C.删除第i(1≤i≤n)个元素的算法</p><p>D.获取第i(1≤i<span>≤</span>n)个元素的算法</p></div>",
      "text": "1.下列对顺序存储的有序表(长度为n)实现给定操作的算法中，平均时间复杂度为O(1)的是\nA.查找包含指定值元素的算法\nB.插人包含指定值元素的算法\nC.删除第i(1≤i≤n)个元素的算法\nD.获取第i(1≤i≤n)个元素的算法",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>顺序存储可由基址和下标直接定位第i个元素，时间O(1)。按值查找、为插入或删除移动元素都不具备同样的平均常数保证。</p>",
      "explanationText": "顺序存储可由基址和下标直接定位第i个元素，时间O(1)。按值查找、为插入或删除移动元素都不具备同样的平均常数保证。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "顺序表与链表"
      ],
      "knowledgePoints": [
        "DS02-049"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0255",
      "sourceNumber": 255,
      "sourceId": "19444",
      "kind": "choice",
      "bodyHtml": "<div><p>10. 下列时间复杂度中最坏的是  <span class=\"blank\">____</span> </p><p>A. O(1）<br>\n       B. O(n）<br>\n       C. O(log<sub>2</sub>n）<br>\n       D. O(n<sup>2</sup>）</p></div>",
      "text": "10. 下列时间复杂度中最坏的是  ____ \nA. O(1）\n       B. O(n）\n       C. O(log2n）\n       D. O(n2）",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>比较渐近增长率：常数&lt;对数&lt;线性&lt;平方，所以给出的O(n²)增长最快。此处“最坏”指选项中的增长数量级比较。</p>",
      "explanationText": "比较渐近增长率：常数<对数<线性<平方，所以给出的O(n²)增长最快。此处“最坏”指选项中的增长数量级比较。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "时间复杂度"
      ],
      "knowledgePoints": [
        "DS01-025"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0256",
      "sourceNumber": 256,
      "sourceId": "19443",
      "kind": "choice",
      "bodyHtml": "<div><p>14. 计算机算法指的是  <span class=\"blank\">____</span> </p><p>A. 计算方法<br>\n       B. 排序方法<br>\n       C. 解决某一问题的有限运算序列<br>\n       D. 调度方法</p></div>",
      "text": "14. 计算机算法指的是  ____ \nA. 计算方法\n       B. 排序方法\n       C. 解决某一问题的有限运算序列\n       D. 调度方法",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>算法是解决一类问题的有限、明确、可执行的步骤序列，不局限于排序或调度。</p>",
      "explanationText": "算法是解决一类问题的有限、明确、可执行的步骤序列，不局限于排序或调度。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "算法特性"
      ],
      "knowledgePoints": [
        "DS01-012"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0257",
      "sourceNumber": 257,
      "sourceId": "19442",
      "kind": "choice",
      "bodyHtml": "<div><p>13. 若一个算法的时间复杂度用 T(n) 表示，其中 n 的含义是  <span class=\"blank\">____</span> </p><p>A. 问题规模<br>\n       B. 语句条数<br>\n       C. 循环层数<br>\n       D. 函数数量</p></div>",
      "text": "13. 若一个算法的时间复杂度用 T(n) 表示，其中 n 的含义是  ____ \nA. 问题规模\n       B. 语句条数\n       C. 循环层数\n       D. 函数数量",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>n表示输入或问题的规模，例如元素个数，不是源代码行数、函数数或循环的层数。</p>",
      "explanationText": "n表示输入或问题的规模，例如元素个数，不是源代码行数、函数数或循环的层数。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "时间复杂度"
      ],
      "knowledgePoints": [
        "DS01-025"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0258",
      "sourceNumber": 258,
      "sourceId": "19441",
      "kind": "choice",
      "bodyHtml": "<div><p>12. 下列 T(n) 表示各算法中最耗时操作的执行次数，n 表示数据量，请按照时间复杂度从小到大排列，正确的是  <span class=\"blank\">____</span> </p><p>T<sub>1</sub>(n) = 100n + 200log<sub>2</sub>n <br>\n    T<sub>2</sub>(n) = 3n<sup>2</sup> <br>\n    T<sub>3</sub>(n) = 10,000,000 <br>\n    T<sub>4</sub>(n) = 300log<sub>2</sub>n</p><p>A. T<sub>1</sub> &lt; T<sub>2</sub> &lt; T<sub>3</sub> &lt; T<sub>4</sub><br>\n    B. T<sub>2</sub> &lt; T<sub>1</sub> &lt; T<sub>4</sub> &lt; T<sub>3</sub><br>\n    C. T<sub>3</sub> &lt; T<sub>4</sub> &lt; T<sub>1</sub> &lt; T<sub>2</sub><br>\n    D. T<sub>3</sub> &lt; T<sub>1</sub> &lt; T<sub>4</sub> &lt; T<sub>2</sub></p></div>",
      "text": "12. 下列 T(n) 表示各算法中最耗时操作的执行次数，n 表示数据量，请按照时间复杂度从小到大排列，正确的是  ____ \nT1(n) = 100n + 200log2n \n    T2(n) = 3n2 \n    T3(n) = 10,000,000 \n    T4(n) = 300log2n\nA. T1 < T2 < T3 < T4\n    B. T2 < T1 < T4 < T3\n    C. T3 < T4 < T1 < T2\n    D. T3 < T1 < T4 < T2",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>略去常数系数及低阶项，T3为O(1)，T4为O(log n)，T1为O(n)，T2为O(n²)，故T3&lt;T4&lt;T1&lt;T2。</p>",
      "explanationText": "略去常数系数及低阶项，T3为O(1)，T4为O(log n)，T1为O(n)，T2为O(n²)，故T3<T4<T1<T2。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "时间复杂度"
      ],
      "knowledgePoints": [
        "DS01-025"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0259",
      "sourceNumber": 259,
      "sourceId": "19440",
      "kind": "choice",
      "bodyHtml": "<div><p>11. 分析下面的程序，算法的时间复杂度为  <span class=\"blank\">____</span> </p><pre>for(k = 1; k &lt; n; k++)\n    for(j = 1; j &lt; n; j++)\n        x = x+1;</pre><p>A. O(2n)<br>\n       B. O(n)<br>\n       C. O(n<sup>2</sup>)<br>\n       D. O(log<sub>2</sub>n)</p></div>",
      "text": "11. 分析下面的程序，算法的时间复杂度为  ____ \nfor(k = 1; k < n; k++)\n    for(j = 1; j < n; j++)\n        x = x+1;\nA. O(2n)\n       B. O(n)\n       C. O(n2)\n       D. O(log2n)",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>两层循环各执行n−1次，总频度(n−1)²，主导项为n²，所以时间O(n²)。</p>",
      "explanationText": "两层循环各执行n−1次，总频度(n−1)²，主导项为n²，所以时间O(n²)。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "时间复杂度"
      ],
      "knowledgePoints": [
        "DS01-025"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0260",
      "sourceNumber": 260,
      "sourceId": "19439",
      "kind": "choice",
      "bodyHtml": "<div><p>9. 下列说法正确的是  <span class=\"blank\">____</span> </p><p>A. 一个算法空间复杂度大，时间复杂度一定大<br>\n       B. 一个算法空间复杂度大，时间复杂度一定小<br>\n       C. 一个算法时间复杂度大，空间复杂度一定大<br>\n       D. 一个算法时间复杂度与空间复杂度无直接关系</p></div>",
      "text": "9. 下列说法正确的是  ____ \nA. 一个算法空间复杂度大，时间复杂度一定大\n       B. 一个算法空间复杂度大，时间复杂度一定小\n       C. 一个算法时间复杂度大，空间复杂度一定大\n       D. 一个算法时间复杂度与空间复杂度无直接关系",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>时间复杂度与空间复杂度分别衡量操作数量和辅助存储，可能用空间换时间，也可能两者都增大，没有必然的大小对应关系。</p>",
      "explanationText": "时间复杂度与空间复杂度分别衡量操作数量和辅助存储，可能用空间换时间，也可能两者都增大，没有必然的大小对应关系。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "数据结构基本概念"
      ],
      "knowledgePoints": [
        "DS01-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0261",
      "sourceNumber": 261,
      "sourceId": "19438",
      "kind": "choice",
      "bodyHtml": "<div><p>8. 设 n 是描述问题规模的非负整数。下面程序片段的时间复杂度是  <span class=\"blank\">____</span> </p><pre>x = 2;\nwhile(x &lt; n/2)\n    x = 2*x;</pre><p>A. O(log<sub>2</sub>n）<br>\n    B. O(n）<br>\n    C. O(nlog<sub>2</sub>n）<br>\n    D. O(n<sup>2</sup>）</p></div>",
      "text": "8. 设 n 是描述问题规模的非负整数。下面程序片段的时间复杂度是  ____ \nx = 2;\nwhile(x < n/2)\n    x = 2*x;\nA. O(log2n）\n    B. O(n）\n    C. O(nlog2n）\n    D. O(n2）",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>变量每轮翻倍，约经过log₂n轮达到边界，所以时间O(log n)；边界中的常数倍不影响数量级。</p>",
      "explanationText": "变量每轮翻倍，约经过log₂n轮达到边界，所以时间O(log n)；边界中的常数倍不影响数量级。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "时间复杂度"
      ],
      "knowledgePoints": [
        "DS01-025"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0262",
      "sourceNumber": 262,
      "sourceId": "19323",
      "kind": "choice",
      "bodyHtml": "<div><p>设某个线性表有n个元素，在以下运算中，<span class=\"blank\">____</span> 在顺序表上实现比在链表上实现效率更高。<br>A.输出第i（i&lt;=n &amp;&amp; i&gt;=1）个元素的值<br>B.顺序输出所有n个元素的值<br> C.交换第1个元素与第2个元素的值<br> D.求第1个值为x的元素的逻辑序号<br></p></div>",
      "text": "设某个线性表有n个元素，在以下运算中，____ 在顺序表上实现比在链表上实现效率更高。\nA.输出第i（i<=n && i>=1）个元素的值\nB.顺序输出所有n个元素的值\n C.交换第1个元素与第2个元素的值\n D.求第1个值为x的元素的逻辑序号",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>顺序表通过下标O(1)访问第i项，链表需从头走到第i项，通常O(n)。顺序输出、按值查找通常都需线性扫描。</p>",
      "explanationText": "顺序表通过下标O(1)访问第i项，链表需从头走到第i项，通常O(n)。顺序输出、按值查找通常都需线性扫描。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "顺序表与链表"
      ],
      "knowledgePoints": [
        "DS02-049"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0263",
      "sourceNumber": 263,
      "sourceId": "19322",
      "kind": "choice",
      "bodyHtml": "<div><p>以下关于单链表叙述正确的是<span class=\"blank\">____</span> </p><p>ⅰ.结点除自身信息以外还包括指针域，存储密度小于顺序表</p><p>ⅱ.找第i个结点的时间为O(1)</p><p>ⅲ.在插入、删除运算时不必移动结点</p><p>A.仅i、iii<br>B.仅i、ii<br> C.仅ii、iii<br> D.仅i、ii、iii</p></div>",
      "text": "以下关于单链表叙述正确的是____ \nⅰ.结点除自身信息以外还包括指针域，存储密度小于顺序表\nⅱ.找第i个结点的时间为O(1)\nⅲ.在插入、删除运算时不必移动结点\nA.仅i、iii\nB.仅i、ii\n C.仅ii、iii\n D.仅i、ii、iii",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>链表有额外指针域，存储密度低于顺序表；定位第i结点需要逐个沿链访问；找到位置后插删只改指针而无须移动其他结点，故Ⅰ、Ⅲ正确。</p>",
      "explanationText": "链表有额外指针域，存储密度低于顺序表；定位第i结点需要逐个沿链访问；找到位置后插删只改指针而无须移动其他结点，故Ⅰ、Ⅲ正确。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "插入与指针操作"
      ],
      "knowledgePoints": [
        "DS02-028"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0264",
      "sourceNumber": 264,
      "sourceId": "19320",
      "kind": "choice",
      "bodyHtml": "<div><p>在一个长度为n的顺序表中向第i个元素（1&lt;=i &amp;&amp; i&lt;=(n+1)）之前插入一个新元素时需要向后移动<span class=\"blank\">____</span> 个元素。<br>A.n-i<br>B.n-i+1<br> C.n-i-1<br> D.i<br></p></div>",
      "text": "在一个长度为n的顺序表中向第i个元素（1<=i && i<=(n+1)）之前插入一个新元素时需要向后移动____ 个元素。\nA.n-i\nB.n-i+1\n C.n-i-1\n D.i",
      "answers": [
        "B"
      ],
      "explanationHtml": "<span><p>在第i个元素之前插入一个新元素时，元素a<sub>i</sub>~a<sub>n</sub>都需要向后移动。</p></span>",
      "explanationText": "在第i个元素之前插入一个新元素时，元素ai~an都需要向后移动。",
      "explanationSource": "原题解析",
      "chapter": 2,
      "tags": [
        "插入与指针操作"
      ],
      "knowledgePoints": [
        "DS02-007"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0265",
      "sourceNumber": 265,
      "sourceId": "19319",
      "kind": "choice",
      "bodyHtml": "<div><p>顺序表具有随机存取特性指的是<span class=\"blank\">____</span> <br>A.查找值为x的元素与顺序表中元素的个数n无关<br>B.查找值为x的元素与顺序表中元素的个数n有关 <br> C.查找序号为i的元素与顺序表中元素的个数n无关 <br> D.查找序号为i的元素与顺序表中元素的个数n有关</p></div>",
      "text": "顺序表具有随机存取特性指的是____ \nA.查找值为x的元素与顺序表中元素的个数n无关\nB.查找值为x的元素与顺序表中元素的个数n有关 \n C.查找序号为i的元素与顺序表中元素的个数n无关 \n D.查找序号为i的元素与顺序表中元素的个数n有关",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>随机存取指已知序号i时能直接计算地址，代价与n无关；已知值x时的查找不是按序号随机访问。</p>",
      "explanationText": "随机存取指已知序号i时能直接计算地址，代价与n无关；已知值x时的查找不是按序号随机访问。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "随机访问与顺序访问"
      ],
      "knowledgePoints": [
        "DS02-003"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0266",
      "sourceNumber": 266,
      "sourceId": "19317",
      "kind": "choice",
      "bodyHtml": "<div><p>设某个线性表有n个元素，在以下运算中，<span class=\"blank\">____</span> 在顺序表上实现比在链表上实现效率更高。<br>A.输出第i（i&lt;=n &amp;&amp; i&gt;=1）个元素的值<br>B.顺序输出所有n个元素的值<br> C.交换第1个元素与第2个元素的值<br> D.求第1个值为x的元素的逻辑序号<br></p></div>",
      "text": "设某个线性表有n个元素，在以下运算中，____ 在顺序表上实现比在链表上实现效率更高。\nA.输出第i（i<=n && i>=1）个元素的值\nB.顺序输出所有n个元素的值\n C.交换第1个元素与第2个元素的值\n D.求第1个值为x的元素的逻辑序号",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>顺序表通过下标O(1)访问第i项，链表需从头走到第i项，通常O(n)。顺序输出、按值查找通常都需线性扫描。</p>",
      "explanationText": "顺序表通过下标O(1)访问第i项，链表需从头走到第i项，通常O(n)。顺序输出、按值查找通常都需线性扫描。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "顺序表与链表"
      ],
      "knowledgePoints": [
        "DS02-049"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0267",
      "sourceNumber": 267,
      "sourceId": "19316",
      "kind": "choice",
      "bodyHtml": "<div><p>以下关于单链表叙述正确的是<span class=\"blank\">____</span> </p><p>ⅰ.结点除自身信息以外还包括指针域，存储密度小于顺序表</p><p>ⅱ.找第i个结点的时间为O(1)</p><p>ⅲ.在插入、删除运算时不必移动结点</p><p>A.仅i、iii<br>B.仅i、ii<br> C.仅ii、iii<br> D.仅i、ii、iii</p></div>",
      "text": "以下关于单链表叙述正确的是____ \nⅰ.结点除自身信息以外还包括指针域，存储密度小于顺序表\nⅱ.找第i个结点的时间为O(1)\nⅲ.在插入、删除运算时不必移动结点\nA.仅i、iii\nB.仅i、ii\n C.仅ii、iii\n D.仅i、ii、iii",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>链表有额外指针域，存储密度低于顺序表；定位第i结点需要逐个沿链访问；找到位置后插删只改指针而无须移动其他结点，故Ⅰ、Ⅲ正确。</p>",
      "explanationText": "链表有额外指针域，存储密度低于顺序表；定位第i结点需要逐个沿链访问；找到位置后插删只改指针而无须移动其他结点，故Ⅰ、Ⅲ正确。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "插入与指针操作"
      ],
      "knowledgePoints": [
        "DS02-028"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0268",
      "sourceNumber": 268,
      "sourceId": "19314",
      "kind": "choice",
      "bodyHtml": "<div><p>在一个长度为n的顺序表中向第i个元素（1&lt;=i &amp;&amp; i&lt;=(n+1)）之前插入一个新元素时需要向后移动<span class=\"blank\">____</span> 个元素。<br>A.n-i<br>B.n-i+1<br> C.n-i-1<br> D.i<br></p></div>",
      "text": "在一个长度为n的顺序表中向第i个元素（1<=i && i<=(n+1)）之前插入一个新元素时需要向后移动____ 个元素。\nA.n-i\nB.n-i+1\n C.n-i-1\n D.i",
      "answers": [
        "B"
      ],
      "explanationHtml": "<span><p>在第i个元素之前插入一个新元素时，元素a<sub>i</sub>~a<sub>n</sub>都需要向后移动。</p></span>",
      "explanationText": "在第i个元素之前插入一个新元素时，元素ai~an都需要向后移动。",
      "explanationSource": "原题解析",
      "chapter": 2,
      "tags": [
        "插入与指针操作"
      ],
      "knowledgePoints": [
        "DS02-007"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0269",
      "sourceNumber": 269,
      "sourceId": "19313",
      "kind": "choice",
      "bodyHtml": "<div><p>顺序表具有随机存取特性指的是<span class=\"blank\">____</span> <br>A.查找值为x的元素与顺序表中元素的个数n无关<br>B.查找值为x的元素与顺序表中元素的个数n有关 <br> C.查找序号为i的元素与顺序表中元素的个数n无关 <br> D.查找序号为i的元素与顺序表中元素的个数n有关</p></div>",
      "text": "顺序表具有随机存取特性指的是____ \nA.查找值为x的元素与顺序表中元素的个数n无关\nB.查找值为x的元素与顺序表中元素的个数n有关 \n C.查找序号为i的元素与顺序表中元素的个数n无关 \n D.查找序号为i的元素与顺序表中元素的个数n有关",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>随机存取指已知序号i时能直接计算地址，代价与n无关；已知值x时的查找不是按序号随机访问。</p>",
      "explanationText": "随机存取指已知序号i时能直接计算地址，代价与n无关；已知值x时的查找不是按序号随机访问。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "随机访问与顺序访问"
      ],
      "knowledgePoints": [
        "DS02-003"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0270",
      "sourceNumber": 270,
      "sourceId": "18182",
      "kind": "choice",
      "bodyHtml": "<div><p>下列程序段的时间复杂度是<span class=\"blank\">____</span> </p><pre>int sum=0;\nfor(int i=1;i&lt;n;i*=2)\n    for(int j=0;j&lt;i;j++)\n        sum++;</pre><p>A. O(logn)<br>B. O(n)<br> C. O(nlogn) </p><p>D. O(n<sup>2</sup>)</p></div>",
      "text": "下列程序段的时间复杂度是____ \nint sum=0;\nfor(int i=1;i<n;i*=2)\n    for(int j=0;j<i;j++)\n        sum++;\nA. O(logn)\nB. O(n)\n C. O(nlogn) \nD. O(n2)",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>内层长度随外层i倍增，总执行次数为1+2+4+…，最大项小于n，总和小于2n，为O(n)，不能把每轮都当作n次。</p>",
      "explanationText": "内层长度随外层i倍增，总执行次数为1+2+4+…，最大项小于n，总和小于2n，为O(n)，不能把每轮都当作n次。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "时间复杂度"
      ],
      "knowledgePoints": [
        "DS01-025"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0271",
      "sourceNumber": 271,
      "sourceId": "18181",
      "kind": "choice",
      "bodyHtml": "<div><p>设n是描述问题规模的非负整数，下列程序段的时间复杂度是<span class=\"blank\">____</span> </p><pre>x=2;\nwhile(x&lt;n/2)\n    x=2*x;</pre><p>A. O(log<sub>2</sub>n)<br>B. O(n)</p><p>C. O(nlog<sub>2</sub>n) </p><p>D. O(n<sup>2</sup>)</p></div>",
      "text": "设n是描述问题规模的非负整数，下列程序段的时间复杂度是____ \nx=2;\nwhile(x<n/2)\n    x=2*x;\nA. O(log2n)\nB. O(n)\nC. O(nlog2n) \nD. O(n2)",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>变量每轮翻倍，约经过log₂n轮达到边界，所以时间O(log n)；边界中的常数倍不影响数量级。</p>",
      "explanationText": "变量每轮翻倍，约经过log₂n轮达到边界，所以时间O(log n)；边界中的常数倍不影响数量级。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "时间复杂度"
      ],
      "knowledgePoints": [
        "DS01-025"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0272",
      "sourceNumber": 272,
      "sourceId": "18180",
      "kind": "choice",
      "bodyHtml": "<div><p>下列程序段的时间复杂度为<span class=\"blank\">____</span> </p><pre>if(n&gt;0){\n    for(int i=0;i&lt;n;i++)\n      for(int j=0;j&lt;n;j++)\n          printf(&quot;输入数据大于或等于零\\n&quot;);\n}else{\n    for(int k=0;k&lt;n;k++)\n       printf(&quot;输入数据小于零\\n&quot;);\n}</pre><p>A. O(n<sup>2</sup>)<br>B. O(n)<br> C. O(1)<br> D. O(nlogn)</p></div>",
      "text": "下列程序段的时间复杂度为____ \nif(n>0){\n    for(int i=0;i<n;i++)\n      for(int j=0;j<n;j++)\n          printf(\"输入数据大于或等于零\\n\");\n}else{\n    for(int k=0;k<n;k++)\n       printf(\"输入数据小于零\\n\");\n}\nA. O(n2)\nB. O(n)\n C. O(1)\n D. O(nlogn)",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>n&gt;0时两层各n次的循环给出n²次操作，主导时间O(n²)。分析按题设规模增长，不把未执行的分支与执行分支相乘。</p>",
      "explanationText": "n>0时两层各n次的循环给出n²次操作，主导时间O(n²)。分析按题设规模增长，不把未执行的分支与执行分支相乘。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "时间复杂度"
      ],
      "knowledgePoints": [
        "DS01-025"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0273",
      "sourceNumber": 273,
      "sourceId": "18179",
      "kind": "choice",
      "bodyHtml": "<div><p>程序段如下：</p><pre>for(i=n-1;i&gt;1;i--)\n   for(j=1;j&lt;i;j++)\n       if(A[j]&gt;A[j+1])\n            A[j]与A[j+1]对换;</pre><p>其中n为正整数，则最后一行语句的频度在最坏情况下是<span class=\"blank\">____</span> <br>A. O(n)<br>B. O(nlogn)<br> C. O(n<sup>3</sup>)<br> D. O(n<sup>2</sup>)</p></div>",
      "text": "程序段如下：\nfor(i=n-1;i>1;i--)\n   for(j=1;j<i;j++)\n       if(A[j]>A[j+1])\n            A[j]与A[j+1]对换;\n其中n为正整数，则最后一行语句的频度在最坏情况下是____ \nA. O(n)\nB. O(nlogn)\n C. O(n3)\n D. O(n2)",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>最坏情况下每次比较都需交换，总次数为1+2+…+(n−2)，是平方数量级O(n²)。</p>",
      "explanationText": "最坏情况下每次比较都需交换，总次数为1+2+…+(n−2)，是平方数量级O(n²)。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "时间复杂度"
      ],
      "knowledgePoints": [
        "DS01-025"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0274",
      "sourceNumber": 274,
      "sourceId": "18178",
      "kind": "choice",
      "bodyHtml": "<div><p>以下算法的时间复杂度<span class=\"blank\">____</span> </p><pre>void fun(int n){\n    int i=1;\n    while(i&lt;=n)\n        i=i*2;\n}</pre><p>A. O(n)<br>B. O(n<sup>2</sup>)<br> C. O(nlog<sub>2</sub>n) </p><p>D. O(log<sub>2</sub>n)</p></div>",
      "text": "以下算法的时间复杂度____ \nvoid fun(int n){\n    int i=1;\n    while(i<=n)\n        i=i*2;\n}\nA. O(n)\nB. O(n2)\n C. O(nlog2n) \nD. O(log2n)",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>变量每轮翻倍，约经过log₂n轮达到边界，所以时间O(log n)；边界中的常数倍不影响数量级。</p>",
      "explanationText": "变量每轮翻倍，约经过log₂n轮达到边界，所以时间O(log n)；边界中的常数倍不影响数量级。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "时间复杂度"
      ],
      "knowledgePoints": [
        "DS01-025"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0275",
      "sourceNumber": 275,
      "sourceId": "18177",
      "kind": "choice",
      "bodyHtml": "<div><p>下列关于时间复杂度的函数中，时间复杂度最小的是<span class=\"blank\">____</span> <br>A. T<sub>1</sub>(n)=nlog<sub>2</sub>n+5000n<br>B. T<sub>2</sub>(n)=n<sup>2</sup>-8000n </p><p>C. T<sub>3</sub>(n)=nlog<sub>2</sub>n-6000n </p><p>D. T<sub>4</sub>(n)=20000log<sub>2</sub>n</p></div>",
      "text": "下列关于时间复杂度的函数中，时间复杂度最小的是____ \nA. T1(n)=nlog2n+5000n\nB. T2(n)=n2-8000n \nC. T3(n)=nlog2n-6000n \nD. T4(n)=20000log2n",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>T1、T3均由n log n主导，T2由n²主导，T4仅为log n；常数20000不改变渐近阶，因此T4最小。</p>",
      "explanationText": "T1、T3均由n log n主导，T2由n²主导，T4仅为log n；常数20000不改变渐近阶，因此T4最小。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "时间复杂度"
      ],
      "knowledgePoints": [
        "DS01-025"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0276",
      "sourceNumber": 276,
      "sourceId": "18176",
      "kind": "choice",
      "bodyHtml": "<div><p>若某算法的空间复杂度为O(1)，则表示该算法<span class=\"blank\">____</span> <br>A. 不需要任何辅助空间<br>B. 所需辅助空间大小与问题规模n无关<br> C. 不需要任何空间<br> D. 所需空间大小与问题规模n无关</p></div>",
      "text": "若某算法的空间复杂度为O(1)，则表示该算法____ \nA. 不需要任何辅助空间\nB. 所需辅助空间大小与问题规模n无关\n C. 不需要任何空间\n D. 所需空间大小与问题规模n无关",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>O(1)辅助空间表示辅助存储量不随输入规模增长，仍可使用固定数量的变量；不意味着没有空间，也不包括把输入本身说成恒定大小。</p>",
      "explanationText": "O(1)辅助空间表示辅助存储量不随输入规模增长，仍可使用固定数量的变量；不意味着没有空间，也不包括把输入本身说成恒定大小。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "辅助空间复杂度"
      ],
      "knowledgePoints": [
        "DS01-029"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0277",
      "sourceNumber": 277,
      "sourceId": "18175",
      "kind": "choice",
      "bodyHtml": "<div><p>下列关于数据结构的说法中，正确的是<span class=\"blank\">____</span> <br>A. 数据的逻辑结构独立于其存储结构<br>B. 数据的存储结构独立于其逻辑结构<br> C. 数据的逻辑结构唯一决定其存储结构<br> D. 数据结构仅由其逻辑结构和存储结构决定<br></p></div>",
      "text": "下列关于数据结构的说法中，正确的是____ \nA. 数据的逻辑结构独立于其存储结构\nB. 数据的存储结构独立于其逻辑结构\n C. 数据的逻辑结构唯一决定其存储结构\n D. 数据结构仅由其逻辑结构和存储结构决定",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>逻辑结构描述元素间关系，不依赖具体地址实现；同一种逻辑结构可采用不同存储结构。数据结构通常还包含数据运算。</p>",
      "explanationText": "逻辑结构描述元素间关系，不依赖具体地址实现；同一种逻辑结构可采用不同存储结构。数据结构通常还包含数据运算。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "数据结构基本概念"
      ],
      "knowledgePoints": [
        "DS01-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0278",
      "sourceNumber": 278,
      "sourceId": "18174",
      "kind": "choice",
      "bodyHtml": "<div><p>以下属于逻辑结构的是<span class=\"blank\">____</span> <br>A. 顺序表<br>B. 哈希表<br> C. 有序表<br> D. 单链表<br></p></div>",
      "text": "以下属于逻辑结构的是____ \nA. 顺序表\nB. 哈希表\n C. 有序表\n D. 单链表",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>有序表规定元素之间的逻辑次序关系，可以用顺序或链式方式实现。顺序表、单链表、哈希表都已指定具体存储组织。</p>",
      "explanationText": "有序表规定元素之间的逻辑次序关系，可以用顺序或链式方式实现。顺序表、单链表、哈希表都已指定具体存储组织。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "数据结构基本概念"
      ],
      "knowledgePoints": [
        "DS01-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0279",
      "sourceNumber": 279,
      "sourceId": "18173",
      "kind": "choice",
      "bodyHtml": "<div><p>下列函数的时间复杂度是<span class=\"blank\">____</span> </p><pre>int func(int n){\n    int i=0,sum=0;\n    while(sum&lt;n) sum += ++i;\n    return i;</pre><p>A. O(logn)<br>B. O(n<sup>1/2</sup>)<br> C. O(n)<br> D. O(nlogn)<br></p></div>",
      "text": "下列函数的时间复杂度是____ \nint func(int n){\n    int i=0,sum=0;\n    while(sum<n) sum += ++i;\n    return i;\nA. O(logn)\nB. O(n1/2)\n C. O(n)\n D. O(nlogn)",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>执行k轮后sum=1+2+…+k=k(k+1)/2。达到n时k约为√(2n)，故时间O(√n)。</p>",
      "explanationText": "执行k轮后sum=1+2+…+k=k(k+1)/2。达到n时k约为√(2n)，故时间O(√n)。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "时间复杂度"
      ],
      "knowledgePoints": [
        "DS01-025"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0280",
      "sourceNumber": 280,
      "sourceId": "18172",
      "kind": "choice",
      "bodyHtml": "<div><p>下列程序的时间复杂度是<span class=\"blank\">____</span> </p><pre>int count=0;\nfor(int k=1;k&lt;=n;k*=2)\n    for(int j=1;j&lt;=n;j++)\n        count++;</pre><p>A. O(log<sub>2</sub>n)<br>B. O(n)<br> C. O(nlog<sub>2</sub>n)<br> D. O(n<sup>2</sup>)<br></p></div>",
      "text": "下列程序的时间复杂度是____ \nint count=0;\nfor(int k=1;k<=n;k*=2)\n    for(int j=1;j<=n;j++)\n        count++;\nA. O(log2n)\nB. O(n)\n C. O(nlog2n)\n D. O(n2)",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>外层k每次乘2，共O(log n)轮，每轮内层都完整执行n次，乘积为O(n log n)。</p>",
      "explanationText": "外层k每次乘2，共O(log n)轮，每轮内层都完整执行n次，乘积为O(n log n)。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "时间复杂度"
      ],
      "knowledgePoints": [
        "DS01-025"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0281",
      "sourceNumber": 281,
      "sourceId": "18171",
      "kind": "choice",
      "bodyHtml": "<div><p>某算法的时间复杂度为O(n<sup>2</sup>)，表明该算法为<span class=\"blank\">____</span> <br>A. 问题规模是n<sup>2</sup><br>B. 执行时间等于n<sup>2</sup><br> C. 执行时间与n<sup>2</sup>成正比<br> D. 问题规模与n<sup>2</sup>成正比</p></div>",
      "text": "某算法的时间复杂度为O(n2)，表明该算法为____ \nA. 问题规模是n2\nB. 执行时间等于n2\n C. 执行时间与n2成正比\n D. 问题规模与n2成正比",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>原题按常见教材的简写选C，意在表达平方数量级。严格说O(n²)只给出渐近上界，并不必然表示执行时间与n²精确成正比；紧确增长应区分Θ记号。</p>",
      "explanationText": "原题按常见教材的简写选C，意在表达平方数量级。严格说O(n²)只给出渐近上界，并不必然表示执行时间与n²精确成正比；紧确增长应区分Θ记号。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "时间复杂度"
      ],
      "knowledgePoints": [
        "DS01-025"
      ],
      "reviewNote": "原选项把大O上界写成成正比，严格数学意义下并不等价。",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0282",
      "sourceNumber": 282,
      "sourceId": "18170",
      "kind": "choice",
      "bodyHtml": "<div><p>有以下算法，其时间复杂度为<span class=\"blank\">____</span> </p><pre>void fun(int n){\n    int i=0;\n    while(i*i*i&lt;=n)\n        i++;\n}</pre><p>A. O(n)<br>B. O(nlogn)<br> C. <img src=\"assets/3c54239fa055d70d.png\" alt=\"题目配图\" loading=\"lazy\"><br></p><p>D.<img src=\"assets/052476ff62352d45.png\" alt=\"题目配图\" loading=\"lazy\"></p></div>",
      "text": "有以下算法，其时间复杂度为____ \nvoid fun(int n){\n    int i=0;\n    while(i*i*i<=n)\n        i++;\n}\nA. O(n)\nB. O(nlogn)\n C. \nD.",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>循环到i³超过n，i约为n^(1/3)，执行次数为O(n^(1/3))，对应图片中的C。这里只做数学频度分析，不运行题目代码。</p>",
      "explanationText": "循环到i³超过n，i约为n^(1/3)，执行次数为O(n^(1/3))，对应图片中的C。这里只做数学频度分析，不运行题目代码。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "时间复杂度"
      ],
      "knowledgePoints": [
        "DS01-025"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0283",
      "sourceNumber": 283,
      "sourceId": "18169",
      "kind": "choice",
      "bodyHtml": "<div><p>设n是描述问题规模的非负整数，下列程序段的时间复杂度是<span class=\"blank\">____</span> </p><pre>x=0;\nwhile(n&gt;=(x+1)*(x+1))\n    x=x+1;</pre><p>A. O(log<em>n</em>)<br>B. O(n<sup>1/2</sup>)<br> C. O(n)<br> D. O(n<sup>2</sup>)</p></div>",
      "text": "设n是描述问题规模的非负整数，下列程序段的时间复杂度是____ \nx=0;\nwhile(n>=(x+1)*(x+1))\n    x=x+1;\nA. O(logn)\nB. O(n1/2)\n C. O(n)\n D. O(n2)",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>循环直到(x+1)²大于n，x约增加到√n，执行次数为O(√n)。</p>",
      "explanationText": "循环直到(x+1)²大于n，x约增加到√n，执行次数为O(√n)。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "时间复杂度"
      ],
      "knowledgePoints": [
        "DS01-025"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0284",
      "sourceNumber": 284,
      "sourceId": "18168",
      "kind": "choice",
      "bodyHtml": "<div><p>4. 在n个元素的线性表的数组表示中，以下时间复杂度为O(1)的操作是<span class=\"blank\">____</span> .</p><p>I 访问第i个结点(1&lt;=i&lt;=n)和求第i个结点的直接前驱(2&lt;=i&lt;=n)</p><p>II 在最后一个结点后插入一个新的结点</p><p>III 删除第1个结点</p><p>IV 在第i个结点后插入一个结点(1&lt;=i&lt;=n)</p><p>A. I<br>B. II,III<br> C. I,II<br> D. I,II,III</p><p><br></p><br><p><br></p><p><br></p></div>",
      "text": "4. 在n个元素的线性表的数组表示中，以下时间复杂度为O(1)的操作是____ .\nI 访问第i个结点(1<=i<=n)和求第i个结点的直接前驱(2<=i<=n)\nII 在最后一个结点后插入一个新的结点\nIII 删除第1个结点\nIV 在第i个结点后插入一个结点(1<=i<=n)\nA. I\nB. II,III\n C. I,II\n D. I,II,III",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>顺序表按下标访问及求相邻项为O(1)；在已有足够容量时尾插无须移动其他元素，也为O(1)。删首项和任意中间位置插入通常要移动O(n)项。</p>",
      "explanationText": "顺序表按下标访问及求相邻项为O(1)；在已有足够容量时尾插无须移动其他元素，也为O(1)。删首项和任意中间位置插入通常要移动O(n)项。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "插入与指针操作"
      ],
      "knowledgePoints": [
        "DS02-028"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0285",
      "sourceNumber": 285,
      "sourceId": "18167",
      "kind": "choice",
      "bodyHtml": "<div><p>在一个单链表中，已知q所指结点是p所指结点的前驱结点，若在q和p之间插入结点s，则应该执行<span class=\"blank\">____</span> </p><p>A.s-&gt;next=p-&gt;next;p-&gt;next=s;                 </p><p>B.p-&gt;next=s-&gt;next; s-&gt;next=p;</p><p>C.p-&gt;next=s;s-&gt;next=q;</p><p>D.s-&gt;next=p;q-&gt;next=s;</p><p><br> </p></div>",
      "text": "在一个单链表中，已知q所指结点是p所指结点的前驱结点，若在q和p之间插入结点s，则应该执行____ \nA.s->next=p->next;p->next=s;                 \nB.p->next=s->next; s->next=p;\nC.p->next=s;s->next=q;\nD.s->next=p;q->next=s;",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>最终应形成q→s→p。已知q和p两个指针时，设置q-&gt;next=s与s-&gt;next=p即可；不能让s链接到p的后继而跳过p。</p>",
      "explanationText": "最终应形成q→s→p。已知q和p两个指针时，设置q->next=s与s->next=p即可；不能让s链接到p的后继而跳过p。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "插入与指针操作"
      ],
      "knowledgePoints": [
        "DS02-021"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0286",
      "sourceNumber": 286,
      "sourceId": "18166",
      "kind": "choice",
      "bodyHtml": "<div><p><span>对于一个头指针为head</span><span>的带头结点的单链表，判定该表为空表的条件是______<span class=\"blank\">____</span> ；</span></p><p><span><span></span></span></p><p><span><span><span>A. head==NULL</span><br><span>B. head-&gt;next == NULL</span><br><span>C. head-&gt;next == head</span><br><span>D. head!=NULL</span></span></span></p><p><span><span><span></span></span></span></p><p><span>对于不带头结点的单链表，则判定空表的条件为<span class=\"blank\">____</span> .</span></p><p><span></span></p><p><span></span></p><p><span>A. head==NULL<br>B. head-&gt;next == NULL<br>C. head-&gt;next == head<br>D. head!=NULL</span></p><p><span></span></p><p><span><br></span><br></p><p><br><br></p></div>",
      "text": "对于一个头指针为head的带头结点的单链表，判定该表为空表的条件是__________ ；\nA. head==NULL\nB. head->next == NULL\nC. head->next == head\nD. head!=NULL\n对于不带头结点的单链表，则判定空表的条件为____ .\nA. head==NULL\nB. head->next == NULL\nC. head->next == head\nD. head!=NULL",
      "answers": [
        "B",
        "A"
      ],
      "explanationHtml": "<p>带头结点时head仍指向头结点，空表是head-&gt;next==NULL；不带头结点时空表没有任何结点，条件为head==NULL。两空依次B、A。</p>",
      "explanationText": "带头结点时head仍指向头结点，空表是head->next==NULL；不带头结点时空表没有任何结点，条件为head==NULL。两空依次B、A。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "头结点与空表"
      ],
      "knowledgePoints": [
        "DS02-020"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B",
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0287",
      "sourceNumber": 287,
      "sourceId": "18165",
      "kind": "choice",
      "bodyHtml": "<div><p><span>下列对顺序存储的有序表 (长度为 n)实现给定操作的算法中平均时间复杂度为 O(1)的是 </span><span class=\"blank\">____</span> <br>A. <span>查找包含指定值元素的值</span> <br>B. <span>插入包含指定值元素的算法</span> <br> C. <span>删除第 i 个元素的算法</span> <br> D. <span>获取第 i 个值的算法</span></p><p><br></p></div>",
      "text": "下列对顺序存储的有序表 (长度为 n)实现给定操作的算法中平均时间复杂度为 O(1)的是 ____ \nA. 查找包含指定值元素的值 \nB. 插入包含指定值元素的算法 \n C. 删除第 i 个元素的算法 \n D. 获取第 i 个值的算法",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>顺序存储可由基址和下标直接定位第i个元素，时间O(1)。按值查找、为插入或删除移动元素都不具备同样的平均常数保证。</p>",
      "explanationText": "顺序存储可由基址和下标直接定位第i个元素，时间O(1)。按值查找、为插入或删除移动元素都不具备同样的平均常数保证。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "顺序表与链表"
      ],
      "knowledgePoints": [
        "DS02-049"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0288",
      "sourceNumber": 288,
      "sourceId": "18164",
      "kind": "choice",
      "bodyHtml": "<div><p><span>现有非空双向链表 L，其结点结构为prer、data、next</span></p><p><span><img src=\"assets/126b97b3f145a640.png\" alt=\"1705390085850.png\" loading=\"lazy\"></span></p><p><span></span></p><p><span>prer\n 是指向前直接前驱结点的指针，next 是指向直接后继结点的指针。若要在 L 中指针 p 所指向的结点（ 非尾结点） 之后插入指针 s \n指向的新结点， 则在执行了语句序列： “s-&gt;next=p-&gt;next;p-&gt;next=s”，后，还要执行</span></p><p>A、s-&gt;next-&gt;prer=p; s-&gt;prer=p;</p><p>B、p-&gt;next-&gt;prer=s;s-&gt;prer=p;</p><p>C、s-&gt;prer=s-&gt;next-&gt;prer; s-&gt;next-&gt;prer=s;</p><p>D、p-&gt;next-&gt;prer=s-&gt;prer; s-&gt;next-&gt;prer=p;</p><p><span></span></p><p><br></p></div>",
      "text": "现有非空双向链表 L，其结点结构为prer、data、next\nprer\n 是指向前直接前驱结点的指针，next 是指向直接后继结点的指针。若要在 L 中指针 p 所指向的结点（ 非尾结点） 之后插入指针 s \n指向的新结点， 则在执行了语句序列： “s->next=p->next;p->next=s”，后，还要执行\nA、s->next->prer=p; s->prer=p;\nB、p->next->prer=s;s->prer=p;\nC、s->prer=s->next->prer; s->next->prer=s;\nD、p->next->prer=s->prer; s->next->prer=p;",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>完成两个next赋值后，还要把s的前驱设为p，并让原后继的前驱改为s。C先通过s-&gt;next-&gt;prer取得仍为p的旧前驱，再修改后继的prer，保持双向关系。</p>",
      "explanationText": "完成两个next赋值后，还要把s的前驱设为p，并让原后继的前驱改为s。C先通过s->next->prer取得仍为p的旧前驱，再修改后继的prer，保持双向关系。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "双链表改链"
      ],
      "knowledgePoints": [
        "DS02-039"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0289",
      "sourceNumber": 289,
      "sourceId": "18163",
      "kind": "choice",
      "bodyHtml": "<div><p>某个算法的时间复杂度为O(n<sup>2</sup>)，则表示该算法的<span class=\"blank\">____</span> <br>A. 问题规模是n<sup>2</sup></p><p>B. 执行时间等于n<sup>2</sup></p><p>C. 执行时间与n<sup>2</sup>成正比<br> D. 问题规模与n<sup>2</sup>成正比</p></div>",
      "text": "某个算法的时间复杂度为O(n2)，则表示该算法的____ \nA. 问题规模是n2\nB. 执行时间等于n2\nC. 执行时间与n2成正比\n D. 问题规模与n2成正比",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>原题按常见教材的简写选C，意在表达平方数量级。严格说O(n²)只给出渐近上界，并不必然表示执行时间与n²精确成正比；紧确增长应区分Θ记号。</p>",
      "explanationText": "原题按常见教材的简写选C，意在表达平方数量级。严格说O(n²)只给出渐近上界，并不必然表示执行时间与n²精确成正比；紧确增长应区分Θ记号。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "时间复杂度"
      ],
      "knowledgePoints": [
        "DS01-025"
      ],
      "reviewNote": "原选项把大O上界写成成正比，严格数学意义下并不等价。",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0290",
      "sourceNumber": 290,
      "sourceId": "18158",
      "kind": "choice",
      "bodyHtml": "<div><p><span><span>求整</span><span>数 </span><span>n(n≥0)</span><span>阶乘的算法如下，其时间复杂度是</span></span> <span class=\"blank\">____</span> </p><p><span></span></p><pre>int fact(int n){\n    if (n&lt;=1) return 1; \n    return n*fact(n-1);\n}</pre><p>A. O(log<sub>2</sub>n)<br>B. O(n)<br> C. O(nlog<sub>2</sub>n)</p><p>D. O(n<sup>2</sup>)</p></div>",
      "text": "求整数 n(n≥0)阶乘的算法如下，其时间复杂度是 ____ \nint fact(int n){\n    if (n<=1) return 1; \n    return n*fact(n-1);\n}\nA. O(log2n)\nB. O(n)\n C. O(nlog2n)\nD. O(n2)",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>递归每次将n减1，到n≤1停止，调用次数与n成正比，每层除递归外只做常数工作，时间O(n)。调用栈空间也为O(n)。</p>",
      "explanationText": "递归每次将n减1，到n≤1停止，调用次数与n成正比，每层除递归外只做常数工作，时间O(n)。调用栈空间也为O(n)。",
      "explanationSource": "整理补充解析",
      "chapter": 6,
      "tags": [
        "递归复杂度"
      ],
      "knowledgePoints": [
        "DS06-014"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0291",
      "sourceNumber": 291,
      "sourceId": "15703",
      "kind": "choice",
      "bodyHtml": "<div>【2019统考真题】设主串 T=&#x27;abaabaabcabaabc&#x27;，模式串 S=&#x27;abaabc&#x27;，采用 KMP算法进行模式匹配，到匹配成功时为止，在匹配过程中进行的单个字符间的比较次数是<span class=\"blank\">____</span> <br>A. 9<br>B. 10<br>C. 12<br>D. 15</div>",
      "text": "【2019统考真题】设主串 T='abaabaabcabaabc'，模式串 S='abaabc'，采用 KMP算法进行模式匹配，到匹配成功时为止，在匹配过程中进行的单个字符间的比较次数是____ \nA. 9\nB. 10\nC. 12\nD. 15",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>按基本KMP：起初连续匹配5个字符，第6次比较在模式c处失配；模式回退到下标2，主串位置不变，随后4次比较匹配成功，共10次。这里不把next数组的预处理比较计入。</p>",
      "explanationText": "按基本KMP：起初连续匹配5个字符，第6次比较在模式c处失配；模式回退到下标2，主串位置不变，随后4次比较匹配成功，共10次。这里不把next数组的预处理比较计入。",
      "explanationSource": "整理补充解析",
      "chapter": 4,
      "tags": [
        "KMP与next回退"
      ],
      "knowledgePoints": [
        "DS04-019"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0292",
      "sourceNumber": 292,
      "sourceId": "15702",
      "kind": "choice",
      "bodyHtml": "<div>【2015统考真题】已知字符串S为&#x27;abaabaabacacaabaabcc&#x27;，模式串t为&#x27;abaabc&#x27;.采用KMP算法进行匹配，第一次出现“失配”（s[i]≠t[j]）时，i=j=5，则下次开始匹配时，i和j的值分别是<span class=\"blank\">____</span> <br>A. i=1,j=0<br>B. i=5，j=0<br>C. i=5,j=2<br>D. i=6,j=2</div>",
      "text": "【2015统考真题】已知字符串S为'abaabaabacacaabaabcc'，模式串t为'abaabc'.采用KMP算法进行匹配，第一次出现“失配”（s[i]≠t[j]）时，i=j=5，则下次开始匹配时，i和j的值分别是____ \nA. i=1,j=0\nB. i=5，j=0\nC. i=5,j=2\nD. i=6,j=2",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>按0起始下标和基本next定义，失配前模式的前5个字符为abaab，最长相等真前后缀为ab，长度2。主串i保持5，模式j退到2。</p>",
      "explanationText": "按0起始下标和基本next定义，失配前模式的前5个字符为abaab，最长相等真前后缀为ab，长度2。主串i保持5，模式j退到2。",
      "explanationSource": "整理补充解析",
      "chapter": 4,
      "tags": [
        "KMP与next回退"
      ],
      "knowledgePoints": [
        "DS04-019"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0293",
      "sourceNumber": 293,
      "sourceId": "15693",
      "kind": "choice",
      "bodyHtml": "<div>【2018统考真题】若栈S1中保存整数，栈S2中保存运算符，函数F（）依次执行下述各步操作:<br>1）从S1中依次弹出两个操作数a和b。<br>2）从S2中弹出一个运算符op。<br>3）执行相应的运算b op a。<br>4）将运算结果压入S1中。<br>假定S1中的操作数依次是5,8,3,2（2在栈顶），S2中的运算符依次是*、-、+（+在栈顶）。调用3次F()后，S1栈顶保存的值是<span class=\"blank\">____</span> <br>A. -15<br>B. 15<br>C. -20<br>D. 20</div>",
      "text": "【2018统考真题】若栈S1中保存整数，栈S2中保存运算符，函数F（）依次执行下述各步操作:\n1）从S1中依次弹出两个操作数a和b。\n2）从S2中弹出一个运算符op。\n3）执行相应的运算b op a。\n4）将运算结果压入S1中。\n假定S1中的操作数依次是5,8,3,2（2在栈顶），S2中的运算符依次是*、-、+（+在栈顶）。调用3次F()后，S1栈顶保存的值是____ \nA. -15\nB. 15\nC. -20\nD. 20",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>先弹a再弹b，计算的是b op a。三次运算依次为3+2=5，8−5=3，5×3=15。减法次序是易错点。</p>",
      "explanationText": "先弹a再弹b，计算的是b op a。三次运算依次为3+2=5，8−5=3，5×3=15。减法次序是易错点。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "表达式与运算符栈"
      ],
      "knowledgePoints": [
        "DS03-018"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0294",
      "sourceNumber": 294,
      "sourceId": "15692",
      "kind": "choice",
      "bodyHtml": "<div>【2017统考真题】下列关于栈的叙述中，错误的是（）。<br>I.采用非递归方式重写递归程序时必须使用栈<br>II.函数调用时，系统要用栈保存必要的信息<br>III.只要确定了入栈次序，即可确定出栈次序<br>IV.栈是一种受限的线性表，允许在其两端进行操作<span class=\"blank\">____</span> <br>A. 仅I<br>B. 仅I、II、III<br>C. 仅I、Ⅲ、IV<br>D. 仅II、III.IV</div>",
      "text": "【2017统考真题】下列关于栈的叙述中，错误的是（）。\nI.采用非递归方式重写递归程序时必须使用栈\nII.函数调用时，系统要用栈保存必要的信息\nIII.只要确定了入栈次序，即可确定出栈次序\nIV.栈是一种受限的线性表，允许在其两端进行操作____ \nA. 仅I\nB. 仅I、II、III\nC. 仅I、Ⅲ、IV\nD. 仅II、III.IV",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>Ⅰ错误：尾递归等可直接改循环，不总需要显式栈。Ⅱ成立。Ⅲ错误：入栈出栈可交错。Ⅳ错误：栈只在同一端操作，故错的是Ⅰ、Ⅲ、Ⅳ。</p>",
      "explanationText": "Ⅰ错误：尾递归等可直接改循环，不总需要显式栈。Ⅱ成立。Ⅲ错误：入栈出栈可交错。Ⅳ错误：栈只在同一端操作，故错的是Ⅰ、Ⅲ、Ⅳ。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "受限双端队列"
      ],
      "knowledgePoints": [
        "DS03-039"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0295",
      "sourceNumber": 295,
      "sourceId": "15691",
      "kind": "choice",
      "bodyHtml": "<div><p>【2016统考真题】设有如下图所示的火车车轨，入口和出口之间有n条轨道，列车的行进方向均为从左至右，列车可驶入任意一条轨道。现有编号为1~9的9列列车，驶入的次序依次是8,4,2,5,3,9,1,6,7.若期望驶出的次序依次为1~9，则n至少是<span class=\"blank\">____</span> </p><p><img src=\"assets/b259f7ca678a4afd.jpg\" alt=\"IMG_20241022_023502.jpg\" loading=\"lazy\"></p><p><br>A. 2<br>B. 3<br>C. 4<br>D. 5</p></div>",
      "text": "【2016统考真题】设有如下图所示的火车车轨，入口和出口之间有n条轨道，列车的行进方向均为从左至右，列车可驶入任意一条轨道。现有编号为1~9的9列列车，驶入的次序依次是8,4,2,5,3,9,1,6,7.若期望驶出的次序依次为1~9，则n至少是____ \nA. 2\nB. 3\nC. 4\nD. 5",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>每条轨道内部保持先进先出，需要将输入划分成递增子序列。8,4,2,1是长度4的递减子序列，至少需4轨；可分成[8,9]、[4,5,6,7]、[2,3]、[1]，4轨也足够。</p>",
      "explanationText": "每条轨道内部保持先进先出，需要将输入划分成递增子序列。8,4,2,1是长度4的递减子序列，至少需4轨；可分成[8,9]、[4,5,6,7]、[2,3]、[1]，4轨也足够。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "队列应用"
      ],
      "knowledgePoints": [
        "DS03-024"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0296",
      "sourceNumber": 296,
      "sourceId": "15690",
      "kind": "choice",
      "bodyHtml": "<div><p>【2015统考真题】已知程序如下：<br></p><pre>int S(int n) {\n    return (n&lt;=0)?0:S(n-1)+n; \n}\nvoid main() {\n    cout&lt;&lt;S(1); \n}</pre><p>程序运行时使用栈来保存调用过程的信息，自栈底到栈顶保存的信息依次对应的是<span class=\"blank\">____</span> <br>A. main()-S(1)-S(0)<br>B. S(0)-S(1)→main()<br>C. main()→S(0)→S(1)<br>D. S(1)→S(0)→main()<br></p></div>",
      "text": "【2015统考真题】已知程序如下：\nint S(int n) {\n    return (n<=0)?0:S(n-1)+n; \n}\nvoid main() {\n    cout<<S(1); \n}\n程序运行时使用栈来保存调用过程的信息，自栈底到栈顶保存的信息依次对应的是____ \nA. main()-S(1)-S(0)\nB. S(0)-S(1)→main()\nC. main()→S(0)→S(1)\nD. S(1)→S(0)→main()",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>调用尚未返回时，main先入栈，随后S(1)、S(0)依次压入。栈底到栈顶为main→S(1)→S(0)，返回时次序相反。</p>",
      "explanationText": "调用尚未返回时，main先入栈，随后S(1)、S(0)依次压入。栈底到栈顶为main→S(1)→S(0)，返回时次序相反。",
      "explanationSource": "整理补充解析",
      "chapter": 6,
      "tags": [
        "递归调用与工作栈"
      ],
      "knowledgePoints": [
        "DS06-009"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0297",
      "sourceNumber": 297,
      "sourceId": "15689",
      "kind": "choice",
      "bodyHtml": "<div>【2014统考真题】假设栈初始为空，将中级表达式a/b+（c*d-e*f）/g转换为等价的后级表达式的过程中，当扫描到f时，栈中的元素依次是<span class=\"blank\">____</span> <br>A. +（*-<br>B. +（-*<br>C. /+(*-*<br>D. /+-*</div>",
      "text": "【2014统考真题】假设栈初始为空，将中级表达式a/b+（c*d-e*f）/g转换为等价的后级表达式的过程中，当扫描到f时，栈中的元素依次是____ \nA. +（*-\nB. +（-*\nC. /+(*-*\nD. /+-*",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>扫描到f时，a/b对应的/以及c*d对应的*已弹出；当前尚未处理的运算符从栈底到栈顶是+、(、−、*。不要把操作数也放进运算符栈。</p>",
      "explanationText": "扫描到f时，a/b对应的/以及c*d对应的*已弹出；当前尚未处理的运算符从栈底到栈顶是+、(、−、*。不要把操作数也放进运算符栈。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "表达式与运算符栈"
      ],
      "knowledgePoints": [
        "DS03-018"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0298",
      "sourceNumber": 298,
      "sourceId": "15688",
      "kind": "choice",
      "bodyHtml": "<div>【2012统考真题】已知操作符包括 + - * / ( ) 。将中缀表达式a+b-a*((c+d)/e-f)+g转换为等价的后缀表达式ab+acd+e/f-*-g+时，用栈来存放暂时还不能确定运算次序的操作符。栈初始时为空时，转换过程中同时保存在栈中的操作符的最大个数是<span class=\"blank\">____</span> <br>A. 5<br>B. 7<br>C. 8<br>D. 11</div>",
      "text": "【2012统考真题】已知操作符包括 + - * / ( ) 。将中缀表达式a+b-a*((c+d)/e-f)+g转换为等价的后缀表达式ab+acd+e/f-*-g+时，用栈来存放暂时还不能确定运算次序的操作符。栈初始时为空时，转换过程中同时保存在栈中的操作符的最大个数是____ \nA. 5\nB. 7\nC. 8\nD. 11",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>转换中缀表达式时，扫描第二个左括号后的+，运算符栈可为−、*、(、(、+，达到5项；按优先级及时弹出后，不会同时保留全部运算符。</p>",
      "explanationText": "转换中缀表达式时，扫描第二个左括号后的+，运算符栈可为−、*、(、(、+，达到5项；按优先级及时弹出后，不会同时保留全部运算符。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "表达式与运算符栈"
      ],
      "knowledgePoints": [
        "DS03-018"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0299",
      "sourceNumber": 299,
      "sourceId": "15687",
      "kind": "choice",
      "bodyHtml": "<div>【2009 统考真题】为解决计算机主机与打印机之间速度不匹配的问题，通常设置一个打印数据缓冲区，主机将要输出的数据依次写入该缓冲区，而打印机则依次从该缓冲区中取出数据，该缓冲区的逻辑结构应该是<span class=\"blank\">____</span> <br>A. 栈<br>B. 队列<br>C. 树<br>D. 图</div>",
      "text": "【2009 统考真题】为解决计算机主机与打印机之间速度不匹配的问题，通常设置一个打印数据缓冲区，主机将要输出的数据依次写入该缓冲区，而打印机则依次从该缓冲区中取出数据，该缓冲区的逻辑结构应该是____ \nA. 栈\nB. 队列\nC. 树\nD. 图",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>缓冲区应保持数据按到达顺序输出，因此采用先进先出的队列。缓冲可暂时吸收主机与打印机的速率差。</p>",
      "explanationText": "缓冲区应保持数据按到达顺序输出，因此采用先进先出的队列。缓冲可暂时吸收主机与打印机的速率差。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "队列应用"
      ],
      "knowledgePoints": [
        "DS03-024"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0300",
      "sourceNumber": 300,
      "sourceId": "15686",
      "kind": "choice",
      "bodyHtml": "<div>【2021统考真题】初始为空的队列Q的一端仅能进行入队操作，另外一端既能进行入队操作又能进行出队操作。若Q的入队序列是1，2,3,4，5，则不能得到的出队序列是<span class=\"blank\">____</span> <br>A. 5,4,3,1,2<br>B. 5,3,1,2,4<br>C. 4,2,1,3,5<br>D. 4,1，3,2，5</div>",
      "text": "【2021统考真题】初始为空的队列Q的一端仅能进行入队操作，另外一端既能进行入队操作又能进行出队操作。若Q的入队序列是1，2,3,4，5，则不能得到的出队序列是____ \nA. 5,4,3,1,2\nB. 5,3,1,2,4\nC. 4,2,1,3,5\nD. 4,1，3,2，5",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>为先输出4，1、2、3必须暂留队内，剩余相对序列若要成为1,3,2，则在依次从两端插入1,2,3时无法构成：3最后插入，只能位于两端，不能在中间。故4,1,3,2,5不可能。</p>",
      "explanationText": "为先输出4，1、2、3必须暂留队内，剩余相对序列若要成为1,3,2，则在依次从两端插入1,2,3时无法构成：3最后插入，只能位于两端，不能在中间。故4,1,3,2,5不可能。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "受限双端队列"
      ],
      "knowledgePoints": [
        "DS03-039"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0301",
      "sourceNumber": 301,
      "sourceId": "15685",
      "kind": "choice",
      "bodyHtml": "<div>【2018统考真题】现有队列Q与栈S，初始时Q中的元素依次是1,2,3,4,5,6（1在队头），S为空。若仅允许下列3种操作：①出队并输出出队元素；②出队并将出队元素入栈；③出栈并输出出栈元素，则不能得到的输出序列是<span class=\"blank\">____</span> <br>A. 1,2,5,6,4,3<br>B. 2,3,4,5,6,1<br>C. 3,4,5,6,1,2<br>D. 6,5,4,3,2,1</div>",
      "text": "【2018统考真题】现有队列Q与栈S，初始时Q中的元素依次是1,2,3,4,5,6（1在队头），S为空。若仅允许下列3种操作：①出队并输出出队元素；②出队并将出队元素入栈；③出栈并输出出栈元素，则不能得到的输出序列是____ \nA. 1,2,5,6,4,3\nB. 2,3,4,5,6,1\nC. 3,4,5,6,1,2\nD. 6,5,4,3,2,1",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>若先输出3、4、5、6，1、2此前已依次压入栈，栈顶为2。它们最后只能按2、1弹出，不能得到C中的1、2。</p>",
      "explanationText": "若先输出3、4、5、6，1、2此前已依次压入栈，栈顶为2。它们最后只能按2、1弹出，不能得到C中的1、2。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "出入栈序列"
      ],
      "knowledgePoints": [
        "DS03-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0302",
      "sourceNumber": 302,
      "sourceId": "15684",
      "kind": "choice",
      "bodyHtml": "<div><p>【2014统考真题】循环队列放在一维数组A[0..M-1]中，end1指向队头元素，end2指向队尾元素的后一个位置。假设队列两端均可进行入队和出队操作，队列中最多能容纳M-1 个元素。初始时为空。下列判断队空和队满的条件中，正确的是<span class=\"blank\">____</span> <br>A. 队空：end1==end2; 队满：end1==(end2+1) mod M<br>B. 队空：end1==end2; 队满：end2==(end1+1) mod (M-1)<br>C. 队空：end2==(end1+1) mod M;队满：end1==(end2+1) mod M</p><p>D. 队空：end1==(end2+1) mod M;队满：end2==(end1+1) mod (M-1)</p></div>",
      "text": "【2014统考真题】循环队列放在一维数组A[0..M-1]中，end1指向队头元素，end2指向队尾元素的后一个位置。假设队列两端均可进行入队和出队操作，队列中最多能容纳M-1 个元素。初始时为空。下列判断队空和队满的条件中，正确的是____ \nA. 队空：end1==end2; 队满：end1==(end2+1) mod M\nB. 队空：end1==end2; 队满：end2==(end1+1) mod (M-1)\nC. 队空：end2==(end1+1) mod M;队满：end1==(end2+1) mod M\nD. 队空：end1==(end2+1) mod M;队满：end2==(end1+1) mod (M-1)",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>保留一个空位：队空时两指针相等；队满时队尾下一位置与队头相等，即(end2+1)%M=end1。允许两端操作不改变这种边界表示。</p>",
      "explanationText": "保留一个空位：队空时两指针相等；队满时队尾下一位置与队头相等，即(end2+1)%M=end1。允许两端操作不改变这种边界表示。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "循环队列边界"
      ],
      "knowledgePoints": [
        "DS03-028"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0303",
      "sourceNumber": 303,
      "sourceId": "15683",
      "kind": "choice",
      "bodyHtml": "<div>【2011 统考真题】已知循环队列存储在一维数组 A[O..n-1]中，且队列非空时 front和rear分别指向队头元素和队尾元素。若初始时队列为空，且要求第一个进入队列的元素存储在A[O]处，则初始时front和rear的值分别是<span class=\"blank\">____</span> <br>A. 0,0<br>B. 0，n-1<br>C. n-1，0<br>D. n-1,n-1</div>",
      "text": "【2011 统考真题】已知循环队列存储在一维数组 A[O..n-1]中，且队列非空时 front和rear分别指向队头元素和队尾元素。若初始时队列为空，且要求第一个进入队列的元素存储在A[O]处，则初始时front和rear的值分别是____ \nA. 0,0\nB. 0，n-1\nC. n-1，0\nD. n-1,n-1",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>front要指向首元素A[0]，初值设0；rear指向实际队尾，入队时先向前循环移动，所以初值为n−1，首次加一取模后为0。</p>",
      "explanationText": "front要指向首元素A[0]，初值设0；rear指向实际队尾，入队时先向前循环移动，所以初值为n−1，首次加一取模后为0。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "循环队列边界"
      ],
      "knowledgePoints": [
        "DS03-028"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0304",
      "sourceNumber": 304,
      "sourceId": "15682",
      "kind": "choice",
      "bodyHtml": "<div>【2010 统考真题】某队列允许在其两端进行入队操作，但仅允许在一端进行出队操作。若元素a,b,c，d，e依次入此队列后再进行出队操作，则不可能得到的出队序列是<span class=\"blank\">____</span> <br>A. b,a,c,d,e<br>B. d,b,a,c,e<br>C. d,b,c,a,e<br>D. e, c, b, a, d</div>",
      "text": "【2010 统考真题】某队列允许在其两端进行入队操作，但仅允许在一端进行出队操作。若元素a,b,c，d，e依次入此队列后再进行出队操作，则不可能得到的出队序列是____ \nA. b,a,c,d,e\nB. d,b,a,c,e\nC. d,b,c,a,e\nD. e, c, b, a, d",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>所有元素入队后才出队，双端插入只允许后来元素成为当前两端之一。C中a,b,c的相对次序为b,c,a，而最后插入的c却处于中间，无法由两端插入构成。</p>",
      "explanationText": "所有元素入队后才出队，双端插入只允许后来元素成为当前两端之一。C中a,b,c的相对次序为b,c,a，而最后插入的c却处于中间，无法由两端插入构成。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "受限双端队列"
      ],
      "knowledgePoints": [
        "DS03-039"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0305",
      "sourceNumber": 305,
      "sourceId": "15681",
      "kind": "choice",
      "bodyHtml": "<div>【2022统考真题】给定有限符号集S，in和out均为S中所有元素的任意排列。对于初始为空的栈ST，下列叙述中，正确的是<span class=\"blank\">____</span> <br>A. 若in是ST的入栈序列，则不能判断out是否为其可能的出栈序列<br>B. 若out是ST的出栈序列，则不能判断in是否为其可能的入栈序列<br>C. 若in是ST的入栈序列，out是对应in的出栈序列，则in与out一定不同<br>D. 若in是ST的入栈序列，out是对应in的出栈序列，则in与out可能互为倒序</div>",
      "text": "【2022统考真题】给定有限符号集S，in和out均为S中所有元素的任意排列。对于初始为空的栈ST，下列叙述中，正确的是____ \nA. 若in是ST的入栈序列，则不能判断out是否为其可能的出栈序列\nB. 若out是ST的出栈序列，则不能判断in是否为其可能的入栈序列\nC. 若in是ST的入栈序列，out是对应in的出栈序列，则in与out一定不同\nD. 若in是ST的入栈序列，out是对应in的出栈序列，则in与out可能互为倒序",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>全部元素先入栈再连续出栈，就能得到输入的逆序；逐个入栈后立即出栈，又能得到原序。给定输入输出序列可以通过栈模拟判断是否合法。</p>",
      "explanationText": "全部元素先入栈再连续出栈，就能得到输入的逆序；逐个入栈后立即出栈，又能得到原序。给定输入输出序列可以通过栈模拟判断是否合法。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "出入栈序列"
      ],
      "knowledgePoints": [
        "DS03-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0306",
      "sourceNumber": 306,
      "sourceId": "15680",
      "kind": "choice",
      "bodyHtml": "<div>【2020 统考真题】对空栈S进行 Push和 Pop操作，入栈序列为a,b，c，d， e，经过Push.Push, Pop. Push,Pop、 Push, Push、Pop 操作后得到的出栈序列是<span class=\"blank\">____</span> <br>A. b,a,c<br>B. b,a,e<br>C. b,c,a<br>D. b,c,e</div>",
      "text": "【2020 统考真题】对空栈S进行 Push和 Pop操作，入栈序列为a,b，c，d， e，经过Push.Push, Pop. Push,Pop、 Push, Push、Pop 操作后得到的出栈序列是____ \nA. b,a,c\nB. b,a,e\nC. b,c,a\nD. b,c,e",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>按操作逐步追踪：压a、压b、弹b；压c、弹c；压d、压e、弹e，因此输出b,c,e。</p>",
      "explanationText": "按操作逐步追踪：压a、压b、弹b；压c、弹c；压d、压e、弹e，因此输出b,c,e。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "出入栈序列"
      ],
      "knowledgePoints": [
        "DS03-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0307",
      "sourceNumber": 307,
      "sourceId": "15679",
      "kind": "choice",
      "bodyHtml": "<div>【2013统考真题】一个栈的入栈序列为1，2,3,…，n，出栈序列是P1，P2，P3, …, Pn. 若P2=3，则P3可能取值的个数是<span class=\"blank\">____</span> <br>A. n-3<br>B. n-2<br>C. n-1<br>D. 无法确定</div>",
      "text": "【2013统考真题】一个栈的入栈序列为1，2,3,…，n，出栈序列是P1，P2，P3, …, Pn. 若P2=3，则P3可能取值的个数是____ \nA. n-3\nB. n-2\nC. n-1\nD. 无法确定",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>若第二个出栈的是3，第三个可以是除3以外的任一元素。要第三个为1可先出2；要第三个为2可先出1；要第三个为k&gt;3可先出1、再出3后压到k。共n−1种。</p>",
      "explanationText": "若第二个出栈的是3，第三个可以是除3以外的任一元素。要第三个为1可先出2；要第三个为2可先出1；要第三个为k>3可先出1、再出3后压到k。共n−1种。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "出入栈序列"
      ],
      "knowledgePoints": [
        "DS03-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0308",
      "sourceNumber": 308,
      "sourceId": "15678",
      "kind": "choice",
      "bodyHtml": "<div><p>【2011统考真题】元素a,b,c,d,e依次进入初始为空的栈中，若元素进栈后可停留、可出栈直到所有元素都出栈，则在所有可能的出栈序列中，以元素d开头的序列个数是<span class=\"blank\">____</span> <br>A. 3<br>B. 4<br>C. 5<br>D. 6</p></div>",
      "text": "【2011统考真题】元素a,b,c,d,e依次进入初始为空的栈中，若元素进栈后可停留、可出栈直到所有元素都出栈，则在所有可能的出栈序列中，以元素d开头的序列个数是____ \nA. 3\nB. 4\nC. 5\nD. 6",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>d先出意味着a,b,c已压栈。剩余的c,b,a必须按此相对次序弹出，新元素e可插在这3项之前、之间或之后，共4种。</p>",
      "explanationText": "d先出意味着a,b,c已压栈。剩余的c,b,a必须按此相对次序弹出，新元素e可插在这3项之前、之间或之后，共4种。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "出入栈序列"
      ],
      "knowledgePoints": [
        "DS03-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0309",
      "sourceNumber": 309,
      "sourceId": "15677",
      "kind": "choice",
      "bodyHtml": "<div><p>【2010统考真题】若元素a,b,c,d,e,f依次进栈，允许进栈、退栈操作交替进行，但不允许连续3次进行退栈操作，不可能得到的出栈序列是<span class=\"blank\">____</span> <br>A. dcebfa<br>B. cbdaef<br>C. beaefd<br>D. afedcb</p></div>",
      "text": "【2010统考真题】若元素a,b,c,d,e,f依次进栈，允许进栈、退栈操作交替进行，但不允许连续3次进行退栈操作，不可能得到的出栈序列是____ \nA. dcebfa\nB. cbdaef\nC. beaefd\nD. afedcb",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>D先输出a再输出f，意味着b,c,d,e,f都已入栈；f之后再连续输出e、d、c、b，没有新元素可压栈打断，必然违反不能连续3次出栈的限制。</p>",
      "explanationText": "D先输出a再输出f，意味着b,c,d,e,f都已入栈；f之后再连续输出e、d、c、b，没有新元素可压栈打断，必然违反不能连续3次出栈的限制。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "出入栈序列"
      ],
      "knowledgePoints": [
        "DS03-002"
      ],
      "reviewNote": "选项C含重复e，原文疑似将c误写为e，可对照Q0170；判题保留原答案D。",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0310",
      "sourceNumber": 310,
      "sourceId": "15676",
      "kind": "choice",
      "bodyHtml": "<div><p>【2009统考真题】设栈S和队列Q的初始状态均为空，元素abcdefg依次进入栈S.若每个元素出栈后立即进入队列Q，且7个元素出队的顺序是 bdcfeag，则栈S的容量至少是<span class=\"blank\">____</span> <br>A. 1<br>B. 2<br>C. 3<br>D. 4</p></div>",
      "text": "【2009统考真题】设栈S和队列Q的初始状态均为空，元素abcdefg依次进入栈S.若每个元素出栈后立即进入队列Q，且7个元素出队的顺序是 bdcfeag，则栈S的容量至少是____ \nA. 1\nB. 2\nC. 3\nD. 4",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>模拟目标出栈序列b,d,c,f,e,a,g：等待b时栈为a,b；等待d时为a,c,d；等待f时为a,e,f，最大同时3项，故至少容量3。</p>",
      "explanationText": "模拟目标出栈序列b,d,c,f,e,a,g：等待b时栈为a,b；等待d时为a,c,d；等待f时为a,e,f，最大同时3项，故至少容量3。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "出入栈序列"
      ],
      "knowledgePoints": [
        "DS03-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0311",
      "sourceNumber": 311,
      "sourceId": "15675",
      "kind": "choice",
      "bodyHtml": "<div><p>【2021统考真题】已知头指针h指向一个带头结点的非空单循环链表，结点结构为[data|next]，其中data是指向直接后继结点的指针，p是尾指针，q是临时指针。现要删除该链表的第一个元素，正确的语句序列是<span class=\"blank\">____</span> <br>A. h-&gt;next=h-&gt;next-&gt;next; q=h-&gt;next; free(q);<br>B. q=h-&gt;next; h-&gt;next=h-&gt;next-&gt;next; free(q);<br>C. q=h-&gt;next; h-&gt;next=q-&gt;next; if(p!=q) p=h; free(q);<br>D. q=h-&gt;next; h-&gt;next=q-&gt;next; if(p==q) p=h; free(q);</p></div>",
      "text": "【2021统考真题】已知头指针h指向一个带头结点的非空单循环链表，结点结构为[data|next]，其中data是指向直接后继结点的指针，p是尾指针，q是临时指针。现要删除该链表的第一个元素，正确的语句序列是____ \nA. h->next=h->next->next; q=h->next; free(q);\nB. q=h->next; h->next=h->next->next; free(q);\nC. q=h->next; h->next=q->next; if(p!=q) p=h; free(q);\nD. q=h->next; h->next=q->next; if(p==q) p=h; free(q);",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>先保存首元q=h-&gt;next，再让h-&gt;next=q-&gt;next。若q也是尾结点，删除后只剩头结点，必须p=h，最后释放q；要在释放前读取链接及判断。</p>",
      "explanationText": "先保存首元q=h->next，再让h->next=q->next。若q也是尾结点，删除后只剩头结点，必须p=h，最后释放q；要在释放前读取链接及判断。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "循环链表"
      ],
      "knowledgePoints": [
        "DS02-044"
      ],
      "reviewNote": "题干将next指针说明误写成data；不影响给出的改链操作判断。",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0312",
      "sourceNumber": 312,
      "sourceId": "15672",
      "kind": "choice",
      "bodyHtml": "<div><p>【2016统考真题】已知表头元素为c的单链表在内存中的存储状态如下表所示。<br></p><table><tbody><tr><td><span>地址</span></td><td><span>元</span><span>素 </span></td><td><span>链接地址</span></td></tr><tr><td><span>1000H</span></td><td>a</td><td><span>1010H</span></td></tr><tr><td><span>10</span><span>04H     </span></td><td>b</td><td><span>100</span><span>CH</span></td></tr><tr><td><span>1008H     </span></td><td>c</td><td><span>100</span><span>0H</span></td></tr><tr><td><span>10</span><span>0CH     </span></td><td>d</td><td><span>N</span><span>ULL</span></td></tr><tr><td><span>101</span><span>0H     </span></td><td>e</td><td><span>100</span><span>4H</span></td></tr><tr><td><span>1014H</span></td><td><br></td><td><br></td></tr></tbody></table><p>现在将f存放于1014H处并插入单链表，若f在逻辑上位于a和e之间，则a、e、f的“链接地址”依次是<span class=\"blank\">____</span> <br>A. 1010H、1014H、1004H<br>B. 1010H、1004H、1014H<br>C. 1014H、1010H、1004H<br>D. 1014H、1004H、1010H<br></p></div>",
      "text": "【2016统考真题】已知表头元素为c的单链表在内存中的存储状态如下表所示。\n地址元素 链接地址\n1000Ha1010H\n1004H     b100CH\n1008H     c1000H\n100CH     dNULL\n1010H     e1004H\n1014H\n现在将f存放于1014H处并插入单链表，若f在逻辑上位于a和e之间，则a、e、f的“链接地址”依次是____ \nA. 1010H、1014H、1004H\nB. 1010H、1004H、1014H\nC. 1014H、1010H、1004H\nD. 1014H、1004H、1010H",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>在a与e之间插入f，应令a.next指向f的地址1014H，f.next指向e的地址1010H；e.next不变，仍为1004H。因此按a,e,f的次序为1014H、1004H、1010H。</p>",
      "explanationText": "在a与e之间插入f，应令a.next指向f的地址1014H，f.next指向e的地址1010H；e.next不变，仍为1004H。因此按a,e,f的次序为1014H、1004H、1010H。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "插入与指针操作"
      ],
      "knowledgePoints": [
        "DS02-028"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0313",
      "sourceNumber": 313,
      "sourceId": "15671",
      "kind": "choice",
      "bodyHtml": "<div><p>【2016统考真题】已知一个带有表头结点的双向循环链表L，结点结构为|prev|data|next|，其中prev和next分别是指向其直接前驱和直接后继结点的指针。现要删除指针p所指的结点，正确的语句是<span class=\"blank\">____</span> <br>A. p-&gt;next-&gt;prev=p-&gt;prev; p-&gt;prev-&gt;next=p-&gt;prev; free(p);<br>B. p-&gt;next-&gt;prev=p-&gt;next; p-&gt;prev-&gt;next=p-&gt;next; free(p);<br>C. p-&gt;next-&gt;prev=p-&gt;next; p-&gt;prev-&gt;next=p-&gt;prev; free(p);<br>D. p-&gt;next-&gt;prev=p-&gt;prev; p-&gt;prev-&gt;next=p-&gt;next; free(p);</p></div>",
      "text": "【2016统考真题】已知一个带有表头结点的双向循环链表L，结点结构为|prev|data|next|，其中prev和next分别是指向其直接前驱和直接后继结点的指针。现要删除指针p所指的结点，正确的语句是____ \nA. p->next->prev=p->prev; p->prev->next=p->prev; free(p);\nB. p->next->prev=p->next; p->prev->next=p->next; free(p);\nC. p->next->prev=p->next; p->prev->next=p->prev; free(p);\nD. p->next->prev=p->prev; p->prev->next=p->next; free(p);",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>删除双链结点p时，让p的前驱next指向p的后继，让p的后继prev指向p的前驱，然后释放p。若先释放再取p的字段会失效。</p>",
      "explanationText": "删除双链结点p时，让p的前驱next指向p的后继，让p的后继prev指向p的前驱，然后释放p。若先释放再取p的字段会失效。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "双链表改链"
      ],
      "knowledgePoints": [
        "DS02-039"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0314",
      "sourceNumber": 314,
      "sourceId": "10762",
      "kind": "choice",
      "bodyHtml": "<div><p><span>对于一个头指针为head</span><span>的带头结点的单链表，判定该表为空表的条件是<span class=\"blank\">____</span> ；对于不带头结点的单链表，则判定空表的条件为<span class=\"blank\">____</span> .</span><br>A. head==NULL<br>B. head-&gt;next == NULL<br> C. head-&gt;next == head<br> D. head!=NULL<br></p></div>",
      "text": "对于一个头指针为head的带头结点的单链表，判定该表为空表的条件是____ ；对于不带头结点的单链表，则判定空表的条件为____ .\nA. head==NULL\nB. head->next == NULL\n C. head->next == head\n D. head!=NULL",
      "answers": [
        "B",
        "A"
      ],
      "explanationHtml": "<p>带头结点时head仍指向头结点，空表是head-&gt;next==NULL；不带头结点时空表没有任何结点，条件为head==NULL。两空依次B、A。</p>",
      "explanationText": "带头结点时head仍指向头结点，空表是head->next==NULL；不带头结点时空表没有任何结点，条件为head==NULL。两空依次B、A。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "头结点与空表"
      ],
      "knowledgePoints": [
        "DS02-020"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B",
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0315",
      "sourceNumber": 315,
      "sourceId": "10761",
      "kind": "choice",
      "bodyHtml": "<div><p>在一个单链表中，已知q所指结点是p所指结点的前驱结点，若在q和p之间插入结点s，则应该执行<span class=\"blank\">____</span> </p><p>A.s-&gt;next=p-&gt;next;p-&gt;next=s;                 </p><p>B.p-&gt;next=s-&gt;next; s-&gt;next=p;</p><p>C.p-&gt;next=s;s-&gt;next=q;</p><p>D.q-&gt;next=s;s-&gt;next=p;</p><p><br> </p></div>",
      "text": "在一个单链表中，已知q所指结点是p所指结点的前驱结点，若在q和p之间插入结点s，则应该执行____ \nA.s->next=p->next;p->next=s;                 \nB.p->next=s->next; s->next=p;\nC.p->next=s;s->next=q;\nD.q->next=s;s->next=p;",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>最终应形成q→s→p。已知q和p两个指针时，设置q-&gt;next=s与s-&gt;next=p即可；不能让s链接到p的后继而跳过p。</p>",
      "explanationText": "最终应形成q→s→p。已知q和p两个指针时，设置q->next=s与s->next=p即可；不能让s链接到p的后继而跳过p。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "插入与指针操作"
      ],
      "knowledgePoints": [
        "DS02-021"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0316",
      "sourceNumber": 316,
      "sourceId": "10760",
      "kind": "choice",
      "bodyHtml": "<div><p>4. 在n个元素的线性表的数组表示中，以下时间复杂度为O(1)的操作是<span class=\"blank\">____</span> .</p><p>I 访问第i个结点(1&lt;=i&lt;=n)和求第i个结点的直接前驱(2&lt;=i&lt;=n)</p><p>II 在最后一个结点后插入一个新的结点</p><p>III 删除第1个结点</p><p>IV 在第i个结点后插入一个结点(1&lt;=i&lt;=n)</p><p>A. I<br>B. II,III<br> C. I,II<br> D. I,II,III</p><p><br></p><p><br></p><p><br></p><p><br></p></div>",
      "text": "4. 在n个元素的线性表的数组表示中，以下时间复杂度为O(1)的操作是____ .\nI 访问第i个结点(1<=i<=n)和求第i个结点的直接前驱(2<=i<=n)\nII 在最后一个结点后插入一个新的结点\nIII 删除第1个结点\nIV 在第i个结点后插入一个结点(1<=i<=n)\nA. I\nB. II,III\n C. I,II\n D. I,II,III",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>顺序表按下标访问及求相邻项为O(1)；在已有足够容量时尾插无须移动其他元素，也为O(1)。删首项和任意中间位置插入通常要移动O(n)项。</p>",
      "explanationText": "顺序表按下标访问及求相邻项为O(1)；在已有足够容量时尾插无须移动其他元素，也为O(1)。删首项和任意中间位置插入通常要移动O(n)项。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "插入与指针操作"
      ],
      "knowledgePoints": [
        "DS02-028"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0317",
      "sourceNumber": 317,
      "sourceId": "10624",
      "kind": "choice",
      "bodyHtml": "<div><p><br></p><p><span><strong><span>若采用三元组表存储结构存储系数矩阵 M。则除三元组外，下列数据中还需要保存的是()</span></strong></span></p><p>I. M的行数      <span>II. M中包含非零元素的行数         </span><span>III. M的列数         </span><span>IV. M中包含非零元素的列数</span></p><p>A. 仅 I 和 III </p><p>B. <span>仅 I 和 IV</span></p><p>C. <span>仅 II 和 IV</span> </p><p>D. <span>I,II,III,IV</span></p><p><br></p><p><span><br></span><br></p></div>",
      "text": "若采用三元组表存储结构存储系数矩阵 M。则除三元组外，下列数据中还需要保存的是()\nI. M的行数      II. M中包含非零元素的行数         III. M的列数         IV. M中包含非零元素的列数\nA. 仅 I 和 III \nB. 仅 I 和 IV\nC. 仅 II 和 IV \nD. I,II,III,IV",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>三元组保存每个非零元的位置和值，无法确定末尾全零行、全零列的数量，必须另外保存总行数和总列数；实现中通常也记录非零元个数。</p>",
      "explanationText": "三元组保存每个非零元的位置和值，无法确定末尾全零行、全零列的数量，必须另外保存总行数和总列数；实现中通常也记录非零元个数。",
      "explanationSource": "整理补充解析",
      "chapter": 5,
      "tags": [
        "稀疏矩阵表示"
      ],
      "knowledgePoints": [
        "DS05-018"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0318",
      "sourceNumber": 318,
      "sourceId": "10623",
      "kind": "choice",
      "bodyHtml": "<div><p><span>现有非空双向链表 L，其结点结构为prer、data、next</span></p><p><span><img src=\"assets/126b97b3f145a640.png\" alt=\"1705390085850.png\" loading=\"lazy\"></span></p><p><span></span></p><p><span>prer 是指向前直接前驱结点的指针，next 是指向直接后继结点的指针。若要在 L 中指针 p 所指向的结点（ 非尾结点） 之后插入指针 s 指向的新结点， 则在执行了语句序列： “s-&gt;next=p-&gt;next;p-&gt;next=s”，后，还要执行</span></p><p>A、s-&gt;next-&gt;prer=p; s-&gt;prer=p;</p><p>B、p-&gt;next-&gt;prer=s;s-&gt;prer=p;</p><p>C、s-&gt;prer=s-&gt;next-&gt;prer; s-&gt;next-&gt;prer=s;</p><p>D、p-&gt;next-&gt;prer=s-&gt;prer; s-&gt;next-&gt;prer=p;</p><p><span></span><br></p></div>",
      "text": "现有非空双向链表 L，其结点结构为prer、data、next\nprer 是指向前直接前驱结点的指针，next 是指向直接后继结点的指针。若要在 L 中指针 p 所指向的结点（ 非尾结点） 之后插入指针 s 指向的新结点， 则在执行了语句序列： “s->next=p->next;p->next=s”，后，还要执行\nA、s->next->prer=p; s->prer=p;\nB、p->next->prer=s;s->prer=p;\nC、s->prer=s->next->prer; s->next->prer=s;\nD、p->next->prer=s->prer; s->next->prer=p;",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>完成两个next赋值后，还要把s的前驱设为p，并让原后继的前驱改为s。C先通过s-&gt;next-&gt;prer取得仍为p的旧前驱，再修改后继的prer，保持双向关系。</p>",
      "explanationText": "完成两个next赋值后，还要把s的前驱设为p，并让原后继的前驱改为s。C先通过s->next->prer取得仍为p的旧前驱，再修改后继的prer，保持双向关系。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "双链表改链"
      ],
      "knowledgePoints": [
        "DS02-039"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0319",
      "sourceNumber": 319,
      "sourceId": "10622",
      "kind": "choice",
      "bodyHtml": "<div><p><span>下列对顺序存储的有序表 (长度为 n)实现给定操作的算法中平均时间复杂度为 O(1)的是 </span><span class=\"blank\">____</span> <br>A. <span>查找包含指定值元素的值</span> <br>B. <span>插入包含指定值元素的算法</span> <br> C. <span>删除第 i 个元素的算法</span> <br> D. <span>获取第 i 个值的算法</span></p></div>",
      "text": "下列对顺序存储的有序表 (长度为 n)实现给定操作的算法中平均时间复杂度为 O(1)的是 ____ \nA. 查找包含指定值元素的值 \nB. 插入包含指定值元素的算法 \n C. 删除第 i 个元素的算法 \n D. 获取第 i 个值的算法",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>顺序存储可由基址和下标直接定位第i个元素，时间O(1)。按值查找、为插入或删除移动元素都不具备同样的平均常数保证。</p>",
      "explanationText": "顺序存储可由基址和下标直接定位第i个元素，时间O(1)。按值查找、为插入或删除移动元素都不具备同样的平均常数保证。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "顺序表与链表"
      ],
      "knowledgePoints": [
        "DS02-049"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0320",
      "sourceNumber": 320,
      "sourceId": "6289",
      "kind": "choice",
      "bodyHtml": "<div><p>在以下各排序方法中，辅助空间为O（n）的是<span class=\"blank\">____</span> <br>A.堆排序<br>B.二路归并排序<br> C.希尔排序<br> D.快速排序<br></p></div>",
      "text": "在以下各排序方法中，辅助空间为O（n）的是____ \nA.堆排序\nB.二路归并排序\n C.希尔排序\n D.快速排序",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>常规数组二路归并需要O(n)临时缓冲；迭代堆排序、希尔和直接插入通常O(1)，快速排序平均递归栈O(log n)。比较采用题目通常的平均/标准实现口径，快排最坏栈深仍可O(n)。</p>",
      "explanationText": "常规数组二路归并需要O(n)临时缓冲；迭代堆排序、希尔和直接插入通常O(1)，快速排序平均递归栈O(log n)。比较采用题目通常的平均/标准实现口径，快排最坏栈深仍可O(n)。",
      "explanationSource": "整理补充解析",
      "chapter": 10,
      "tags": [
        "排序算法比较"
      ],
      "knowledgePoints": [
        "DS10-047"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0321",
      "sourceNumber": 321,
      "sourceId": "6288",
      "kind": "choice",
      "bodyHtml": "<div><p>内排序方法的稳定性是指<span class=\"blank\">____</span> <br>A.该排序算法不允许有相同的关键字记录<br>B.该排序算法允许有相同的关键字记录<br> C.平均时间为O（nlog2n）的排序方法<br> D.以上都不对<br></p></div>",
      "text": "内排序方法的稳定性是指____ \nA.该排序算法不允许有相同的关键字记录\nB.该排序算法允许有相同的关键字记录\n C.平均时间为O（nlog2n）的排序方法\n D.以上都不对",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>稳定性指相等关键字的记录在排序后保持原有相对次序。允许重复、禁止重复及某个时间复杂度都不是稳定性的定义。</p>",
      "explanationText": "稳定性指相等关键字的记录在排序后保持原有相对次序。允许重复、禁止重复及某个时间复杂度都不是稳定性的定义。",
      "explanationSource": "整理补充解析",
      "chapter": 10,
      "tags": [
        "排序稳定性"
      ],
      "knowledgePoints": [
        "DS10-004"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0322",
      "sourceNumber": 322,
      "sourceId": "6287",
      "kind": "choice",
      "bodyHtml": "<div><p>如果R中有1000个元素，如果仅要求求出其中最大的10个元素，则采用<span class=\"blank\">____</span> 方法最节省时间<br>A.堆排序<br>B.希尔排序<br> C.快速排序<br> D.基数排序<br></p></div>",
      "text": "如果R中有1000个元素，如果仅要求求出其中最大的10个元素，则采用____ 方法最节省时间\nA.堆排序\nB.希尔排序\n C.快速排序\n D.基数排序",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>先建立大根堆，再取堆顶并调整10次，无须把全部1000项排好。复杂度为O(n+k log n)，适合给定选项中的Top-k场景。</p>",
      "explanationText": "先建立大根堆，再取堆顶并调整10次，无须把全部1000项排好。复杂度为O(n+k log n)，适合给定选项中的Top-k场景。",
      "explanationSource": "整理补充解析",
      "chapter": 10,
      "tags": [
        "堆与Top-k"
      ],
      "knowledgePoints": [
        "DS10-032"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0323",
      "sourceNumber": 323,
      "sourceId": "6286",
      "kind": "choice",
      "bodyHtml": "<div><p>对数据序列（15，9，7，8，20，-1，4）进行排序，进行一趟后数据的排序变为（4，9，-1，8，20，7，15），则采用的是<span class=\"blank\">____</span> 算法<br>A.简单选择排序<br>B.冒泡排序<br> C.希尔排序<br> D.快速排序<br></p></div>",
      "text": "对数据序列（15，9，7，8，20，-1，4）进行排序，进行一趟后数据的排序变为（4，9，-1，8，20，7，15），则采用的是____ 算法\nA.简单选择排序\nB.冒泡排序\n C.希尔排序\n D.快速排序",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>间隔3分组：位置0,3,6的15,8,4变成4,8,15；位置2,5的7,−1变成−1,7；位置1,4的9,20不变，恰得所给序列，是希尔排序。</p>",
      "explanationText": "间隔3分组：位置0,3,6的15,8,4变成4,8,15；位置2,5的7,−1变成−1,7；位置1,4的9,20不变，恰得所给序列，是希尔排序。",
      "explanationSource": "整理补充解析",
      "chapter": 10,
      "tags": [
        "排序算法比较"
      ],
      "knowledgePoints": [
        "DS10-047"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0324",
      "sourceNumber": 324,
      "sourceId": "6285",
      "kind": "choice",
      "bodyHtml": "<div><p>数据序列（8，9，10，4，5，6，20，1，2）只能是<span class=\"blank\">____</span> 算法的两趟排序后的结果<br>A.简单选择排序<br>B.冒泡排序<br> C.直接插入排序<br> D.堆排序<br></p></div>",
      "text": "数据序列（8，9，10，4，5，6，20，1，2）只能是____ 算法的两趟排序后的结果\nA.简单选择排序\nB.冒泡排序\n C.直接插入排序\n D.堆排序",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>直接插入排序两趟后，前三项形成有序前缀，后面尚可无序；序列开头8,9,10满足。此时前缀元素不一定已到全局最终位置。</p>",
      "explanationText": "直接插入排序两趟后，前三项形成有序前缀，后面尚可无序；序列开头8,9,10满足。此时前缀元素不一定已到全局最终位置。",
      "explanationSource": "整理补充解析",
      "chapter": 10,
      "tags": [
        "排序算法比较"
      ],
      "knowledgePoints": [
        "DS10-047"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0325",
      "sourceNumber": 325,
      "sourceId": "6284",
      "kind": "choice",
      "bodyHtml": "<div><p>对同一个排序序列分别进行折半插入排序和直接擦插入排序，两者之间可能的不同之处是<span class=\"blank\">____</span> <br>A.排序的总趟数<br>B.元素的移动次数<br> C.使用辅助空间的数量<br> D.元素之间的比较次数<br></p></div>",
      "text": "对同一个排序序列分别进行折半插入排序和直接擦插入排序，两者之间可能的不同之处是____ \nA.排序的总趟数\nB.元素的移动次数\n C.使用辅助空间的数量\n D.元素之间的比较次数",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>折半插入只把有序前缀中“找插入位置”的比较改成二分；同一插入位置后的元素仍要移动，趟数和通常辅助空间不变。</p>",
      "explanationText": "折半插入只把有序前缀中“找插入位置”的比较改成二分；同一插入位置后的元素仍要移动，趟数和通常辅助空间不变。",
      "explanationSource": "整理补充解析",
      "chapter": 10,
      "tags": [
        "插入排序"
      ],
      "knowledgePoints": [
        "DS10-006"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0326",
      "sourceNumber": 326,
      "sourceId": "6283",
      "kind": "choice",
      "bodyHtml": "<div><p>在以下排序方法中，最耗费内存的是<span class=\"blank\">____</span> <br>A.快速排序<br>B.堆排序<br> C.二路归并排序<br> D.直接插入排序<br></p></div>",
      "text": "在以下排序方法中，最耗费内存的是____ \nA.快速排序\nB.堆排序\n C.二路归并排序\n D.直接插入排序",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>常规数组二路归并需要O(n)临时缓冲；迭代堆排序、希尔和直接插入通常O(1)，快速排序平均递归栈O(log n)。比较采用题目通常的平均/标准实现口径，快排最坏栈深仍可O(n)。</p>",
      "explanationText": "常规数组二路归并需要O(n)临时缓冲；迭代堆排序、希尔和直接插入通常O(1)，快速排序平均递归栈O(log n)。比较采用题目通常的平均/标准实现口径，快排最坏栈深仍可O(n)。",
      "explanationSource": "整理补充解析",
      "chapter": 10,
      "tags": [
        "排序算法比较"
      ],
      "knowledgePoints": [
        "DS10-047"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0327",
      "sourceNumber": 327,
      "sourceId": "6282",
      "kind": "choice",
      "bodyHtml": "<div><p>在下列排序方法中，若待排序的数据已经有序，花费时间反而最多的是<span class=\"blank\">____</span> <br>A.快速排序<br>B.希尔排序<br> C.冒泡排序<br> D.堆排序<br></p></div>",
      "text": "在下列排序方法中，若待排序的数据已经有序，花费时间反而最多的是____ \nA.快速排序\nB.希尔排序\n C.冒泡排序\n D.堆排序",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>取首或尾元素为固定基准的快排，在已排序输入上每次分成0与n−1，退化到O(n²)。随机或改进基准选择不一定出现这一最坏行为。</p>",
      "explanationText": "取首或尾元素为固定基准的快排，在已排序输入上每次分成0与n−1，退化到O(n²)。随机或改进基准选择不一定出现这一最坏行为。",
      "explanationSource": "整理补充解析",
      "chapter": 10,
      "tags": [
        "排序算法比较"
      ],
      "knowledgePoints": [
        "DS10-047"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0328",
      "sourceNumber": 328,
      "sourceId": "6281",
      "kind": "choice",
      "bodyHtml": "<div><p>在下列排序方法中，某一趟结束后未必能选出一个元素放在其最终位置上的是<span class=\"blank\">____</span> <br>A.堆排序<br>B.冒泡排序<br> C.直接插入排序<br> D.快速排序<br></p></div>",
      "text": "在下列排序方法中，某一趟结束后未必能选出一个元素放在其最终位置上的是____ \nA.堆排序\nB.冒泡排序\n C.直接插入排序\n D.快速排序",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>直接插入的一趟只保证已处理前缀内部有序，后来更小的元素还可插到它们之前，未必产生全局最终位置。</p>",
      "explanationText": "直接插入的一趟只保证已处理前缀内部有序，后来更小的元素还可插到它们之前，未必产生全局最终位置。",
      "explanationSource": "整理补充解析",
      "chapter": 10,
      "tags": [
        "排序算法比较"
      ],
      "knowledgePoints": [
        "DS10-047"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0329",
      "sourceNumber": 329,
      "sourceId": "6280",
      "kind": "choice",
      "bodyHtml": "<div><p>在下列排序方法中，执行时间不受数据初始状态影响，总为O（nlog2n）的是<span class=\"blank\">____</span> <br>A.堆排序<br>B.冒泡排序<br> C.简单选择排序<br> D.快速排序<br></p></div>",
      "text": "在下列排序方法中，执行时间不受数据初始状态影响，总为O（nlog2n）的是____ \nA.堆排序\nB.冒泡排序\n C.简单选择排序\n D.快速排序",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>标准堆排序最坏时间O(n log n)，通常不因输入有序而退化。冒泡与快速受初始顺序影响，简单选择虽然比较次数固定，却是O(n²)。</p>",
      "explanationText": "标准堆排序最坏时间O(n log n)，通常不因输入有序而退化。冒泡与快速受初始顺序影响，简单选择虽然比较次数固定，却是O(n²)。",
      "explanationSource": "整理补充解析",
      "chapter": 10,
      "tags": [
        "排序算法比较"
      ],
      "knowledgePoints": [
        "DS10-047"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0330",
      "sourceNumber": 330,
      "sourceId": "6269",
      "kind": "choice",
      "bodyHtml": "<div><p>下列选项中，错误的是（<span class=\"blank\">____</span> ）。<br>A.红黑树中，任何一个结点的左右子树高度只差不超过2倍<br>B.AVL树中，任何一个结点的左右子树高度之差不超过1</p><p>C.红黑树的查找效率要优于AVL树<br> D.红黑树和AVL树的查找、插入和删除操作的最坏时间复杂度相同<br></p></div>",
      "text": "下列选项中，错误的是（____ ）。\nA.红黑树中，任何一个结点的左右子树高度只差不超过2倍\nB.AVL树中，任何一个结点的左右子树高度之差不超过1\nC.红黑树的查找效率要优于AVL树\n D.红黑树和AVL树的查找、插入和删除操作的最坏时间复杂度相同",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>AVL平衡约束更严格，查找路径往往更短，不能笼统说红黑树查找一定更快。两者查找、插入、删除最坏时间都为O(log n)，红黑树常在更新维护方面有优势。</p>",
      "explanationText": "AVL平衡约束更严格，查找路径往往更短，不能笼统说红黑树查找一定更快。两者查找、插入、删除最坏时间都为O(log n)，红黑树常在更新维护方面有优势。",
      "explanationSource": "整理补充解析",
      "chapter": 9,
      "tags": [
        "查找方法与效率"
      ],
      "knowledgePoints": [
        "DS09-001"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0331",
      "sourceNumber": 331,
      "sourceId": "6246",
      "kind": "choice",
      "bodyHtml": "<div><p>采用开放定址法解决哈希冲突的哈希表中，发生堆积的主要原因可能是<span class=\"blank\">____</span> <br>A.数据元素过多<br>B.装填因子过大<br> C.哈希函数选择不当<br> D.解决冲突的算法选择不当<br></p></div>",
      "text": "采用开放定址法解决哈希冲突的哈希表中，发生堆积的主要原因可能是____ \nA.数据元素过多\nB.装填因子过大\n C.哈希函数选择不当\n D.解决冲突的算法选择不当",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>开放定址中，线性探测会让冲突关键字及后续关键字集中到连续区域，产生聚集，题目指向冲突处理策略。装填因子和哈希函数也影响实际查找表现。</p>",
      "explanationText": "开放定址中，线性探测会让冲突关键字及后续关键字集中到连续区域，产生聚集，题目指向冲突处理策略。装填因子和哈希函数也影响实际查找表现。",
      "explanationSource": "整理补充解析",
      "chapter": 9,
      "tags": [
        "哈希冲突与ASL"
      ],
      "knowledgePoints": [
        "DS09-081"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0332",
      "sourceNumber": 332,
      "sourceId": "6245",
      "kind": "choice",
      "bodyHtml": "<div><p>已知一3阶B-树中有2047个关键字，则树的最大高度是<span class=\"blank\">____</span> <br>A.11<br>B.12<br> C.13<br> D.14<br></p></div>",
      "text": "已知一3阶B-树中有2047个关键字，则树的最大高度是____ \nA.11\nB.12\n C.13\n D.14",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>3阶B树高度h时最少含2^h−1个关键字。由2047=2¹¹−1，最大高度为11，根计第1层且不计外部失败结点层。</p>",
      "explanationText": "3阶B树高度h时最少含2^h−1个关键字。由2047=2¹¹−1，最大高度为11，根计第1层且不计外部失败结点层。",
      "explanationSource": "整理补充解析",
      "chapter": 9,
      "tags": [
        "B树与关键字数量"
      ],
      "knowledgePoints": [
        "DS09-059",
        "DS09-061"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0333",
      "sourceNumber": 333,
      "sourceId": "6244",
      "kind": "choice",
      "bodyHtml": "<div><p>下列关键字序列不可能是二叉排序树的查找路径的为<span class=\"blank\">____</span> <br>A.95，22，91，24，94，71<br>B.92，20，91，34，88，35<br> C.21，89，77，29，36，38<br> D.12，25，71，68，33，34<br></p></div>",
      "text": "下列关键字序列不可能是二叉排序树的查找路径的为____ \nA.95，22，91，24，94，71\nB.92，20，91，34，88，35\n C.21，89，77，29，36，38\n D.12，25，71，68，33，34",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>沿查找路径维护上下界：95→22→91→24后，目标已被限制在(24,91)；下一项94超出上界，因此A不能出现。</p>",
      "explanationText": "沿查找路径维护上下界：95→22→91→24后，目标已被限制在(24,91)；下一项94超出上界，因此A不能出现。",
      "explanationSource": "整理补充解析",
      "chapter": 9,
      "tags": [
        "二叉排序树"
      ],
      "knowledgePoints": [
        "DS09-026"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0334",
      "sourceNumber": 334,
      "sourceId": "6242",
      "kind": "choice",
      "bodyHtml": "<div><p>采用分块查找，如果线性表一共有625个元素，查找每个元素的概率相同，假设采用顺序查找来确定结点所在的块，每块分为<span class=\"blank\">____</span> 个结点最佳<br>A.9<br>B.25<br> C.6<br> D.625<br></p></div>",
      "text": "采用分块查找，如果线性表一共有625个元素，查找每个元素的概率相同，假设采用顺序查找来确定结点所在的块，每块分为____ 个结点最佳\nA.9\nB.25\n C.6\n D.625",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>每块s项、共625/s块，索引与块内都顺序查找，平均代价近似(625/s+s)/2。两部分平衡时s=√625=25最优。</p>",
      "explanationText": "每块s项、共625/s块，索引与块内都顺序查找，平均代价近似(625/s+s)/2。两部分平衡时s=√625=25最优。",
      "explanationSource": "整理补充解析",
      "chapter": 9,
      "tags": [
        "分块查找"
      ],
      "knowledgePoints": [
        "DS09-021"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0335",
      "sourceNumber": 335,
      "sourceId": "6241",
      "kind": "choice",
      "bodyHtml": "<div><p>数据元素有序元素个数较多，且元素固定不变的情况下，应该采用<span class=\"blank\">____</span> 法<br>A.折半查找<br>B.分块查找<br> C.二叉排序树查找<br> D.顺序查找<br></p></div>",
      "text": "数据元素有序元素个数较多，且元素固定不变的情况下，应该采用____ 法\nA.折半查找\nB.分块查找\n C.二叉排序树查找\n D.顺序查找",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>有序、支持随机访问且较少更新的表适合折半查找，每次将区间约减半，时间O(log n)。链式存储不能直接套用此效率。</p>",
      "explanationText": "有序、支持随机访问且较少更新的表适合折半查找，每次将区间约减半，时间O(log n)。链式存储不能直接套用此效率。",
      "explanationSource": "整理补充解析",
      "chapter": 9,
      "tags": [
        "查找方法与效率"
      ],
      "knowledgePoints": [
        "DS09-001"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0336",
      "sourceNumber": 336,
      "sourceId": "6240",
      "kind": "choice",
      "bodyHtml": "<div><p>从19个元素中查找其中某个元素，如果最多进行5次元素之间的比较，则采用的查找方法只可能是<span class=\"blank\">____</span> 。</p><p>A.折半查找 <br>B.分块查找 <br> C.顺序查找 <br> D.都不可能</p></div>",
      "text": "从19个元素中查找其中某个元素，如果最多进行5次元素之间的比较，则采用的查找方法只可能是____ 。\nA.折半查找 \nB.分块查找 \n C.顺序查找 \n D.都不可能",
      "answers": [
        "A"
      ],
      "explanationHtml": "<span><p><span><span>n</span><span>=19</span><span>，折半查找的元素最多比较次数</span><span>=</span><span>é</span><span>log</span><span>2</span><span>(</span><span>n</span><span>+1)</span><span>ù</span><span>=5</span><span>，顺序查找和分块查找所需元素比较次数会更多。</span></span></p><p><br></p></span>",
      "explanationText": "n=19，折半查找的元素最多比较次数=élog2(n+1)ù=5，顺序查找和分块查找所需元素比较次数会更多。",
      "explanationSource": "原题解析",
      "chapter": 9,
      "tags": [
        "查找方法与效率"
      ],
      "knowledgePoints": [
        "DS09-001"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0337",
      "sourceNumber": 337,
      "sourceId": "6234",
      "kind": "choice",
      "bodyHtml": "<div><p>若一个有向图中的顶点不能排成一个拓扑序列，则可断定该有向图<span class=\"blank\">____</span> <br>A.是个有根有向图<br>B.是个强连通图<br> C.含有多个入度为0的顶点<br> D.含有顶点数目大于1的强连通分量<br></p></div>",
      "text": "若一个有向图中的顶点不能排成一个拓扑序列，则可断定该有向图____ \nA.是个有根有向图\nB.是个强连通图\n C.含有多个入度为0的顶点\n D.含有顶点数目大于1的强连通分量",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>在通常无自环的题设中，不能拓扑排序说明有有向环，环上的顶点互相可达，构成至少含2个顶点的强连通分量。若允许自环，此表述需额外说明。</p>",
      "explanationText": "在通常无自环的题设中，不能拓扑排序说明有有向环，环上的顶点互相可达，构成至少含2个顶点的强连通分量。若允许自环，此表述需额外说明。",
      "explanationSource": "整理补充解析",
      "chapter": 8,
      "tags": [
        "拓扑排序与DAG"
      ],
      "knowledgePoints": [
        "DS08-047"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0338",
      "sourceNumber": 338,
      "sourceId": "6233",
      "kind": "choice",
      "bodyHtml": "<div><p>用Dijkstra算法求一个带权有向图G中从顶点0出发的最短路径，在算法执行的某时刻，S={0，2，3，4}，下一步选取的目标顶点可能是<span class=\"blank\">____</span> <br>A.顶点2<br>B.顶点3<br> C.顶点4<br> D.顶点7<br></p></div>",
      "text": "用Dijkstra算法求一个带权有向图G中从顶点0出发的最短路径，在算法执行的某时刻，S={0，2，3，4}，下一步选取的目标顶点可能是____ \nA.顶点2\nB.顶点3\n C.顶点4\n D.顶点7",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>S中是已确定最短距离的顶点，下一次从V−S中选择当前距离最小者。选项2、3、4都已经在S内，只有7可能。</p>",
      "explanationText": "S中是已确定最短距离的顶点，下一次从V−S中选择当前距离最小者。选项2、3、4都已经在S内，只有7可能。",
      "explanationSource": "整理补充解析",
      "chapter": 8,
      "tags": [
        "最短路径"
      ],
      "knowledgePoints": [
        "DS08-040"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0339",
      "sourceNumber": 339,
      "sourceId": "6232",
      "kind": "choice",
      "bodyHtml": "<div><p>对某个带权连通图构造最小生成树，以下说法正确的是<span class=\"blank\">____</span> </p><p>一，该图的所有最小生成树的总代价一定是唯一的</p><p>二，其所有权值最小的边一定会出现在所有的最小生成树中</p><p>三，用Prim算法从不同顶点开始构造的所有最小生成树一定相同</p><p>四，使用Prim算法和Kruskal算法得到的最小生成树总不相同<br>A.一<br>B.二<br> C.一，三<br> D.二，四<br></p></div>",
      "text": "对某个带权连通图构造最小生成树，以下说法正确的是____ \n一，该图的所有最小生成树的总代价一定是唯一的\n二，其所有权值最小的边一定会出现在所有的最小生成树中\n三，用Prim算法从不同顶点开始构造的所有最小生成树一定相同\n四，使用Prim算法和Kruskal算法得到的最小生成树总不相同\nA.一\nB.二\n C.一，三\n D.二，四",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>最小生成树形状可以不唯一，但其最小总权值是同一个数。等权边可有不同选择，起点或算法不同也可能得到相同或不同的最小生成树。</p>",
      "explanationText": "最小生成树形状可以不唯一，但其最小总权值是同一个数。等权边可有不同选择，起点或算法不同也可能得到相同或不同的最小生成树。",
      "explanationSource": "整理补充解析",
      "chapter": 8,
      "tags": [
        "最小生成树"
      ],
      "knowledgePoints": [
        "DS08-032"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0340",
      "sourceNumber": 340,
      "sourceId": "6183",
      "kind": "choice",
      "bodyHtml": "<div><p>对于图所示的无向图，从顶点1开始进行深度优先遍历，可得到顶点访问序列是<span class=\"blank\">____</span> <br>A.1243576<br>B.1243567<br> C.1234576<br> D.1234567<br></p><br><p><sup><br></sup></p><p><img src=\"assets/e36454125ccb03c0.png\" alt=\"图片 1.png\" loading=\"lazy\"></p></div>",
      "text": "对于图所示的无向图，从顶点1开始进行深度优先遍历，可得到顶点访问序列是____ \nA.1243576\nB.1243567\n C.1234576\n D.1234567",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>DFS沿当前分支访问未访问邻居，直到无路可走才回溯。按原图可得到1,2,4,3,5,7,6；判断时检查每次跳转是否沿边，或是否已满足回溯条件。</p>",
      "explanationText": "DFS沿当前分支访问未访问邻居，直到无路可走才回溯。按原图可得到1,2,4,3,5,7,6；判断时检查每次跳转是否沿边，或是否已满足回溯条件。",
      "explanationSource": "整理补充解析",
      "chapter": 8,
      "tags": [
        "深度优先遍历"
      ],
      "knowledgePoints": [
        "DS08-019"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0341",
      "sourceNumber": 341,
      "sourceId": "6182",
      "kind": "choice",
      "bodyHtml": "<div><p>以下关于广度优先遍历的叙述正确的是<span class=\"blank\">____</span> <br>A.广度优先遍历不适合有向图<br>B.对任何有向图调用一次广度优先遍历算法便可访问所有的顶点<br> C.对一个强连通图调用一次广度优先遍历算法便可访问所有的顶点<br> D.对任何非强连通图需要多次调用广度优先遍历算法才可访问所有的顶点<br></p></div>",
      "text": "以下关于广度优先遍历的叙述正确的是____ \nA.广度优先遍历不适合有向图\nB.对任何有向图调用一次广度优先遍历算法便可访问所有的顶点\n C.对一个强连通图调用一次广度优先遍历算法便可访问所有的顶点\n D.对任何非强连通图需要多次调用广度优先遍历算法才可访问所有的顶点",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>强连通有向图从任一顶点能到达全部顶点，所以一次BFS就能覆盖。非强连通图也可能存在能到达所有顶点的起点，不能一概要求多次启动。</p>",
      "explanationText": "强连通有向图从任一顶点能到达全部顶点，所以一次BFS就能覆盖。非强连通图也可能存在能到达所有顶点的起点，不能一概要求多次启动。",
      "explanationSource": "整理补充解析",
      "chapter": 8,
      "tags": [
        "广度优先遍历"
      ],
      "knowledgePoints": [
        "DS08-020"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0342",
      "sourceNumber": 342,
      "sourceId": "6181",
      "kind": "choice",
      "bodyHtml": "<div><p>采用邻接表存储的图的广度优先遍历算法类似于二叉树的<span class=\"blank\">____</span> 算法<br>A.先序遍历<br>B.中序遍历<br> C.后序遍历<br> D.层次遍历<br></p></div>",
      "text": "采用邻接表存储的图的广度优先遍历算法类似于二叉树的____ 算法\nA.先序遍历\nB.中序遍历\n C.后序遍历\n D.层次遍历",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>BFS用队列按距离层次推进，二叉树的对应方式是层次遍历；DFS更接近先序递归。</p>",
      "explanationText": "BFS用队列按距离层次推进，二叉树的对应方式是层次遍历；DFS更接近先序递归。",
      "explanationSource": "整理补充解析",
      "chapter": 8,
      "tags": [
        "广度优先遍历"
      ],
      "knowledgePoints": [
        "DS08-020"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0343",
      "sourceNumber": 343,
      "sourceId": "6180",
      "kind": "choice",
      "bodyHtml": "<div><p>在一个无向图中，所有顶点的度之和等于边数的<span class=\"blank\">____</span> 倍<br>A.1/2<br>B.1<br> C.2<br> D.4<br></p></div>",
      "text": "在一个无向图中，所有顶点的度之和等于边数的____ 倍\nA.1/2\nB.1\n C.2\n D.4",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>每条无向边贡献两个端点的度，所以所有顶点度数之和为2e。</p>",
      "explanationText": "每条无向边贡献两个端点的度，所以所有顶点度数之和为2e。",
      "explanationSource": "整理补充解析",
      "chapter": 8,
      "tags": [
        "图的基本性质"
      ],
      "knowledgePoints": [
        "DS08-003"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0344",
      "sourceNumber": 344,
      "sourceId": "6171",
      "kind": "choice",
      "bodyHtml": "<div><p>设有13个值，用它们组成一棵哈夫曼树，则该哈夫曼树共有<span class=\"blank\">____</span> 个结点<br>A.13<br>B.12<br> C.26<br> D.25<br></p></div>",
      "text": "设有13个值，用它们组成一棵哈夫曼树，则该哈夫曼树共有____ 个结点\nA.13\nB.12\n C.26\n D.25",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>13个权值对应13个叶子。二叉哈夫曼树没有度1结点，度2结点有13−1=12个，总结点数13+12=25，选 D。</p>",
      "explanationText": "13个权值对应13个叶子。二叉哈夫曼树没有度1结点，度2结点有13−1=12个，总结点数13+12=25，选 D。",
      "explanationSource": "整理补充解析（作业逐题核对）",
      "chapter": 7,
      "tags": [
        "哈夫曼树与编码"
      ],
      "knowledgePoints": [
        "DS07-062"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 50,
          "sourceTitle": "用它们组成一棵哈夫曼树",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=50&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0345",
      "sourceNumber": 345,
      "sourceId": "6170",
      "kind": "choice",
      "bodyHtml": "<div><p>某二叉树的先序序列和后序序列正好相反，则该二叉树一定是<span class=\"blank\">____</span> <br>A.空或者只有一个结点<br>B.完全二叉树<br> C.二叉排序树<br> D.高度等于其结点数<br></p></div>",
      "text": "某二叉树的先序序列和后序序列正好相反，则该二叉树一定是____ \nA.空或者只有一个结点\nB.完全二叉树\n C.二叉排序树\n D.高度等于其结点数",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>存在两个非空子树时，先序与后序的相对排列不能完全逆转。只能每个分支结点至多一个孩子，形成一条链，高度等于结点数。</p>",
      "explanationText": "存在两个非空子树时，先序与后序的相对排列不能完全逆转。只能每个分支结点至多一个孩子，形成一条链，高度等于结点数。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "遍历与树形重建"
      ],
      "knowledgePoints": [
        "DS07-051"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 21,
          "sourceTitle": "某二叉树的先序序列和后序序列正好相反",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=21&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0346",
      "sourceNumber": 346,
      "sourceId": "6169",
      "kind": "choice",
      "bodyHtml": "<div><p>一颗完全二叉树上有1001个结点，其中叶子结点的个数是<span class=\"blank\">____</span> <br>A.250<br>B.501<br> C.254<br> D.505<br></p></div>",
      "text": "一颗完全二叉树上有1001个结点，其中叶子结点的个数是____ \nA.250\nB.501\n C.254\n D.505",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>完全二叉树的叶子数为⌈n/2⌉，n=1001时为501；分支结点为⌊1001/2⌋=500。</p>",
      "explanationText": "完全二叉树的叶子数为⌈n/2⌉，n=1001时为501；分支结点为⌊1001/2⌋=500。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "完全二叉树性质"
      ],
      "knowledgePoints": [
        "DS07-018"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 10,
          "sourceTitle": "一颗完全二叉树上有1001个结点",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=10&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0347",
      "sourceNumber": 347,
      "sourceId": "6168",
      "kind": "choice",
      "bodyHtml": "<div><p>如果将一棵有序树T转换为二叉树B，那么T中结点的层次序列对应B的<span class=\"blank\">____</span> 序列<br>A.先序遍历<br>B.中序遍历<br> C.层次遍历<br> D.以上都不对<br></p></div>",
      "text": "如果将一棵有序树T转换为二叉树B，那么T中结点的层次序列对应B的____ 序列\nA.先序遍历\nB.中序遍历\n C.层次遍历\n D.以上都不对",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>长子兄弟转换会改变结点层次，原树的层次遍历通常不对应二叉树的先序、中序或层次遍历。可直接对应的是原树先根与二叉树先序、原树后根与二叉树中序。</p>",
      "explanationText": "长子兄弟转换会改变结点层次，原树的层次遍历通常不对应二叉树的先序、中序或层次遍历。可直接对应的是原树先根与二叉树先序、原树后根与二叉树中序。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "树与森林转换"
      ],
      "knowledgePoints": [
        "DS07-069"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 31,
          "sourceTitle": "如果将一棵有序树T转换为二叉树B",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=31&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0348",
      "sourceNumber": 348,
      "sourceId": "6145",
      "kind": "choice",
      "bodyHtml": "<div><p>设森林F对应的二叉树为B，B有m个结点，B的根结点为p，p的右子树结点个数为n，森林F中第一棵树的结点个数是<span class=\"blank\">____</span> <br>A.m-n<br>B.m-n-1<br> C.n+1<br> D.条件不足，无法确定<br></p></div>",
      "text": "设森林F对应的二叉树为B，B有m个结点，B的根结点为p，p的右子树结点个数为n，森林F中第一棵树的结点个数是____ \nA.m-n\nB.m-n-1\n C.n+1\n D.条件不足，无法确定",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>根的右子树代表森林中除第一棵以外的所有树；去掉这n个结点后，第一棵树连同根共有m−n个结点。</p>",
      "explanationText": "根的右子树代表森林中除第一棵以外的所有树；去掉这n个结点后，第一棵树连同根共有m−n个结点。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "树与森林转换"
      ],
      "knowledgePoints": [
        "DS07-069"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 33,
          "sourceTitle": "设森林F对应的二叉树为B",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=33&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0349",
      "sourceNumber": 349,
      "sourceId": "6144",
      "kind": "choice",
      "bodyHtml": "<div><p>一棵树度为10，结点个数为n（n&gt;100）的树采用孩子链存储结构时，其中非空指针域数占总指针域数的比例约为<span class=\"blank\">____</span> <br>A.5%<br>B.10%<br> C.20%<br> D.50%<br></p></div>",
      "text": "一棵树度为10，结点个数为n（n>100）的树采用孩子链存储结构时，其中非空指针域数占总指针域数的比例约为____ \nA.5%\nB.10%\n C.20%\n D.50%",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>原题按每结点固定预留10个孩子指针理解，总指针域10n，树中非空孩子链接n−1，比例(n−1)/(10n)约10%。若使用可变长孩子链，这个分母约定不适用。</p>",
      "explanationText": "原题按每结点固定预留10个孩子指针理解，总指针域10n，树中非空孩子链接n−1，比例(n−1)/(10n)约10%。若使用可变长孩子链，这个分母约定不适用。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "结点度数关系"
      ],
      "knowledgePoints": [
        "DS07-009"
      ],
      "reviewNote": "解析采用每结点固定10个孩子指针的存储约定；可变长孩子链并非此计算方式。",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 22,
          "sourceTitle": "一棵树度为10",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=22&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0350",
      "sourceNumber": 350,
      "sourceId": "6143",
      "kind": "choice",
      "bodyHtml": "<div><p>若三次树中有a个结点度为1，b个结点度为2，c个结点度为3，则该树有<span class=\"blank\">____</span> 个叶子结点<br>A.1+2b+3c<br>B.b+2c<br> C.1+b+2c<br> D.2b+3c<br></p></div>",
      "text": "若三次树中有a个结点度为1，b个结点度为2，c个结点度为3，则该树有____ 个叶子结点\nA.1+2b+3c\nB.b+2c\n C.1+b+2c\n D.2b+3c",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>总边数既为a+2b+3c，也为总结点数−1。令叶子数为x，则a+2b+3c=x+a+b+c−1，得到x=1+b+2c。</p>",
      "explanationText": "总边数既为a+2b+3c，也为总结点数−1。令叶子数为x，则a+2b+3c=x+a+b+c−1，得到x=1+b+2c。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "结点度数关系"
      ],
      "knowledgePoints": [
        "DS07-005"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 23,
          "sourceTitle": "若三次树中有a个结点度为1",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=23&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0351",
      "sourceNumber": 351,
      "sourceId": "6142",
      "kind": "choice",
      "bodyHtml": "<div><p>若一棵有n个结点的树，其中所有分支结点的度均为k，该树中的叶子结点个数是<span class=\"blank\">____</span> <br>A.n(k-1)/k<br>B.n-k<br> C.(n+1)/k<br> D.(nk-n+1)/k<br></p></div>",
      "text": "若一棵有n个结点的树，其中所有分支结点的度均为k，该树中的叶子结点个数是____ \nA.n(k-1)/k\nB.n-k\n C.(n+1)/k\n D.(nk-n+1)/k",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>设分支数为b，所有分支度为k，则边数kb=n−1，叶子数n−b=n−(n−1)/k=(nk−n+1)/k。</p>",
      "explanationText": "设分支数为b，所有分支度为k，则边数kb=n−1，叶子数n−b=n−(n−1)/k=(nk−n+1)/k。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "结点度数关系"
      ],
      "knowledgePoints": [
        "DS07-005"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 24,
          "sourceTitle": "若一棵树有n个结点的树",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=24&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0352",
      "sourceNumber": 352,
      "sourceId": "6141",
      "kind": "choice",
      "bodyHtml": "<div><p>度为4，高度为h的树，<span class=\"blank\">____</span> <br>A.至少有h+3个结点<br>B.最多有4h个结点<br> C.至少有h+4个结点</p><p>D.最多有4<sup>h</sup>-1个结点<br></p></div>",
      "text": "度为4，高度为h的树，____ \nA.至少有h+3个结点\nB.最多有4h个结点\n C.至少有h+4个结点\nD.最多有4h-1个结点",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>高度h至少需要一条含h个结点的路径。树的度确为4，需让路径中的一个分支有4个孩子，在已有一个延续孩子之外至少再加3个，故至少h+3个。</p>",
      "explanationText": "高度h至少需要一条含h个结点的路径。树的度确为4，需让路径中的一个分支有4个孩子，在已有一个延续孩子之外至少再加3个，故至少h+3个。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "结点度数关系"
      ],
      "knowledgePoints": [
        "DS07-006"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 26,
          "sourceTitle": "树的性质",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=26&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0353",
      "sourceNumber": 353,
      "sourceId": "6136",
      "kind": "choice",
      "bodyHtml": "<div><p><span>将森林</span><span>F</span><span>转换成对应的二叉树T，F</span><span>中叶结点的个数等于</span><span class=\"blank\">____</span> <br>A.T中叶结点的个数<br>B.T中度为1的结点的个数<br> C.T中左孩子指针为空的结点个数<br> D.T中右孩子指针为空的结点个数<br></p></div>",
      "text": "将森林F转换成对应的二叉树T，F中叶结点的个数等于____ \nA.T中叶结点的个数\nB.T中度为1的结点的个数\n C.T中左孩子指针为空的结点个数\n D.T中右孩子指针为空的结点个数",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>长子兄弟转换的左孩子代表原树第一个孩子，原树叶子没有孩子，所以对应二叉树左指针为空的结点。</p>",
      "explanationText": "长子兄弟转换的左孩子代表原树第一个孩子，原树叶子没有孩子，所以对应二叉树左指针为空的结点。",
      "explanationSource": "整理补充解析",
      "chapter": 7,
      "tags": [
        "树与森林转换"
      ],
      "knowledgePoints": [
        "DS07-069"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "assignments": [
        {
          "id": "whu-6310",
          "title": "第7章作业1【选择题】",
          "number": 25,
          "sourceTitle": "树的性质",
          "sourceUrl": "https://cslabcg.whu.edu.cn/assignment/singleOptionList.jsp?proNum=25&courseID=6&assignID=6310&libCenter=false"
        }
      ],
      "answerReviewedAt": "2026-11-28"
    },
    {
      "id": "Q0354",
      "sourceNumber": 354,
      "sourceId": "6117",
      "kind": "choice",
      "bodyHtml": "<div><p><span>一个稀疏矩阵采用</span><span>三元组</span><span>表示压缩存储后，和直接采用二维数组存储相比会失去</span><span class=\"blank\">____</span> 特性。<br>A.顺序存储<br>B.随机存取<br> C.输入输出<br> D.以上答案都不对<br></p></div>",
      "text": "一个稀疏矩阵采用三元组表示压缩存储后，和直接采用二维数组存储相比会失去____ 特性。\nA.顺序存储\nB.随机存取\n C.输入输出\n D.以上答案都不对",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>三元组只记录非零元，给定(i,j)不能再用固定地址偏移直接访问，需要搜索或额外索引，因此失去普通二维数组的O(1)随机存取特性。</p>",
      "explanationText": "三元组只记录非零元，给定(i,j)不能再用固定地址偏移直接访问，需要搜索或额外索引，因此失去普通二维数组的O(1)随机存取特性。",
      "explanationSource": "整理补充解析",
      "chapter": 5,
      "tags": [
        "稀疏矩阵表示"
      ],
      "knowledgePoints": [
        "DS05-018"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0355",
      "sourceNumber": 355,
      "sourceId": "6115",
      "kind": "choice",
      "bodyHtml": "<div><p>设有数组A[i,j]，数组中的每个元素长度为3个字节，i的值为1到8，j的值为1到10，数组从内存首地址BA开始以列为主序顺序存放，元素A[5,8]的存储首地址为<span class=\"blank\">____</span> 。</p><p>A.BA+141<br>B.BA+180</p><p>C.BA+222<br> D.BA+225<br></p></div>",
      "text": "设有数组A[i,j]，数组中的每个元素长度为3个字节，i的值为1到8，j的值为1到10，数组从内存首地址BA开始以列为主序顺序存放，元素A[5,8]的存储首地址为____ 。\nA.BA+141\nB.BA+180\nC.BA+222\n D.BA+225",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>列优先时，前面有(8−1)×8+(5−1)=60个元素，每个3字节，地址为BA+180。</p>",
      "explanationText": "列优先时，前面有(8−1)×8+(5−1)=60个元素，每个3字节，地址为BA+180。",
      "explanationSource": "整理补充解析",
      "chapter": 5,
      "tags": [
        "列优先地址计算"
      ],
      "knowledgePoints": [
        "DS05-005"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0356",
      "sourceNumber": 356,
      "sourceId": "6113",
      "kind": "choice",
      "bodyHtml": "<div><p>一个n阶对称矩阵a[1..n，1..n]采用压缩存储方式，将其下三角和主对角部分按行优先存储到一维数组b[1..m]中，则a[i][j](i&gt;=j)元素在b中的位置k是<span class=\"blank\">____</span> <br>A.j(j-1)/2+i<br>B.j(j-1)/2+i-1<br> C.i(i-1)/2+j<br> D.i(i-1)2+j-1<br></p></div>",
      "text": "一个n阶对称矩阵a[1..n，1..n]采用压缩存储方式，将其下三角和主对角部分按行优先存储到一维数组b[1..m]中，则a[i][j](i>=j)元素在b中的位置k是____ \nA.j(j-1)/2+i\nB.j(j-1)/2+i-1\n C.i(i-1)/2+j\n D.i(i-1)2+j-1",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>下三角按行、1基数组：第i行之前有1+…+(i−1)=i(i−1)/2项，再加列号j，得到k=i(i−1)/2+j。</p>",
      "explanationText": "下三角按行、1基数组：第i行之前有1+…+(i−1)=i(i−1)/2项，再加列号j，得到k=i(i−1)/2+j。",
      "explanationSource": "整理补充解析",
      "chapter": 5,
      "tags": [
        "对称矩阵压缩"
      ],
      "knowledgePoints": [
        "DS05-010"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0357",
      "sourceNumber": 357,
      "sourceId": "6112",
      "kind": "choice",
      "bodyHtml": "<div><p>矩阵a[m][n]与矩阵b[n][p]相乘，其时间复杂度为<span class=\"blank\">____</span> <br>A.O(n)<br>B.O(m x n) <br> C.O(m x n x p) <br> D.O(n x n x n)</p></div>",
      "text": "矩阵a[m][n]与矩阵b[n][p]相乘，其时间复杂度为____ \nA.O(n)\nB.O(m x n) \n C.O(m x n x p) \n D.O(n x n x n)",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>普通矩阵乘法得到m×p个结果，每个需累加n项乘积，时间为O(mnp)。这里不讨论其他快速矩阵乘法。</p>",
      "explanationText": "普通矩阵乘法得到m×p个结果，每个需累加n项乘积，时间为O(mnp)。这里不讨论其他快速矩阵乘法。",
      "explanationSource": "整理补充解析",
      "chapter": 5,
      "tags": [
        "数组结构与运算"
      ],
      "knowledgePoints": [
        "DS01-025"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0358",
      "sourceNumber": 358,
      "sourceId": "6110",
      "kind": "choice",
      "bodyHtml": "<div><p>在系统实现递归调用时需利用递归工作记录保存参数值。在传值参数情形，需为对应形参分配空间，以存放实参的<span class=\"blank\">____</span> <br>A.空间<br>B.副本<br> C.代码地址<br> D.地址<br></p></div>",
      "text": "在系统实现递归调用时需利用递归工作记录保存参数值。在传值参数情形，需为对应形参分配空间，以存放实参的____ \nA.空间\nB.副本\n C.代码地址\n D.地址",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>值传递把实参的值复制到形参的存储位置，因此保存的是副本；传地址或引用参数的语义不同。</p>",
      "explanationText": "值传递把实参的值复制到形参的存储位置，因此保存的是副本；传地址或引用参数的语义不同。",
      "explanationSource": "整理补充解析",
      "chapter": 6,
      "tags": [
        "递归调用与工作栈"
      ],
      "knowledgePoints": [
        "DS06-009"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0359",
      "sourceNumber": 359,
      "sourceId": "6109",
      "kind": "choice",
      "bodyHtml": "<div><p>一个递归问题可以用递归算法求解，也可以用非递归算法求解，但单从执行时间来看，通常递归算法比非递归算法<span class=\"blank\">____</span> <br>A.较快<br>B.较慢<br> C.相同<br> D.无法比较<br></p></div>",
      "text": "一个递归问题可以用递归算法求解，也可以用非递归算法求解，但单从执行时间来看，通常递归算法比非递归算法____ \nA.较快\nB.较慢\n C.相同\n D.无法比较",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>同样的算法思路下，递归多了调用、参数传递和现场维护等开销，题目按通常实现选“较慢”。这不是所有递归与所有非递归算法之间的绝对性能结论。</p>",
      "explanationText": "同样的算法思路下，递归多了调用、参数传递和现场维护等开销，题目按通常实现选“较慢”。这不是所有递归与所有非递归算法之间的绝对性能结论。",
      "explanationSource": "整理补充解析",
      "chapter": 6,
      "tags": [
        "递归转非递归"
      ],
      "knowledgePoints": [
        "DS06-027"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0360",
      "sourceNumber": 360,
      "sourceId": "6108",
      "kind": "choice",
      "bodyHtml": "<div><p>在将递归算法转化为对应的非递归算法时，通常需要使用<span class=\"blank\">____</span> 保存中间结果<br>A.队列<br>B.栈<br> C.链表<br> D.树<br></p></div>",
      "text": "在将递归算法转化为对应的非递归算法时，通常需要使用____ 保存中间结果\nA.队列\nB.栈\n C.链表\n D.树",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>一般可用显式栈保存原先调用栈中的参数、返回位置和中间结果，按后进先出恢复现场；特殊尾递归也可直接改循环。</p>",
      "explanationText": "一般可用显式栈保存原先调用栈中的参数、返回位置和中间结果，按后进先出恢复现场；特殊尾递归也可直接改循环。",
      "explanationSource": "整理补充解析",
      "chapter": 6,
      "tags": [
        "递归转非递归"
      ],
      "knowledgePoints": [
        "DS06-027"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0361",
      "sourceNumber": 361,
      "sourceId": "6107",
      "kind": "choice",
      "bodyHtml": "<div><p>一个正确的递归算法通常包含<span class=\"blank\">____</span> <br>A.递归出口<br>B.递归体<br> C.递归出口和递归题<br> D.以上都不包含<br></p></div>",
      "text": "一个正确的递归算法通常包含____ \nA.递归出口\nB.递归体\n C.递归出口和递归题\n D.以上都不包含",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>递归算法需要终止的基本情形，即递归出口，以及把问题缩小后继续调用的递归体。缺少可达出口会无限递归。</p>",
      "explanationText": "递归算法需要终止的基本情形，即递归出口，以及把问题缩小后继续调用的递归体。缺少可达出口会无限递归。",
      "explanationSource": "整理补充解析",
      "chapter": 6,
      "tags": [
        "递归出口与递归体"
      ],
      "knowledgePoints": [
        "DS06-006"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0362",
      "sourceNumber": 362,
      "sourceId": "6095",
      "kind": "choice",
      "bodyHtml": "<div><p><span>设某二维数组</span><span>a</span><span>[10][20]</span><span>采用顺序存储方式，每个数组元素占用</span><span>1</span><span>个存储单元，</span><span>a</span><span>[0][0]</span><span>的存储地址为</span><span>200</span><span>，</span><span>a</span><span>[6][2]</span><span>的存储地址是</span><span>322</span><span>，则该数组</span><span> </span><span class=\"blank\">____</span> 。</p><p>A.<span>只能按行优先存储</span> <br>B.<span>只能按列优先存储</span> <br> C.<span>按行优先存储或按列优先存储均可</span> <br> D.<span>以上都不对</span></p></div>",
      "text": "设某二维数组a[10][20]采用顺序存储方式，每个数组元素占用1个存储单元，a[0][0]的存储地址为200，a[6][2]的存储地址是322，则该数组 ____ 。\nA.只能按行优先存储 \nB.只能按列优先存储 \n C.按行优先存储或按列优先存储均可 \n D.以上都不对",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>行优先偏移6×20+2=122，地址200+122=322；列优先偏移2×10+6=26，不匹配题设，所以只能是行优先。</p>",
      "explanationText": "行优先偏移6×20+2=122，地址200+122=322；列优先偏移2×10+6=26，不匹配题设，所以只能是行优先。",
      "explanationSource": "整理补充解析",
      "chapter": 5,
      "tags": [
        "行优先地址计算"
      ],
      "knowledgePoints": [
        "DS05-004"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0363",
      "sourceNumber": 363,
      "sourceId": "6081",
      "kind": "choice",
      "bodyHtml": "<div><p>下列关于递归的说法，错误的是<span class=\"blank\">____</span> <br>A. 执行递归程序时，所需要的空间跟递归的层次有关。<br>B. 递归程序运行速度快<br> C. 执行递归程序需要占用的内存空间较多<br> D. 递归程序运行的速度一般比较慢<br></p></div>",
      "text": "下列关于递归的说法，错误的是____ \nA. 执行递归程序时，所需要的空间跟递归的层次有关。\nB. 递归程序运行速度快\n C. 执行递归程序需要占用的内存空间较多\n D. 递归程序运行的速度一般比较慢",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>递归需要维护调用栈，空间取决于同时存活的调用层次；不能笼统认为递归运行速度快。这里按同类实现的调用开销理解，不把它当作绝对优劣定理。</p>",
      "explanationText": "递归需要维护调用栈，空间取决于同时存活的调用层次；不能笼统认为递归运行速度快。这里按同类实现的调用开销理解，不把它当作绝对优劣定理。",
      "explanationSource": "整理补充解析",
      "chapter": 6,
      "tags": [
        "递归调用与工作栈"
      ],
      "knowledgePoints": [
        "DS06-009"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0364",
      "sourceNumber": 364,
      "sourceId": "6077",
      "kind": "choice",
      "bodyHtml": "<div><p>在KMP模式匹配中用next数组存放模式串的部分匹配信息，当模式串位j与目标串i比较时两字符不相等，则i的位移方式是<span class=\"blank\">____</span> <br>A.i=next[j]<br>B.i不变<br> C.i=0<br> D.i=i-j+1<br></p></div>",
      "text": "在KMP模式匹配中用next数组存放模式串的部分匹配信息，当模式串位j与目标串i比较时两字符不相等，则i的位移方式是____ \nA.i=next[j]\nB.i不变\n C.i=0\n D.i=i-j+1",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>KMP失配时利用模式的前后缀信息移动模式位置j，主串下标i不回退。基本规则是j=next[j]，i保持不变。</p>",
      "explanationText": "KMP失配时利用模式的前后缀信息移动模式位置j，主串下标i不回退。基本规则是j=next[j]，i保持不变。",
      "explanationSource": "整理补充解析",
      "chapter": 4,
      "tags": [
        "KMP与next回退"
      ],
      "knowledgePoints": [
        "DS04-019"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0365",
      "sourceNumber": 365,
      "sourceId": "6076",
      "kind": "choice",
      "bodyHtml": "<div><p>若串S=“software”，其不同子串的个数<span class=\"blank\">____</span> <br>A.37<br>B.36<br> C.8<br> D.9<br></p></div>",
      "text": "若串S=“software”，其不同子串的个数____ \nA.37\nB.36\n C.8\n D.9",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>software有8个互不相同的字符，非空子串按起点和长度计数为8×9/2=36，再计空串1个，共37。子串必须连续。</p>",
      "explanationText": "software有8个互不相同的字符，非空子串按起点和长度计数为8×9/2=36，再计空串1个，共37。子串必须连续。",
      "explanationSource": "整理补充解析",
      "chapter": 4,
      "tags": [
        "子串计数"
      ],
      "knowledgePoints": [
        "DS04-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0366",
      "sourceNumber": 366,
      "sourceId": "6075",
      "kind": "choice",
      "bodyHtml": "<div><p>两个字符串相等的条件是<span class=\"blank\">____</span> <br>A.串的长度相等<br>B.含有相同的字符集<br> C.串的长度相等并且对应的字符相同<br> D.串的长度和对应字符都一致并且存储结构相同<br></p></div>",
      "text": "两个字符串相等的条件是____ \nA.串的长度相等\nB.含有相同的字符集\n C.串的长度相等并且对应的字符相同\n D.串的长度和对应字符都一致并且存储结构相同",
      "answers": [
        "C"
      ],
      "explanationHtml": "<span><p>串相等比较的是数据内容而不是存储结构</p></span>",
      "explanationText": "串相等比较的是数据内容而不是存储结构",
      "explanationSource": "原题解析",
      "chapter": 4,
      "tags": [
        "串的基本概念"
      ],
      "knowledgePoints": [
        "DS04-001"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0367",
      "sourceNumber": 367,
      "sourceId": "6074",
      "kind": "choice",
      "bodyHtml": "<div><p>以下关于串的叙述中正确的是<span class=\"blank\">____</span> <br>A.串是一种特殊的线性表<br>B.串中元素只能是字母<br> C.空串就是空白串<br> D.串的长度必须大于零<br></p></div>",
      "text": "以下关于串的叙述中正确的是____ \nA.串是一种特殊的线性表\nB.串中元素只能是字母\n C.空串就是空白串\n D.串的长度必须大于零",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>串的元素是字符，逻辑次序为线性关系，所以是特殊线性表；字符不只字母，空串长度0，空白串含空格并不为空。</p>",
      "explanationText": "串的元素是字符，逻辑次序为线性关系，所以是特殊线性表；字符不只字母，空串长度0，空白串含空格并不为空。",
      "explanationSource": "整理补充解析",
      "chapter": 4,
      "tags": [
        "串的基本概念"
      ],
      "knowledgePoints": [
        "DS04-001"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0368",
      "sourceNumber": 368,
      "sourceId": "6073",
      "kind": "choice",
      "bodyHtml": "<div><p>串是一种特殊的线性表，其特殊性体现在<span class=\"blank\">____</span> <br>A.可以顺序存储<br>B.数据元素是一个字符<br> C.可以链式存储<br> D.数据元素可以是多个字符<br></p></div>",
      "text": "串是一种特殊的线性表，其特殊性体现在____ \nA.可以顺序存储\nB.数据元素是一个字符\n C.可以链式存储\n D.数据元素可以是多个字符",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>串相对一般线性表的特殊处是每个逻辑数据元素为一个字符，顺序存储和链式存储则都是可选择的实现方式。</p>",
      "explanationText": "串相对一般线性表的特殊处是每个逻辑数据元素为一个字符，顺序存储和链式存储则都是可选择的实现方式。",
      "explanationSource": "整理补充解析",
      "chapter": 4,
      "tags": [
        "串的基本概念"
      ],
      "knowledgePoints": [
        "DS04-001"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0369",
      "sourceNumber": 369,
      "sourceId": "6067",
      "kind": "choice",
      "bodyHtml": "<div><p>最适合用作链队的链表是<span class=\"blank\">____</span> <br>A.带队首指针和队尾指针的循环单链表<br>B.带队首指针和队尾指针的非循环单链表<br> C.只带队首指针的非循环单链表<br> D.只带队首指针的循环单链表<br></p></div>",
      "text": "最适合用作链队的链表是____ \nA.带队首指针和队尾指针的循环单链表\nB.带队首指针和队尾指针的非循环单链表\n C.只带队首指针的非循环单链表\n D.只带队首指针的循环单链表",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>链队同时保留队头与队尾指针，可O(1)访问队头和在队尾插入；非循环单链即可满足需要，无须额外维护环。</p>",
      "explanationText": "链队同时保留队头与队尾指针，可O(1)访问队头和在队尾插入；非循环单链即可满足需要，无须额外维护环。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "链队结构"
      ],
      "knowledgePoints": [
        "DS03-032"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0370",
      "sourceNumber": 370,
      "sourceId": "6066",
      "kind": "choice",
      "bodyHtml": "<div><p>设环形队列的存储空间是a【0..20】，且当前队头指针（f指向队首元素的前一个位置）和队尾指针（r指向队尾元素）的值分别是8和3，则该队列中的元素个数为<span class=\"blank\">____</span> <br>A.5<br>B.6<br> C.16<br> D.17<br></p></div>",
      "text": "设环形队列的存储空间是a【0..20】，且当前队头指针（f指向队首元素的前一个位置）和队尾指针（r指向队尾元素）的值分别是8和3，则该队列中的元素个数为____ \nA.5\nB.6\n C.16\n D.17",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>数组0…20共21格，front指向队首前一位置，rear指向队尾，长度为(rear−front+21)%21=(3−8+21)%21=16。</p>",
      "explanationText": "数组0…20共21格，front指向队首前一位置，rear指向队尾，长度为(rear−front+21)%21=(3−8+21)%21=16。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "循环队列边界"
      ],
      "knowledgePoints": [
        "DS03-028"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0371",
      "sourceNumber": 371,
      "sourceId": "6065",
      "kind": "choice",
      "bodyHtml": "<div><p>已知环形队列存储在一维数组A[0..n-1]中，且队列非空时front和rear分别指向队头元素和队尾元素。若初始时队列空，且要求第一个进入队列的元素存储在A[0]处，则初始时front和rear的值分别是<span class=\"blank\">____</span> <br>A.0，0<br>B.0，n-1<br> C.n-1，0<br> D.n-1，n-1<br></p></div>",
      "text": "已知环形队列存储在一维数组A[0..n-1]中，且队列非空时front和rear分别指向队头元素和队尾元素。若初始时队列空，且要求第一个进入队列的元素存储在A[0]处，则初始时front和rear的值分别是____ \nA.0，0\nB.0，n-1\n C.n-1，0\n D.n-1，n-1",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>front要指向首元素A[0]，初值设0；rear指向实际队尾，入队时先向前循环移动，所以初值为n−1，首次加一取模后为0。</p>",
      "explanationText": "front要指向首元素A[0]，初值设0；rear指向实际队尾，入队时先向前循环移动，所以初值为n−1，首次加一取模后为0。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "循环队列边界"
      ],
      "knowledgePoints": [
        "DS03-028"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0372",
      "sourceNumber": 372,
      "sourceId": "6064",
      "kind": "choice",
      "bodyHtml": "<div><p>环形队列<span class=\"blank\">____</span> <br>A.不会产生下溢出<br>B.不会产生上溢出<br> C.不会产生假溢出<br> D.以上都不对<br></p></div>",
      "text": "环形队列____ \nA.不会产生下溢出\nB.不会产生上溢出\n C.不会产生假溢出\n D.以上都不对",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>循环使用数组空出来的位置可避免“队尾到数组末端但前面有空位”的假溢出；队空下溢和真的队满上溢仍可能发生。</p>",
      "explanationText": "循环使用数组空出来的位置可避免“队尾到数组末端但前面有空位”的假溢出；队空下溢和真的队满上溢仍可能发生。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "循环队列边界"
      ],
      "knowledgePoints": [
        "DS03-028"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0373",
      "sourceNumber": 373,
      "sourceId": "6063",
      "kind": "choice",
      "bodyHtml": "<div><p>以下各链表均不带头结点，其中最不适合用作链栈的链表是<span class=\"blank\">____</span> <br>A.只有表头指针没有表尾指针的循环双链表<br>B.只有表尾指针没有表头指针的循环双链表<br> C.只有表头指针没有表尾指针的循环单链表 <br> D.只有表尾指针没有表头指针的循环单链表</p></div>",
      "text": "以下各链表均不带头结点，其中最不适合用作链栈的链表是____ \nA.只有表头指针没有表尾指针的循环双链表\nB.只有表尾指针没有表头指针的循环双链表\n C.只有表头指针没有表尾指针的循环单链表 \n D.只有表尾指针没有表头指针的循环单链表",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>只有头指针的循环单链表在删除作为栈顶的首结点后，还需找到尾结点修改其next以维持环，代价O(n)。其余选项可常数时间定位所需前驱或尾结点。</p>",
      "explanationText": "只有头指针的循环单链表在删除作为栈顶的首结点后，还需找到尾结点修改其next以维持环，代价O(n)。其余选项可常数时间定位所需前驱或尾结点。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "链栈结构"
      ],
      "knowledgePoints": [
        "DS03-014"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0374",
      "sourceNumber": 374,
      "sourceId": "6062",
      "kind": "choice",
      "bodyHtml": "<div><p>栈和队列的共同特点是<span class=\"blank\">____</span> <br>A.都是先进后出<br>B.都是先进先出<br> C.只允许在端点处插入和删除元素<br> D.没有共同点<br></p></div>",
      "text": "栈和队列的共同特点是____ \nA.都是先进后出\nB.都是先进先出\n C.只允许在端点处插入和删除元素\n D.没有共同点",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>栈和队列均限制插删位置在端点。栈后进先出、普通队列先进先出，所以两者不能用同一出入次序描述。</p>",
      "explanationText": "栈和队列均限制插删位置在端点。栈后进先出、普通队列先进先出，所以两者不能用同一出入次序描述。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "队列与先进先出"
      ],
      "knowledgePoints": [
        "DS03-024"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0375",
      "sourceNumber": 375,
      "sourceId": "6061",
      "kind": "choice",
      "bodyHtml": "<div><p>以下数据结构中元素之间为线性关系的是<span class=\"blank\">____</span> <br>A.栈<br>B.队列<br> C.线性表<br> D.以上都是<br></p></div>",
      "text": "以下数据结构中元素之间为线性关系的是____ \nA.栈\nB.队列\n C.线性表\n D.以上都是",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>栈和队列都是操作受限的线性表，元素间仍是一对一的线性关系，因此三个选项都是线性结构。</p>",
      "explanationText": "栈和队列都是操作受限的线性表，元素间仍是一对一的线性关系，因此三个选项都是线性结构。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "栈与队列"
      ],
      "knowledgePoints": [
        "DS03-001"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0376",
      "sourceNumber": 376,
      "sourceId": "6028",
      "kind": "choice",
      "bodyHtml": "<div><p>在算数表达式：1+6/（8-5）*3 转化成后缀表达式的过程中，当扫描到5时运算符栈（从栈顶到栈底次序）为<span class=\"blank\">____</span> <br>A.-/+<br>B.-(/+<br> C./+<br> D./-+<br></p></div>",
      "text": "在算数表达式：1+6/（8-5）*3 转化成后缀表达式的过程中，当扫描到5时运算符栈（从栈顶到栈底次序）为____ \nA.-/+\nB.-(/+\n C./+\n D./-+",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>扫描到5时，尚未完成括号内8−5，运算符栈底到顶为+、/、(、−。题目要求从栈顶到栈底，应写−、(、/、+。</p>",
      "explanationText": "扫描到5时，尚未完成括号内8−5，运算符栈底到顶为+、/、(、−。题目要求从栈顶到栈底，应写−、(、/、+。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "表达式与运算符栈"
      ],
      "knowledgePoints": [
        "DS03-018"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0377",
      "sourceNumber": 377,
      "sourceId": "6027",
      "kind": "choice",
      "bodyHtml": "<div><p>表达式a*（b+c）-d的后缀表达式是<span class=\"blank\">____</span> <br>A.abcd*+-<br>B.abc+*d-<br> C.abc*+d-</p><p>D.-+*abcd<br></p></div>",
      "text": "表达式a*（b+c）-d的后缀表达式是____ \nA.abcd*+-\nB.abc+*d-\n C.abc*+d-\nD.-+*abcd",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>先把括号内b+c写为bc+，与a相乘得abc+*，最后减d得到abc+*d−。</p>",
      "explanationText": "先把括号内b+c写为bc+，与a相乘得abc+*，最后减d得到abc+*d−。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "表达式与运算符栈"
      ],
      "knowledgePoints": [
        "DS03-018"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0378",
      "sourceNumber": 378,
      "sourceId": "6026",
      "kind": "choice",
      "bodyHtml": "<div><p>由两个栈共享一个数组空间的好处是<span class=\"blank\">____</span> <br>A.减少存取时间，降低上溢出发生的几率<br>B.节省存储空间，降低上溢出发生的几率 <br> C.减少存取时间，降低下溢出发生的几率 <br> D.节省存储空间，降低下溢出发生的几率</p></div>",
      "text": "由两个栈共享一个数组空间的好处是____ \nA.减少存取时间，降低上溢出发生的几率\nB.节省存储空间，降低上溢出发生的几率 \n C.减少存取时间，降低下溢出发生的几率 \n D.节省存储空间，降低下溢出发生的几率",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>两个栈从数组两端相向增长，可动态共享闲置空间，提高空间利用率并降低因单栈固定分区造成的溢出概率；不会防止对空栈出栈。</p>",
      "explanationText": "两个栈从数组两端相向增长，可动态共享闲置空间，提高空间利用率并降低因单栈固定分区造成的溢出概率；不会防止对空栈出栈。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "共享栈"
      ],
      "knowledgePoints": [
        "DS03-010"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0379",
      "sourceNumber": 379,
      "sourceId": "6025",
      "kind": "choice",
      "bodyHtml": "<div><p>一个栈的入栈序列为1，2，3，...，n，其出栈序列为p1，p2，...，pn，若p2=3，则p3可能取值的个数是<span class=\"blank\">____</span> <br>A.n-1<br>B.n-2<br> C.n-3<br> D.无法确定<br></p></div>",
      "text": "一个栈的入栈序列为1，2，3，...，n，其出栈序列为p1，p2，...，pn，若p2=3，则p3可能取值的个数是____ \nA.n-1\nB.n-2\n C.n-3\n D.无法确定",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>若第二个出栈的是3，第三个可以是除3以外的任一元素。要第三个为1可先出2；要第三个为2可先出1；要第三个为k&gt;3可先出1、再出3后压到k。共n−1种。</p>",
      "explanationText": "若第二个出栈的是3，第三个可以是除3以外的任一元素。要第三个为1可先出2；要第三个为2可先出1；要第三个为k>3可先出1、再出3后压到k。共n−1种。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "出入栈序列"
      ],
      "knowledgePoints": [
        "DS03-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0380",
      "sourceNumber": 380,
      "sourceId": "6024",
      "kind": "choice",
      "bodyHtml": "<div><p>已知一个栈的进栈序列是1，2，3，... ，n，其输出序列是p1，p2，... ，pn，若p1=n，则pi的值是<span class=\"blank\">____</span> <br>A.i<br>B.n-i+1<br> C.n-i<br> D.不确定<br></p></div>",
      "text": "已知一个栈的进栈序列是1，2，3，... ，n，其输出序列是p1，p2，... ，pn，若p1=n，则pi的值是____ \nA.i\nB.n-i+1\n C.n-i\n D.不确定",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>要让n最先出栈，1至n必须全部先入栈，之后只能逆序弹出，所以第i个输出为n−i+1。</p>",
      "explanationText": "要让n最先出栈，1至n必须全部先入栈，之后只能逆序弹出，所以第i个输出为n−i+1。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "出入栈序列"
      ],
      "knowledgePoints": [
        "DS03-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0381",
      "sourceNumber": 381,
      "sourceId": "6023",
      "kind": "choice",
      "bodyHtml": "<div><p>设一个栈的输入序列是a,b,c,d，则借助一个栈所得到的输出序列不可能是<span class=\"blank\">____</span> <br>A.a,b,c,d<br>B.d,c,b,a<br> C.a,c,d,b<br> D.d,a,b,c<br></p></div>",
      "text": "设一个栈的输入序列是a,b,c,d，则借助一个栈所得到的输出序列不可能是____ \nA.a,b,c,d\nB.d,c,b,a\n C.a,c,d,b\n D.d,a,b,c",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>d先出意味着a,b,c已被压在它下面。d弹出后栈顶是c，不能直接输出a，因此d,a,b,c不可能。</p>",
      "explanationText": "d先出意味着a,b,c已被压在它下面。d弹出后栈顶是c，不能直接输出a，因此d,a,b,c不可能。",
      "explanationSource": "整理补充解析",
      "chapter": 3,
      "tags": [
        "出入栈序列"
      ],
      "knowledgePoints": [
        "DS03-002"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0382",
      "sourceNumber": 382,
      "sourceId": "5990",
      "kind": "choice",
      "bodyHtml": "<div><p>以下关于单链表叙述正确的是<span class=\"blank\">____</span> </p><p>ⅰ.结点除自身信息以外还包括指针域，存储密度小于顺序表</p><p>ⅱ.找第i个结点的时间为O(1)</p><p>ⅲ.在插入、删除运算时不必移动结点</p><p>A.仅i、iii<br>B.仅i、ii<br> C.仅ii、iii<br> D.仅i、ii、iii</p></div>",
      "text": "以下关于单链表叙述正确的是____ \nⅰ.结点除自身信息以外还包括指针域，存储密度小于顺序表\nⅱ.找第i个结点的时间为O(1)\nⅲ.在插入、删除运算时不必移动结点\nA.仅i、iii\nB.仅i、ii\n C.仅ii、iii\n D.仅i、ii、iii",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>链表有额外指针域，存储密度低于顺序表；定位第i结点需要逐个沿链访问；找到位置后插删只改指针而无须移动其他结点，故Ⅰ、Ⅲ正确。</p>",
      "explanationText": "链表有额外指针域，存储密度低于顺序表；定位第i结点需要逐个沿链访问；找到位置后插删只改指针而无须移动其他结点，故Ⅰ、Ⅲ正确。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "插入与指针操作"
      ],
      "knowledgePoints": [
        "DS02-028"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0383",
      "sourceNumber": 383,
      "sourceId": "5989",
      "kind": "choice",
      "bodyHtml": "<div><p>设某个线性表有n个元素，在以下运算中，<span class=\"blank\">____</span> 在顺序表上实现比在链表上实现效率更高。<br>A.输出第i（i&lt;=n &amp;&amp; i&gt;=1）个元素的值<br>B.顺序输出所有n个元素的值<br> C.交换第1个元素与第2个元素的值<br> D.求第1个值为x的元素的逻辑序号<br></p></div>",
      "text": "设某个线性表有n个元素，在以下运算中，____ 在顺序表上实现比在链表上实现效率更高。\nA.输出第i（i<=n && i>=1）个元素的值\nB.顺序输出所有n个元素的值\n C.交换第1个元素与第2个元素的值\n D.求第1个值为x的元素的逻辑序号",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>顺序表通过下标O(1)访问第i项，链表需从头走到第i项，通常O(n)。顺序输出、按值查找通常都需线性扫描。</p>",
      "explanationText": "顺序表通过下标O(1)访问第i项，链表需从头走到第i项，通常O(n)。顺序输出、按值查找通常都需线性扫描。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "顺序表与链表"
      ],
      "knowledgePoints": [
        "DS02-003"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0384",
      "sourceNumber": 384,
      "sourceId": "5988",
      "kind": "choice",
      "bodyHtml": "<div><p>顺序表和链表相比存储密度较大，这是因为<span class=\"blank\">____</span> <br>A.顺序表的存储空间是预先分配的<br>B.顺序表不需要增加指针来表示元素之间的逻辑关系<br> C.链表的所有结点是连续的<br> D.顺序表的存储空间是不连续的<br></p></div>",
      "text": "顺序表和链表相比存储密度较大，这是因为____ \nA.顺序表的存储空间是预先分配的\nB.顺序表不需要增加指针来表示元素之间的逻辑关系\n C.链表的所有结点是连续的\n D.顺序表的存储空间是不连续的",
      "answers": [
        "B"
      ],
      "explanationHtml": "<p>顺序表用物理地址的相邻性表示逻辑相邻，无须为每个元素另存链接指针，存储密度较高。</p>",
      "explanationText": "顺序表用物理地址的相邻性表示逻辑相邻，无须为每个元素另存链接指针，存储密度较高。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "顺序表与链表"
      ],
      "knowledgePoints": [
        "DS02-003"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0385",
      "sourceNumber": 385,
      "sourceId": "5987",
      "kind": "choice",
      "bodyHtml": "<div><p>顺序表具有随机存取特性指的是<span class=\"blank\">____</span> <br>A.查找值为x的元素与顺序表中元素的个数n无关<br>B.查找值为x的元素与顺序表中元素的个数n有关 <br> C.查找序号为i的元素与顺序表中元素的个数n无关 <br> D.查找序号为i的元素与顺序表中元素的个数n有关</p></div>",
      "text": "顺序表具有随机存取特性指的是____ \nA.查找值为x的元素与顺序表中元素的个数n无关\nB.查找值为x的元素与顺序表中元素的个数n有关 \n C.查找序号为i的元素与顺序表中元素的个数n无关 \n D.查找序号为i的元素与顺序表中元素的个数n有关",
      "answers": [
        "C"
      ],
      "explanationHtml": "<p>随机存取指已知序号i时能直接计算地址，代价与n无关；已知值x时的查找不是按序号随机访问。</p>",
      "explanationText": "随机存取指已知序号i时能直接计算地址，代价与n无关；已知值x时的查找不是按序号随机访问。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "随机访问与顺序访问"
      ],
      "knowledgePoints": [
        "DS02-003"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0386",
      "sourceNumber": 386,
      "sourceId": "5986",
      "kind": "choice",
      "bodyHtml": "<div><p>一个顺序表所占用存储空间的大小与<span class=\"blank\">____</span> 无关<br>A.顺序表的长度<br>B.顺序表中元素的数据类型</p><p>C.顺序表中各数据项的数据类型<br> D.顺序表中各元素的存放顺序<br></p></div>",
      "text": "一个顺序表所占用存储空间的大小与____ 无关\nA.顺序表的长度\nB.顺序表中元素的数据类型\nC.顺序表中各数据项的数据类型\n D.顺序表中各元素的存放顺序",
      "answers": [
        "D"
      ],
      "explanationHtml": "<p>固定元素类型与数量时，交换存放次序不会改变各元素占用字节数及总空间；元素数量和类型大小才会影响空间。</p>",
      "explanationText": "固定元素类型与数量时，交换存放次序不会改变各元素占用字节数及总空间；元素数量和类型大小才会影响空间。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "顺序表与链表"
      ],
      "knowledgePoints": [
        "DS02-003"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0387",
      "sourceNumber": 387,
      "sourceId": "5985",
      "kind": "choice",
      "bodyHtml": "<div><p>在一个长度为n的顺序表中向第i个元素（1&lt;=i &amp;&amp; i&lt;=(n+1)）之前插入一个新元素时需要向后移动<span class=\"blank\">____</span> 个元素。<br>A.n-i<br>B.n-i+1<br> C.n-i-1<br> D.i<br></p></div>",
      "text": "在一个长度为n的顺序表中向第i个元素（1<=i && i<=(n+1)）之前插入一个新元素时需要向后移动____ 个元素。\nA.n-i\nB.n-i+1\n C.n-i-1\n D.i",
      "answers": [
        "B"
      ],
      "explanationHtml": "<span><p>在第i个元素之前插入一个新元素时，元素a<sub>i</sub>~a<sub>n</sub>都需要向后移动。</p></span>",
      "explanationText": "在第i个元素之前插入一个新元素时，元素ai~an都需要向后移动。",
      "explanationSource": "原题解析",
      "chapter": 2,
      "tags": [
        "插入与指针操作"
      ],
      "knowledgePoints": [
        "DS02-007"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "B"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0388",
      "sourceNumber": 388,
      "sourceId": "5984",
      "kind": "choice",
      "bodyHtml": "<div><p>线性表是<span class=\"blank\">____</span> <br>A.一个有限序列，可以为空<br>B.一个有限序列，不可以为空<br> C.一个无限序列，可以为空<br> D.一个无限序列，不可以为空<br></p></div>",
      "text": "线性表是____ \nA.一个有限序列，可以为空\nB.一个有限序列，不可以为空\n C.一个无限序列，可以为空\n D.一个无限序列，不可以为空",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>线性表是具有相同数据类型元素的有限序列，允许长度为0的空表；不允许无限长度。</p>",
      "explanationText": "线性表是具有相同数据类型元素的有限序列，允许长度为0的空表；不允许无限长度。",
      "explanationSource": "整理补充解析",
      "chapter": 2,
      "tags": [
        "顺序表与链表"
      ],
      "knowledgePoints": [
        "DS02-049"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "Q0389",
      "sourceNumber": 389,
      "sourceId": "5982",
      "kind": "choice",
      "bodyHtml": "<div><p><span>某算法的空间复杂度为O(1)，则          。</span></p><p><span>A.</span><span>该算法执行所需辅助空间大小与问题规模n无关</span></p><p><span>B.</span><span>该算法执行所需全部空间大小与问题规模n无关</span></p><p><span>C.</span><span>该算法执行不需要任何辅助空间</span></p><p><span>D.</span><span>该算法执行不需要任何空间</span></p><p><br></p></div>",
      "text": "某算法的空间复杂度为O(1)，则          。\nA.该算法执行所需辅助空间大小与问题规模n无关\nB.该算法执行所需全部空间大小与问题规模n无关\nC.该算法执行不需要任何辅助空间\nD.该算法执行不需要任何空间",
      "answers": [
        "A"
      ],
      "explanationHtml": "<p>O(1)辅助空间表示辅助存储量不随输入规模增长，仍可使用固定数量的变量；不意味着没有空间，也不包括把输入本身说成恒定大小。</p>",
      "explanationText": "O(1)辅助空间表示辅助存储量不随输入规模增长，仍可使用固定数量的变量；不意味着没有空间，也不包括把输入本身说成恒定大小。",
      "explanationSource": "整理补充解析",
      "chapter": 1,
      "tags": [
        "辅助空间复杂度"
      ],
      "knowledgePoints": [
        "DS01-029"
      ],
      "reviewNote": "",
      "sourceAnswers": [
        "A"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ]
    }
  ],
  "supplementary": [
    {
      "id": "Q0390",
      "kind": "short",
      "bodyHtml": "<td>\n        \n            请简要说明线性表的顺序存储结构和链式存储结构在数据插入、数据删除、数据查找、存储空间占用等方面的优缺点。\n      \t\t\n        \n        \n        </td>",
      "text": "请简要说明线性表的顺序存储结构和链式存储结构在数据插入、数据删除、数据查找、存储空间占用等方面的优缺点。",
      "explanationHtml": "<td>\n            未提交答案<hr><b>参考答案：</b><p><span>顺序表在插入和删除时需要移动很多数据，时间耗费高；而链式存储不需要移动数据，时间耗费低。</span></p><p><span><br></span></p><p><span>顺序表分配空间的大小不好确定，要根据经验；而链式存储时按照需要分配，不会浪费空间。</span></p><p><span><br></span></p><p><span>顺序表查找元素时，支持用下标查找，时间耗费低；链式存储方式查找时只能从前往后顺序进行查找和比较，时间耗费高。</span></p><p><br></p><p><br></p>\n        </td>",
      "sourceNumber": "1.",
      "chapter": 2,
      "tags": [
        "线性表"
      ],
      "knowledgePoints": [],
      "explanationSource": "原题参考答案",
      "note": ""
    },
    {
      "id": "Q0391",
      "kind": "short",
      "bodyHtml": "<td>\n        \n            说明栈、队列和哈希表的主要特性及应用场景\n      \t\t\n        \n        \n        </td>",
      "text": "说明栈、队列和哈希表的主要特性及应用场景",
      "explanationHtml": "<td>\n            未提交答案<hr><b>参考答案：</b><p>栈（Stack）​​：<br>​特性​：后进先出（LIFO），仅允许在栈顶插入（push）和删除（pop）。<br>​应用场景​：函数调用栈（保存上下文）、表达式求值（括号匹配）、深度优先搜索（DFS）。</p>\n<p>​队列（Queue）​​：<br>​特性​：先进先出（FIFO），插入在队尾（enqueue）、删除在队头（dequeue）。<br>​应用场景​：任务调度（操作系统进程管理）、广度优先搜索（BFS）、打印缓冲区管理。</p>\n<p>​哈希表（Hash Table）​​：<br>​特性​：通过哈希函数将键（Key）映射到存储位置，支持平均O(1)时间复杂度的查找和插入。<br>​应用场景​：数据库索引（快速检索）、字典实现、搜索引擎URL去重。</p>\n        </td>",
      "sourceNumber": "2.",
      "chapter": 3,
      "tags": [
        "栈和队列"
      ],
      "knowledgePoints": [],
      "explanationSource": "原题参考答案",
      "note": ""
    },
    {
      "id": "Q0392",
      "kind": "short",
      "bodyHtml": "<td>\n        \n            对比线性结构与非线性结构的特点\n      \t\t\n        \n        \n        </td>",
      "text": "对比线性结构与非线性结构的特点",
      "explanationHtml": "<td>\n            未提交答案<hr><b>参考答案：</b><p>线性结构​：<br>​特点​：数据元素间仅存在一对一关系，有且仅有一个开始节点和一个终端节点，节点最多有一个直接前驱和一个直接后继。<br>​示例​：<br>数组：连续内存存储，支持随机访问。<br>队列：先进先出（FIFO），插入在队尾、删除在队头。</p>\n<p>​非线性结构​：<br>​特点​：元素间存在一对多或多对多关系，节点可能有多个直接前驱或后继。<br>​示例​：<br>二叉树：每个节点至多两个子节点，支持高效搜索（如二叉搜索树）。<br>图：由顶点和边构成，表示复杂网络关系（如社交网络）。</p>\n<p>​关键区别​：线性结构强调顺序性，操作简单高效；非线性结构能表示层次或网状关系，但操作复杂度更高。</p>\n        </td>",
      "sourceNumber": "3.",
      "chapter": 1,
      "tags": [
        "绪论"
      ],
      "knowledgePoints": [],
      "explanationSource": "原题参考答案",
      "note": ""
    },
    {
      "id": "Q0393",
      "kind": "short",
      "bodyHtml": "<td>\n        \n            说明线性表、栈和队列的异同点？\n      \t\t\n        \n        \n        </td>",
      "text": "说明线性表、栈和队列的异同点？",
      "explanationHtml": "<td>\n            未提交答案<hr><b>参考答案：</b><p><span>相同点：</span></p><p><span><br></span></p><p><span>        都是线性结构，都是逻辑结构的概念。都可以用顺序存储和链式存储。</span></p><p><span><br></span></p><p><span>不同点：</span></p><p><span><br></span></p><p><span>        ①运算规则不同，线性表支持随机存取。栈只允许在一端进行插入、删除运算，因而是后进先出（LIFO)。队列是只允许一端进行插入，另一端进行删除运算，因而是先进先出（FIFO)。</span></p><p><span><br></span></p><p><span>        ②用途不同，栈用于子程调用和保护现场。队列用于多道作业处理、指令寄存及其他运算等。</span></p><p><br></p><p><br></p>\n        </td>",
      "sourceNumber": "4.",
      "chapter": 2,
      "tags": [
        "线性表"
      ],
      "knowledgePoints": [],
      "explanationSource": "原题参考答案",
      "note": ""
    },
    {
      "id": "Q0394",
      "kind": "short",
      "bodyHtml": "<td>\n        \n            算法的概念\n      \t\t\n        \n        \n        </td>",
      "text": "算法的概念",
      "explanationHtml": "<td>\n            未提交答案<hr><b>参考答案：</b><p>算法：解决问题的策略，给出了求解问题的大致思路和步骤。</p><p>算法的特性：有穷性、确定性、可行性、输入、输出。</p><p>算法和程序的区别：算法是抽象的，需要满足以上5个特性；程序是算法用某种程序设计语言的具体实现，程序可以不满足有穷性；一个问题有多种算法，一个算法也有多种程序可以实现。</p>\n        </td>",
      "sourceNumber": "5.",
      "chapter": 1,
      "tags": [
        "绪论"
      ],
      "knowledgePoints": [],
      "explanationSource": "原题参考答案",
      "note": ""
    },
    {
      "id": "Q0395",
      "kind": "coding",
      "bodyHtml": "<td>\n                \n                            输出折半查找的查找序列\n                            \n                \n                \n            </td>",
      "text": "输出折半查找的查找序列",
      "explanationHtml": "",
      "sourceNumber": "1.",
      "chapter": 9,
      "tags": [
        "查找"
      ],
      "knowledgePoints": [],
      "explanationSource": "仅有标题",
      "note": "原网页归档只保存了编程题标题，没有完整题面或参考代码。"
    },
    {
      "id": "Q0396",
      "kind": "coding",
      "bodyHtml": "<td>\n                \n                            求递增整数序列中整数k出现的次数\n                            \n                \n                \n            </td>",
      "text": "求递增整数序列中整数k出现的次数",
      "explanationHtml": "",
      "sourceNumber": "2.",
      "chapter": 9,
      "tags": [
        "查找"
      ],
      "knowledgePoints": [],
      "explanationSource": "仅有标题",
      "note": "原网页归档只保存了编程题标题，没有完整题面或参考代码。"
    },
    {
      "id": "Q0397",
      "kind": "coding",
      "bodyHtml": "<td>\n                \n                            利用顺序栈倒置循环队列元素\n                            \n                \n                \n            </td>",
      "text": "利用顺序栈倒置循环队列元素",
      "explanationHtml": "",
      "sourceNumber": "3.",
      "chapter": 3,
      "tags": [
        "栈和队列"
      ],
      "knowledgePoints": [],
      "explanationSource": "仅有标题",
      "note": "原网页归档只保存了编程题标题，没有完整题面或参考代码。"
    },
    {
      "id": "Q0398",
      "kind": "coding",
      "bodyHtml": "<td>\n                \n                            求出数组中的最大元素和次大元素\n                            \n                \n                \n            </td>",
      "text": "求出数组中的最大元素和次大元素",
      "explanationHtml": "",
      "sourceNumber": "4.",
      "chapter": 5,
      "tags": [
        "数组和稀疏矩阵"
      ],
      "knowledgePoints": [],
      "explanationSource": "仅有标题",
      "note": "原网页归档只保存了编程题标题，没有完整题面或参考代码。"
    }
  ],
  "version": "2026-11-28.1",
  "title": "数据结构 · 选择题专项",
  "source": "武汉大学计算机学院专业课一体化平台 · 练习题网页归档",
  "chapters": [
    {
      "id": 1,
      "title": "绪论",
      "directory": "1绪论"
    },
    {
      "id": 2,
      "title": "线性表",
      "directory": "2线性表"
    },
    {
      "id": 3,
      "title": "栈和队列",
      "directory": "3栈和队列"
    },
    {
      "id": 4,
      "title": "串",
      "directory": "4串"
    },
    {
      "id": 5,
      "title": "数组和稀疏矩阵",
      "directory": "5数组和稀疏矩阵"
    },
    {
      "id": 6,
      "title": "递归",
      "directory": "6递归"
    },
    {
      "id": 7,
      "title": "树和二叉树",
      "directory": "7树和二叉树"
    },
    {
      "id": 8,
      "title": "图",
      "directory": "8图"
    },
    {
      "id": 9,
      "title": "查找",
      "directory": "9查找"
    },
    {
      "id": 10,
      "title": "排序",
      "directory": "10排序"
    }
  ],
  "knowledgePoints": {
    "DS01-001": {
      "title": "数据、数据元素、数据项、数据对象及相互区别；数据结构由数据对象及元素关系组成。",
      "source": "F1 p3–7",
      "path": "../1绪论/README.md#ds01-001"
    },
    "DS01-002": {
      "title": "数据结构的三个方面：逻辑结构、存储结构、数据运算；逻辑关系与物理位置的区别。",
      "source": "F1 p10–12",
      "path": "../1绪论/README.md#ds01-002"
    },
    "DS01-003": {
      "title": "逻辑结构的表格、图形和二元组表示；元素集合 D、关系集合 R 与序偶。",
      "source": "F1 p13–17",
      "path": "../1绪论/README.md#ds01-003"
    },
    "DS01-004": {
      "title": "前驱、后继、开始元素、终端元素及对称关系。",
      "source": "F1 p17",
      "path": "../1绪论/README.md#ds01-004"
    },
    "DS01-005": {
      "title": "集合、线性、树形、图形四类逻辑结构的关系特征与判别。",
      "source": "F1 p18–21",
      "path": "../1绪论/README.md#ds01-005"
    },
    "DS01-006": {
      "title": "存储结构需要保存元素及其关系；顺序存储与链式存储的表示方法。",
      "source": "F1 p22–30",
      "path": "../1绪论/README.md#ds01-006"
    },
    "DS01-007": {
      "title": "用结构体数组和单链表表示学生成绩数据；指针域表达关系。",
      "source": "F1 p24–30",
      "path": "../1绪论/README.md#ds01-007"
    },
    "DS01-008": {
      "title": "顺序、链式、索引、哈希四种基本存储结构。",
      "source": "F1 p31",
      "path": "../1绪论/README.md#ds01-008"
    },
    "DS01-009": {
      "title": "运算的功能描述与具体实现；同一逻辑结构可采用多种存储，同一功能的算法随存储改变。",
      "source": "F1 p32–36",
      "path": "../1绪论/README.md#ds01-009"
    },
    "DS01-010": {
      "title": "数据类型与抽象数据类型 ADT；数据对象、数据关系、基本运算的规范描述。",
      "source": "F1 p37–40",
      "path": "../1绪论/README.md#ds01-010"
    },
    "DS01-011": {
      "title": "用集合 ADT 描述成员判定、增删、复制、输出及并交差运算。",
      "source": "F1 p41–43；F2 p41–43",
      "path": "../1绪论/README.md#ds01-011"
    },
    "DS01-012": {
      "title": "算法的定义及有穷性、确定性、可行性、输入性、输出性；区分算法与一般程序。",
      "source": "F1 p44–49",
      "path": "../1绪论/README.md#ds01-012"
    },
    "DS01-013": {
      "title": "辗转相除法求最大公约数：余数迭代与终止条件。",
      "source": "F1 p46",
      "path": "../1绪论/README.md#ds01-013"
    },
    "DS01-014": {
      "title": "算法接口、输入输出参数和前置条件；布尔返回值、特殊返回值、异常等结果表达方式。",
      "source": "F1 p50–54",
      "path": "../1绪论/README.md#ds01-014"
    },
    "DS01-015": {
      "title": "顺序累加求和的算法描述；合法输入与错误输入的处理。",
      "source": "F1 p51–54",
      "path": "../1绪论/README.md#ds01-015"
    },
    "DS01-016": {
      "title": "C++ 基本类型、指针、指针变量与其指向空间的区别。",
      "source": "F1 p55–56",
      "path": "../1绪论/README.md#ds01-016"
    },
    "DS01-017": {
      "title": "值传递与引用传递：修改实参、避免大对象复制、引用作为输出参数。",
      "source": "F1 p57–60",
      "path": "../1绪论/README.md#ds01-017"
    },
    "DS01-018": {
      "title": "函数模板：类型参数、定义形式和实例化。",
      "source": "F1 p61",
      "path": "../1绪论/README.md#ds01-018"
    },
    "DS01-019": {
      "title": "类模板：用类型参数实现通用数据结构；模板类对象的建立。",
      "source": "F1 p62–65",
      "path": "../1绪论/README.md#ds01-019"
    },
    "DS01-020": {
      "title": "动态数组、构造函数与析构函数；分配/释放空间、容量与实际长度。",
      "source": "F1 p63–64；F2 p43–47",
      "path": "../1绪论/README.md#ds01-020"
    },
    "DS01-021": {
      "title": "算法设计目标与资源消耗；事前估算和事后统计的区别。",
      "source": "F2 p1–3",
      "path": "../1绪论/README.md#ds01-021"
    },
    "DS01-022": {
      "title": "问题规模、基本操作、算法频度 T(n)；根据语句执行次数计数。",
      "source": "F2 p4–7",
      "path": "../1绪论/README.md#ds01-022"
    },
    "DS01-023": {
      "title": "大 O 记号的上界含义，省略常数与低阶项，选择有意义的紧致数量级。",
      "source": "F2 p8–10",
      "path": "../1绪论/README.md#ds01-023"
    },
    "DS01-024": {
      "title": "常数、对数、线性、平方、立方、指数等常见数量级及增长比较。",
      "source": "F2 p11–16",
      "path": "../1绪论/README.md#ds01-024"
    },
    "DS01-025": {
      "title": "顺序、循环、嵌套循环的频度分析；方阵相加、累加及变量倍增循环。",
      "source": "F2 p7、11、16–18",
      "path": "../1绪论/README.md#ds01-025"
    },
    "DS01-026": {
      "title": "求和、求积规则；并列程序段取主导项，嵌套循环结合实际执行范围分析。",
      "source": "F2 p19–22",
      "path": "../1绪论/README.md#ds01-026"
    },
    "DS01-027": {
      "title": "最好、最坏、平均时间复杂度；输入实例及概率分布、等概率下的期望次数。",
      "source": "F2 p23–30",
      "path": "../1绪论/README.md#ds01-027"
    },
    "DS01-028": {
      "title": "顺序查找成功时比较次数的最好、最坏、平均情况。",
      "source": "F2 p27–30",
      "path": "../1绪论/README.md#ds01-028"
    },
    "DS01-029": {
      "title": "辅助空间复杂度：临时变量、临时数组、共享输入空间与调用时复制的区别，避免重复计数。",
      "source": "F2 p31–37",
      "path": "../1绪论/README.md#ds01-029"
    },
    "DS01-030": {
      "title": "问题描述 → 存储结构 → 运算算法 → 时空分析；根据运算需求选择存储。",
      "source": "F2 p38–40",
      "path": "../1绪论/README.md#ds01-030"
    },
    "DS01-031": {
      "title": "用 C++ 类的数据成员表示存储结构，用成员函数实现抽象运算。",
      "source": "F2 p39",
      "path": "../1绪论/README.md#ds01-031"
    },
    "DS01-032": {
      "title": "顺序存储集合的初始化、销毁、求长度、按序号取值、成员判定和增删。",
      "source": "F2 p43–46",
      "path": "../1绪论/README.md#ds01-032"
    },
    "DS01-033": {
      "title": "集合复制与遍历输出；区分独立副本和共享存储。",
      "source": "F2 p47",
      "path": "../1绪论/README.md#ds01-033"
    },
    "DS01-034": {
      "title": "集合并：加入另一个集合中尚未出现的元素。",
      "source": "F2 p48",
      "path": "../1绪论/README.md#ds01-034"
    },
    "DS01-035": {
      "title": "集合交：保留同时属于两个集合的元素。",
      "source": "F2 p49",
      "path": "../1绪论/README.md#ds01-035"
    },
    "DS01-036": {
      "title": "集合差：保留属于第一个集合且不属于第二个集合的元素。",
      "source": "F2 p50",
      "path": "../1绪论/README.md#ds01-036"
    },
    "DS01-037": {
      "title": "将数据结构封装为类并组织调用流程；理解操作序列和结果之间的关系。",
      "source": "F2 p51–54",
      "path": "../1绪论/README.md#ds01-037"
    },
    "DS01-038": {
      "title": "课程背景：Knuth、Wirth 与“算法 + 数据结构 = 程序”（了解）。",
      "source": "F2 p55–57",
      "path": "../1绪论/README.md#ds01-038"
    },
    "DS02-001": {
      "title": "线性表的有限性、同类型与次序性；空表、长度、元素序号和 ADT 基本运算。",
      "source": "F1 p2–4",
      "path": "../2线性表/README.md#ds02-001"
    },
    "DS02-002": {
      "title": "本课件采用从 0 开始的元素序号；区分元素下标与可插入的位置范围。",
      "source": "F1 p3",
      "path": "../2线性表/README.md#ds02-002"
    },
    "DS02-003": {
      "title": "顺序表的连续存储、随机访问、data/length/capacity 三者的含义。",
      "source": "F1 p5–7",
      "path": "../2线性表/README.md#ds02-003"
    },
    "DS02-004": {
      "title": "动态容量管理：重新分配、复制、释放，扩容与缩容；区分单次代价和平摊代价。",
      "source": "F1 p7–12、19–20",
      "path": "../2线性表/README.md#ds02-004"
    },
    "DS02-005": {
      "title": "从数组整体建表、空表初始化、拷贝构造和销毁；独立存储与深复制。",
      "source": "F1 p8–11",
      "path": "../2线性表/README.md#ds02-005"
    },
    "DS02-006": {
      "title": "顺序表尾部追加、求长度、按序号读取/修改、按值查找。",
      "source": "F1 p12–16",
      "path": "../2线性表/README.md#ds02-006"
    },
    "DS02-007": {
      "title": "顺序表插入：合法位置 0…n，从后向前移动；移动次数及平均时间复杂度。",
      "source": "F1 p17–19",
      "path": "../2线性表/README.md#ds02-007"
    },
    "DS02-008": {
      "title": "顺序表删除：合法位置 0…n−1，从前向后覆盖；移动次数及平均时间复杂度。",
      "source": "F1 p20–21",
      "path": "../2线性表/README.md#ds02-008"
    },
    "DS02-009": {
      "title": "顺序表遍历输出及基本操作序列的追踪。",
      "source": "F1 p22–25",
      "path": "../2线性表/README.md#ds02-009"
    },
    "DS02-010": {
      "title": "顺序表原地逆置：首尾双指针交换及 O(n) 时间、O(1) 辅助空间。",
      "source": "F1 p26–27",
      "path": "../2线性表/README.md#ds02-010"
    },
    "DS02-011": {
      "title": "删除从位置 i 开始的 k 个元素：区间合法性与整段前移。",
      "source": "F1 p28–29",
      "path": "../2线性表/README.md#ds02-011"
    },
    "DS02-012": {
      "title": "删除所有值为 x 的元素：保留元素重建结果区，读写指针复用原空间。",
      "source": "F1 p30–33",
      "path": "../2线性表/README.md#ds02-012"
    },
    "DS02-013": {
      "title": "删除所有值为 x 的元素：统计已删除数量并前移剩余元素。",
      "source": "F1 p34–35",
      "path": "../2线性表/README.md#ds02-013"
    },
    "DS02-014": {
      "title": "删除所有值为 x 的元素：区间划分法及已处理区间的含义。",
      "source": "F1 p36–37",
      "path": "../2线性表/README.md#ds02-014"
    },
    "DS02-015": {
      "title": "删除值落在给定区间的所有元素，在 O(n) 时间、O(1) 辅助空间内完成。",
      "source": "F1 p38",
      "path": "../2线性表/README.md#ds02-015"
    },
    "DS02-016": {
      "title": "有序顺序表去重，保持剩余元素的相对次序。",
      "source": "F1 p38",
      "path": "../2线性表/README.md#ds02-016"
    },
    "DS02-017": {
      "title": "有序表的定义；利用单调性减少不必要的比较。",
      "source": "F1 p39",
      "path": "../2线性表/README.md#ds02-017"
    },
    "DS02-018": {
      "title": "两个有序顺序表的二路归并：双指针、剩余元素处理、时空复杂度及比较次数上下界。",
      "source": "F1 p40–45",
      "path": "../2线性表/README.md#ds02-018"
    },
    "DS02-019": {
      "title": "两个等长升序序列的中位数：课件给出的部分归并计数法及停止位置。",
      "source": "F1 p46–48",
      "path": "../2线性表/README.md#ds02-019"
    },
    "DS02-020": {
      "title": "单链表的结点、数据域、next 域、头指针、头结点与首元结点。",
      "source": "F2 p1–5",
      "path": "../2线性表/README.md#ds02-020"
    },
    "DS02-021": {
      "title": "在指定结点后插入和删除其后继；修改指针顺序、保存待删结点与释放内存。",
      "source": "F2 p6–7",
      "path": "../2线性表/README.md#ds02-021"
    },
    "DS02-022": {
      "title": "头插法整体建表：输入次序与链表次序相反。",
      "source": "F2 p8–10",
      "path": "../2线性表/README.md#ds02-022"
    },
    "DS02-023": {
      "title": "尾插法整体建表：尾指针维护、保持输入次序、尾结点 next 置空。",
      "source": "F2 p11–12",
      "path": "../2线性表/README.md#ds02-023"
    },
    "DS02-024": {
      "title": "按序号定位结点：把头结点视为 −1 号，处理越界和空指针。",
      "source": "F2 p13",
      "path": "../2线性表/README.md#ds02-024"
    },
    "DS02-025": {
      "title": "单链表初始化、遍历销毁；释放当前结点前保存继续访问的依据。",
      "source": "F2 p14–15",
      "path": "../2线性表/README.md#ds02-025"
    },
    "DS02-026": {
      "title": "单链表尾部追加和求长度；维护尾指针/长度字段对复杂度的影响。",
      "source": "F2 p16–17",
      "path": "../2线性表/README.md#ds02-026"
    },
    "DS02-027": {
      "title": "单链表按序号读取与修改、按值查找及失败返回。",
      "source": "F2 p18–20",
      "path": "../2线性表/README.md#ds02-027"
    },
    "DS02-028": {
      "title": "单链表按位置插入、删除和遍历；定位前驱与连接修改分开理解。",
      "source": "F2 p21–25",
      "path": "../2线性表/README.md#ds02-028"
    },
    "DS02-029": {
      "title": "查找中间结点：先计数再定位和快慢指针两种方法；偶数长度时的中点约定。",
      "source": "F2 p26–28",
      "path": "../2线性表/README.md#ds02-029"
    },
    "DS02-030": {
      "title": "一次遍历统计最大值及其出现次数。",
      "source": "F2 p29–30",
      "path": "../2线性表/README.md#ds02-030"
    },
    "DS02-031": {
      "title": "删除全部最大值结点：先求最大值，再利用前驱/当前指针删除，处理连续命中。",
      "source": "F2 p31–32",
      "path": "../2线性表/README.md#ds02-031"
    },
    "DS02-032": {
      "title": "头插法原地逆置单链表：暂存后继，将结点逐个插回头部。",
      "source": "F2 p33",
      "path": "../2线性表/README.md#ds02-032"
    },
    "DS02-033": {
      "title": "三指针逆置单链表：前驱、当前、后继的同步推进和短链表情况。",
      "source": "F2 p34–35",
      "path": "../2线性表/README.md#ds02-033"
    },
    "DS02-034": {
      "title": "交替结点拆分：A 保持原顺序，B 逆序；尾插与头插组合及原结点复用。",
      "source": "F2 p36–38",
      "path": "../2线性表/README.md#ds02-034"
    },
    "DS02-035": {
      "title": "两个有序单链表归并：复用结点、接上剩余链段、O(1) 辅助空间。",
      "source": "F2 p39–40",
      "path": "../2线性表/README.md#ds02-035"
    },
    "DS02-036": {
      "title": "两个有序单链表求公共值：同步比较，新建结果链表且不改变原表。",
      "source": "F2 p41–44",
      "path": "../2线性表/README.md#ds02-036"
    },
    "DS02-037": {
      "title": "从基本运算组合应用算法；区分“公共结点（同一地址）”与“相同值”，理解多表归并的推广。",
      "source": "F2 p45–47",
      "path": "../2线性表/README.md#ds02-037"
    },
    "DS02-038": {
      "title": "双链表结点 prior/next 的双向关系与带头结点表示。",
      "source": "F2 p48–49",
      "path": "../2线性表/README.md#ds02-038"
    },
    "DS02-039": {
      "title": "双链表插入、删除：同时维护前驱和后继，处理尾结点及指针更新次序。",
      "source": "F2 p50–52",
      "path": "../2线性表/README.md#ds02-039"
    },
    "DS02-040": {
      "title": "双链表头插建表与尾插建表，维护两个方向的链接。",
      "source": "F2 p53–55",
      "path": "../2线性表/README.md#ds02-040"
    },
    "DS02-041": {
      "title": "双链表基本运算及按位置增删；定位和修改的时间开销。",
      "source": "F2 p56–58",
      "path": "../2线性表/README.md#ds02-041"
    },
    "DS02-042": {
      "title": "删除双链表中第一个值为 x 的结点；未找到时保持不变。",
      "source": "F2 p59–60",
      "path": "../2线性表/README.md#ds02-042"
    },
    "DS02-043": {
      "title": "将最后一个值为 x 的结点与前驱交换；区分交换结点与交换数据。",
      "source": "F2 p61–63",
      "path": "../2线性表/README.md#ds02-043"
    },
    "DS02-044": {
      "title": "循环单链表初始化、遍历、销毁及结束条件；尾结点回到头结点。",
      "source": "F2 p64–66",
      "path": "../2线性表/README.md#ds02-044"
    },
    "DS02-045": {
      "title": "循环单链表统计指定值结点数量。",
      "source": "F2 p67",
      "path": "../2线性表/README.md#ds02-045"
    },
    "DS02-046": {
      "title": "约瑟夫问题：无头循环单链表建圈、报数、删除、继续报数与最后结点处理。",
      "source": "F2 p68–75",
      "path": "../2线性表/README.md#ds02-046"
    },
    "DS02-047": {
      "title": "循环双链表的两个环、空表表示、首尾访问、插入删除及遍历终止。",
      "source": "F2 p76–78",
      "path": "../2线性表/README.md#ds02-047"
    },
    "DS02-048": {
      "title": "循环双链表对称判断：两端同时移动，区分奇数相遇与偶数交错。",
      "source": "F2 p79–81",
      "path": "../2线性表/README.md#ds02-048"
    },
    "DS02-049": {
      "title": "顺序表与链表比较：存储密度、容量利用、随机访问、查找与插删；链表 O(1) 改链不包含定位代价。",
      "source": "F2 p82–84",
      "path": "../2线性表/README.md#ds02-049"
    },
    "DS02-050": {
      "title": "用系数/指数二元组及单链表表示多项式，按指数排序以便运算。",
      "source": "F3 p1–8",
      "path": "../2线性表/README.md#ds02-050"
    },
    "DS02-051": {
      "title": "从文件读入并尾插建表，输出重定向与结果输出。",
      "source": "F3 p9、18–19",
      "path": "../2线性表/README.md#ds02-051"
    },
    "DS02-052": {
      "title": "多项式链表按指数递减插入排序：拆结点并有序插入。",
      "source": "F3 p10–11",
      "path": "../2线性表/README.md#ds02-052"
    },
    "DS02-053": {
      "title": "多项式格式化输出，处理首项及系数/指数。",
      "source": "F3 p12",
      "path": "../2线性表/README.md#ds02-053"
    },
    "DS02-054": {
      "title": "多项式相加：按指数归并，相同指数合并系数，系数和为零时不保留该项，接续剩余项。",
      "source": "F3 p13–17",
      "path": "../2线性表/README.md#ds02-054"
    },
    "DS02-055": {
      "title": "vector 动态数组的定义和初始化；随机访问、尾部追加与中间增删的代价。",
      "source": "F3 p20–22",
      "path": "../2线性表/README.md#ds02-055"
    },
    "DS02-056": {
      "title": "vector 的 size/capacity/reserve/resize 区别及 empty、at、front、back。",
      "source": "F3 p23",
      "path": "../2线性表/README.md#ds02-056"
    },
    "DS02-057": {
      "title": "vector 的 push_back、pop_back、insert、erase、clear；迭代器区间与插入位置。",
      "source": "F3 p23–25",
      "path": "../2线性表/README.md#ds02-057"
    },
    "DS02-058": {
      "title": "begin/end、rbegin/rend 与正向/反向遍历；end 是尾后位置。",
      "source": "F3 p24–25",
      "path": "../2线性表/README.md#ds02-058"
    },
    "DS02-059": {
      "title": "对数组或 vector 使用 sort；默认递增以及 greater 指定递减。",
      "source": "F3 p26–28",
      "path": "../2线性表/README.md#ds02-059"
    },
    "DS02-060": {
      "title": "自定义类型排序：重载 `<` 或函数调用运算符，按指定字段建立比较规则。",
      "source": "F3 p29–32",
      "path": "../2线性表/README.md#ds02-060"
    },
    "DS02-061": {
      "title": "list 的链式存储特征、定义与初始化；不支持下标随机访问。",
      "source": "F3 p33–34",
      "path": "../2线性表/README.md#ds02-061"
    },
    "DS02-062": {
      "title": "list 两端操作、insert、erase、remove、remove_if、unique、clear 和成员 sort；相邻去重与按值删除的区别。",
      "source": "F3 p35–38",
      "path": "../2线性表/README.md#ds02-062"
    },
    "DS02-063": {
      "title": "list 正反向迭代器及区间操作；定位代价和已知位置后的插删代价。",
      "source": "F3 p36–38",
      "path": "../2线性表/README.md#ds02-063"
    },
    "DS03-001": {
      "title": "栈顶、栈底、入栈、出栈与后进先出；栈是操作受限的线性表及其 ADT。",
      "source": "F1 p3–6",
      "path": "../3栈和队列/README.md#ds03-001"
    },
    "DS03-002": {
      "title": "根据入栈序列判断出栈序列是否合法：栈模拟与相对次序约束。",
      "source": "F1 p7–9",
      "path": "../3栈和队列/README.md#ds03-002"
    },
    "DS03-003": {
      "title": "合法出栈序列计数（Catalan 数）与指定出栈位置下的可能取值。",
      "source": "F1 p10–12",
      "path": "../3栈和队列/README.md#ds03-003"
    },
    "DS03-004": {
      "title": "顺序栈的数组存储、top 含义、初始化、销毁和判空。",
      "source": "F1 p13–18",
      "path": "../3栈和队列/README.md#ds03-004"
    },
    "DS03-005": {
      "title": "顺序栈入栈、出栈、取栈顶；栈满、栈空和长度 top+1。",
      "source": "F1 p15、19–23",
      "path": "../3栈和队列/README.md#ds03-005"
    },
    "DS03-006": {
      "title": "不同数组起点、增长方向、top 指向栈顶或空闲位置时，重新推导操作与边界。",
      "source": "F1 p24–28",
      "path": "../3栈和队列/README.md#ds03-006"
    },
    "DS03-007": {
      "title": "多种括号匹配：左括号入栈、右括号匹配弹栈、提前失败与最终栈空。",
      "source": "F1 p29–32",
      "path": "../3栈和队列/README.md#ds03-007"
    },
    "DS03-008": {
      "title": "用栈判断回文：前半段逆序匹配后半段，奇数长度跳过中心字符。",
      "source": "F1 p33–36",
      "path": "../3栈和队列/README.md#ds03-008"
    },
    "DS03-009": {
      "title": "最小栈：主栈和辅助最小栈，重复最小值处理，O(1) 获取最小值及同步增删。",
      "source": "F1 p37–44",
      "path": "../3栈和队列/README.md#ds03-009"
    },
    "DS03-010": {
      "title": "两栈共享数组：两端相向增长、各自判空与共同判满条件。",
      "source": "F1 p45–46",
      "path": "../3栈和队列/README.md#ds03-010"
    },
    "DS03-011": {
      "title": "带头结点链栈的存储；表头插入/删除、取首元结点、初始化与释放。",
      "source": "F1 p47–55",
      "path": "../3栈和队列/README.md#ds03-011"
    },
    "DS03-012": {
      "title": "顺序栈、共享栈、链栈的空间利用和操作代价比较；栈顶选址对效率的影响。",
      "source": "F1 p56–57",
      "path": "../3栈和队列/README.md#ds03-012"
    },
    "DS03-013": {
      "title": "仅用栈基本运算逆置元素：辅助数组保存出栈次序再入栈。",
      "source": "F1 p58–59",
      "path": "../3栈和队列/README.md#ds03-013"
    },
    "DS03-014": {
      "title": "O(1) 取栈底的链栈：仅尾指针的循环单链表，首结点作栈顶，处理空栈和最后一个结点。",
      "source": "F1 p60–68",
      "path": "../3栈和队列/README.md#ds03-014"
    },
    "DS03-015": {
      "title": "stack 适配器与底层容器选择：deque、vector、list；定义与复制。",
      "source": "F1 p69–70",
      "path": "../3栈和队列/README.md#ds03-015"
    },
    "DS03-016": {
      "title": "stack 的 empty、size、push、top、pop；pop 不返回元素，访问/弹出前必须非空。",
      "source": "F1 p71–73",
      "path": "../3栈和队列/README.md#ds03-016"
    },
    "DS03-017": {
      "title": "根据后进先出需求选栈；中缀表达式与后缀表达式的含义。",
      "source": "F1 p74–77",
      "path": "../3栈和队列/README.md#ds03-017"
    },
    "DS03-018": {
      "title": "中缀转后缀：运算符栈、优先级、同级运算次序、左右括号和结束时清栈。",
      "source": "F1 p78–87、95、97",
      "path": "../3栈和队列/README.md#ds03-018"
    },
    "DS03-019": {
      "title": "多位整数解析与操作数分隔符，避免把连续数字当成多个操作数。",
      "source": "F1 p80–81、86",
      "path": "../3栈和队列/README.md#ds03-019"
    },
    "DS03-020": {
      "title": "后缀求值：操作数栈；减法/除法中先弹右操作数，注意除数与数值类型。",
      "source": "F1 p88–93、96",
      "path": "../3栈和队列/README.md#ds03-020"
    },
    "DS03-021": {
      "title": "运算符栈与操作数栈配合，直接计算中缀表达式而不保存完整后缀串。",
      "source": "F1 p94",
      "path": "../3栈和队列/README.md#ds03-021"
    },
    "DS03-022": {
      "title": "栈求迷宫路径：位置与试探方向共同表示状态，访问标记、继续试探和失败回退。",
      "source": "F1 p98–104",
      "path": "../3栈和队列/README.md#ds03-022"
    },
    "DS03-023": {
      "title": "从栈恢复路径顺序；一条简单路径与最短路径、全部路径的区别。",
      "source": "F1 p105–107",
      "path": "../3栈和队列/README.md#ds03-023"
    },
    "DS03-024": {
      "title": "队头、队尾、入队、出队与先进先出；ADT 和合法出队次序。",
      "source": "F2 p2–6",
      "path": "../3栈和队列/README.md#ds03-024"
    },
    "DS03-025": {
      "title": "非循环顺序队：front/rear 含义、初始化、判空/满、入队、出队、取队头。",
      "source": "F2 p8–19",
      "path": "../3栈和队列/README.md#ds03-025"
    },
    "DS03-026": {
      "title": "假溢出及循环数组；模运算推进指针，队空与队满状态区分。",
      "source": "F2 p20–23",
      "path": "../3栈和队列/README.md#ds03-026"
    },
    "DS03-027": {
      "title": "留一个空位的循环队列：front==rear 判空，(rear+1)%M==front 判满，最大长度 M−1。",
      "source": "F2 p24–30",
      "path": "../3栈和队列/README.md#ds03-027"
    },
    "DS03-028": {
      "title": "循环队列长度 `(rear-front+M)%M`；取队头、入队与出队的先后次序。",
      "source": "F2 p24–33",
      "path": "../3栈和队列/README.md#ds03-028"
    },
    "DS03-029": {
      "title": "仅用队列操作实现第 k 个位置的插入/删除：循环轮转，保持其余元素次序。",
      "source": "F2 p31–36",
      "path": "../3栈和队列/README.md#ds03-029"
    },
    "DS03-030": {
      "title": "front+count 形式的循环队列：推导队尾，利用 count 区分空满并使用全部容量。",
      "source": "F2 p37–40",
      "path": "../3栈和队列/README.md#ds03-030"
    },
    "DS03-031": {
      "title": "可扩容顺序队的设计思考：扩容时按逻辑顺序复制元素并重置队头队尾。",
      "source": "F2 p41",
      "path": "../3栈和队列/README.md#ds03-031"
    },
    "DS03-032": {
      "title": "不带头结点链队的 front/rear 表示、初始化、判空和销毁。",
      "source": "F2 p42–49",
      "path": "../3栈和队列/README.md#ds03-032"
    },
    "DS03-033": {
      "title": "链队入队：空队时同时设置首尾，非空时连接新尾结点。",
      "source": "F2 p50",
      "path": "../3栈和队列/README.md#ds03-033"
    },
    "DS03-034": {
      "title": "链队出队与取队头：释放结点，删除最后一个结点后同时清空首尾指针。",
      "source": "F2 p51–52",
      "path": "../3栈和队列/README.md#ds03-034"
    },
    "DS03-035": {
      "title": "队列求约瑟夫序列：前 m−1 人轮转至队尾，第 m 人出列。",
      "source": "F2 p53–56",
      "path": "../3栈和队列/README.md#ds03-035"
    },
    "DS03-036": {
      "title": "queue 的底层容器、定义及 empty、size、front、back、push、pop；先读值再弹出。",
      "source": "F2 p57–60",
      "path": "../3栈和队列/README.md#ds03-036"
    },
    "DS03-037": {
      "title": "队列求迷宫路径：逐层扩展相邻位置，入队时标记，结点保存前驱。",
      "source": "F2 p61–68",
      "path": "../3栈和队列/README.md#ds03-037"
    },
    "DS03-038": {
      "title": "根据前驱还原路径；单位步长下广度优先搜索得到最短路径的原因。",
      "source": "F2 p69–71",
      "path": "../3栈和队列/README.md#ds03-038"
    },
    "DS03-039": {
      "title": "双端队列及输入受限/输出受限形式，区分两端允许的操作。",
      "source": "F2 p72–73",
      "path": "../3栈和队列/README.md#ds03-039"
    },
    "DS03-040": {
      "title": "deque 的初始化、两端访问/增删、erase、clear、size 与正反向迭代器。",
      "source": "F2 p74–77",
      "path": "../3栈和队列/README.md#ds03-040"
    },
    "DS03-041": {
      "title": "用 deque 或 list 的两端操作模拟栈和普通队列。",
      "source": "F2 p78–79",
      "path": "../3栈和队列/README.md#ds03-041"
    },
    "DS03-042": {
      "title": "优先队列的优先级规则及堆表示；与普通队列的出队规则区别，底层容器条件。",
      "source": "F2 p80–82",
      "path": "../3栈和队列/README.md#ds03-042"
    },
    "DS03-043": {
      "title": "priority_queue 的 empty、size、push、top、pop；less 大根堆与 greater 小根堆。",
      "source": "F2 p82–84",
      "path": "../3栈和队列/README.md#ds03-043"
    },
    "DS03-044": {
      "title": "自定义类型优先级：重载 `<`、`>` 或使用比较仿函数，推导实际出队次序。",
      "source": "F2 p85–92",
      "path": "../3栈和队列/README.md#ds03-044"
    },
    "DS03-045": {
      "title": "单调栈的递增/递减方向、入栈前弹出不满足单调性的元素、相等值的保留规则。",
      "source": "F3 p1–2",
      "path": "../3栈和队列/README.md#ds03-045"
    },
    "DS03-046": {
      "title": "用辅助栈对栈中元素排序：元素在两栈间转移并维护辅助栈有序性。",
      "source": "F3 p3–4",
      "path": "../3栈和队列/README.md#ds03-046"
    },
    "DS03-047": {
      "title": "单调队列：队列中的相对先后次序与单调性，队头给出区间最值。",
      "source": "F3 p5–6",
      "path": "../3栈和队列/README.md#ds03-047"
    },
    "DS03-048": {
      "title": "固定长度区间最值：删除过期队头、从队尾剔除劣势元素、deque 实现。",
      "source": "F3 p6–7",
      "path": "../3栈和队列/README.md#ds03-048"
    },
    "DS03-049": {
      "title": "单调队列 O(n) 总时间分析：每个元素至多入队、出队一次。",
      "source": "F3 p7",
      "path": "../3栈和队列/README.md#ds03-049"
    },
    "DS04-001": {
      "title": "串、字符、长度、空串、子串、主串和串相等；子串必须连续。",
      "source": "F1 p2",
      "path": "../4串/README.md#ds04-001"
    },
    "DS04-002": {
      "title": "子串计数：各位置与长度组合，字符互异时不同子串共 n(n+1)/2+1 个（含空串）。",
      "source": "F1 p3",
      "path": "../4串/README.md#ds04-002"
    },
    "DS04-003": {
      "title": "串 ADT：赋值、复制、长度、按位读取/修改、连接、子串、插入、删除、替换、输出。",
      "source": "F1 p4",
      "path": "../4串/README.md#ds04-003"
    },
    "DS04-004": {
      "title": "顺序串的 data/length 表示、容量限制及与顺序表的联系。",
      "source": "F1 p5–7",
      "path": "../4串/README.md#ds04-004"
    },
    "DS04-005": {
      "title": "顺序串求子串：起点、长度、有效范围和逐字符复制。",
      "source": "F1 p8–9",
      "path": "../4串/README.md#ds04-005"
    },
    "DS04-006": {
      "title": "字典序比较：首个不同字符决定大小，公共前缀相同时比较长度。",
      "source": "F1 p10",
      "path": "../4串/README.md#ds04-006"
    },
    "DS04-007": {
      "title": "链串的头结点与字符结点；单字符结点和块式结点的存储密度差别。",
      "source": "F1 p11–14",
      "path": "../4串/README.md#ds04-007"
    },
    "DS04-008": {
      "title": "链串插入：依次复制原串前段、插入串、原串后段，用尾插法构造结果。",
      "source": "F1 p15–19",
      "path": "../4串/README.md#ds04-008"
    },
    "DS04-009": {
      "title": "string 定义和构造：空串、复制、子串、C 字符串、重复字符。",
      "source": "F1 p20–21",
      "path": "../4串/README.md#ds04-009"
    },
    "DS04-010": {
      "title": "string 的赋值、连接及比较运算符；empty、size/length、at/[]、front/back。",
      "source": "F1 p20、22",
      "path": "../4串/README.md#ds04-010"
    },
    "DS04-011": {
      "title": "string 的 append、push_back、pop_back 和 insert，位置与迭代器形式。",
      "source": "F1 p22",
      "path": "../4串/README.md#ds04-011"
    },
    "DS04-012": {
      "title": "compare 的负/零/正含义；find/rfind 查找及 `string::npos` 未找到标记。",
      "source": "F1 p22–23",
      "path": "../4串/README.md#ds04-012"
    },
    "DS04-013": {
      "title": "substr、replace、erase、clear；“起点+长度”与左闭右开迭代器区间。",
      "source": "F1 p23–25",
      "path": "../4串/README.md#ds04-013"
    },
    "DS04-014": {
      "title": "正反向迭代、getline 整行输入，以及 reverse 操作指定字符区间。",
      "source": "F1 p24–25",
      "path": "../4串/README.md#ds04-014"
    },
    "DS04-015": {
      "title": "目标串与模式串；匹配成功的位置及失败结果。",
      "source": "F1 p26",
      "path": "../4串/README.md#ds04-015"
    },
    "DS04-016": {
      "title": "BF 逐位置试配：匹配时同步推进，失配时主串起点后移、模式串归零。",
      "source": "F1 p27–29",
      "path": "../4串/README.md#ds04-016"
    },
    "DS04-017": {
      "title": "BF 手工匹配和字符比较计数；最好情况与最坏 O(nm) 时间，明确平均分析依赖输入分布。",
      "source": "F1 p28–30",
      "path": "../4串/README.md#ds04-017"
    },
    "DS04-018": {
      "title": "KMP 利用模式串前后缀重合信息，主串指针不回退。",
      "source": "F1 p31–35",
      "path": "../4串/README.md#ds04-018"
    },
    "DS04-019": {
      "title": "next 数组定义与手算；本课件采用 0 下标、next[0]=−1，记录失配字符之前的匹配信息。",
      "source": "F1 p33–36",
      "path": "../4串/README.md#ds04-019"
    },
    "DS04-020": {
      "title": "next 递推构造：前后缀相同则延长，不同则沿 next 回退。",
      "source": "F1 p36",
      "path": "../4串/README.md#ds04-020"
    },
    "DS04-021": {
      "title": "KMP 匹配实现：j=−1 的处理、仅回退 j、匹配位置 i−m 和失败退出。",
      "source": "F1 p37",
      "path": "../4串/README.md#ds04-021"
    },
    "DS04-022": {
      "title": "KMP 预处理 O(m)、匹配 O(n)、总时间 O(n+m) 和 O(m) 辅助空间。",
      "source": "F1 p38",
      "path": "../4串/README.md#ds04-022"
    },
    "DS04-023": {
      "title": "手工追踪 KMP 每趟匹配、跳过的起点与比较次数，解释跳过不会漏解。",
      "source": "F1 p39–43",
      "path": "../4串/README.md#ds04-023"
    },
    "DS04-024": {
      "title": "基本 next 的重复无效比较；nextval 在相同字符链上的跳转原理。",
      "source": "F1 p44–49",
      "path": "../4串/README.md#ds04-024"
    },
    "DS04-025": {
      "title": "nextval 的计算与改进 KMP 实现，区分 next[j] 和 nextval[j]。",
      "source": "F1 p49–51",
      "path": "../4串/README.md#ds04-025"
    },
    "DS04-026": {
      "title": "对给定模式串手算 next/nextval，画出匹配过程并确定最终位置。",
      "source": "F1 p52–56",
      "path": "../4串/README.md#ds04-026"
    },
    "DS05-001": {
      "title": "数组的下标、元素、维数及 ADT；一维、二维、多维数组的逻辑关系和固定结构。",
      "source": "F1 p2–6",
      "path": "../5数组和稀疏矩阵/README.md#ds05-001"
    },
    "DS05-002": {
      "title": "d 维数组非边界元素的前驱/后继关系；数组与可插入删除的线性表的区别。",
      "source": "F1 p5",
      "path": "../5数组和稀疏矩阵/README.md#ds05-002"
    },
    "DS05-003": {
      "title": "一维数组连续存储与随机访问：基址、下标起点、元素占用空间；静态数组和 vector。",
      "source": "F1 p7–8",
      "path": "../5数组和稀疏矩阵/README.md#ds05-003"
    },
    "DS05-004": {
      "title": "二维数组按行优先：0 下标时元素偏移为 i×列数+j，再乘元素大小。",
      "source": "F1 p9–10",
      "path": "../5数组和稀疏矩阵/README.md#ds05-004"
    },
    "DS05-005": {
      "title": "二维数组按列优先：0 下标时元素偏移为 j×行数+i，再乘元素大小。",
      "source": "F1 p11",
      "path": "../5数组和稀疏矩阵/README.md#ds05-005"
    },
    "DS05-006": {
      "title": "非零下界数组地址计算：先减行列下界，再计算偏移；由地址反推元素位置。",
      "source": "F1 p12、14–15",
      "path": "../5数组和稀疏矩阵/README.md#ds05-006"
    },
    "DS05-007": {
      "title": "C++ 二维数组与嵌套 vector 的表示；不要把独立分配的各行当作一个连续大数组。",
      "source": "F1 p13",
      "path": "../5数组和稀疏矩阵/README.md#ds05-007"
    },
    "DS05-008": {
      "title": "C++ 原生多维数组按行存储、缓存局部性及遍历顺序对访问效率的影响。",
      "source": "F1 p16–17",
      "path": "../5数组和稀疏矩阵/README.md#ds05-008"
    },
    "DS05-009": {
      "title": "用数组保存同类数据和模拟结构，利用下标实现直接访问。",
      "source": "F1 p18",
      "path": "../5数组和稀疏矩阵/README.md#ds05-009"
    },
    "DS05-010": {
      "title": "对称矩阵：只保存含主对角线的一侧，空间由 n² 减为 n(n+1)/2。",
      "source": "F1 p19–22",
      "path": "../5数组和稀疏矩阵/README.md#ds05-010"
    },
    "DS05-011": {
      "title": "对称矩阵下三角按行压缩：i≥j 时 k=i(i+1)/2+j，否则交换 i、j（均为 0 下标）。",
      "source": "F1 p21–22",
      "path": "../5数组和稀疏矩阵/README.md#ds05-011"
    },
    "DS05-012": {
      "title": "上三角矩阵按行压缩：上三角保存实际值，另一侧共用常量存储单元。",
      "source": "F1 p23–24",
      "path": "../5数组和稀疏矩阵/README.md#ds05-012"
    },
    "DS05-013": {
      "title": "下三角矩阵压缩：三角区元素定位与常量区映射。",
      "source": "F1 p25",
      "path": "../5数组和稀疏矩阵/README.md#ds05-013"
    },
    "DS05-014": {
      "title": "三角矩阵按列压缩的地址推导；区分行/列优先和 0/1 起始下标。",
      "source": "F1 p26",
      "path": "../5数组和稀疏矩阵/README.md#ds05-014"
    },
    "DS05-015": {
      "title": "对角/带状矩阵：半带宽、有效元素范围和按带压缩思想。",
      "source": "F1 p27",
      "path": "../5数组和稀疏矩阵/README.md#ds05-015"
    },
    "DS05-016": {
      "title": "三对角矩阵：非零带元素个数 3n−2、边界行与压缩下标换算。",
      "source": "F1 p28",
      "path": "../5数组和稀疏矩阵/README.md#ds05-016"
    },
    "DS05-017": {
      "title": "稀疏矩阵的定义；非零元素位置无固定规律，与特殊矩阵压缩的区别。",
      "source": "F1 p29–30",
      "path": "../5数组和稀疏矩阵/README.md#ds05-017"
    },
    "DS05-018": {
      "title": "三元组 (行号, 列号, 值) 及矩阵行数、列数、非零元个数；按行优先排列。",
      "source": "F1 p31–33",
      "path": "../5数组和稀疏矩阵/README.md#ds05-018"
    },
    "DS05-019": {
      "title": "从普通矩阵建立三元组：只保存非零元素，保持规定次序。",
      "source": "F1 p34",
      "path": "../5数组和稀疏矩阵/README.md#ds05-019"
    },
    "DS05-020": {
      "title": "三元组矩阵取值：命中返回存储值，未存储位置对应零。",
      "source": "F1 p34",
      "path": "../5数组和稀疏矩阵/README.md#ds05-020"
    },
    "DS05-021": {
      "title": "三元组矩阵赋值：已有元素修改、零变非零时插入、非零变零时删除。",
      "source": "F1 p34",
      "path": "../5数组和稀疏矩阵/README.md#ds05-021"
    },
    "DS05-022": {
      "title": "输出三元组表示，理解存储顺序对查找和维护的影响。",
      "source": "F1 p34",
      "path": "../5数组和稀疏矩阵/README.md#ds05-022"
    },
    "DS05-023": {
      "title": "每个非零元同时属于所在行和列；行链与列链的方向和循环结构。",
      "source": "F1 p35–37",
      "path": "../5数组和稀疏矩阵/README.md#ds05-023"
    },
    "DS05-024": {
      "title": "行列共用头结点、总头结点及链接方式；课件结构的头结点总数 max(m,n)+1。",
      "source": "F1 p38–39",
      "path": "../5数组和稀疏矩阵/README.md#ds05-024"
    },
    "DS05-025": {
      "title": "非零元结点和头结点的字段；tag 区分结点类型，正确理解各指针含义。",
      "source": "F1 p40",
      "path": "../5数组和稀疏矩阵/README.md#ds05-025"
    },
    "DS05-026": {
      "title": "多重链接结构的建模：同一学生同时按不同关系组织的例子。",
      "source": "F1 p41",
      "path": "../5数组和稀疏矩阵/README.md#ds05-026"
    },
    "DS06-001": {
      "title": "直接递归与间接递归；问题自相似、规模缩小、有限调用和终止条件。",
      "source": "F1 p2–5",
      "path": "../6递归/README.md#ds06-001"
    },
    "DS06-002": {
      "title": "递归适用场景：递归定义、递归数据结构、递归求解方法。",
      "source": "F1 p6–10",
      "path": "../6递归/README.md#ds06-002"
    },
    "DS06-003": {
      "title": "阶乘与 Fibonacci 递归模型；根据定义确定初始条件和递推关系。",
      "source": "F1 p3、6",
      "path": "../6递归/README.md#ds06-003"
    },
    "DS06-004": {
      "title": "不带头结点单链表的递归定义与结点值求和。",
      "source": "F1 p7–8",
      "path": "../6递归/README.md#ds06-004"
    },
    "DS06-005": {
      "title": "Hanoi 模型：将 n−1 个盘移至辅助柱、移动大盘、再移回；参数中各柱角色。",
      "source": "F1 p9–11",
      "path": "../6递归/README.md#ds06-005"
    },
    "DS06-006": {
      "title": "递归模型的递归出口与递归体，将大问题表示为子问题解与局部操作。",
      "source": "F1 p12–14",
      "path": "../6递归/README.md#ds06-006"
    },
    "DS06-007": {
      "title": "递归与数学归纳法的联系：基本情况、归纳假设、归纳步骤。",
      "source": "F1 p15–16",
      "path": "../6递归/README.md#ds06-007"
    },
    "DS06-008": {
      "title": "递归展开与回归求值两个阶段，手工追踪返回值。",
      "source": "F1 p17–19",
      "path": "../6递归/README.md#ds06-008"
    },
    "DS06-009": {
      "title": "系统工作栈保存值参数、局部变量和返回地址；调用和返回时的现场变化。",
      "source": "F1 p20–23",
      "path": "../6递归/README.md#ds06-009"
    },
    "DS06-010": {
      "title": "递归调用前后语句的执行次序；值参数恢复与共享/引用对象变化的区别。",
      "source": "F1 p23、27–29",
      "path": "../6递归/README.md#ds06-010"
    },
    "DS06-011": {
      "title": "手工画出 Hanoi 调用栈、子调用次序与盘片移动序列。",
      "source": "F1 p24–26",
      "path": "../6递归/README.md#ds06-011"
    },
    "DS06-012": {
      "title": "建立时间递推式；Hanoi 的 T(n)=2T(n−1)+1、移动次数 2ⁿ−1 和指数时间。",
      "source": "F1 p30–33",
      "path": "../6递归/README.md#ds06-012"
    },
    "DS06-013": {
      "title": "按同时存活的调用层数分析空间；Hanoi 栈深 O(n)，不把全部调用次数当作空间。",
      "source": "F1 p34–36",
      "path": "../6递归/README.md#ds06-013"
    },
    "DS06-014": {
      "title": "递归分析步骤：问题规模、终止情况、递推关系、解递推式、给出数量级。",
      "source": "F1 p37",
      "path": "../6递归/README.md#ds06-014"
    },
    "DS06-015": {
      "title": "从“大问题—小问题”关系设计递归；数组最小值的线性递归与结果合并。",
      "source": "F1 p38–41",
      "path": "../6递归/README.md#ds06-015"
    },
    "DS06-016": {
      "title": "单链表正向输出：访问当前结点后递归处理后继；带头结点时从首元结点调用。",
      "source": "F1 p42–44",
      "path": "../6递归/README.md#ds06-016"
    },
    "DS06-017": {
      "title": "单链表反向输出：先递归后访问，利用调用栈倒序输出。",
      "source": "F1 p45–46",
      "path": "../6递归/README.md#ds06-017"
    },
    "DS06-018": {
      "title": "递归逆置单链表：返回新首结点，逆置后继链后接回当前结点并断开旧链接。",
      "source": "F1 p47–49",
      "path": "../6递归/README.md#ds06-018"
    },
    "DS06-019": {
      "title": "折半求幂：奇偶指数分类，保存一次子问题结果再平方；避免重复递归导致复杂度改变。",
      "source": "F1 p50–53",
      "path": "../6递归/README.md#ds06-019"
    },
    "DS06-020": {
      "title": "根据实际函数调用计算次数，区分首次调用、递归调用次数与最大深度。",
      "source": "F1 p53",
      "path": "../6递归/README.md#ds06-020"
    },
    "DS06-021": {
      "title": "螺旋矩阵：按外圈填充，递归到内层，更新坐标、起始数和 n−2，处理 n≤0 与 n=1。",
      "source": "F1 p54–58",
      "path": "../6递归/README.md#ds06-021"
    },
    "DS06-022": {
      "title": "递归枚举全部迷宫路径：位置与路径参数、四邻接扩展、访问标记、到达出口输出。",
      "source": "F1 p59–65",
      "path": "../6递归/README.md#ds06-022"
    },
    "DS06-023": {
      "title": "回溯时恢复访问状态；路径值传递与引用传递下的维护责任。",
      "source": "F1 p61–64",
      "path": "../6递归/README.md#ds06-023"
    },
    "DS06-024": {
      "title": "递归、显式栈和队列求迷宫的差别：搜索次序、全部路径与最短路径。",
      "source": "F1 p66",
      "path": "../6递归/README.md#ds06-024"
    },
    "DS06-025": {
      "title": "尾递归与课件所称的单向递归；适合用循环替代的状态推进方式。",
      "source": "F1 p67",
      "path": "../6递归/README.md#ds06-025"
    },
    "DS06-026": {
      "title": "Fibonacci 迭代实现：保存相邻项并更新，避免递归重复计算。",
      "source": "F1 p68",
      "path": "../6递归/README.md#ds06-026"
    },
    "DS06-027": {
      "title": "显式栈模拟递归：状态、待处理子问题、中间结果及是否可直接求解。",
      "source": "F1 p69",
      "path": "../6递归/README.md#ds06-027"
    },
    "DS06-028": {
      "title": "Hanoi 非递归实现：任务结构和直接移动标记，按执行顺序的逆序压栈。",
      "source": "F1 p70–76",
      "path": "../6递归/README.md#ds06-028"
    },
    "DS07-001": {
      "title": "树的递归定义、空树、根和互不相交的子树；层次关系及树 ADT。",
      "source": "F1 p2–4",
      "path": "../7树和二叉树/README.md#ds07-001"
    },
    "DS07-002": {
      "title": "树形、文氏图、凹入和括号表示法，读图与表示转换。",
      "source": "F1 p5–8",
      "path": "../7树和二叉树/README.md#ds07-002"
    },
    "DS07-003": {
      "title": "结点的度、树的度、分支结点、单/双分支结点、叶子结点。",
      "source": "F1 p9–12",
      "path": "../7树和二叉树/README.md#ds07-003"
    },
    "DS07-004": {
      "title": "孩子、双亲、兄弟、祖先、子孙、层次、高度和森林；本课件根为第 1 层。",
      "source": "F1 p13–20",
      "path": "../7树和二叉树/README.md#ds07-004"
    },
    "DS07-005": {
      "title": "树的边数 n−1，结点数=各结点度数之和+1；由度数分布计算总结点和叶子数。",
      "source": "F1 p21、26",
      "path": "../7树和二叉树/README.md#ds07-005"
    },
    "DS07-006": {
      "title": "m 叉树各层最多结点数、最大总结点数及最小高度；几何级数公式注意 m=1 的特例。",
      "source": "F1 p22–25",
      "path": "../7树和二叉树/README.md#ds07-006"
    },
    "DS07-007": {
      "title": "一般树的查找、增删与先根、后根、层次遍历，手工写出访问次序。",
      "source": "F1 p27–30",
      "path": "../7树和二叉树/README.md#ds07-007"
    },
    "DS07-008": {
      "title": "双亲表示法：数组中保存父结点下标，沿双亲链求指定结点层次。",
      "source": "F1 p31–34",
      "path": "../7树和二叉树/README.md#ds07-008"
    },
    "DS07-009": {
      "title": "孩子链表示：vector 保存所有孩子，递归求各子树高度的最大值再加 1。",
      "source": "F1 p35–39",
      "path": "../7树和二叉树/README.md#ds07-009"
    },
    "DS07-010": {
      "title": "长子兄弟表示：长子指针与下一兄弟指针，遍历孩子链并求树高。",
      "source": "F1 p40–44",
      "path": "../7树和二叉树/README.md#ds07-010"
    },
    "DS07-011": {
      "title": "三种树存储结构查找双亲/孩子的便利性、空间需求及适用场景。",
      "source": "F1 p33、37、42",
      "path": "../7树和二叉树/README.md#ds07-011"
    },
    "DS07-012": {
      "title": "二叉树的递归定义、五种基本形态、左右子树的次序性；与度为 2 的一般树区别。",
      "source": "F2 p1–4",
      "path": "../7树和二叉树/README.md#ds07-012"
    },
    "DS07-013": {
      "title": "满二叉树与完全二叉树的定义、形态判别、叶子分布及单分支结点限制。",
      "source": "F2 p5–8",
      "path": "../7树和二叉树/README.md#ds07-013"
    },
    "DS07-014": {
      "title": "非空二叉树 n₀=n₂+1、n=n₀+n₁+n₂；度数与边数联立计算。",
      "source": "F2 p9、16",
      "path": "../7树和二叉树/README.md#ds07-014"
    },
    "DS07-015": {
      "title": "二叉树第 i 层至多 2^(i−1) 个结点，高 h 时至多 2^h−1 个结点。",
      "source": "F2 p10",
      "path": "../7树和二叉树/README.md#ds07-015"
    },
    "DS07-016": {
      "title": "完全二叉树 1 起始编号：父结点 ⌊i/2⌋，左右孩子 2i、2i+1，最后分支 ⌊n/2⌋。",
      "source": "F2 p11–12",
      "path": "../7树和二叉树/README.md#ds07-016"
    },
    "DS07-017": {
      "title": "完全二叉树 0 起始编号：父结点 ⌊(i−1)/2⌋，左右孩子 2i+1、2i+2，检查实际存在性。",
      "source": "F2 p13–14",
      "path": "../7树和二叉树/README.md#ds07-017"
    },
    "DS07-018": {
      "title": "完全二叉树高度 ⌊log₂n⌋+1，叶子数及 n 的奇偶性与单分支结点数的关系。",
      "source": "F2 p15、17",
      "path": "../7树和二叉树/README.md#ds07-018"
    },
    "DS07-019": {
      "title": "二叉树顺序存储：按完全二叉树位置编号，空位占位；一般树形可能浪费大量空间。",
      "source": "F2 p18–25",
      "path": "../7树和二叉树/README.md#ds07-019"
    },
    "DS07-020": {
      "title": "二叉链存储：data、lchild、rchild；找孩子与找双亲的代价。",
      "source": "F2 p26–28",
      "path": "../7树和二叉树/README.md#ds07-020"
    },
    "DS07-021": {
      "title": "二叉树递归分解：根、左子树、右子树；结点值求和模型。",
      "source": "F2 p29–30",
      "path": "../7树和二叉树/README.md#ds07-021"
    },
    "DS07-022": {
      "title": "由括号串建二叉链：栈保存双亲，左右子树标记及括号/逗号处理。",
      "source": "F2 p31–37",
      "path": "../7树和二叉树/README.md#ds07-022"
    },
    "DS07-023": {
      "title": "二叉链输出括号串：省略不必要括号，正确表示只有右孩子的情形。",
      "source": "F2 p38–39",
      "path": "../7树和二叉树/README.md#ds07-023"
    },
    "DS07-024": {
      "title": "按值递归查找结点；命中即返回，左子树找到后避免继续无效搜索。",
      "source": "F2 p40–44",
      "path": "../7树和二叉树/README.md#ds07-024"
    },
    "DS07-025": {
      "title": "二叉树高度：空树为 0，非空树为左右子树高度最大值+1。",
      "source": "F2 p45–46",
      "path": "../7树和二叉树/README.md#ds07-025"
    },
    "DS07-026": {
      "title": "后序销毁二叉树：先释放子树，再释放当前结点并清空根指针。",
      "source": "F2 p47–49",
      "path": "../7树和二叉树/README.md#ds07-026"
    },
    "DS07-027": {
      "title": "先序 NLR：访问根再遍历左右子树；根为首元素，递归实现及手工序列。",
      "source": "F3 p1–6",
      "path": "../7树和二叉树/README.md#ds07-027"
    },
    "DS07-028": {
      "title": "先序序列的最后一个结点：优先深入右子树，否则深入左子树直到叶子。",
      "source": "F3 p3",
      "path": "../7树和二叉树/README.md#ds07-028"
    },
    "DS07-029": {
      "title": "中序 LNR：根把中序序列分成左右子树两段，递归实现及手工序列。",
      "source": "F3 p4、8–9",
      "path": "../7树和二叉树/README.md#ds07-029"
    },
    "DS07-030": {
      "title": "后序 LRN：先遍历子树再访问根；根为末元素，递归实现及手工序列。",
      "source": "F3 p5、10–11",
      "path": "../7树和二叉树/README.md#ds07-030"
    },
    "DS07-031": {
      "title": "结点总数：空树为 0，两棵子树的结点数之和+1；不同遍历思路的等价性。",
      "source": "F3 p12–18",
      "path": "../7树和二叉树/README.md#ds07-031"
    },
    "DS07-032": {
      "title": "从左到右输出叶子：左右孩子均空才是叶子，保持左先右后的次序。",
      "source": "F3 p19–24",
      "path": "../7树和二叉树/README.md#ds07-032"
    },
    "DS07-033": {
      "title": "按处理依赖选择遍历：先处理根或先汇总子树；遍历 O(n)，递归辅助空间随树高变化。",
      "source": "F3 p25",
      "path": "../7树和二叉树/README.md#ds07-033"
    },
    "DS07-034": {
      "title": "交换所有左右子树：先序或后序实现；直接在中序中交换可能重复处理或漏处理。",
      "source": "F3 p26–31",
      "path": "../7树和二叉树/README.md#ds07-034"
    },
    "DS07-035": {
      "title": "求指定结点层次：形参记录当前层、根层初值及未找到时的返回。",
      "source": "F3 p32–34",
      "path": "../7树和二叉树/README.md#ds07-035"
    },
    "DS07-036": {
      "title": "递归统计第 k 层结点数：达到目标层计数，超过范围不继续下探。",
      "source": "F3 p35–37",
      "path": "../7树和二叉树/README.md#ds07-036"
    },
    "DS07-037": {
      "title": "求指定结点全部祖先：从子树返回是否找到，再汇总祖先并调整输出顺序。",
      "source": "F3 p38–40",
      "path": "../7树和二叉树/README.md#ds07-037"
    },
    "DS07-038": {
      "title": "用根到结点路径求祖先：值传递/引用传递、回溯移除和命中后提前结束。",
      "source": "F3 p41–45",
      "path": "../7树和二叉树/README.md#ds07-038"
    },
    "DS07-039": {
      "title": "栈实现先序：出栈访问，右孩子先入栈、左孩子后入栈。",
      "source": "F4 p1–3",
      "path": "../7树和二叉树/README.md#ds07-039"
    },
    "DS07-040": {
      "title": "带任务标记的中序遍历：区分待展开任务和可直接访问任务。",
      "source": "F4 p4–6",
      "path": "../7树和二叉树/README.md#ds07-040"
    },
    "DS07-041": {
      "title": "先得到 NRL 再逆序得到 LRN 的非递归后序遍历。",
      "source": "F4 p7–8",
      "path": "../7树和二叉树/README.md#ds07-041"
    },
    "DS07-042": {
      "title": "沿左链的非递归先序：边访问边压栈，退栈后转向右子树。",
      "source": "F4 p9–13",
      "path": "../7树和二叉树/README.md#ds07-042"
    },
    "DS07-043": {
      "title": "沿左链的非递归中序：先压栈，弹栈时访问，再转向右子树。",
      "source": "F4 p14–17",
      "path": "../7树和二叉树/README.md#ds07-043"
    },
    "DS07-044": {
      "title": "非递归后序：保存最近访问结点，判断右子树为空或已遍历后才能访问根。",
      "source": "F4 p18–23",
      "path": "../7树和二叉树/README.md#ds07-044"
    },
    "DS07-045": {
      "title": "利用后序遍历栈求祖先：访问目标时栈中的路径关系及输出顺序。",
      "source": "F4 p24–26",
      "path": "../7树和二叉树/README.md#ds07-045"
    },
    "DS07-046": {
      "title": "队列实现二叉树层次遍历：根入队、出队访问、依次加入左右孩子，处理空树。",
      "source": "F5 p1–4",
      "path": "../7树和二叉树/README.md#ds07-046"
    },
    "DS07-047": {
      "title": "第 k 层结点计数：队列元素显式保存层号。",
      "source": "F5 p5–8",
      "path": "../7树和二叉树/README.md#ds07-047"
    },
    "DS07-048": {
      "title": "第 k 层结点计数：用当前层最后结点 last 判定层结束。",
      "source": "F5 p9–12",
      "path": "../7树和二叉树/README.md#ds07-048"
    },
    "DS07-049": {
      "title": "第 k 层结点计数：每层开始记录队列长度，固定出队该层结点数。",
      "source": "F5 p13–16",
      "path": "../7树和二叉树/README.md#ds07-049"
    },
    "DS07-050": {
      "title": "层次遍历求祖先：队列记录前驱/双亲，由目标向根回溯。",
      "source": "F5 p17–20",
      "path": "../7树和二叉树/README.md#ds07-050"
    },
    "DS07-051": {
      "title": "构造唯一性的前提：结点可区分；单一遍历及先序+后序一般不足以唯一确定。",
      "source": "F5 p21–25",
      "path": "../7树和二叉树/README.md#ds07-051"
    },
    "DS07-052": {
      "title": "先序+中序构造：先序首项为根，中序划分左右子树，推导子区间长度与起点。",
      "source": "F5 p25–28",
      "path": "../7树和二叉树/README.md#ds07-052"
    },
    "DS07-053": {
      "title": "后序+中序构造：后序末项为根，递归建立左右子树。",
      "source": "F5 p29–32",
      "path": "../7树和二叉树/README.md#ds07-053"
    },
    "DS07-054": {
      "title": "根据遍历序列关系推断树形，例如结点值互异时先序和后序相同的非空树。",
      "source": "F5 p33",
      "path": "../7树和二叉树/README.md#ds07-054"
    },
    "DS07-055": {
      "title": "【扩展】先序序列化：显式空指针标记保留结构信息。",
      "source": "F5 p34–35",
      "path": "../7树和二叉树/README.md#ds07-055"
    },
    "DS07-056": {
      "title": "【扩展】反序列化：共享读取位置逐项恢复，空标记返回空树，可处理重复结点值。",
      "source": "F5 p36–38",
      "path": "../7树和二叉树/README.md#ds07-056"
    },
    "DS07-057": {
      "title": "n 个结点的二叉链有 n+1 个空指针域；线索存放指定遍历次序下的前驱/后继。",
      "source": "F6 p1–4",
      "path": "../7树和二叉树/README.md#ds07-057"
    },
    "DS07-058": {
      "title": "ltag/rtag 区分孩子指针与线索，理解先序/中序/后序线索及头结点约定。",
      "source": "F6 p3–6",
      "path": "../7树和二叉树/README.md#ds07-058"
    },
    "DS07-059": {
      "title": "中序线索化：pre 保存上一访问结点，建立前驱/后继线索及首尾与头结点的关系。",
      "source": "F6 p7–10",
      "path": "../7树和二叉树/README.md#ds07-059"
    },
    "DS07-060": {
      "title": "中序线索树遍历：找最左结点，沿后继线索或右子树最左链推进，无需递归栈。",
      "source": "F6 p11–12",
      "path": "../7树和二叉树/README.md#ds07-060"
    },
    "DS07-061": {
      "title": "结点权、路径长度、带权路径长度 WPL，最优二叉树/哈夫曼树的目标。",
      "source": "F6 p13–14",
      "path": "../7树和二叉树/README.md#ds07-061"
    },
    "DS07-062": {
      "title": "哈夫曼构造：反复合并最小的两棵树；无单分支结点，总结点数 2n₀−1。",
      "source": "F6 p15–17",
      "path": "../7树和二叉树/README.md#ds07-062"
    },
    "DS07-063": {
      "title": "数组保存权、双亲和孩子信息，小根优先队列选择两个最小权结点并产生新结点。",
      "source": "F6 p18–21",
      "path": "../7树和二叉树/README.md#ds07-063"
    },
    "DS07-064": {
      "title": "哈夫曼编码：左右边编码、从叶到根回溯再逆置，频率与编码长度的关系。",
      "source": "F6 p22–23",
      "path": "../7树和二叉树/README.md#ds07-064"
    },
    "DS07-065": {
      "title": "输出编码表、计算 WPL/编码代价与判别前缀编码；任一编码不为另一编码的前缀。",
      "source": "F6 p24–27",
      "path": "../7树和二叉树/README.md#ds07-065"
    },
    "DS07-066": {
      "title": "树转二叉树：左孩子表示长子，右孩子表示下一兄弟；单棵树的根没有右孩子。",
      "source": "F6 p28–31",
      "path": "../7树和二叉树/README.md#ds07-066"
    },
    "DS07-067": {
      "title": "根据转换前后的分支关系推导结点数量，例如分支结点与无右孩子结点的关系。",
      "source": "F6 p31",
      "path": "../7树和二叉树/README.md#ds07-067"
    },
    "DS07-068": {
      "title": "二叉树还原一般树：沿右链找兄弟，恢复共同双亲。",
      "source": "F6 p32–33",
      "path": "../7树和二叉树/README.md#ds07-068"
    },
    "DS07-069": {
      "title": "森林转二叉树：各树分别转换，再把各树根作为右兄弟链连接。",
      "source": "F6 p34–36",
      "path": "../7树和二叉树/README.md#ds07-069"
    },
    "DS07-070": {
      "title": "二叉树还原森林：根的右链分出各棵树，再逐棵还原。",
      "source": "F6 p37–38",
      "path": "../7树和二叉树/README.md#ds07-070"
    },
    "DS07-071": {
      "title": "等价关系、等价类、集合划分与代表元素；亲戚关系的传递连通建模。",
      "source": "F7 p1–9",
      "path": "../7树和二叉树/README.md#ds07-071"
    },
    "DS07-072": {
      "title": "以双亲数组表示森林，根作为集合代表；集合树高度影响查找成本。",
      "source": "F7 p10–13、21",
      "path": "../7树和二叉树/README.md#ds07-072"
    },
    "DS07-073": {
      "title": "初始化：每个元素各自成集合，parent 指向自己、秩初始化。",
      "source": "F7 p22",
      "path": "../7树和二叉树/README.md#ds07-073"
    },
    "DS07-074": {
      "title": "Find：沿父链找根，递归或迭代实现；路径压缩使沿途结点指向根。",
      "source": "F7 p13–24",
      "path": "../7树和二叉树/README.md#ds07-074"
    },
    "DS07-075": {
      "title": "Union：先找两个根，相同则不合并；按秩合并，秩相同时更新秩。",
      "source": "F7 p19–25",
      "path": "../7树和二叉树/README.md#ds07-075"
    },
    "DS07-076": {
      "title": "路径压缩与按秩合并的效率作用；区分单次操作与一系列操作的平摊代价。",
      "source": "F7 p23–25",
      "path": "../7树和二叉树/README.md#ds07-076"
    },
    "DS07-077": {
      "title": "畅通工程：合并已有道路的端点、统计连通分量 k，最少补 k−1 条道路。",
      "source": "F7 p26–35",
      "path": "../7树和二叉树/README.md#ds07-077"
    },
    "DS08-001": {
      "title": "图 G=(V,E)、顶点与边、图 ADT；有向边/无向边及多重图与非多重图。",
      "source": "F1 p2–5",
      "path": "../8图/README.md#ds08-001"
    },
    "DS08-002": {
      "title": "邻接点、弧尾/弧头、入边/出边，按方向判断可达关系。",
      "source": "F1 p6",
      "path": "../8图/README.md#ds08-002"
    },
    "DS08-003": {
      "title": "顶点度、入度、出度；无向图度数和为 2e，有向图入度和=出度和=e；由度数约束计数。",
      "source": "F1 p7–8",
      "path": "../8图/README.md#ds08-003"
    },
    "DS08-004": {
      "title": "完全无向图 n(n−1)/2 条边、完全有向图 n(n−1) 条边；稀疏图与稠密图。",
      "source": "F1 p9–10",
      "path": "../8图/README.md#ds08-004"
    },
    "DS08-005": {
      "title": "子图：顶点集合与边集合包含关系，边的端点必须仍在顶点集中。",
      "source": "F1 p11",
      "path": "../8图/README.md#ds08-005"
    },
    "DS08-006": {
      "title": "路径、路径长度、简单路径、回路/环和简单环。",
      "source": "F1 p12–13",
      "path": "../8图/README.md#ds08-006"
    },
    "DS08-007": {
      "title": "无向图连通性、连通图与极大连通子图（连通分量）。",
      "source": "F1 p14",
      "path": "../8图/README.md#ds08-007"
    },
    "DS08-008": {
      "title": "有向图双向可达、强连通图与强连通分量；单向可达不足以强连通。",
      "source": "F1 p15",
      "path": "../8图/README.md#ds08-008"
    },
    "DS08-009": {
      "title": "带权图/网与权值；n≥2 时强连通有向图最少 n 条边的有向环构造。",
      "source": "F1 p16–17",
      "path": "../8图/README.md#ds08-009"
    },
    "DS08-010": {
      "title": "邻接矩阵表示无权/带权、有向/无向图；无边、对角线、无穷大哨兵与对称性。",
      "source": "F1 p18–23",
      "path": "../8图/README.md#ds08-010"
    },
    "DS08-011": {
      "title": "邻接矩阵建图和输出，维护顶点数、边数及顶点信息。",
      "source": "F1 p24–26",
      "path": "../8图/README.md#ds08-011"
    },
    "DS08-012": {
      "title": "用邻接矩阵求无向顶点度、有向出度/入度；区分行与列。",
      "source": "F1 p27–30",
      "path": "../8图/README.md#ds08-012"
    },
    "DS08-013": {
      "title": "邻接表的顶点表、边结点、邻接顶点编号、权值和 next；无向边通常存两份。",
      "source": "F1 p31–37",
      "path": "../8图/README.md#ds08-013"
    },
    "DS08-014": {
      "title": "邻接表建图与输出，头插/尾插会改变邻接点的枚举顺序。",
      "source": "F1 p38–40",
      "path": "../8图/README.md#ds08-014"
    },
    "DS08-015": {
      "title": "用邻接表求度：无向度/出度统计本链，入度统计所有链中的目标顶点。",
      "source": "F1 p41–42",
      "path": "../8图/README.md#ds08-015"
    },
    "DS08-016": {
      "title": "简化邻接表：使用容器存邻接顶点及带权边，区分有权和无权元素类型。",
      "source": "F1 p43–47",
      "path": "../8图/README.md#ds08-016"
    },
    "DS08-017": {
      "title": "邻接矩阵 O(n²) 与邻接表 O(n+e) 空间；查询边和枚举邻居的代价比较。",
      "source": "F1 p18–47",
      "path": "../8图/README.md#ds08-017"
    },
    "DS08-018": {
      "title": "图遍历的目标与 visited 标记；防止重复访问，遍历序列受起点和邻接顺序影响。",
      "source": "F2 p1–2",
      "path": "../8图/README.md#ds08-018"
    },
    "DS08-019": {
      "title": "深度优先遍历 DFS：访问并标记当前顶点，递归探索尚未访问的邻接点。",
      "source": "F2 p3–7",
      "path": "../8图/README.md#ds08-019"
    },
    "DS08-020": {
      "title": "广度优先遍历 BFS：队列逐层扩展，入队时标记，避免同一顶点重复入队。",
      "source": "F2 p8–13",
      "path": "../8图/README.md#ds08-020"
    },
    "DS08-021": {
      "title": "两种存储下的遍历复杂度：矩阵 O(n²)、邻接表 O(n+e)；栈/队列辅助空间。",
      "source": "F2 p3–17",
      "path": "../8图/README.md#ds08-021"
    },
    "DS08-022": {
      "title": "非连通图遍历：外层扫描所有顶点，从每个未访问顶点启动遍历，形成遍历森林。",
      "source": "F2 p14–17",
      "path": "../8图/README.md#ds08-022"
    },
    "DS08-023": {
      "title": "判断无向图连通：从一个顶点遍历后检查是否覆盖全部顶点。",
      "source": "F2 p18–19",
      "path": "../8图/README.md#ds08-023"
    },
    "DS08-024": {
      "title": "DFS 判断 u 到 v 是否有路径，找到目标后传播成功标记。",
      "source": "F2 p20–25",
      "path": "../8图/README.md#ds08-024"
    },
    "DS08-025": {
      "title": "DFS 求一条简单路径：保存路径，区分值传递与引用传递下的回退操作。",
      "source": "F2 p26–34",
      "path": "../8图/README.md#ds08-025"
    },
    "DS08-026": {
      "title": "有向图判环：区分“曾访问”和“当前递归路径中”，发现指向当前路径顶点的边。",
      "source": "F2 p35–40",
      "path": "../8图/README.md#ds08-026"
    },
    "DS08-027": {
      "title": "【扩展】回溯法：解向量、候选集、解空间树、扩展与撤销；集合幂集枚举。",
      "source": "F2 p41–45",
      "path": "../8图/README.md#ds08-027"
    },
    "DS08-028": {
      "title": "【扩展】正负号表达式枚举：逐个选择符号，递归保存部分结果，按绝对值条件输出。",
      "source": "F2 p46–51",
      "path": "../8图/README.md#ds08-028"
    },
    "DS08-029": {
      "title": "求 u 到 v 的全部简单路径：当前路径不重复顶点，回退时恢复状态，不能用永久 visited 排除其他路径。",
      "source": "F2 p52–61",
      "path": "../8图/README.md#ds08-029"
    },
    "DS08-030": {
      "title": "BFS 求无权图最短距离：层号、距离传播及不可达情况；最短长度按边数计。",
      "source": "F2 p62–70",
      "path": "../8图/README.md#ds08-030"
    },
    "DS08-031": {
      "title": "连通图生成树的 n−1 条边、非连通图生成森林；由 DFS/BFS 的发现边画生成树。",
      "source": "F3 p1–6",
      "path": "../8图/README.md#ds08-031"
    },
    "DS08-032": {
      "title": "最小生成树最小化总边权，与单源最短路径树的目标不同；生成树可能不唯一。",
      "source": "F3 p7",
      "path": "../8图/README.md#ds08-032"
    },
    "DS08-033": {
      "title": "Prim：从已选顶点集合扩展，选择连接集合内外的最小边；lowcost 与 closest 的含义和更新。",
      "source": "F3 p8–17",
      "path": "../8图/README.md#ds08-033"
    },
    "DS08-034": {
      "title": "Prim 邻接矩阵实现、手工执行过程及 O(n²) 时间；无法再选有限权边时识别不连通。",
      "source": "F3 p18–20",
      "path": "../8图/README.md#ds08-034"
    },
    "DS08-035": {
      "title": "Kruskal：边按权递增处理，端点属于不同连通分量才选入；普通分量编号的维护。",
      "source": "F3 p21–27",
      "path": "../8图/README.md#ds08-035"
    },
    "DS08-036": {
      "title": "并查集改进 Kruskal：Find 判环、Union 合并；排序主导 O(e log e)，适合稀疏图。",
      "source": "F3 p28–31",
      "path": "../8图/README.md#ds08-036"
    },
    "DS08-037": {
      "title": "比较 Prim 与 Kruskal 的选边方式、使用的数据结构及稠密/稀疏场景。",
      "source": "F3 p7–31",
      "path": "../8图/README.md#ds08-037"
    },
    "DS08-038": {
      "title": "无权最短路按边数、带权最短路按边权和；普通 BFS 不适用于一般不同权值情形。",
      "source": "F4 p1–2",
      "path": "../8图/README.md#ds08-038"
    },
    "DS08-039": {
      "title": "Dijkstra：非负边权下反复确定当前距离最小的未确定顶点，再松弛其出边。",
      "source": "F4 p3–8",
      "path": "../8图/README.md#ds08-039"
    },
    "DS08-040": {
      "title": "dist、已确定集合 S、前驱 path 的含义；手工追踪更新和距离确定次序。",
      "source": "F4 p9–17",
      "path": "../8图/README.md#ds08-040"
    },
    "DS08-041": {
      "title": "最短路子路径仍最短；沿前驱从终点回推再逆序恢复路径。",
      "source": "F4 p10–12、16、21",
      "path": "../8图/README.md#ds08-041"
    },
    "DS08-042": {
      "title": "邻接矩阵 Dijkstra 实现及 O(n²) 时间，处理不可达顶点和 INF 相加。",
      "source": "F4 p18–21",
      "path": "../8图/README.md#ds08-042"
    },
    "DS08-043": {
      "title": "【扩展】邻接表+小根优先队列优化 Dijkstra，理解候选距离和重复/失效条目处理。",
      "source": "F4 p22",
      "path": "../8图/README.md#ds08-043"
    },
    "DS08-044": {
      "title": "Floyd 求任意两点最短路：按允许的中间顶点逐步扩展，递推比较直达与经 k 中转的距离。",
      "source": "F4 p24–34",
      "path": "../8图/README.md#ds08-044"
    },
    "DS08-045": {
      "title": "Floyd 实现：k 为最外层循环，二维距离/前驱矩阵及路径恢复。",
      "source": "F4 p35–37",
      "path": "../8图/README.md#ds08-045"
    },
    "DS08-046": {
      "title": "Floyd 的 O(n³) 时间、O(n²) 空间；可处理负边，但负权回路使相关最短距离无定义。",
      "source": "F4 p38",
      "path": "../8图/README.md#ds08-046"
    },
    "DS08-047": {
      "title": "AOV 网、偏序与拓扑序；DAG 存在拓扑序，序列可能不唯一。",
      "source": "F5 p1–3",
      "path": "../8图/README.md#ds08-047"
    },
    "DS08-048": {
      "title": "反复输出入度为 0 的顶点并删除出边，推演入度变化。",
      "source": "F5 p4–6",
      "path": "../8图/README.md#ds08-048"
    },
    "DS08-049": {
      "title": "邻接表拓扑排序：入度数组和零入度容器，输出数不足 n 可判有向环，O(n+e) 时间。",
      "source": "F5 p7–11",
      "path": "../8图/README.md#ds08-049"
    },
    "DS08-050": {
      "title": "AOE 网：顶点表示事件、边表示活动与持续时间；源点、汇点及关键路径为最长带权路径。",
      "source": "F5 p12–13",
      "path": "../8图/README.md#ds08-050"
    },
    "DS08-051": {
      "title": "按拓扑序求事件最早时间 ee：源点为 0，其余取各前驱最早时间+活动时长的最大值。",
      "source": "F5 p14、18–19",
      "path": "../8图/README.md#ds08-051"
    },
    "DS08-052": {
      "title": "按逆拓扑序求事件最迟时间 le：汇点取工程工期，其余取各后继最迟时间−时长的最小值。",
      "source": "F5 p15、20–21",
      "path": "../8图/README.md#ds08-052"
    },
    "DS08-053": {
      "title": "活动 a=(x,y)、时长 c：最早 e(a)=ee(x)，最迟 l(a)=le(y)−c。",
      "source": "F5 p16、22–23",
      "path": "../8图/README.md#ds08-053"
    },
    "DS08-054": {
      "title": "活动余量 d(a)=l(a)−e(a)；余量 0 的关键活动、全部关键路径和最短工程工期。",
      "source": "F5 p17、22–24",
      "path": "../8图/README.md#ds08-054"
    },
    "DS08-055": {
      "title": "综合推演：拓扑序、ee/le、e/l、关键活动和多条关键路径，区分事件时间与活动时间。",
      "source": "F5 p18–24",
      "path": "../8图/README.md#ds08-055"
    },
    "DS09-001": {
      "title": "查找表、记录、关键字/主关键字、成功与失败；静态/动态查找和内/外查找。",
      "source": "F1 p2–4",
      "path": "../9查找/README.md#ds09-001"
    },
    "DS09-002": {
      "title": "平均查找长度 ASL=Σpᵢcᵢ；成功与失败分别计算，明确等概率假设和计数口径。",
      "source": "F1 p5–8",
      "path": "../9查找/README.md#ds09-002"
    },
    "DS09-003": {
      "title": "顺序表、链表和树表的查找组织方式；按关键字比较记录。",
      "source": "F1 p9–10",
      "path": "../9查找/README.md#ds09-003"
    },
    "DS09-004": {
      "title": "从一端依次比较，返回首个命中的位置或失败标记；适用于有序/无序、顺序/链式结构。",
      "source": "F1 p11–12",
      "path": "../9查找/README.md#ds09-004"
    },
    "DS09-005": {
      "title": "哨兵顺序查找：在末尾临时放入目标值，减少边界判断；区分真正命中与哨兵命中。",
      "source": "F1 p13",
      "path": "../9查找/README.md#ds09-005"
    },
    "DS09-006": {
      "title": "顺序查找成功 ASL=(n+1)/2、普通失败比较 n 次；混合成功/失败概率与 O(n) 时间。",
      "source": "F1 p14–19",
      "path": "../9查找/README.md#ds09-006"
    },
    "DS09-007": {
      "title": "有序且支持高效随机访问的查找表；low/high/mid 更新，迭代与递归实现。",
      "source": "F1 p20–23",
      "path": "../9查找/README.md#ds09-007"
    },
    "DS09-008": {
      "title": "二分边界与循环终止：区间必须缩小，`low=mid` 等写法需与中点取整和区间约定配套。",
      "source": "F1 p24–26",
      "path": "../9查找/README.md#ds09-008"
    },
    "DS09-009": {
      "title": "根据取中点规则画折半查找判定树，内部结点与失败外部结点。",
      "source": "F1 p27–28",
      "path": "../9查找/README.md#ds09-009"
    },
    "DS09-010": {
      "title": "手工追踪成功/失败的比较序列；按结点层次和失败区间计算 ASL。",
      "source": "F1 p29–34",
      "path": "../9查找/README.md#ds09-010"
    },
    "DS09-011": {
      "title": "折半查找 O(log n)，成功/失败最多比较次数由判定树高度决定；非满判定树情形。",
      "source": "F1 p35–37",
      "path": "../9查找/README.md#ds09-011"
    },
    "DS09-012": {
      "title": "binary_search、lower_bound、upper_bound 的返回含义，左闭右开区间及比较规则与排序一致。",
      "source": "F1 p38–40",
      "path": "../9查找/README.md#ds09-012"
    },
    "DS09-013": {
      "title": "【扩展】用单调谓词设计二分变形；区分找到任意一个值与找边界。",
      "source": "F1 p41–43",
      "path": "../9查找/README.md#ds09-013"
    },
    "DS09-014": {
      "title": "【扩展】lower_bound 找第一个 ≥k 的元素/插入点，结果可为 n，尾后位置不可解引用。",
      "source": "F1 p44–48",
      "path": "../9查找/README.md#ds09-014"
    },
    "DS09-015": {
      "title": "【扩展】循环到空区间的 lower_bound：结束时由 low 给出插入位置。",
      "source": "F1 p49–51",
      "path": "../9查找/README.md#ds09-015"
    },
    "DS09-016": {
      "title": "【扩展】upper_bound 找第一个 >k 的位置；与 lower_bound 配合确定重复元素区间。",
      "source": "F1 p52",
      "path": "../9查找/README.md#ds09-016"
    },
    "DS09-017": {
      "title": "索引存储=数据表+索引表；先查关键字再通过地址定位记录。",
      "source": "F1 p53–54",
      "path": "../9查找/README.md#ds09-017"
    },
    "DS09-018": {
      "title": "分块有序、块内可无序；索引项保存块最大关键字和起始位置。",
      "source": "F1 p55–60",
      "path": "../9查找/README.md#ds09-018"
    },
    "DS09-019": {
      "title": "建立分块索引，块长取整、末块不足和块间有序前提。",
      "source": "F1 p61",
      "path": "../9查找/README.md#ds09-019"
    },
    "DS09-020": {
      "title": "分块查找：先确定块，再块内顺序查找；失败、块号和末块边界。",
      "source": "F1 p62–66",
      "path": "../9查找/README.md#ds09-020"
    },
    "DS09-021": {
      "title": "ASL=查索引代价+块内查找代价；顺序查索引时等长块 s≈√n，折半查索引时的差异。",
      "source": "F1 p67–68",
      "path": "../9查找/README.md#ds09-021"
    },
    "DS09-022": {
      "title": "BST 定义与 key/data 结点；左子树关键字小、右子树关键字大，中序有序。",
      "source": "F2 p1–5",
      "path": "../9查找/README.md#ds09-022"
    },
    "DS09-023": {
      "title": "BST 最小值沿最左链，最大值沿最右链；利用有序性定位前后关系。",
      "source": "F2 p3",
      "path": "../9查找/README.md#ds09-023"
    },
    "DS09-024": {
      "title": "BST 插入和从序列建树；重复关键字按课件约定更新数据，输入次序影响树形。",
      "source": "F2 p6–8",
      "path": "../9查找/README.md#ds09-024"
    },
    "DS09-025": {
      "title": "BST 查找、失败外部结点、比较路径和成功/失败 ASL。",
      "source": "F2 p9–14",
      "path": "../9查找/README.md#ds09-025"
    },
    "DS09-026": {
      "title": "BST 高度与查找效率：退化链最坏 O(n)，较平衡时 O(log n)；判别合法比较序列。",
      "source": "F2 p15–19",
      "path": "../9查找/README.md#ds09-026"
    },
    "DS09-027": {
      "title": "BST 删除叶子或只有一个孩子的结点：连接其双亲与替代子树，处理根被删除。",
      "source": "F2 p20–23",
      "path": "../9查找/README.md#ds09-027"
    },
    "DS09-028": {
      "title": "BST 删除有两个孩子的结点：用中序前驱/后继替换值，再删除对应结点。",
      "source": "F2 p24",
      "path": "../9查找/README.md#ds09-028"
    },
    "DS09-029": {
      "title": "删除中记录双亲和左右孩子标记，处理替代结点紧邻与位于更深位置的情形。",
      "source": "F2 p25–30",
      "path": "../9查找/README.md#ds09-029"
    },
    "DS09-030": {
      "title": "AVL 的 BST 性质与高度平衡条件；平衡因子、结点高度和存储字段。",
      "source": "F2 p31–34",
      "path": "../9查找/README.md#ds09-030"
    },
    "DS09-031": {
      "title": "左旋与右旋：改链、更新高度，保持中序次序不变。",
      "source": "F2 p35–37",
      "path": "../9查找/README.md#ds09-031"
    },
    "DS09-032": {
      "title": "插入后寻找最小失衡子树，依据插入路径判定失衡类型。",
      "source": "F2 p38–39",
      "path": "../9查找/README.md#ds09-032"
    },
    "DS09-033": {
      "title": "LL 失衡：对失衡根做右单旋。",
      "source": "F2 p40",
      "path": "../9查找/README.md#ds09-033"
    },
    "DS09-034": {
      "title": "RR 失衡：对失衡根做左单旋。",
      "source": "F2 p41",
      "path": "../9查找/README.md#ds09-034"
    },
    "DS09-035": {
      "title": "LR 失衡：先左旋左孩子，再右旋失衡根。",
      "source": "F2 p42",
      "path": "../9查找/README.md#ds09-035"
    },
    "DS09-036": {
      "title": "RL 失衡：先右旋右孩子，再左旋失衡根。",
      "source": "F2 p43",
      "path": "../9查找/README.md#ds09-036"
    },
    "DS09-037": {
      "title": "按给定关键字序列构造 AVL，逐次画插入和旋转后的树。",
      "source": "F2 p44–49",
      "path": "../9查找/README.md#ds09-037"
    },
    "DS09-038": {
      "title": "AVL 删除：按 BST 删除/替换，再向根方向检查失衡，必要时持续旋转并更新高度。",
      "source": "F2 p50–56",
      "path": "../9查找/README.md#ds09-038"
    },
    "DS09-039": {
      "title": "最少结点数 N(h)=1+N(h−1)+N(h−2) 与 Fibonacci 关系；由此理解 O(log n) 高度和查找。",
      "source": "F2 p57–60",
      "path": "../9查找/README.md#ds09-039"
    },
    "DS09-040": {
      "title": "AVL 叶子/外部结点层次约束，用结点数与高度界判断可能的比较序列。",
      "source": "F2 p61–65",
      "path": "../9查找/README.md#ds09-040"
    },
    "DS09-041": {
      "title": "红黑树的 BST 性质、根黑、NIL 黑、无连续红结点、各路径黑高一致；O(log n) 高度。",
      "source": "F2 p66–68",
      "path": "../9查找/README.md#ds09-041"
    },
    "DS09-042": {
      "title": "红黑插入先按 BST 放入红结点：新根染黑，父黑时无需修复。",
      "source": "F2 p69–70",
      "path": "../9查找/README.md#ds09-042"
    },
    "DS09-043": {
      "title": "父红叔红：父与叔染黑、祖父染红，再向上检查。",
      "source": "F2 p71",
      "path": "../9查找/README.md#ds09-043"
    },
    "DS09-044": {
      "title": "父红叔黑：LL/RR 单旋、LR/RL 双旋并配合变色，左右对称分析。",
      "source": "F2 p72–75",
      "path": "../9查找/README.md#ds09-044"
    },
    "DS09-045": {
      "title": "逐次插入关键字，追踪祖父/父/叔关系及旋转后的颜色与黑高。",
      "source": "F2 p76–80",
      "path": "../9查找/README.md#ds09-045"
    },
    "DS09-046": {
      "title": "红黑删除：转化为删除至多一个非空孩子的结点；红叶可直接删，黑结点删除需检查黑高。",
      "source": "F2 p81–84",
      "path": "../9查找/README.md#ds09-046"
    },
    "DS09-047": {
      "title": "删除修复：兄弟黑且有红孩子，区分近侄/远侄，旋转变色补足缺失黑高。",
      "source": "F2 p85–86",
      "path": "../9查找/README.md#ds09-047"
    },
    "DS09-048": {
      "title": "删除修复：父红、兄弟及侄子黑，通过变色吸收黑高亏缺。",
      "source": "F2 p87",
      "path": "../9查找/README.md#ds09-048"
    },
    "DS09-049": {
      "title": "删除修复：父、兄弟及侄子全黑，兄弟染红并向父结点继续处理。",
      "source": "F2 p88",
      "path": "../9查找/README.md#ds09-049"
    },
    "DS09-050": {
      "title": "删除修复：兄弟红，先旋转变色转换为兄弟黑的情形。",
      "source": "F2 p89",
      "path": "../9查找/README.md#ds09-050"
    },
    "DS09-051": {
      "title": "手工追踪删除序列，核对 BST 次序和红黑性质；比较 AVL 与红黑树的平衡要求及维护成本。",
      "source": "F2 p90–94",
      "path": "../9查找/README.md#ds09-051"
    },
    "DS09-052": {
      "title": "set/multiset 的有序性、关键字唯一/可重复；insert、erase、clear、find、count、size、empty。",
      "source": "F2 p95–98",
      "path": "../9查找/README.md#ds09-052"
    },
    "DS09-053": {
      "title": "set/multiset 正反向迭代及 lower_bound/upper_bound 成员查找，区分值与迭代器。",
      "source": "F2 p97–100",
      "path": "../9查找/README.md#ds09-053"
    },
    "DS09-054": {
      "title": "map/multimap 的 key-value 与 pair，关键字唯一/可重复、构造与有序组织。",
      "source": "F2 p101–104",
      "path": "../9查找/README.md#ds09-054"
    },
    "DS09-055": {
      "title": "map 的 insert 和 `operator[]`；下标访问不存在的 key 会插入默认值，multimap 没有该下标接口。",
      "source": "F2 p105–106",
      "path": "../9查找/README.md#ds09-055"
    },
    "DS09-056": {
      "title": "用 begin/尾前迭代器找最小/最大 key；迭代器自增自减与边界，不支持随机加减。",
      "source": "F2 p107–108",
      "path": "../9查找/README.md#ds09-056"
    },
    "DS09-057": {
      "title": "map 的 count、find 和成员 lower_bound/upper_bound；失败返回 end。",
      "source": "F2 p109–110",
      "path": "../9查找/README.md#ds09-057"
    },
    "DS09-058": {
      "title": "map 删除、修改 value 与自定义 key 比较规则；不能直接用通用 sort 给 map 排序。",
      "source": "F2 p111–113",
      "path": "../9查找/README.md#ds09-058"
    },
    "DS09-059": {
      "title": "m 阶 B 树的关键字/子树数量上下限、根的特殊要求、结点内有序与外部结点同层。",
      "source": "F3 p1–3",
      "path": "../9查找/README.md#ds09-059"
    },
    "DS09-060": {
      "title": "B 树查找：结点内定位与沿子树指针下降；高度影响访问结点数和外存 I/O 次数。",
      "source": "F3 p4–5",
      "path": "../9查找/README.md#ds09-060"
    },
    "DS09-061": {
      "title": "由每层最少关键字数推导 B 树高度上界，明确不计外部结点层。",
      "source": "F3 p5",
      "path": "../9查找/README.md#ds09-061"
    },
    "DS09-062": {
      "title": "B 树插入：定位叶子，有序插入；溢出时分裂并把中间关键字提升到双亲。",
      "source": "F3 p6–7",
      "path": "../9查找/README.md#ds09-062"
    },
    "DS09-063": {
      "title": "B 树连锁分裂与根分裂增高；逐步构造给定序列的 B 树。",
      "source": "F3 p7–13",
      "path": "../9查找/README.md#ds09-063"
    },
    "DS09-064": {
      "title": "B 树删除：内部关键字用前驱/后继替代，最终转到叶子；未低于下限时直接删除。",
      "source": "F3 p14–15",
      "path": "../9查找/README.md#ds09-064"
    },
    "DS09-065": {
      "title": "删除后下溢且兄弟可借：经父分隔关键字调整，保持结点内和子树区间有序。",
      "source": "F3 p16",
      "path": "../9查找/README.md#ds09-065"
    },
    "DS09-066": {
      "title": "兄弟不可借时合并，可能向上传播下溢；根收缩与手工删除过程。",
      "source": "F3 p17–23",
      "path": "../9查找/README.md#ds09-066"
    },
    "DS09-067": {
      "title": "B+ 树：分支作索引、叶子保存全部关键字/记录指针，叶子之间按序链接。",
      "source": "F3 p24–25",
      "path": "../9查找/README.md#ds09-067"
    },
    "DS09-068": {
      "title": "B/B+ 树比较：关键字与孩子数量、记录所在层、索引重复、按根查找与沿叶链顺序访问。",
      "source": "F3 p26–28",
      "path": "../9查找/README.md#ds09-068"
    },
    "DS09-069": {
      "title": "哈希函数、哈希地址、哈希表、冲突和同义词；由 key 映射位置不保证没有冲突。",
      "source": "F4 p1–4",
      "path": "../9查找/README.md#ds09-069"
    },
    "DS09-070": {
      "title": "哈希函数目标：计算简单、地址有效且分布尽量均匀。",
      "source": "F4 p5",
      "path": "../9查找/README.md#ds09-070"
    },
    "DS09-071": {
      "title": "直接定址法：适合连续或近连续关键字范围，考虑空间浪费。",
      "source": "F4 p6–7",
      "path": "../9查找/README.md#ds09-071"
    },
    "DS09-072": {
      "title": "除留余数法 h(k)=k mod p；p 与表长 m 的关系及选取原则。",
      "source": "F4 p8–9",
      "path": "../9查找/README.md#ds09-072"
    },
    "DS09-073": {
      "title": "数字分析法：按已知关键字各位分布选取信息。",
      "source": "F4 p10–11",
      "path": "../9查找/README.md#ds09-073"
    },
    "DS09-074": {
      "title": "字符串哈希与 BKDR 的逐字符累积思想；有限整数哈希仍可能发生碰撞。",
      "source": "F4 p12",
      "path": "../9查找/README.md#ds09-074"
    },
    "DS09-075": {
      "title": "装填因子 α=n/m，空间利用、哈希函数与冲突策略对性能的影响。",
      "source": "F4 p13",
      "path": "../9查找/README.md#ds09-075"
    },
    "DS09-076": {
      "title": "开放定址与线性探测：冲突后循环找空位，探测回绕、存储状态和聚集现象。",
      "source": "F4 p14–19",
      "path": "../9查找/README.md#ds09-076"
    },
    "DS09-077": {
      "title": "平方探测：按平方增量探测；覆盖范围受表长与具体公式约束，不能笼统保证遍历所有槽。",
      "source": "F4 p20–21",
      "path": "../9查找/README.md#ds09-077"
    },
    "DS09-078": {
      "title": "手工构造线性探测哈希表并记录每个 key 的探测序列。",
      "source": "F4 p22–24",
      "path": "../9查找/README.md#ds09-078"
    },
    "DS09-079": {
      "title": "拉链法：桶头指针与同义词链，插入和遍历；装填因子可以大于 1。",
      "source": "F4 p25–31",
      "path": "../9查找/README.md#ds09-079"
    },
    "DS09-080": {
      "title": "开放定址查找：沿插入时的探测规则比较，命中成功、遇未占用位置失败，注意满表终止。",
      "source": "F4 p32–35",
      "path": "../9查找/README.md#ds09-080"
    },
    "DS09-081": {
      "title": "开放定址成功/失败 ASL：逐项计探测次数，失败平均按可能初始哈希地址及概率计算。",
      "source": "F4 p33–39",
      "path": "../9查找/README.md#ds09-081"
    },
    "DS09-082": {
      "title": "区分哈希函数模数 p 与探测模数 m；由 α 推算表长，避免错误地把所有槽当作等概率初始地址。",
      "source": "F4 p36–39",
      "path": "../9查找/README.md#ds09-082"
    },
    "DS09-083": {
      "title": "拉链查找：定位桶后顺序扫描；成功次数取决于链内位置，失败比较次数为该链长度。",
      "source": "F4 p40–42",
      "path": "../9查找/README.md#ds09-083"
    },
    "DS09-084": {
      "title": "不同冲突处理方法的平均性能与装填因子关系；插入次序会影响具体表形与 ASL。",
      "source": "F4 p43",
      "path": "../9查找/README.md#ds09-084"
    },
    "DS09-085": {
      "title": "unordered_map/set 及 multi 版本；哈希桶、无关键字排序保证，平均查找快但非最坏 O(1) 保证。",
      "source": "F4 p44–47",
      "path": "../9查找/README.md#ds09-085"
    },
    "DS09-086": {
      "title": "unordered_map 构造、insert、下标读取/插入，缺失 key 的默认值行为。",
      "source": "F4 p48–50",
      "path": "../9查找/README.md#ds09-086"
    },
    "DS09-087": {
      "title": "unordered_map 的 count、find、erase、value 修改；查找失败与迭代顺序的处理。",
      "source": "F4 p51–54",
      "path": "../9查找/README.md#ds09-087"
    },
    "DS10-001": {
      "title": "排序及其分类：按关键字递增或递减排列记录；区分内排序、外排序，以及比较排序与非比较排序。",
      "source": "F1 p2–4",
      "path": "../10排序/README.md#ds10-001"
    },
    "DS10-002": {
      "title": "性能评价：区分关键字比较次数、记录移动次数、辅助空间；针对正序、反序及一般输入分析最好、最坏、平均情况。",
      "source": "F1 p5–6",
      "path": "../10排序/README.md#ds10-002"
    },
    "DS10-003": {
      "title": "比较排序的下界：用具有 n! 个叶子的二叉决策树说明最坏比较次数至少为 ⌈log₂(n!)⌉，即 Ω(n log n)；能区分最长路径与平均路径长度。",
      "source": "F1 p7–9",
      "path": "../10排序/README.md#ds10-003"
    },
    "DS10-004": {
      "title": "稳定性：相同关键字记录排序前后的相对次序是否保持；能用带原始标记的重复关键字判断稳定性。",
      "source": "F1 p10",
      "path": "../10排序/README.md#ds10-004"
    },
    "DS10-005": {
      "title": "记录的存储与关键字：顺序表/vector 中对整数或记录排序；区分关键字与记录的其他数据项。",
      "source": "F1 p11",
      "path": "../10排序/README.md#ds10-005"
    },
    "DS10-006": {
      "title": "直接插入排序：维护局部有序前缀，从后向前查找插入位置并后移元素；会手工推演每一趟和实现插入过程。",
      "source": "F1 p12–17",
      "path": "../10排序/README.md#ds10-006"
    },
    "DS10-007": {
      "title": "【扩展】自定义比较函数：用比较规则统一实现递增、递减和按指定字段排序，理解比较方向及相等时的处理。",
      "source": "F1 p18–20",
      "path": "../10排序/README.md#ds10-007"
    },
    "DS10-008": {
      "title": "直接插入排序性能：最好 O(n)，平均和最坏 O(n²)，辅助空间 O(1)；相等元素不越位插入时稳定。",
      "source": "F1 p21–23；F3 p30",
      "path": "../10排序/README.md#ds10-008"
    },
    "DS10-009": {
      "title": "折半插入排序：在有序前缀中二分确定插入位置，再集中移动元素；为保持稳定，应插入到已有相等元素之后。",
      "source": "F1 p24–25",
      "path": "../10排序/README.md#ds10-009"
    },
    "DS10-010": {
      "title": "折半插入与直接插入的比较：主要减少定位时的关键字比较，移动次数仍可能为 O(n²)；平均、最坏时间 O(n²)，辅助空间 O(1)。课件的有序性预检查使正序输入可达 O(n)。",
      "source": "F1 p26–27；F3 p30",
      "path": "../10排序/README.md#ds10-010"
    },
    "DS10-011": {
      "title": "希尔排序过程：按增量将相隔 d 的元素分组，各组进行插入排序，逐步减小增量并以 1 结束；会推演分组与一趟增量排序。",
      "source": "F1 p28–32",
      "path": "../10排序/README.md#ds10-011"
    },
    "DS10-012": {
      "title": "希尔排序性能与稳定性：性能依赖增量序列，不能将某一经验指数视为所有希尔排序的统一复杂度；辅助空间 O(1)，通常不稳定。",
      "source": "F1 p33–35；F3 p30",
      "path": "../10排序/README.md#ds10-012"
    },
    "DS10-013": {
      "title": "冒泡排序过程：相邻逆序元素交换，每趟将一个极值放入最终位置；用本趟是否交换的标志提前结束。",
      "source": "F1 p36–40",
      "path": "../10排序/README.md#ds10-013"
    },
    "DS10-014": {
      "title": "冒泡排序性能：带提前结束时最好 O(n)，平均、最坏 O(n²)，辅助空间 O(1)；只交换严格逆序的相邻元素时稳定。",
      "source": "F1 p41–43；F3 p30",
      "path": "../10排序/README.md#ds10-014"
    },
    "DS10-015": {
      "title": "快速排序的递归模型：选基准、划分、递归处理两侧；正确排除已经归位的基准，区间为空或仅一个元素时结束。",
      "source": "F1 p45–46、61–64",
      "path": "../10排序/README.md#ds10-015"
    },
    "DS10-016": {
      "title": "双向扫描交换式划分：左右指针向中间扫描，寻找应交换的元素；明确停下条件、指针交错和重复关键字的处理。",
      "source": "F1 p47–50",
      "path": "../10排序/README.md#ds10-016"
    },
    "DS10-017": {
      "title": "挖坑式划分：暂存基准，以左右交替赋值填补空位，最终将基准放回；对比交换式划分的记录移动方式。",
      "source": "F1 p51–57",
      "path": "../10排序/README.md#ds10-017"
    },
    "DS10-018": {
      "title": "边界指针式划分：扫描指针与小值区边界配合，维护已划分区间的不变量；理解首元素或尾元素作为基准的版本。",
      "source": "F1 p58–60",
      "path": "../10排序/README.md#ds10-018"
    },
    "DS10-019": {
      "title": "快速排序复杂度与稳定性：划分均衡时及通常平均时间 O(n log n)，连续极端不均衡时 O(n²)；递归栈平均 O(log n)、最坏 O(n)，通常不稳定。",
      "source": "F1 p65–67；F3 p30",
      "path": "../10排序/README.md#ds10-019"
    },
    "DS10-020": {
      "title": "基准选择对性能的影响：理解固定端点基准在正序、反序等输入上的退化；掌握课件的中间位置元素换到首部作为基准的方法。",
      "source": "F1 p66、68–69",
      "path": "../10排序/README.md#ds10-020"
    },
    "DS10-021": {
      "title": "【扩展】划分与第 k 小元素：利用划分位置只继续处理目标所在的一侧，不必完全排序；常用快速选择平均 O(n)，最坏仍可 O(n²)。",
      "source": "F1 p70–72",
      "path": "../10排序/README.md#ds10-021"
    },
    "DS10-022": {
      "title": "【扩展】集合划分应用：将正整数集合分为人数尽量接近、元素和差尽量大的两组；把较小的一半与较大的一半分开，并用选择算法定位分界。",
      "source": "F1 p70–72",
      "path": "../10排序/README.md#ds10-022"
    },
    "DS10-023": {
      "title": "简单选择排序：每趟从无序区选最小元素与首元素交换，扩大全局有序区；从 n 个任意元素中找极值至少需要 n−1 次比较。",
      "source": "F2 p1–7",
      "path": "../10排序/README.md#ds10-023"
    },
    "DS10-024": {
      "title": "简单选择排序性能：比较次数恒为 n(n−1)/2，至多 n−1 次交换；最好、平均、最坏时间 O(n²)，辅助空间 O(1)，不稳定。",
      "source": "F2 p8–10；F3 p30",
      "path": "../10排序/README.md#ds10-024"
    },
    "DS10-025": {
      "title": "大根堆与小根堆：完全二叉树的父子偏序、堆顶极值；0 基数组的孩子 2i+1、2i+2，双亲 ⌊(i−1)/2⌋，最后一个非叶结点 ⌊n/2⌋−1。",
      "source": "F2 p11–14",
      "path": "../10排序/README.md#ds10-025"
    },
    "DS10-026": {
      "title": "判断一个序列是否为堆：检查所有实际存在的父子关系；堆不要求兄弟之间或整个数组有序，大根堆的最小值可在叶子中找到。",
      "source": "F2 p13–14",
      "path": "../10排序/README.md#ds10-026"
    },
    "DS10-027": {
      "title": "向下筛选 siftDown：以左右子树已经是堆为前提，与较大孩子比较、逐层下移；正确处理只有左孩子及有效堆边界。",
      "source": "F2 p15–20、35",
      "path": "../10排序/README.md#ds10-027"
    },
    "DS10-028": {
      "title": "向上筛选 siftUp：新增末尾元素与父结点比较并上移，直到满足堆序或到根；单次筛选最坏 O(log n)。",
      "source": "F2 p21、36",
      "path": "../10排序/README.md#ds10-028"
    },
    "DS10-029": {
      "title": "建立初始堆：从最后一个非叶结点向前逐个向下筛选，时间 O(n)；与按顺序插入并向上筛选的 O(n log n) 上界区分。",
      "source": "F2 p22–23、30",
      "path": "../10排序/README.md#ds10-029"
    },
    "DS10-030": {
      "title": "堆排序过程：升序排序先建大根堆，交换堆顶与当前末尾，缩小堆范围，再向下筛选；会推演建堆及每次极值归位。",
      "source": "F2 p24–29",
      "path": "../10排序/README.md#ds10-030"
    },
    "DS10-031": {
      "title": "堆排序性能：掌握建堆 O(n)、排序 O(n log n)、迭代实现辅助空间 O(1) 和不稳定性；能依据堆高估算筛选比较次数。",
      "source": "F2 p30；F3 p30",
      "path": "../10排序/README.md#ds10-031"
    },
    "DS10-032": {
      "title": "Top-k 应用：找前 k 个最大元素时，可先建大根堆再连续取 k 次堆顶，时间 O(n+k log n)，无需完成整个排序。",
      "source": "F2 p31",
      "path": "../10排序/README.md#ds10-032"
    },
    "DS10-033": {
      "title": "堆数据结构与优先队列：用数组/vector 和有效元素个数表示堆；理解重复取极值为什么适合用堆。",
      "source": "F2 p32–34",
      "path": "../10排序/README.md#ds10-033"
    },
    "DS10-034": {
      "title": "堆的插入：在有效堆末尾追加元素并向上筛选；区分容器实际大小和有效堆大小，处理初次插入。",
      "source": "F2 p37–38",
      "path": "../10排序/README.md#ds10-034"
    },
    "DS10-035": {
      "title": "删除堆顶：保存堆顶，用末尾元素替换，减小有效长度并向下筛选；处理空堆与删除最后一个元素。",
      "source": "F2 p39–40",
      "path": "../10排序/README.md#ds10-035"
    },
    "DS10-036": {
      "title": "取堆顶与判空：非空时 O(1) 访问堆顶，以有效长度判空；区分课件自定义接口与标准库接口。",
      "source": "F2 p41–43",
      "path": "../10排序/README.md#ds10-036"
    },
    "DS10-037": {
      "title": "二路归并：双指针合并两个相邻有序段，依次收集较小元素并复制剩余部分；相等时优先左段以保持稳定。",
      "source": "F3 p1、4–5",
      "path": "../10排序/README.md#ds10-037"
    },
    "DS10-038": {
      "title": "自底向上的二路归并排序：从长度 1 的有序段开始，段长每趟翻倍；处理两个满段、末尾不足长的第二段及仅剩一个段。",
      "source": "F3 p2–3、6–8",
      "path": "../10排序/README.md#ds10-038"
    },
    "DS10-039": {
      "title": "归并趟数与归并树：二路归并需 ⌈log₂ n⌉ 趟、每趟 O(n)；理解固定路数的多路归并仍为 O(n log n) 量级。",
      "source": "F3 p9–11",
      "path": "../10排序/README.md#ds10-039"
    },
    "DS10-040": {
      "title": "自顶向下的二路归并排序：递归分解左右区间，回溯时合并；会画出分解和归并过程，明确空区间或单元素的出口。",
      "source": "F3 p12–15",
      "path": "../10排序/README.md#ds10-040"
    },
    "DS10-041": {
      "title": "归并排序复杂度与稳定性：时间递推 T(n)=2T(n/2)+O(n)，最好、平均、最坏均为 O(n log n)；常规数组实现辅助空间 O(n)，稳定。空间分析看同时占用而非累计分配量。",
      "source": "F3 p9–10、16–17、30",
      "path": "../10排序/README.md#ds10-041"
    },
    "DS10-042": {
      "title": "多关键字与基数：把一个关键字分为 d 位，每位范围为 0 到 r−1；理解位数 d、基数 r 与各位的优先级。",
      "source": "F3 p18–19",
      "path": "../10排序/README.md#ds10-042"
    },
    "DS10-043": {
      "title": "LSD 与 MSD：最低位优先从低位到高位稳定处理；最高位优先先按高位分组，再在各组内处理后续位，不能只把稳定排序的位顺序反过来。",
      "source": "F3 p19–20",
      "path": "../10排序/README.md#ds10-043"
    },
    "DS10-044": {
      "title": "链式基数排序的分配与收集：使用 r 个桶队列及头尾指针，按当前位分配，按桶号收集；保持桶内顺序，重建尾指针与空指针。",
      "source": "F3 p20–24",
      "path": "../10排序/README.md#ds10-044"
    },
    "DS10-045": {
      "title": "提取关键字的第 i 位与逐趟推演：根据基数求位值；会写出每次分配、收集后的完整序列，理解课件正整数及最大位数假设。",
      "source": "F3 p22、25–27",
      "path": "../10排序/README.md#ds10-045"
    },
    "DS10-046": {
      "title": "基数排序性能与适用条件：O(d(n+r)) 时间、不依赖关键字之间的比较；复用原链表结点时额外桶指针空间 O(r)，数组桶实现通常需 O(n+r)；稳定性依赖每轮保序。",
      "source": "F3 p28–30",
      "path": "../10排序/README.md#ds10-046"
    },
    "DS10-047": {
      "title": "各内排序方法综合比较：能汇总各方法的最好、平均、最坏时间、辅助空间、稳定性；选择时结合数据规模、初始有序性、存储方式及是否要求稳定。",
      "source": "F3 p30",
      "path": "../10排序/README.md#ds10-047"
    },
    "DS10-048": {
      "title": "根据中间状态辨认排序方法：比较局部有序前缀、极值归位、基准归位、堆顶归位和有序段合并；区分“一趟结束”是否保证某些元素到达最终位置。",
      "source": "F1 p13、37、45；F2 p4、24；F3 p2、30",
      "path": "../10排序/README.md#ds10-048"
    },
    "DS10-049": {
      "title": "多字段排序与稳定性应用：依次排序时先处理次要字段，再用稳定方法处理主要字段；能判断组合排序能否保持次关键字顺序。",
      "source": "F3 p31–33",
      "path": "../10排序/README.md#ds10-049"
    },
    "DS10-050": {
      "title": "外排序的流程与代价：先生成有序初始归并段，再多路归并；区分磁带等顺序存取与磁盘直接存取，重点考虑内外存 I/O 和内部比较成本。",
      "source": "F4 p1–4",
      "path": "../10排序/README.md#ds10-050"
    },
    "DS10-051": {
      "title": "常规初始归并段生成：内存容纳 w 个元素时分批内部排序，n 个元素产生 ⌈n/w⌉ 个段；会推演读入、排序、写回及归并文件过程。",
      "source": "F4 p5–13",
      "path": "../10排序/README.md#ds10-051"
    },
    "DS10-052": {
      "title": "置换—选择排序：工作区中反复输出当前段可接受的最小值并补入新记录；小于刚输出值的记录留待下一段，没有候选时另开段。",
      "source": "F4 p14–16",
      "path": "../10排序/README.md#ds10-052"
    },
    "DS10-053": {
      "title": "置换—选择过程推演：根据输入次序、工作区容量列出各初始段；理解段长可以超过内存容量且各段可不等长，处理输入读完后工作区仍有记录的情况。",
      "source": "F4 p14–16",
      "path": "../10排序/README.md#ds10-053"
    },
    "DS10-054": {
      "title": "k 路平衡归并：每次合并最多 k 个有序段，一趟段数缩至原来的约 1/k；m 个初始段通常需要 ⌈logₖ m⌉ 趟，k≥2。",
      "source": "F4 p17–18、21",
      "path": "../10排序/README.md#ds10-054"
    },
    "DS10-055": {
      "title": "归并 I/O 与内部比较的权衡：增大路数通常减少归并趟数；朴素逐一比较 k 个段首选最小值需要 O(k) 次比较，同时受可用缓冲区和内存限制。",
      "source": "F4 p19–23",
      "path": "../10排序/README.md#ds10-055"
    },
    "DS10-056": {
      "title": "用归并树计算读写量：叶权为段长、叶深为该段参与归并次数，累计读元素数为 WPL；按每元素一次读一次写计为 2WPL，磁盘块 I/O 需结合题设块大小。",
      "source": "F4 p12、20–23",
      "path": "../10排序/README.md#ds10-056"
    },
    "DS10-057": {
      "title": "败者树的结构与初始化：叶子代表各输入段当前元素，内部结点保存比较失败者，另存冠军；理解虚拟最小值初始化和段结束最大值哨兵的作用。",
      "source": "F4 p24–28",
      "path": "../10排序/README.md#ds10-057"
    },
    "DS10-058": {
      "title": "败者树归并与调整：输出冠军，只从冠军对应段取下一个元素，沿该叶到根的路径重新比较，直到所有段结束。",
      "source": "F4 p28–29",
      "path": "../10排序/README.md#ds10-058"
    },
    "DS10-059": {
      "title": "败者树效率：每次更新 O(log k) 比较；结合归并趟数分析总成本，理解其降低多路选择开销的原因，不把近似公式误解为实际耗时严格与 k 无关。",
      "source": "F4 p29–30",
      "path": "../10排序/README.md#ds10-059"
    },
    "DS10-060": {
      "title": "最佳归并树：初始段不等长时，归并次序影响 I/O；以段长为权构造 k 叉哈夫曼树，使带权路径长度最小。",
      "source": "F4 p31–33",
      "path": "../10排序/README.md#ds10-060"
    },
    "DS10-061": {
      "title": "补充虚段的条件：使叶子数满足 (m−1) mod (k−1)=0；余数为 x≠0 时补 k−1−x 个零长段，余数为 0 时不补，二路归并无需补虚段。",
      "source": "F4 p34–35",
      "path": "../10排序/README.md#ds10-061"
    },
    "DS10-062": {
      "title": "最佳归并方案与最少读写次数：每次合并当前最短的 k 个段，写出归并过程、计算 WPL 和题设条件下的 2WPL；会处理二路及多路例题。",
      "source": "F4 p36–40",
      "path": "../10排序/README.md#ds10-062"
    }
  },
  "assignments": [
    {
      "id": "whu-6310",
      "title": "第7章作业1【选择题】",
      "platformAssignmentId": "6310",
      "url": "https://cslabcg.whu.edu.cn/assignment/index.jsp?assignID=6310",
      "importedAt": "2026-11-28",
      "questionIds": [
        "Q0181",
        "Q0210",
        "Q0211",
        "Q0201",
        "Q0212",
        "Q0246",
        "Q0204",
        "Q0172",
        "Q0206",
        "Q0346",
        "Q0196",
        "Q0207",
        "Q0197",
        "Q0198",
        "Q0200",
        "Q0202",
        "Q0177",
        "Q0178",
        "Q0203",
        "Q0179",
        "Q0345",
        "Q0349",
        "Q0350",
        "Q0351",
        "Q0353",
        "Q0352",
        "Q0115",
        "Q0116",
        "Q0117",
        "Q0118",
        "Q0347",
        "Q0120",
        "Q0348",
        "Q0137",
        "Q0139",
        "Q0173",
        "Q0154",
        "Q0176",
        "Q0141",
        "Q0205",
        "Q0142",
        "Q0143",
        "Q0208",
        "Q0145",
        "Q0144",
        "Q0209",
        "Q0138",
        "Q0175",
        "Q0148",
        "Q0344",
        "Q0155",
        "Q0156",
        "Q0140",
        "Q0119",
        "Q0158",
        "Q0159",
        "Q0213",
        "Q0161",
        "Q0199",
        "Q0160",
        "Q0162",
        "Q0171",
        "Q0157"
      ],
      "sourceFile": "data/assignments/6310.json"
    }
  ]
};
