# Java 面试 · 原理图解 —— 系列规划与多会话协作约定

> 给每个会话的开场白：**先完整读完这份文件，再认领章节**。本文件只由"主会话"（用户指定）修改，制作会话**只读**。

观众：前端开发，面试全栈岗位。能看懂 Java 后端代码，基础语法不用讲。
要求：讲得精细，讲到源码和运行过程；不压缩内容，但每集只讲自己那一块（边界见下方章节表）。

---

## 1. 目录与文件归属（最重要）

| 位置 | 用途 | 谁能写 |
| --- | --- | --- |
| `D:/video/study/java/README.md` | 本文件 | 只有主会话 |
| `D:/video/study/java/Jxx-标题.html` | 成片 | 只有认领 Jxx 的会话，并且只在 QA 通过后写一次 |
| `D:/video/_build/java/Jxx/` | Jxx 的工作目录：脚本、配音、模板、截图、草稿 | 只有认领 Jxx 的会话 |
| `D:/video/_build/build.mjs` `tts.mjs` `qa.cjs` `node_modules/` | 共用工具 | **谁都不许改**，也不许 `npm install` |
| `D:/video/_build/042/` 等算法集目录、`D:/video/study/opus/` | 参考模板 | **只读** |

需要改工具时：把脚本**复制到自己的工作目录**再改，别动共用的那份。

## 2. 认领流程（以 J05 为例）

```bash
# ① 原子认领：mkdir 不带 -p，目录已存在就会失败 → 说明别人占了，立刻停下，告诉用户，不要碰这个目录
mkdir "D:/video/_build/java/J05" || { echo "J05 已被认领"; exit 1; }
# ② 登记归属
echo "认领：$(date '+%F %T') · <一句话说明本会话>" > "D:/video/_build/java/J05/OWNER.txt"
echo "进行中" > "D:/video/_build/java/J05/STATUS"
```

- 每个会话**同一时间只做一集**。做完了，再按上面的流程认领下一集。
- 用户指定了编号就做那一集；用户说"随便挑"，就按优先级（P0 → P1 → P2）从小号往大号找**还没有工作目录**的那集。
- 成片交付后：`echo "完成 $(date '+%F %T') · 时长 m:ss" > STATUS`
- 半路放弃的话，把 STATUS 写成 `放弃：原因`，**不要删目录**，由用户决定怎么处理。
- **不要维护共享的进度表**，避免多个会话同时编辑同一个文件。查看进度用这条命令：

```bash
for d in D:/video/_build/java/J*/; do printf "%s  %s\n" "$(basename $d)" "$(cat $d/STATUS 2>/dev/null)"; done
```

## 3. 制作流程（沿用算法系列的工具链）

工作目录里的文件结构和 `_build/146/` 一样：`script.mjs`（旁白）→ `vo/`（配音）→ `template.html`（画面，留 `/*@VO*/[]` 占位）→ 成片。

```bash
cd D:/video/_build
node tts.mjs java/J05                                     # 生成配音，已生成过的句子会跳过
node build.mjs java/J05 java/J05/out.html                 # 先输出到工作目录
QA_OUT=D:/video/_build/java/J05/qa node qa.cjs java/J05/out.html "S.c2+1" ...   # ⚠ 必须设置 QA_OUT
cp java/J05/out.html "D:/video/study/java/J05-xxx.html"   # QA 通过后才拷到成片目录，文件名必须和下表完全一致
```

- **`qa.cjs` 不设置 `QA_OUT` 会清空共用的 `_build/qa/`**，会把别的会话的截图删掉。
- 模板可以像 `146/assemble.cjs` 那样从 `_build/042/template.html` 按行号借公共部分（数学、画笔、字幕、合成器、播放器），只读引用，不改原文件。
- 配音统一用 `VOICE = 'zh-CN-XiaoxiaoNeural'`。Edge TTS 被多个会话同时调用可能限流：等一会儿重新运行即可，已生成的句子会自动跳过。
- 遵循 `video-animation-craft` skill 的创作要求：每个镜头都有一个能看懂的变化，动画由时间轴上的状态计算得出。

## 4. 统一风格

- **视觉**：和 opus 算法系列一致，纸色背景、墨色线条、单文件 Canvas 画面，配乐由页面合成，配音内嵌。
- **开始页**：kicker 写 `Java 面试 · 原理图解`；标题写 `J05. xxx<br>一句话核心`；副标题写 `关键词 · 关键词 · Java · 中文配音 · <span id="dur"></span>`。
- **开场标签**：把 042 模板里的 `LeetCode Hot 100` / `JavaScript` / 难度标签换成 `Java 面试` / 模块名（如 `并发`）/ 版本（如 `JDK 8`）。
- **建议的章节结构**（可以按内容调整）：
  开场（一个面试问题或一个现象）→ 结构（它长什么样）→ 过程（动画走一遍）→ 细节与坑 → 面试怎么讲（三句话 + 两三个常见追问）→ 结尾一句话。
