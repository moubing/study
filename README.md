# 图解面试题

### ▶ 在线观看：[moubing.github.io/study](https://moubing.github.io/study/)

算法、前端、Java 面试题的动画讲解，带中文配音。每一题都是一个网页，打开就能播放，会把代码每一步怎么跑的画出来，而不只是讲结论。

[![打开首页](https://img.shields.io/badge/%E6%89%93%E5%BC%80%E9%A6%96%E9%A1%B5-moubing.github.io%2Fstudy-4aa8ff?style=for-the-badge)](https://moubing.github.io/study/)

## 怎么看

- 打开[首页](https://moubing.github.io/study/)，可以按分类、解法（双指针、动态规划、二叉树……）或关键词筛选，点卡片就会在新标签页播放。
- 在首页按 `Ctrl K` 或 `/` 可以按题号、题名、解法搜索；点「随机来一题」会优先抽你还没看过的。
- 看过哪些题记在浏览器本地，不用登录，首页上会显示进度和「接着看」。
- 首页支持浅色和深色主题，默认跟随系统。
- 每个题目页都是一个独立的 HTML 文件：画面逐帧计算，配乐逐采样合成，语音内嵌在文件里，不引用任何外部资源。把单个文件下载下来，双击就能离线看。

## 题目目录

<!-- catalog:start -->
共 **142** 题，点题名直接在线播放。

<details>
<summary><b>算法</b> · 89 题 · LeetCode Hot 100 和笔试题</summary>

| 题号 | 题目 | 一句话思路 |
| --: | --- | --- |
| 2 | [两数相加](https://moubing.github.io/study/algorithm/002-%E4%B8%A4%E6%95%B0%E7%9B%B8%E5%8A%A0.html) | 一位一位加，带上进位 |
| 3 | [无重复字符的最长子串](https://moubing.github.io/study/algorithm/003-%E6%97%A0%E9%87%8D%E5%A4%8D%E5%AD%97%E7%AC%A6%E7%9A%84%E6%9C%80%E9%95%BF%E5%AD%90%E4%B8%B2.html) | 右边扩，重复了左边缩 |
| 4 | [寻找两个正序数组的中位数](https://moubing.github.io/study/algorithm/004-%E5%AF%BB%E6%89%BE%E4%B8%A4%E4%B8%AA%E6%AD%A3%E5%BA%8F%E6%95%B0%E7%BB%84%E7%9A%84%E4%B8%AD%E4%BD%8D%E6%95%B0.html) | 短数组上二分切口 |
| 5 | [最长回文子串](https://moubing.github.io/study/algorithm/005-%E6%9C%80%E9%95%BF%E5%9B%9E%E6%96%87%E5%AD%90%E4%B8%B2.html) | 中心扩展：站在中间往外扩 |
| 11 | [盛最多水的容器](https://moubing.github.io/study/algorithm/011-%E7%9B%9B%E6%9C%80%E5%A4%9A%E6%B0%B4%E7%9A%84%E5%AE%B9%E5%99%A8.html) | 谁短，移谁 |
| 15 | [三数之和](https://moubing.github.io/study/algorithm/015-%E4%B8%89%E6%95%B0%E4%B9%8B%E5%92%8C.html) | 排序，定一个，两头夹 |
| 17 | [电话号码的字母组合](https://moubing.github.io/study/algorithm/017-%E7%94%B5%E8%AF%9D%E5%8F%B7%E7%A0%81%E7%9A%84%E5%AD%97%E6%AF%8D%E7%BB%84%E5%90%88.html) | 一个数字一层，挑完退回来换 |
| 19 | [删除链表的倒数第 N 个结点](https://moubing.github.io/study/algorithm/019-%E5%88%A0%E9%99%A4%E9%93%BE%E8%A1%A8%E7%9A%84%E5%80%92%E6%95%B0%E7%AC%ACN%E4%B8%AA%E7%BB%93%E7%82%B9.html) | 隔 n 格的尺子 |
| 22 | [括号生成](https://moubing.github.io/study/algorithm/022-%E6%8B%AC%E5%8F%B7%E7%94%9F%E6%88%90.html) | 左括号有剩就放，右括号比左少才放 |
| 23 | [合并 K 个升序链表](https://moubing.github.io/study/algorithm/023-%E5%90%88%E5%B9%B6K%E4%B8%AA%E5%8D%87%E5%BA%8F%E9%93%BE%E8%A1%A8.html) | 两两合并，像淘汰赛 |
| 24 | [两两交换链表中的节点](https://moubing.github.io/study/algorithm/024-%E4%B8%A4%E4%B8%A4%E4%BA%A4%E6%8D%A2%E9%93%BE%E8%A1%A8%E4%B8%AD%E7%9A%84%E8%8A%82%E7%82%B9.html) | 改三根 next |
| 25 | [K 个一组翻转链表](https://moubing.github.io/study/algorithm/025-K%E4%B8%AA%E4%B8%80%E7%BB%84%E7%BF%BB%E8%BD%AC%E9%93%BE%E8%A1%A8.html) | 数够 k 个，翻过来，接回去 |
| 33 | [搜索旋转排序数组](https://moubing.github.io/study/algorithm/033-%E6%90%9C%E7%B4%A2%E6%97%8B%E8%BD%AC%E6%8E%92%E5%BA%8F%E6%95%B0%E7%BB%84.html) | 切中间，总有一半有序 |
| 34 | [查找元素的第一个和最后一个位置](https://moubing.github.io/study/algorithm/034-%E5%9C%A8%E6%8E%92%E5%BA%8F%E6%95%B0%E7%BB%84%E4%B8%AD%E6%9F%A5%E6%89%BE%E5%85%83%E7%B4%A0%E7%9A%84%E7%AC%AC%E4%B8%80%E4%B8%AA%E5%92%8C%E6%9C%80%E5%90%8E%E4%B8%80%E4%B8%AA%E4%BD%8D%E7%BD%AE.html) | 找到先记下，再往边上缩 |
| 39 | [组合总和](https://moubing.github.io/study/algorithm/039-%E7%BB%84%E5%90%88%E6%80%BB%E5%92%8C.html) | 从 start 往后选 |
| 41 | [缺失的第一个正数](https://moubing.github.io/study/algorithm/041-%E7%BC%BA%E5%A4%B1%E7%9A%84%E7%AC%AC%E4%B8%80%E4%B8%AA%E6%AD%A3%E6%95%B0.html) | 每个数回到自己的座位 |
| 42 | [接雨水](https://moubing.github.io/study/algorithm/042-%E6%8E%A5%E9%9B%A8%E6%B0%B4.html) | 水位由短板决定 |
| 45 | [跳跃游戏 II](https://moubing.github.io/study/algorithm/045-%E8%B7%B3%E8%B7%83%E6%B8%B8%E6%88%8FII.html) | 贪心：走到边界才跳 |
| 46 | [全排列](https://moubing.github.io/study/algorithm/046-%E5%85%A8%E6%8E%92%E5%88%97.html) | 一位一位填，填完退回来换 |
| 48 | [旋转图像](https://moubing.github.io/study/algorithm/048-%E6%97%8B%E8%BD%AC%E5%9B%BE%E5%83%8F.html) | 转置 + 每行翻转 |
| 51 | [N 皇后](https://moubing.github.io/study/algorithm/051-N%E7%9A%87%E5%90%8E.html) | 每行放一个，列和斜线都没人才放 |
| 53 | [最大子数组和](https://moubing.github.io/study/algorithm/053-%E6%9C%80%E5%A4%A7%E5%AD%90%E6%95%B0%E7%BB%84%E5%92%8C.html) | 前面是负数，就扔掉重来 |
| 54 | [螺旋矩阵](https://moubing.github.io/study/algorithm/054-%E8%9E%BA%E6%97%8B%E7%9F%A9%E9%98%B5.html) | 四个边界 |
| 55 | [跳跃游戏](https://moubing.github.io/study/algorithm/055-%E8%B7%B3%E8%B7%83%E6%B8%B8%E6%88%8F.html) | 贪心：只问最远到哪 |
| 56 | [合并区间](https://moubing.github.io/study/algorithm/056-%E5%90%88%E5%B9%B6%E5%8C%BA%E9%97%B4.html) | 先排序，接得上就合并 |
| 62 | [不同路径](https://moubing.github.io/study/algorithm/062-%E4%B8%8D%E5%90%8C%E8%B7%AF%E5%BE%84.html) | 上面加左边，一格一格填 |
| 64 | [最小路径和](https://moubing.github.io/study/algorithm/064-%E6%9C%80%E5%B0%8F%E8%B7%AF%E5%BE%84%E5%92%8C.html) | 上面和左边，取小的加自己 |
| 70 | [爬楼梯](https://moubing.github.io/study/algorithm/070-%E7%88%AC%E6%A5%BC%E6%A2%AF.html) | 看最后一步，前两阶相加 |
| 72 | [编辑距离](https://moubing.github.io/study/algorithm/072-%E7%BC%96%E8%BE%91%E8%B7%9D%E7%A6%BB.html) | 相同抄左上，不同三选一加一 |
| 73 | [矩阵置零](https://moubing.github.io/study/algorithm/073-%E7%9F%A9%E9%98%B5%E7%BD%AE%E9%9B%B6.html) | 先记下来，再统一改 |
| 74 | [搜索二维矩阵](https://moubing.github.io/study/algorithm/074-%E6%90%9C%E7%B4%A2%E4%BA%8C%E7%BB%B4%E7%9F%A9%E9%98%B5.html) | 拉直了二分 |
| 75 | [颜色分类](https://moubing.github.io/study/algorithm/075-%E9%A2%9C%E8%89%B2%E5%88%86%E7%B1%BB.html) | 0 扔左边，2 扔右边 |
| 76 | [最小覆盖子串](https://moubing.github.io/study/algorithm/076-%E6%9C%80%E5%B0%8F%E8%A6%86%E7%9B%96%E5%AD%90%E4%B8%B2.html) | 右边扩到盖住，左边缩到缺了 |
| 78 | [子集](https://moubing.github.io/study/algorithm/078-%E5%AD%90%E9%9B%86.html) | 来一个数，抄一份，加上它 |
| 79 | [单词搜索](https://moubing.github.io/study/algorithm/079-%E5%8D%95%E8%AF%8D%E6%90%9C%E7%B4%A2.html) | 对上就走，不通就退 |
| 94 | [二叉树的中序遍历](https://moubing.github.io/study/algorithm/094-%E4%BA%8C%E5%8F%89%E6%A0%91%E7%9A%84%E4%B8%AD%E5%BA%8F%E9%81%8D%E5%8E%86.html) | 往左压到底，弹出再向右 |
| 98 | [验证二叉搜索树](https://moubing.github.io/study/algorithm/098-%E9%AA%8C%E8%AF%81%E4%BA%8C%E5%8F%89%E6%90%9C%E7%B4%A2%E6%A0%91.html) | 带着上下限往下走 |
| 101 | [对称二叉树](https://moubing.github.io/study/algorithm/101-%E5%AF%B9%E7%A7%B0%E4%BA%8C%E5%8F%89%E6%A0%91.html) | 外侧对外侧，内侧对内侧 |
| 102 | [二叉树的层序遍历](https://moubing.github.io/study/algorithm/102-%E4%BA%8C%E5%8F%89%E6%A0%91%E7%9A%84%E5%B1%82%E5%BA%8F%E9%81%8D%E5%8E%86.html) | 先数 size 再取一层 |
| 104 | [二叉树的最大深度](https://moubing.github.io/study/algorithm/104-%E4%BA%8C%E5%8F%89%E6%A0%91%E7%9A%84%E6%9C%80%E5%A4%A7%E6%B7%B1%E5%BA%A6.html) | 问孩子，取大的加一 |
| 105 | [从前序与中序遍历序列构造二叉树](https://moubing.github.io/study/algorithm/105-%E4%BB%8E%E5%89%8D%E5%BA%8F%E4%B8%8E%E4%B8%AD%E5%BA%8F%E9%81%8D%E5%8E%86%E5%BA%8F%E5%88%97%E6%9E%84%E9%80%A0%E4%BA%8C%E5%8F%89%E6%A0%91.html) | 前序取根，中序分左右 |
| 108 | [将有序数组转换为二叉搜索树](https://moubing.github.io/study/algorithm/108-%E5%B0%86%E6%9C%89%E5%BA%8F%E6%95%B0%E7%BB%84%E8%BD%AC%E6%8D%A2%E4%B8%BA%E4%BA%8C%E5%8F%89%E6%90%9C%E7%B4%A2%E6%A0%91.html) | 取中间当根 |
| 114 | [二叉树展开为链表](https://moubing.github.io/study/algorithm/114-%E4%BA%8C%E5%8F%89%E6%A0%91%E5%B1%95%E5%BC%80%E4%B8%BA%E9%93%BE%E8%A1%A8.html) | 挂右挪左 |
| 118 | [杨辉三角](https://moubing.github.io/study/algorithm/118-%E6%9D%A8%E8%BE%89%E4%B8%89%E8%A7%92.html) | 两头放 1，中间肩上相加 |
| 121 | [买卖股票的最佳时机](https://moubing.github.io/study/algorithm/121-%E4%B9%B0%E5%8D%96%E8%82%A1%E7%A5%A8%E7%9A%84%E6%9C%80%E4%BD%B3%E6%97%B6%E6%9C%BA.html) | 记着之前的最低价 |
| 124 | [二叉树中的最大路径和](https://moubing.github.io/study/algorithm/124-%E4%BA%8C%E5%8F%89%E6%A0%91%E4%B8%AD%E7%9A%84%E6%9C%80%E5%A4%A7%E8%B7%AF%E5%BE%84%E5%92%8C.html) | 每个点当拐点，往上只交一边 |
| 128 | [最长连续序列](https://moubing.github.io/study/algorithm/128-%E6%9C%80%E9%95%BF%E8%BF%9E%E7%BB%AD%E5%BA%8F%E5%88%97.html) | 只从起点数 |
| 131 | [分割回文串](https://moubing.github.io/study/algorithm/131-%E5%88%86%E5%89%B2%E5%9B%9E%E6%96%87%E4%B8%B2.html) | 是回文才切，回来就撤销 |
| 136 | [只出现一次的数字](https://moubing.github.io/study/algorithm/136-%E5%8F%AA%E5%87%BA%E7%8E%B0%E4%B8%80%E6%AC%A1%E7%9A%84%E6%95%B0%E5%AD%97.html) | 成对抵消，剩下的就是它 |
| 138 | [随机链表的复制](https://moubing.github.io/study/algorithm/138-%E9%9A%8F%E6%9C%BA%E9%93%BE%E8%A1%A8%E7%9A%84%E5%A4%8D%E5%88%B6.html) | 先造节点，再接指针 |
| 139 | [单词拆分](https://moubing.github.io/study/algorithm/139-%E5%8D%95%E8%AF%8D%E6%8B%86%E5%88%86.html) | 从能到的切口往后接词 |
| 142 | [环形链表 II](https://moubing.github.io/study/algorithm/142-%E7%8E%AF%E5%BD%A2%E9%93%BE%E8%A1%A8II.html) | 快慢相遇，同步到入口 |
| 146 | [LRU 缓存](https://moubing.github.io/study/algorithm/146-LRU%E7%BC%93%E5%AD%98.html) | 用过就挪到最后，满了踢最前 |
| 148 | [排序链表](https://moubing.github.io/study/algorithm/148-%E6%8E%92%E5%BA%8F%E9%93%BE%E8%A1%A8.html) | 拆到一个，两两合并 |
| 152 | [乘积最大子数组](https://moubing.github.io/study/algorithm/152-%E4%B9%98%E7%A7%AF%E6%9C%80%E5%A4%A7%E5%AD%90%E6%95%B0%E7%BB%84.html) | 最大最小一起记 |
| 153 | [寻找旋转排序数组中的最小值](https://moubing.github.io/study/algorithm/153-%E5%AF%BB%E6%89%BE%E6%97%8B%E8%BD%AC%E6%8E%92%E5%BA%8F%E6%95%B0%E7%BB%84%E4%B8%AD%E7%9A%84%E6%9C%80%E5%B0%8F%E5%80%BC.html) | 跟右端比，断崖在哪就去哪 |
| 155 | [最小栈](https://moubing.github.io/study/algorithm/155-%E6%9C%80%E5%B0%8F%E6%A0%88.html) | 旁边配个最小值栈 |
| 160 | [相交链表](https://moubing.github.io/study/algorithm/160-%E7%9B%B8%E4%BA%A4%E9%93%BE%E8%A1%A8.html) | 走完换对方 |
| 169 | [多数元素](https://moubing.github.io/study/algorithm/169-%E5%A4%9A%E6%95%B0%E5%85%83%E7%B4%A0.html) | 不同就抵消，剩下的就是多数 |
| 189 | [轮转数组](https://moubing.github.io/study/algorithm/189-%E8%BD%AE%E8%BD%AC%E6%95%B0%E7%BB%84.html) | 三次翻转 |
| 198 | [打家劫舍](https://moubing.github.io/study/algorithm/198-%E6%89%93%E5%AE%B6%E5%8A%AB%E8%88%8D.html) | 偷或不偷，两个取大 |
| 199 | [二叉树的右视图](https://moubing.github.io/study/algorithm/199-%E4%BA%8C%E5%8F%89%E6%A0%91%E7%9A%84%E5%8F%B3%E8%A7%86%E5%9B%BE.html) | 每层只留最右边 |
| 200 | [岛屿数量](https://moubing.github.io/study/algorithm/200-%E5%B2%9B%E5%B1%BF%E6%95%B0%E9%87%8F.html) | 见岛就数，数完就淹 |
| 207 | [课程表](https://moubing.github.io/study/algorithm/207-%E8%AF%BE%E7%A8%8B%E8%A1%A8.html) | 入度减到 0 就进队 |
| 208 | [实现 Trie（前缀树）](https://moubing.github.io/study/algorithm/208-%E5%AE%9E%E7%8E%B0Trie%E5%89%8D%E7%BC%80%E6%A0%91.html) | 一个字母一层，结尾打标记 |
| 215 | [数组中的第 K 个最大元素](https://moubing.github.io/study/algorithm/215-%E6%95%B0%E7%BB%84%E4%B8%AD%E7%9A%84%E7%AC%ACK%E4%B8%AA%E6%9C%80%E5%A4%A7%E5%85%83%E7%B4%A0.html) | 分三堆，只钻一堆 |
| 226 | [翻转二叉树](https://moubing.github.io/study/algorithm/226-%E7%BF%BB%E8%BD%AC%E4%BA%8C%E5%8F%89%E6%A0%91.html) | 每个节点，换左右 |
| 230 | [二叉搜索树中第 K 小的元素](https://moubing.github.io/study/algorithm/230-%E4%BA%8C%E5%8F%89%E6%90%9C%E7%B4%A2%E6%A0%91%E4%B8%AD%E7%AC%ACK%E5%B0%8F%E7%9A%84%E5%85%83%E7%B4%A0.html) | 一路往左压栈 |
| 234 | [回文链表](https://moubing.github.io/study/algorithm/234-%E5%9B%9E%E6%96%87%E9%93%BE%E8%A1%A8.html) | 找中点，反后半 |
| 236 | [二叉树的最近公共祖先](https://moubing.github.io/study/algorithm/236-%E4%BA%8C%E5%8F%89%E6%A0%91%E7%9A%84%E6%9C%80%E8%BF%91%E5%85%AC%E5%85%B1%E7%A5%96%E5%85%88.html) | 左右都有就是我 |
| 238 | [除了自身以外数组的乘积](https://moubing.github.io/study/algorithm/238-%E9%99%A4%E4%BA%86%E8%87%AA%E8%BA%AB%E4%BB%A5%E5%A4%96%E6%95%B0%E7%BB%84%E7%9A%84%E4%B9%98%E7%A7%AF.html) | 左边乘积 × 右边乘积 |
| 239 | [滑动窗口最大值](https://moubing.github.io/study/algorithm/239-%E6%BB%91%E5%8A%A8%E7%AA%97%E5%8F%A3%E6%9C%80%E5%A4%A7%E5%80%BC.html) | 队列递减，队头就是最大值 |
| 240 | [搜索二维矩阵 II](https://moubing.github.io/study/algorithm/240-%E6%90%9C%E7%B4%A2%E4%BA%8C%E7%BB%B4%E7%9F%A9%E9%98%B5II.html) | 右上角出发 |
| 279 | [完全平方数](https://moubing.github.io/study/algorithm/279-%E5%AE%8C%E5%85%A8%E5%B9%B3%E6%96%B9%E6%95%B0.html) | 动态规划：拆掉最后一块 |
| 300 | [最长递增子序列](https://moubing.github.io/study/algorithm/300-%E6%9C%80%E9%95%BF%E9%80%92%E5%A2%9E%E5%AD%90%E5%BA%8F%E5%88%97.html) | 往前找更小的，接最长的那条 |
| 322 | [零钱兑换](https://moubing.github.io/study/algorithm/322-%E9%9B%B6%E9%92%B1%E5%85%91%E6%8D%A2.html) | 看最后一枚，取最少再加一 |
| 347 | [前 K 个高频元素](https://moubing.github.io/study/algorithm/347-%E5%89%8DK%E4%B8%AA%E9%AB%98%E9%A2%91%E5%85%83%E7%B4%A0.html) | 次数当下标，从高桶往下拿 |
| 394 | [字符串解码](https://moubing.github.io/study/algorithm/394-%E5%AD%97%E7%AC%A6%E4%B8%B2%E8%A7%A3%E7%A0%81.html) | 见 [ 先存档，见 ] 乘完接回去 |
| 416 | [分割等和子集](https://moubing.github.io/study/algorithm/416-%E5%88%86%E5%89%B2%E7%AD%89%E5%92%8C%E5%AD%90%E9%9B%86.html) | 凑出一半，从右往左点亮 |
| 437 | [路径总和 III](https://moubing.github.io/study/algorithm/437-%E8%B7%AF%E5%BE%84%E6%80%BB%E5%92%8CIII.html) | 前缀和相减 |
| 438 | [找到字符串中所有字母异位词](https://moubing.github.io/study/algorithm/438-%E6%89%BE%E5%88%B0%E5%AD%97%E7%AC%A6%E4%B8%B2%E4%B8%AD%E6%89%80%E6%9C%89%E5%AD%97%E6%AF%8D%E5%BC%82%E4%BD%8D%E8%AF%8D.html) | 右边进一个，左边出一个 |
| 543 | [二叉树的直径](https://moubing.github.io/study/algorithm/543-%E4%BA%8C%E5%8F%89%E6%A0%91%E7%9A%84%E7%9B%B4%E5%BE%84.html) | 每个节点当拐点 |
| 560 | [和为 K 的子数组](https://moubing.github.io/study/algorithm/560-%E5%92%8C%E4%B8%BAK%E7%9A%84%E5%AD%90%E6%95%B0%E7%BB%84.html) | 前缀和 + 哈希表 |
| 739 | [每日温度](https://moubing.github.io/study/algorithm/739-%E6%AF%8F%E6%97%A5%E6%B8%A9%E5%BA%A6.html) | 单调栈：来一个暖的，送走等它的 |
| 763 | [划分字母区间](https://moubing.github.io/study/algorithm/763-%E5%88%92%E5%88%86%E5%AD%97%E6%AF%8D%E5%8C%BA%E9%97%B4.html) | 先记最后一次，走到边界就切 |
| 994 | [腐烂的橘子](https://moubing.github.io/study/algorithm/994-%E8%85%90%E7%83%82%E7%9A%84%E6%A9%98%E5%AD%90.html) | 烂的一起进队，一层一分钟 |
| 1143 | [最长公共子序列](https://moubing.github.io/study/algorithm/1143-%E6%9C%80%E9%95%BF%E5%85%AC%E5%85%B1%E5%AD%90%E5%BA%8F%E5%88%97.html) | 动态规划：一张表填到底 |
| 笔试 | [订单配送路径规划](https://moubing.github.io/study/algorithm/%E7%AC%94%E8%AF%95-%E8%AE%A2%E5%8D%95%E9%85%8D%E9%80%81%E8%B7%AF%E5%BE%84%E8%A7%84%E5%88%92.html) | 回溯：一站一站往下试 |
| 笔试 | [订单配送路径规划](https://moubing.github.io/study/algorithm/%E7%AC%94%E8%AF%95-%E8%AE%A2%E5%8D%95%E9%85%8D%E9%80%81%E8%B7%AF%E5%BE%84%E8%A7%84%E5%88%92-%E5%8A%A8%E6%80%81%E8%A7%84%E5%88%92.html) | 动态规划：送过谁、停在哪 |

</details>
<details>
<summary><b>前端</b> · 7 题 · JavaScript 与 Vue 原理</summary>

| 题号 | 题目 | 一句话思路 |
| --: | --- | --- |
| F01 | [Promise 原理与手写](https://moubing.github.io/study/frontend/F01-Promise%E5%8E%9F%E7%90%86%E4%B8%8E%E6%89%8B%E5%86%99.html) | 状态只变一次，then 永远返回新的 Promise |
| F02 | [原型链](https://moubing.github.io/study/frontend/F02-%E5%8E%9F%E5%9E%8B%E9%93%BE%E4%B8%8E%E6%89%8B%E5%86%99new%E5%92%8Cinstanceof.html) | 读属性沿原型往上找，函数的 prototype 就是实例的原型 |
| F03 | [Vue 3 响应式原理](https://moubing.github.io/study/frontend/F03-Vue%E5%93%8D%E5%BA%94%E5%BC%8F%E5%8E%9F%E7%90%86%E4%B8%8E%E6%89%8B%E5%86%99reactive.html) | 读的时候记下谁在读，写的时候叫它们重跑 |
| F04 | [Vue 3 生命周期](https://moubing.github.io/study/frontend/F04-Vue%E7%94%9F%E5%91%BD%E5%91%A8%E6%9C%9F%E4%B8%8E%E6%89%8B%E5%86%99%E9%92%A9%E5%AD%90.html) | before 钩子马上调，after 钩子排队等子树 |
| F05 | [Vue 模板语法](https://moubing.github.io/study/frontend/F05-Vue%E6%A8%A1%E6%9D%BF%E8%AF%AD%E6%B3%95%E4%B8%8E%E6%89%8B%E5%86%99v-model.html) | 模板只是写法，编译完都是 JS |
| F06 | [前端路由](https://moubing.github.io/study/frontend/F06-%E5%89%8D%E7%AB%AF%E8%B7%AF%E7%94%B1vue-router%E4%B8%8ENuxt%E6%96%87%E4%BB%B6%E8%B7%AF%E7%94%B1.html) | vue-router 原理与 Nuxt 文件路由 |
| F07 | [虚拟 DOM](https://moubing.github.io/study/frontend/F07-%E8%99%9A%E6%8B%9FDOM%E4%B8%8EVue%E5%92%8CReact%E7%9A%84diff%E6%9C%BA%E5%88%B6.html) | Vue 与 React 的 diff 机制 |

</details>
<details>
<summary><b>Java 原理</b> · 40 题 · 集合、并发、JVM 与 Spring</summary>

| 题号 | 题目 | 一句话思路 |
| --: | --- | --- |
| J01 | [HashMap 结构与 put 流程](https://moubing.github.io/study/java/J01-HashMap%E7%BB%93%E6%9E%84%E4%B8%8Eput%E6%B5%81%E7%A8%8B.html) | 扰动定位，判重覆盖，冲突尾插，过长变树 |
| J02 | [HashMap 扩容](https://moubing.github.io/study/java/J02-HashMap%E6%89%A9%E5%AE%B9.html) | 容量是 2 的幂，超了就翻倍，看一位决定去留 |
| J03 | [ConcurrentHashMap 分段锁](https://moubing.github.io/study/java/J03-ConcurrentHashMap%E5%88%86%E6%AE%B5%E9%94%81JDK7.html) | 写按段加锁，读不加锁，size 先乐观再悲观 |
| J04 | [ConcurrentHashMap 的 put 与计数（JDK 8）](https://moubing.github.io/study/java/J04-ConcurrentHashMap%E7%9A%84put%E4%B8%8E%E8%AE%A1%E6%95%B0JDK8.html) | 空桶 CAS，非空锁头，计数分散，读不加锁 |
| J06 | [ArrayList 扩容与 fail-fast](https://moubing.github.io/study/java/J06-ArrayList%E6%89%A9%E5%AE%B9%E4%B8%8Efail-fast.html) | 满了 1.5 倍搬家，对不上账就快速失败 |
| J09 | [线程的六种状态](https://moubing.github.io/study/java/J09-%E7%BA%BF%E7%A8%8B%E7%9A%84%E5%85%AD%E7%A7%8D%E7%8A%B6%E6%80%81.html) | start 才开线程，等锁 BLOCKED，等人 WAITING |
| J10 | [wait-notify与生产者消费者](https://moubing.github.io/study/java/J10-wait-notify%E4%B8%8E%E7%94%9F%E4%BA%A7%E8%80%85%E6%B6%88%E8%B4%B9%E8%80%85.html) | 持锁才能 wait，条件写进 while |
| J11 | [JMM内存模型](https://moubing.github.io/study/java/J11-JMM%E5%86%85%E5%AD%98%E6%A8%A1%E5%9E%8B.html) | 每个线程看的是自己的副本 |
| J12 | [volatile与DCL单例](https://moubing.github.io/study/java/J12-volatile%E4%B8%8EDCL%E5%8D%95%E4%BE%8B.html) | 管可见、管顺序，不管原子 |
| J14 | [synchronized与Monitor](https://moubing.github.io/study/java/J14-synchronized%E4%B8%8EMonitor.html) | 锁挂在对象上，Monitor 来记账 |
| J15 | [synchronized锁升级](https://moubing.github.io/study/java/J15-synchronized%E9%94%81%E5%8D%87%E7%BA%A7.html) | 一个线程偏向，错开轻量，同时抢重量 |
| J16 | [CAS与ABA](https://moubing.github.io/study/java/J16-CAS%E4%B8%8EABA.html) | 比较并交换，失败就重来 |
| J18 | [AQS核心原理](https://moubing.github.io/study/java/J18-AQS%E6%A0%B8%E5%BF%83%E5%8E%9F%E7%90%86.html) | 一个 state 记资源，一条队列管排队 |
| J19 | [ReentrantLock公平与非公平](https://moubing.github.io/study/java/J19-ReentrantLock%E5%85%AC%E5%B9%B3%E4%B8%8E%E9%9D%9E%E5%85%AC%E5%B9%B3.html) | 非公平先抢再排队，公平先看有没有人排 |
| J24 | [线程池七参数与执行流程](https://moubing.github.io/study/java/J24-%E7%BA%BF%E7%A8%8B%E6%B1%A0%E4%B8%83%E5%8F%82%E6%95%B0%E4%B8%8E%E6%89%A7%E8%A1%8C%E6%B5%81%E7%A8%8B.html) | 先核心，再排队，再加线程，最后拒绝 |
| J27 | [ThreadLocal与内存泄漏](https://moubing.github.io/study/java/J27-ThreadLocal%E4%B8%8E%E5%86%85%E5%AD%98%E6%B3%84%E6%BC%8F.html) | 值挂在线程上，key 弱 value 强，用完 remove |
| J31 | [JVM 运行时数据区](https://moubing.github.io/study/java/J31-JVM%E8%BF%90%E8%A1%8C%E6%97%B6%E6%95%B0%E6%8D%AE%E5%8C%BA.html) | 计数器记位置，栈帧管调用，堆里放对象，元空间放类 |
| J32 | [对象创建与内存布局](https://moubing.github.io/study/java/J32-%E5%AF%B9%E8%B1%A1%E5%88%9B%E5%BB%BA%E4%B8%8E%E5%86%85%E5%AD%98%E5%B8%83%E5%B1%80.html) | 查类、分配、清零、写头、构造；头、数据、补齐到 8 |
| J33 | [垃圾判定与四种引用](https://moubing.github.io/study/java/J33-%E5%9E%83%E5%9C%BE%E5%88%A4%E5%AE%9A%E4%B8%8E%E5%9B%9B%E7%A7%8D%E5%BC%95%E7%94%A8.html) | 从根走得到就活；强不收，软看内存，弱见 GC，虚只报信 |
| J34 | [垃圾回收算法](https://moubing.github.io/study/java/J34-%E5%9E%83%E5%9C%BE%E5%9B%9E%E6%94%B6%E7%AE%97%E6%B3%95.html) | 清除、复制、整理：活对象搬不搬，往哪搬 |
| J35 | [分代与对象晋升](https://moubing.github.io/study/java/J35-%E5%88%86%E4%BB%A3%E4%B8%8E%E5%AF%B9%E8%B1%A1%E6%99%8B%E5%8D%87.html) | Eden 出生，Survivor 熬年龄；熬够了、挤不下、太大了，就进老年代 |
| J38 | [G1收集器](https://moubing.github.io/study/java/J38-G1%E6%94%B6%E9%9B%86%E5%99%A8.html) | 切成 Region，记下谁指向我，挑最划算的先收 |
| J40 | [类加载过程](https://moubing.github.io/study/java/J40-%E7%B1%BB%E5%8A%A0%E8%BD%BD%E8%BF%87%E7%A8%8B.html) | 加载、验证、准备、解析、初始化；准备给零值，初始化跑 clinit |
| J41 | [双亲委派与打破](https://moubing.github.io/study/java/J41-%E5%8F%8C%E4%BA%B2%E5%A7%94%E6%B4%BE%E4%B8%8E%E6%89%93%E7%A0%B4.html) | 先问父亲，找不到才自己来 |
| J44 | [String 不可变与常量池](https://moubing.github.io/study/java/J44-String%E4%B8%8D%E5%8F%AF%E5%8F%98%E4%B8%8E%E5%B8%B8%E9%87%8F%E6%B1%A0.html) | 不给你改的机会，同样的内容只留一份 |
| J46 | [equals 与 hashCode 及包装类缓存](https://moubing.github.io/study/java/J46-equals%E4%B8%8EhashCode%E5%8F%8A%E5%8C%85%E8%A3%85%E7%B1%BB%E7%BC%93%E5%AD%98.html) | hashCode 找桶，equals 认人 |
| J48 | [JDK 动态代理](https://moubing.github.io/study/java/J48-JDK%E5%8A%A8%E6%80%81%E4%BB%A3%E7%90%86.html) | 运行时写一个类，每个方法都转给 handler |
| J54 | [Bean 生命周期](https://moubing.github.io/study/java/J54-Bean%E7%94%9F%E5%91%BD%E5%91%A8%E6%9C%9F.html) | 实例化、填属性、初始化，后置处理器前后各插一手 |
| J55 | [三级缓存与循环依赖](https://moubing.github.io/study/java/J55-%E4%B8%89%E7%BA%A7%E7%BC%93%E5%AD%98%E4%B8%8E%E5%BE%AA%E7%8E%AF%E4%BE%9D%E8%B5%96.html) | 先交出半成品，再补全 |
| J57 | [AOP 原理与通知链](https://moubing.github.io/study/java/J57-AOP%E5%8E%9F%E7%90%86%E4%B8%8E%E9%80%9A%E7%9F%A5%E9%93%BE.html) | BPP after 换成代理，调用沿着拦截器链一层层 proceed |
| J58 | [Spring 事务原理](https://moubing.github.io/study/java/J58-Spring%E4%BA%8B%E5%8A%A1%E5%8E%9F%E7%90%86.html) | 代理套模板，ThreadLocal 传连接 |
| J59 | [事务传播行为](https://moubing.github.io/study/java/J59-%E4%BA%8B%E5%8A%A1%E4%BC%A0%E6%92%AD%E8%A1%8C%E4%B8%BA.html) | 加入、挂起、保存点 |
| J60 | [事务失效场景](https://moubing.github.io/study/java/J60-%E4%BA%8B%E5%8A%A1%E5%A4%B1%E6%95%88%E5%9C%BA%E6%99%AF.html) | 五道关断了一道，事务就失效 |
| J61 | [SpringMVC 请求流程](https://moubing.github.io/study/java/J61-SpringMVC%E8%AF%B7%E6%B1%82%E6%B5%81%E7%A8%8B.html) | 一个线程走到底，doDispatch 分四步 |
| J62 | [SpringBoot 自动配置](https://moubing.github.io/study/java/J62-SpringBoot%E8%87%AA%E5%8A%A8%E9%85%8D%E7%BD%AE.html) | 按清单拿候选，按条件做决定 |
| J64 | [B+树索引](https://moubing.github.io/study/java/J64-B%2B%E6%A0%91%E7%B4%A2%E5%BC%95.html) | 一页一个节点，又矮又胖 |
| J65 | [聚簇索引、回表与覆盖索引](https://moubing.github.io/study/java/J65-%E8%81%9A%E7%B0%87%E7%B4%A2%E5%BC%95%E5%9B%9E%E8%A1%A8%E4%B8%8E%E8%A6%86%E7%9B%96%E7%B4%A2%E5%BC%95.html) | 二级索引找主键，聚簇索引找整行 |
| J66 | [联合索引与索引失效](https://moubing.github.io/study/java/J66-%E8%81%94%E5%90%88%E7%B4%A2%E5%BC%95%E4%B8%8E%E7%B4%A2%E5%BC%95%E5%A4%B1%E6%95%88.html) | 从最左列开始，连续等值才能一路用下去 |
| J67 | [事务隔离与MVCC](https://moubing.github.io/study/java/J67-%E4%BA%8B%E5%8A%A1%E9%9A%94%E7%A6%BB%E4%B8%8EMVCC.html) | 每行一条版本链，每次读拿一张 ReadView |
| J74 | [缓存穿透击穿雪崩](https://moubing.github.io/study/java/J74-%E7%BC%93%E5%AD%98%E7%A9%BF%E9%80%8F%E5%87%BB%E7%A9%BF%E9%9B%AA%E5%B4%A9.html) | 挡在门外，只放一个，错开时间 |

</details>
<details>
<summary><b>Java 八股</b> · 6 题 · 数据库与 Java 基础</summary>

| 题号 | 题目 | 一句话思路 |
| --: | --- | --- |
| B01 | [PostgreSQL 与 MySQL 的事务隔离级别](https://moubing.github.io/study/java-bagu/B01-%E4%BA%8B%E5%8A%A1%E9%9A%94%E7%A6%BB%E7%BA%A7%E5%88%AB%EF%BC%9APostgreSQL%E4%B8%8EMySQL.html) | 同名不同命 |
| B02 | [一条 SQL 在 MySQL 里是怎么执行的](https://moubing.github.io/study/java-bagu/B02-%E4%B8%80%E6%9D%A1SQL%E5%9C%A8MySQL%E9%87%8C%E6%98%AF%E6%80%8E%E4%B9%88%E6%89%A7%E8%A1%8C%E7%9A%84.html) |  |
| B03 | [SQL 常用语句：查询、JOIN、UNION、排序分页、增删改](https://moubing.github.io/study/java-bagu/B03-SQL%E5%B8%B8%E7%94%A8%E8%AF%AD%E5%8F%A5%EF%BC%9A%E6%9F%A5%E8%AF%A2%E3%80%81JOIN%E3%80%81UNION%E3%80%81%E6%8E%92%E5%BA%8F%E5%88%86%E9%A1%B5%E3%80%81%E5%A2%9E%E5%88%A0%E6%94%B9.html) |  |
| B04 | [Java 8 的 Stream、Lambda 与函数式接口](https://moubing.github.io/study/java-bagu/B04-Stream%E3%80%81Lambda%E4%B8%8E%E5%87%BD%E6%95%B0%E5%BC%8F%E6%8E%A5%E5%8F%A3.html) |  |
| B05 | [索引：聚簇索引、回表、覆盖索引（MySQL vs PostgreSQL）](https://moubing.github.io/study/java-bagu/B05-%E7%B4%A2%E5%BC%95%EF%BC%9A%E8%81%9A%E7%B0%87%E7%B4%A2%E5%BC%95%E3%80%81%E5%9B%9E%E8%A1%A8%E3%80%81%E8%A6%86%E7%9B%96%E7%B4%A2%E5%BC%95%EF%BC%88MySQL%E4%B8%8EPostgreSQL%E5%AF%B9%E6%AF%94%EF%BC%89.html) |  |
| B06 | [MyBatis 与 MyBatis-Plus 怎么用](https://moubing.github.io/study/java-bagu/B06-MyBatis%E4%B8%8EMyBatis-Plus%E6%80%8E%E4%B9%88%E7%94%A8.html) |  |

</details>
<!-- catalog:end -->

## 仓库结构

```
algorithm/     算法：LeetCode Hot 100 和笔试题
frontend/      前端：JavaScript 与 Vue 原理
java/          Java 原理：集合、并发、JVM、Spring（java/README.md 是这个系列的制作约定）
java-bagu/     Java 八股：数据库与 Java 基础
index.html     首页，由脚本生成，不要手改
assets/        首页的样式、脚本和字体子集
scripts/       首页生成脚本 build-index.mjs 和模板 index.template.html
```

## 加了新题之后

把新页面放进对应的分类目录，然后重新生成首页：

```bash
cd scripts
npm i                  # 只需第一次
node build-index.mjs
```

这一步会重新生成 `index.html`、首页用到的字体子集，以及本文件里「题目目录」那一段。字体子集需要本机装有 [Maple Mono NF CN](https://github.com/subframe7536/maple-font)。

首页信息都从页面里读，新页面按下面的约定写就能被正确识别：

| 从哪里读 | 例子 | 用在首页哪里 |
| --- | --- | --- |
| 文件名 `<题号>-<题名>.html` | `042-接雨水.html` | 排序（纯数字题号按数值排） |
| `<title>` 写成 `题号. 题名 · 一句话思路` | `42. 接雨水 · 水位由短板决定` | 卡片的题号、题名和副标题 |
| 片头 `<div id="start">` 里第一个 `<p>`，用 `·` 分隔 | `只看一列 · 双指针 · JavaScript · 中文配音` | 卡片上的关键词、算法的解法标签 |

`JavaScript`、`中文配音` 这类每集都有的说明不会当成关键词显示。

## 发布

- 主仓库在 Gitea：`git push`（远程名 `origin`）。
- GitHub 上的 [moubing/study](https://github.com/moubing/study) 是公开镜像，只用来托管 GitHub Pages。执行一次 `git push github` 会同时更新 `main` 和 `gh-pages` 两个分支，Pages 从 `gh-pages` 发布，大约一分钟后生效。

## 字体

首页使用 [Maple Mono](https://github.com/subframe7536/maple-font)，遵循 SIL Open Font License 1.1。仓库里只放了按页面用字裁剪过的子集。