- **时长**：由内容决定，不要为了凑时间注水。一般 4~10 分钟，大题可以更长。不要自己把一集拆成多集；确实讲不完就告诉用户。

## 5. 内容准确性

- **版本基线是 JDK 8**（面试问得最多）；和 JDK 17/21 有差异的地方在画面上标出来，比如 `JDK 17+`。Spring 以 Spring Boot 2.x / Spring 5 为基线，3.x 的差异另外标注。MySQL 以 8.0 InnoDB 为准，Redis 以 6.x/7.x 为准。消息队列以 Kafka 3.x 为主线（ZooKeeper 和 KRaft 两种模式的差异要标注），RocketMQ 以 4.x 为准（5.x 的差异另外标注），RabbitMQ 以 3.x 为准。IO 模型以 Linux 为准，Netty 以 4.x 为准，网络以 HTTP/1.1、HTTP/2、TLS 1.2/1.3 为准（版本差异要标注），MyBatis 以 3.5 为准。
- 阈值、默认值、源码片段**必须对照源码或官方文档核实**（例如 TREEIFY_THRESHOLD=8、MIN_TREEIFY_CAPACITY=64、默认加载因子 0.75）。展示的源码如果删减过，画面上标注"简化"。
- 拿不准的说法不要写进旁白。不同版本说法不一样时，讲清楚分别是哪个版本。
- 可以用前端知识做类比（Promise、事件循环、Map 的插入顺序、闭包），但类比的地方要标明"类比"，并指出不一样的地方。
- **只讲本集的边界**。碰到别集的内容，用一句话带过，并说"详见 Jxx"（旁白里读作"第 xx 集"）。不要重复讲别集的核心内容。
- 旁白的 `say` 字段负责处理读音：`O(1)` 读作"O 1"，`-1` 读作"负 1"，`CAS`、`AQS`、`JVM` 直接按字母读，`<<` 读作"左移"。

---

## 6. 章节表（编号与文件名固定，不要改名，也不要重新编号）

优先级：**P0** 面试几乎必问，**P1** 经常问，**P2** 加分项。文件名 = `编号-标题.html`。

### 一、集合

| 编号 | 标题（= 文件名） | 优先级 | 讲什么 | 不讲（交给谁） |
| --- | --- | --- | --- | --- |
| J01 | HashMap结构与put流程 | P0 | 数组 + 链表 + 红黑树；hash() 扰动；`(n-1)&hash` 算下标；put 全流程；链表尾插；树化条件（8 和 64）、退化阈值 6；为什么 key 要重写 hashCode/equals（点到为止） | 扩容 → J02；equals/hashCode 契约细节 → J46 |
| J02 | HashMap扩容 | P0 | 容量为什么是 2 的幂；tableSizeFor；加载因子 0.75；resize 的高低位拆分（不重新算 hash）；JDK 7 头插法在并发扩容时形成环；为什么 HashMap 线程不安全 | 并发安全的替代 → J03/J04 |
| J03 | ConcurrentHashMap分段锁JDK7 | P1 | Segment 继承 ReentrantLock；两次 hash 定位；put/get 过程；size 先不加锁统计、不一致再全部加锁 | JDK 8 实现 → J04 |
| J04 | ConcurrentHashMap的put与计数JDK8 | P0 | 去掉 Segment；空桶用 CAS 放入，非空桶 synchronized 锁头节点；initTable 和 sizeCtl；baseCount + CounterCell 计数；get 为什么不加锁；为什么不允许 null 键值 | 扩容 → J05；CAS 原理 → J16；LongAdder → J17 |
| J05 | ConcurrentHashMap多线程协助扩容 | P1 | transfer 按区间分配迁移任务（transferIndex、stride）；ForwardingNode；helpTransfer；迁移时读写分别怎么处理 | — |
| J06 | ArrayList扩容与fail-fast | P0 | 底层数组；默认容量与懒初始化；扩容 1.5 倍 + Arrays.copyOf；modCount 与 fail-fast；为什么 foreach 里删除会抛异常、正确的删除方式；ArrayList vs LinkedList（含 LinkedList 实际并不快的原因） | 线程安全的 List → J07 末尾简要带过 CopyOnWriteArrayList |
| J07 | LinkedHashMap与LRU | P1 | 继承 HashMap + 双向链表；accessOrder；afterNodeAccess/afterNodeInsertion；removeEldestEntry 实现 LRU（和算法系列 146 对照）；CopyOnWriteArrayList 写时复制 | — |
| J08 | PriorityQueue与TreeMap | P2 | 二叉堆的上浮和下沉（数组表示）；TopK；TreeMap 基于红黑树、有序的 key、floorKey/ceilingKey 的使用场景 | — |

### 二、并发

| 编号 | 标题 | 优先级 | 讲什么 | 不讲 |
| --- | --- | --- | --- | --- |
| J09 | 线程的六种状态 | P0 | NEW / RUNNABLE / BLOCKED / WAITING / TIMED_WAITING / TERMINATED 之间的转换图；start 和 run 的区别；创建线程的几种方式（本质只有一种） | wait/notify 细节 → J10 |
| J10 | wait-notify与生产者消费者 | P1 | wait/notify 必须持有锁；等待集与入口集；为什么用 while 而不是 if（虚假唤醒）；sleep / wait / join / yield 对比；interrupt 机制 | Monitor 内部结构 → J14；Condition → J20 |
| J11 | JMM内存模型 | P0 | 主内存与工作内存（抽象模型，不等于硬件）；可见性、原子性、有序性三大问题，各用一个反例演示；CPU 缓存与 MESI（类比带过） | volatile → J12；happens-before → J13 |
| J12 | volatile与DCL单例 | P0 | 可见性（写后刷新、读前失效）；禁止重排（内存屏障的四种类型）；不保证原子性（i++ 反例）；DCL 为什么要加 volatile（new 对象的三步被重排） | — |
| J13 | happens-before规则 | P1 | 八条规则逐条讲；传递性组合推理；as-if-serial | — |
| J14 | synchronized与Monitor | P0 | 字节码 monitorenter/monitorexit（含异常表）；ACC_SYNCHRONIZED；ObjectMonitor 的 _owner / _EntryList / _cxq / _WaitSet / _recursions；可重入；锁的是对象，不是代码 | 锁升级 → J15 |
| J15 | synchronized锁升级 | P0 | Mark Word 各状态的位布局；偏向锁 → 轻量级锁（Lock Record、CAS、自旋）→ 重量级锁；锁消除和锁粗化；偏向锁在 JDK 15 被默认禁用、JDK 18 移除 | — |
| J16 | CAS与ABA | P0 | CAS 语义；Unsafe 与 cmpxchg；自旋重试；ABA 问题与 AtomicStampedReference；只能保证单个变量；自旋开销 | — |
| J17 | LongAdder分段累加 | P1 | 高并发下 AtomicLong 的瓶颈；base + Cell[]；按线程 probe 分散到不同 Cell；Cell 扩容；伪共享与 @Contended；sum 不是精确快照 | — |
| J18 | AQS核心原理 | P0 | state + CLH 变体双向队列；acquire 流程（tryAcquire → addWaiter → acquireQueued → park）；release 唤醒后继节点；waitStatus 各值的含义；独占模式与共享模式 | 具体实现类 → J19~J23 |
| J19 | ReentrantLock公平与非公平 | P0 | Sync/FairSync/NonfairSync；非公平锁的两次插队机会；hasQueuedPredecessors；重入计数；和 synchronized 的全面对比（可中断、超时、多个条件） | Condition → J20 |
| J20 | Condition条件队列 | P1 | 条件队列（单向）与同步队列；await 的完整流程（释放锁 → 入条件队列 → park → 转回同步队列 → 重新抢锁）；signal 只做节点转移；用两个 Condition 实现阻塞队列 | — |
| J21 | ReentrantReadWriteLock | P2 | state 高 16 位存读锁、低 16 位存写锁；读锁共享、写锁独占；锁降级可以、锁升级不行；写线程饥饿；StampedLock 简单带过 | — |
| J22 | CountDownLatch与Semaphore | P1 | AQS 共享模式；countDown 减到 0 时唤醒传播；Semaphore 的许可与限流；各自的典型使用场景 | — |
| J23 | CyclicBarrier | P2 | 基于 ReentrantLock + Condition；代（generation）与重置；barrierAction；和 CountDownLatch 对比 | — |
| J24 | 线程池七参数与执行流程 | P0 | 七个参数；execute 流程：核心线程 → 队列 → 非核心线程 → 拒绝策略；四种拒绝策略；Executors 几个工厂方法的坑（无界队列 / 无上限线程数） | 内部实现 → J25；队列 → J26 |
| J25 | 线程池内部实现 | P1 | ctl 高 3 位存状态、低 29 位存线程数；五种状态；Worker 继承 AQS；runWorker 循环与 getTask 超时回收；shutdown vs shutdownNow；线程数怎么设置（CPU 密集型 / IO 密集型）；submit 时异常被吞掉 | — |
| J26 | 阻塞队列 | P1 | ArrayBlockingQueue（一把锁 + 两个 Condition）；LinkedBlockingQueue（两把锁）；SynchronousQueue（直接交给对方）；DelayQueue / PriorityBlockingQueue 简单带过 | — |
| J27 | ThreadLocal与内存泄漏 | P0 | Thread → ThreadLocalMap → Entry（key 是弱引用）；线性探测；为什么会泄漏、为什么还要 remove；线程池场景下数据串号；InheritableThreadLocal 和 TTL | 弱引用定义 → J33 |
| J28 | CompletableFuture | P1 | 和 Promise 类比（thenApply ≈ then，allOf ≈ Promise.all）及两者的差异（线程、默认使用 ForkJoinPool.commonPool）；回调链怎么挂上去、在哪个线程执行；异常处理；Future 的局限 | — |
| J29 | 死锁与排查 | P1 | 死锁的四个必要条件；动画演示两线程交叉加锁；用 jstack 定位；预防方法（按固定顺序加锁、tryLock 超时）；活锁和饥饿 | — |
| J30 | 虚拟线程JDK21 | P2 | 平台线程与虚拟线程；载体线程、挂载与卸载；遇到阻塞时让出载体线程；pinning（被 synchronized 钉住，JDK 24 已改善）；适用场景 | — |

### 三、JVM

| 编号 | 标题 | 优先级 | 讲什么 | 不讲 |
| --- | --- | --- | --- | --- |
| J31 | JVM运行时数据区 | P0 | 程序计数器、虚拟机栈（栈帧：局部变量表、操作数栈、动态链接、返回地址）、本地方法栈、堆、方法区（永久代 → 元空间）、直接内存；哪些线程私有；一段代码运行时各区域的变化 | — |
| J32 | 对象创建与内存布局 | P1 | new 的五步：类检查、分配内存（指针碰撞 / 空闲列表、TLAB）、零值、设置对象头、执行 init；对象头 + 实例数据 + 填充；压缩指针；对象访问方式（句柄 / 直接指针） | Mark Word 细节 → J15 |
| J33 | 垃圾判定与四种引用 | P0 | 引用计数的循环引用问题；可达性分析与 GC Roots 有哪些；强 / 软 / 弱 / 虚引用及各自用途；finalize 的"自救" | — |
| J34 | 垃圾回收算法 | P0 | 标记-清除、标记-复制、标记-整理，各自的过程动画与优缺点；分代收集的理论依据 | — |
| J35 | 分代与对象晋升 | P0 | Eden / S0 / S1 的 8:1:1；Minor GC 过程；年龄阈值 15；动态年龄判定；大对象直接进老年代；空间分配担保；Full GC 的触发条件 | — |
| J36 | 三色标记与并发漏标 | P1 | 白 / 灰 / 黑三色；并发标记时漏标的两个条件；增量更新（CMS）与 SATB（G1）；写屏障 | — |
| J37 | CMS收集器 | P1 | 四个阶段（初始标记、并发标记、重新标记、并发清除）；哪些阶段 STW；浮动垃圾；内存碎片；Concurrent Mode Failure；JDK 14 中被移除 | — |
| J38 | G1收集器 | P0 | Region 与 Humongous；RSet 与卡表；Young GC / Mixed GC；停顿预测模型；回收价值排序 | — |
| J39 | ZGC与收集器选型 | P2 | 染色指针与读屏障（概念层面）；亚毫秒停顿；各版本的默认收集器；收集器怎么选 | — |
| J40 | 类加载过程 | P0 | 加载、验证、准备、解析、初始化；准备阶段赋零值 vs 初始化阶段执行 clinit；会触发初始化的六种情况；静态代码块的执行顺序题 | 双亲委派 → J41 |
| J41 | 双亲委派与打破 | P0 | 三层类加载器；loadClass 源码流程；为什么要双亲委派；打破的场景（SPI / 线程上下文类加载器、Tomcat、热部署）；JDK 9 模块化之后的变化 | — |
| J42 | JIT与逃逸分析 | P2 | 解释执行与编译执行；热点代码检测；C1/C2 和分层编译；逃逸分析、标量替换、栈上分配（HotSpot 实际是标量替换）、同步消除 | — |
| J43 | OOM与线上排查 | P1 | 各种 OOM 类型（堆、元空间、栈溢出、直接内存、GC overhead）；CPU 飙高的排查链路（top → 线程 → jstack）；内存泄漏（jmap / MAT）；Arthas 常用命令 | — |

### 四、语言特性

| 编号 | 标题 | 优先级 | 讲什么 | 不讲 |
| --- | --- | --- | --- | --- |
| J44 | String不可变与常量池 | P0 | final char[]（JDK 9 起是 byte[] + coder）；为什么设计成不可变；字符串常量池在堆中的位置变化；`new String("a")` 创建几个对象；intern；编译期常量折叠 | 拼接 → J45 |
| J45 | 字符串拼接与StringBuilder | P1 | `+` 编译成 StringBuilder（JDK 9+ 改为 invokedynamic）；循环里拼接的坑；StringBuilder 扩容；StringBuffer 的同步 | — |
| J46 | equals与hashCode及包装类缓存 | P0 | `==` 与 equals；equals 与 hashCode 的契约（结合 HashMap 演示违反契约的后果）；Integer 缓存 -128~127；自动拆装箱与 NPE；`Integer == int` 比较 | — |
| J47 | 反射原理 | P1 | Class 对象；获取 Method / Field 并 invoke；setAccessible；反射为什么慢（inflation 机制）；框架里怎么用反射 | — |
| J48 | JDK动态代理 | P0 | Proxy.newProxyInstance；动画展示生成的代理类（继承 Proxy、实现接口、方法转发给 InvocationHandler）；为什么必须基于接口 | CGLIB → J49 |
| J49 | CGLIB代理 | P1 | 生成子类 + MethodInterceptor；FastClass；final 方法和 final 类代理不了；和 JDK 代理对比；Spring 怎么选择（Boot 2.x 默认 CGLIB） | AOP → J57 |
| J50 | 泛型与类型擦除 | P1 | 擦除到上界；桥接方法；为什么不能 `new T()`、不能用基本类型；PECS（? extends / ? super）；和 TypeScript 泛型对比 | — |
| J51 | Stream流水线原理 | P1 | 中间操作 vs 终止操作；惰性求值；Sink 链；元素是逐个穿过整条流水线的（不是先 map 全部再 filter）；短路；并行流与 ForkJoin 的坑 | — |
| J52 | 异常体系与try-finally | P2 | Throwable 体系；checked vs unchecked；finally 里 return 覆盖返回值；try-with-resources 与 suppressed 异常 | — |

### 五、Spring

| 编号 | 标题 | 优先级 | 讲什么 | 不讲 |
| --- | --- | --- | --- | --- |
| J53 | IoC容器与refresh流程 | P1 | BeanDefinition；BeanFactory vs ApplicationContext；refresh 十二步（重点讲 BeanFactoryPostProcessor、BeanPostProcessor 注册、单例预实例化） | Bean 生命周期 → J54 |
| J54 | Bean生命周期 | P0 | 实例化 → 属性填充 → Aware → BPP before → 初始化（@PostConstruct / afterPropertiesSet / init-method）→ BPP after（生成 AOP 代理的位置）→ 使用 → 销毁；作用域 | — |
| J55 | 三级缓存与循环依赖 | P0 | 三个 Map 分别存什么；A ↔ B 循环依赖的完整动画；为什么需要第三级（提前生成 AOP 代理）；构造器注入解决不了；Boot 2.6 起默认禁止循环依赖 | — |
| J56 | IoC注入方式与常用注解 | P2 | @Autowired（按类型）vs @Resource（按名称）；构造器注入为什么更推荐；@Primary / @Qualifier；@Configuration 的 Full 模式（CGLIB 增强） | — |
| J57 | AOP原理与通知链 | P0 | 切面、切点、通知；AnnotationAwareAspectJAutoProxyCreator 在 BPP after 阶段生成代理；拦截器链按责任链执行（动画演示 Around、Before、After 的嵌套顺序）；同类内部调用为什么不走代理 | — |
| J58 | Spring事务原理 | P0 | @Transactional → TransactionInterceptor；事务管理器；连接通过 ThreadLocal 绑定到线程（TransactionSynchronizationManager）；提交和回滚的时机；默认只对 RuntimeException 回滚 | 传播 → J59；失效 → J60 |
| J59 | 事务传播行为 | P0 | 七种传播行为，重点讲 REQUIRED / REQUIRES_NEW / NESTED（挂起与恢复的动画，savepoint）；UnexpectedRollbackException | — |
| J60 | 事务失效场景 | P0 | 自己调用自己的方法、非 public 方法、异常被吞掉、checked 异常、多线程、类没有被 Spring 管理、数据库引擎不支持；每种情况对照原理说明为什么失效 | — |
| J61 | SpringMVC请求流程 | P0 | 从前端 fetch 出发：Tomcat → Filter → DispatcherServlet → HandlerMapping → HandlerAdapter → 参数解析 → Controller → 返回值处理（@ResponseBody + 消息转换器）→ 异常处理；Filter vs Interceptor | — |
| J62 | SpringBoot自动配置 | P0 | @SpringBootApplication 的三个注解；@EnableAutoConfiguration 加载 spring.factories / AutoConfiguration.imports（Boot 2.7+）；@Conditional 系列注解；starter 的原理；手写一个 starter | — |
| J63 | SpringBoot启动流程 | P2 | SpringApplication.run 的主线：环境准备、创建上下文、refresh、内嵌 Tomcat 启动、Runner | — |

### 六、MySQL

| 编号 | 标题 | 优先级 | 讲什么 | 不讲 |
| --- | --- | --- | --- | --- |
| J64 | B+树索引 | P0 | 页（16KB）；为什么用 B+ 树而不是 B 树、红黑树、哈希；高度估算（三层能存约两千万行）；范围查询沿叶子链表 | — |
| J65 | 聚簇索引回表与覆盖索引 | P0 | 聚簇索引 vs 二级索引；回表的动画；覆盖索引；索引下推（ICP）；主键为什么推荐用自增 | — |
| J66 | 联合索引与索引失效 | P0 | 最左前缀匹配；遇到范围条件后停止匹配；常见的失效场景（函数、隐式类型转换、左模糊、OR）；EXPLAIN 的关键字段 | — |
| J67 | 事务隔离与MVCC | P0 | 四种隔离级别和对应的问题；隐藏列与 undo 版本链；ReadView 的四个字段与可见性判断；RC 和 RR 生成 ReadView 的时机不同 | — |
| J68 | InnoDB锁 | P1 | 行锁、间隙锁、临键锁；RR 下如何防止幻读（快照读 vs 当前读）；加锁规则示例；死锁示例；意向锁 | — |
| J69 | redo-undo-binlog | P1 | 三种日志的作用；WAL；redo 的循环写；两阶段提交为什么能保证一致；崩溃恢复 | — |
| J70 | 慢查询优化与深分页 | P2 | 慢日志 → EXPLAIN → 优化；深分页的问题及延迟关联、游标分页（和前端分页 / 无限滚动对照） | — |

### 七、Redis

| 编号 | 标题 | 优先级 | 讲什么 | 不讲 |
| --- | --- | --- | --- | --- |
| J71 | Redis数据结构与编码 | P1 | 五种类型对应的底层编码（SDS、listpack、quicklist、hashtable、skiplist、intset）；跳表的动画；渐进式 rehash | — |
| J72 | Redis为什么快 | P1 | 纯内存操作；单线程执行命令 + IO 多路复用（和 Node 事件循环对照）；Redis 6 的多线程 IO | epoll 原理 → J95 |
| J73 | Redis持久化 | P1 | RDB（fork + 写时复制）；AOF 的三种刷盘策略与重写；混合持久化 | — |
| J74 | 缓存穿透击穿雪崩 | P0 | 三者分别是什么，用一个动画对比；布隆过滤器的原理；互斥锁 / 逻辑过期；随机 TTL、多级缓存 | — |
| J75 | 缓存与数据库一致性 | P0 | 四种更新顺序的问题逐一演示；Cache Aside；延迟双删；基于 binlog 订阅异步删除缓存 | 消息队列本身 → J78~J85 |
| J76 | Redis分布式锁 | P0 | SET NX PX；误删问题与 Lua 原子删除；锁过期时间与看门狗续期（Redisson）；可重入；RedLock 的争议 | — |
| J77 | 过期删除与内存淘汰 | P2 | 惰性删除 + 定期删除；八种淘汰策略；近似 LRU 与 LFU | — |

### 八、消息队列

以 Kafka 为主线；RocketMQ 和 RabbitMQ 只在各自有特色的地方讲（事务消息、延迟消息、交换机模型）。

| 编号 | 标题 | 优先级 | 讲什么 | 不讲 |
| --- | --- | --- | --- | --- |
| J78 | 消息队列的作用与选型 | P0 | 解耦、异步、削峰三个场景的动画（可类比前端的事件总线 / 发布订阅，并指出差异：消息要持久化、跨进程传递）；引入 MQ 后带来的问题（可用性、复杂度、一致性）；Kafka / RocketMQ / RabbitMQ 的对比与选型 | 各种问题的具体解法 → J82~J85 |
| J79 | Kafka架构与消费者组 | P0 | Broker / Topic / Partition / Replica；生产者的分区策略（指定 key、轮询 / 粘性分区）；消费者组内每个分区只分给一个消费者；offset 存在 __consumer_offsets；Rebalance 的触发条件和影响；ZooKeeper 与 KRaft | 副本同步 → J81 |
| J80 | Kafka为什么快 | P1 | 顺序追加写日志；page cache；零拷贝（sendfile，对比传统的四次拷贝）；批量发送与压缩；分段日志 + 稀疏索引；分区并行 | Java NIO 的零拷贝 API → J96 |
| J81 | Kafka副本与ISR | P1 | Leader / Follower；ISR 的进出条件；LEO 与 HW 的推进动画；acks=0/1/all 分别在哪一步返回；min.insync.replicas；unclean leader election 与数据丢失 | — |
| J82 | 消息不丢失 | P0 | 按消息走过的三段逐一分析：生产端（acks=all、重试、发送回调）、Broker 端（副本、刷盘）、消费端（先处理再提交 offset，自动提交的坑）；RocketMQ 同步刷盘 / 同步复制；RabbitMQ 的 confirm、持久化与手动 ack | 副本机制细节 → J81 |
| J83 | 重复消费与幂等 | P0 | 为什么一定会重复（至少一次投递，处理完但 offset 没提交成功、Rebalance）；三种投递语义；幂等方案：唯一键约束、去重表、Redis SETNX、状态机、版本号；Kafka 幂等生产者（PID + 序列号）与事务简单带过 | — |
| J84 | 消息顺序与积压 | P1 | Kafka 只保证单个分区内有序；按业务 key 路由到同一分区；消费端多线程会打乱顺序以及怎么解决（按 key 分发到内存队列）；消息积压的排查与处理（扩消费者不能超过分区数，临时扩分区再转发）；RocketMQ 的顺序消息 | — |
| J85 | 事务消息与延迟消息 | P1 | 分布式事务里「本地事务 + 发消息」的一致性问题；RocketMQ 半消息 + 回查的完整流程动画；本地消息表方案对比；延迟消息：RocketMQ 4.x 的延迟等级、5.x 的任意延迟（时间轮），RabbitMQ 的 TTL + 死信队列；订单超时取消的例子 | — |
| J86 | RabbitMQ交换机模型 | P2 | Producer → Exchange → Binding → Queue；direct / topic / fanout / headers 四种交换机的路由动画；prefetch；死信队列的三种来源；和 Kafka 模型的本质区别（推模式 vs 拉模式，消费后删除 vs 保留日志） | — |

> 从 J100 开始编号是三位数，文件名照常用 `J100-标题.html`。

### 九、分布式

| 编号 | 标题 | 优先级 | 讲什么 | 不讲 |
| --- | --- | --- | --- | --- |
| J87 | CAP与BASE | P1 | 用一次网络分区的动画说明 CAP：P 必须保证，实际是在 C 和 A 之间选；CP 系统（ZooKeeper、etcd）和 AP 系统（Eureka、Nacos 默认的 AP 模式）的例子；BASE 理论与最终一致性；强一致、弱一致、最终一致的区别 | 共识算法 → J88 |
| J88 | Raft共识算法 | P2 | 三种角色；任期与投票；随机选举超时为什么能避免瓜分选票；日志复制，超过半数确认后提交；网络分区后旧 Leader 的日志被覆盖；Paxos 一句话带过；etcd、Kafka KRaft 用的都是 Raft | — |
| J89 | 分布式事务2PC与3PC | P1 | 为什么本地事务管不了跨库 / 跨服务；2PC 两个阶段的动画；同步阻塞、协调者单点、提交阶段部分失败导致数据不一致；3PC 加了询问阶段和超时，但仍不能保证一致；XA 规范 | TCC / Seata → J90；事务消息 → J85 |
| J90 | TCC与Seata | P1 | TCC 的 Try / Confirm / Cancel；空回滚、悬挂、幂等三个坑；Seata 的 TC / TM / RM 三个角色；AT 模式（undo_log 前后镜像、全局锁、二阶段异步删除日志）；Saga 模式；分布式事务方案选型总表（2PC、TCC、AT、Saga、本地消息表、事务消息） | — |
| J91 | 分布式ID与雪花算法 | P0 | 要求：全局唯一、趋势递增、高可用；UUID、数据库自增、号段模式（Leaf）、Redis INCR 的对比；雪花算法 64 位结构的动画（1 + 41 + 10 + 12）；时钟回拨问题与解决办法；为什么不用 JS 的 Number 直接接收雪花 ID（超过 2^53 丢失精度，前端需要用字符串） | — |
| J92 | 一致性哈希 | P1 | 取模分片在扩缩容时几乎所有数据都要迁移；哈希环和顺时针查找；增加或删除节点只影响相邻的一段；虚拟节点解决数据倾斜；Redis Cluster 用的是 16384 个哈希槽，不是一致性哈希 | — |
| J93 | 限流算法 | P0 | 固定窗口（临界点两倍流量的问题）、滑动窗口、漏桶、令牌桶的动画对比；允许突发流量的是令牌桶；Guava RateLimiter；分布式限流用 Redis + Lua；和前端节流、防抖做类比并说明差别 | — |

### 十、IO 与网络

| 编号 | 标题 | 优先级 | 讲什么 | 不讲 |
| --- | --- | --- | --- | --- |
| J94 | 五种IO模型 | P0 | 一次 read 分两步：等待数据就绪、从内核拷贝到用户空间；阻塞、非阻塞、IO 多路复用、信号驱动、异步 IO 的动画对比（每种模型在哪一步阻塞）；同步 / 异步与阻塞 / 非阻塞的区别；和 Java 的 BIO / NIO / AIO 怎么对应 | select / epoll 的实现 → J95 |
| J95 | select-poll-epoll | P0 | select 用 fd_set 位图，限制 1024 个，每次调用都要拷贝和遍历；poll 用数组去掉了数量限制；epoll 的红黑树 + 就绪链表 + 回调；水平触发（LT）和边缘触发（ET）；Redis、Nginx、Node（libuv）都在用 epoll | — |
| J96 | Java NIO三件套 | P1 | Channel、Buffer、Selector；Buffer 的 position / limit / capacity 与 flip、clear、compact 的动画；用一个 Selector 管多个连接的服务端代码走一遍；堆内与直接内存 Buffer；mmap 与 transferTo 零拷贝 | Kafka 如何利用零拷贝 → J80 |
| J97 | Reactor与Netty线程模型 | P1 | 单 Reactor 单线程、单 Reactor 多线程、主从 Reactor 三种模型；Netty 的 BossGroup / WorkerGroup、EventLoop（一个线程绑定多个 Channel）、Pipeline 与 ChannelHandler；TCP 粘包和拆包，以及几种解码器 | — |
| J98 | TCP三次握手与四次挥手 | P0 | 结合状态机做动画；为什么握手是三次（两次会有历史连接的问题）；为什么挥手是四次；TIME_WAIT 与 2MSL；服务端出现大量 CLOSE_WAIT 说明什么；SYN 洪水与半连接队列 | — |
| J99 | TCP可靠传输与拥塞控制 | P1 | 序号与确认；超时重传与快速重传；滑动窗口和流量控制；拥塞控制的四个阶段（慢启动、拥塞避免、快重传、快恢复），用拥塞窗口曲线做动画 | — |
| J100 | HTTP演进与HTTPS | P1 | HTTP/1.1 的 keep-alive 与队头阻塞；HTTP/2 的二进制分帧、多路复用、HPACK（TCP 层队头阻塞仍然存在）；HTTP/3 基于 QUIC；HTTPS 的 TLS 握手（证书链校验、密钥交换、对称加密）；1.2 和 1.3 握手次数的区别 | — |

### 十一、MyBatis

| 编号 | 标题 | 优先级 | 讲什么 | 不讲 |
| --- | --- | --- | --- | --- |
| J101 | MyBatis执行流程 | P1 | SqlSessionFactory → SqlSession → Executor → StatementHandler → ParameterHandler → ResultSetHandler 的调用链动画；Mapper 接口没有实现类为什么能调用（MapperProxy）；和 Spring 整合（MapperScannerConfigurer、MapperFactoryBean、SqlSessionTemplate 的线程安全） | 动态代理原理 → J48 |
| J102 | #{}与${}及SQL注入 | P0 | 预编译占位符和字符串替换的区别；SQL 注入的动画（拼出 `' OR 1=1 --`）；只能用 `${}` 的场景（动态表名、ORDER BY 字段）以及白名单校验；动态 SQL 标签（if / where / foreach） | — |
| J103 | MyBatis一级与二级缓存 | P1 | 一级缓存是 SqlSession 级别；在 Spring 里不开事务时每次查询都是新的 SqlSession，所以一级缓存看起来不生效；二级缓存是 namespace 级别，用装饰器链实现；多表关联时会读到脏数据，所以一般不开 | 装饰器模式本身 → J108 |
| J104 | MyBatis插件与分页 | P2 | 可以拦截的四大对象；拦截器链用动态代理一层层包装；PageHelper 原理（用 ThreadLocal 存分页参数，再改写 SQL）；为什么 startPage 后面必须紧跟查询 | — |

### 十二、设计模式

每集都结合 JDK / Spring / MyBatis 里的真实用法来讲；原理在别的集讲过的，只说「用在了哪里」，然后指向那一集。

| 编号 | 标题 | 优先级 | 讲什么 | 不讲 |
| --- | --- | --- | --- | --- |
| J105 | 单例模式 | P1 | 饿汉式、懒汉式、DCL、静态内部类、枚举，各自的线程安全性和加载时机；反射和序列化怎么破坏单例，枚举为什么能防住；Spring 的单例 Bean 和单例模式不是一回事（一个容器里只有一个 vs 一个 JVM 里只有一个） | DCL 为什么要加 volatile → J12 |
| J106 | 工厂模式与策略模式 | P0 | 简单工厂、工厂方法、抽象工厂；用策略模式消除 if-else；用 Spring 注入 `Map<String, Strategy>` 自动收集所有策略；BeanFactory 和 FactoryBean 的区别 | — |
| J107 | 模板方法与责任链 | P1 | 模板方法：父类定好流程，子类实现钩子（AQS 的 tryAcquire、JdbcTemplate）；责任链：Servlet Filter 链、Spring MVC 拦截器、Netty Pipeline；两种责任链写法（链表式、数组 + 下标式） | AQS → J18；MVC → J61；Netty → J97 |
| J108 | 代理装饰器与适配器 | P1 | 三种模式都是「包一层」，用结构对比动画说明目的不同：代理控制访问，装饰器增强功能，适配器转换接口；装饰器：Java IO 流、MyBatis 缓存；适配器：Spring MVC 的 HandlerAdapter | 动态代理原理 → J48、J49、J57 |
| J109 | 观察者模式与Spring事件 | P2 | 观察者 vs 发布订阅（和前端的 EventEmitter 对照）；Spring 的 ApplicationEvent、@EventListener；监听器默认同步执行；@Async 异步；@TransactionalEventListener 等事务提交后再处理 | — |

---

## 7. 给主会话：修改本文件的规则

- 新增章节只能在末尾追加编号，**不能插号、不能改已有编号和文件名**（可能已经有会话在做了）。
- 如果某一集的边界需要调整，同时修改相关两集的"讲什么 / 不讲"两列。
