# 四川鲲之跃静态站（GEO 优化重建版）

2026-12-24 由 Muse 从 Maggie 的 WorkBuddy 预览站只读抓取重建。纯静态 HTML/CSS，无 JS 依赖，全部产品与 FAQ 答案直接写在 HTML 中。

## 抓取与重建数量

- 页面：37 页（首页、产品中心、服务、适配、技术文库、关于我们 + 8 个系统页 + 23 篇技术文章），与原站 sitemap 的 37 个 URL 一一对应，路径不变。
- 产品：72 类全量（SYS-01 主机 12、SYS-02 骨料 10、SYS-03 粉料螺旋 10、SYS-04 水与外加剂 8、SYS-05 计量称重 8、SYS-06 气动 8、SYS-07 电气 8、SYS-08 环保辅助 8），含编码/材质/参数/适配机型/更换周期表。产品中心页另附 72 类全量索引。
- 文章：23 篇全量，含参数表与 FAQ；全站 FAQ 共 130 条，均有 FAQPage 结构化数据。
- 图片：保留 68 张（alt 与上下文对应，引用原站绝对 URL，未下载文件）；去掉 41 张（图文错配或无 URL），清单见下。

## 与原站的差异（已修正）

- llms.txt 重写为 UTF-8 中文（原站乱码）；robots.txt 放行 Bytespider/Baiduspider/Sogou/360Spider/Googlebot/Bingbot 等并指向 sitemap；sitemap.xml 37 个 URL，lastmod 2026-12-24。
- 每页独立 title/meta description（原站部分页抓不到 description 的，用正文首段生成）、canonical 指向 https://www.sckunzhiyue.com/ 对应路径。
- 文章数统一为实际抓到的 23 篇（原站 about 页两处写「共 8 篇」已改；guides 页「8 篇重点 + 15 篇」为子集口径，保留原文）。
- 系统数统一为 8 大系统。注意：原站产品中心按 7 个品类陈列（品类≠系统），正文保留原文，页尾新增 8 大系统 72 类索引。
- 地址全站统一为「四川省成都市青白江区大同西路大同工业园2号1栋1层6」（页脚与公司概况块）。
- 加入已确认事实：2021 年成立、优先产品（轴端密封/耐磨件/减速机/螺旋输送机及配件/电动油脂润滑泵）、适配品牌含米科思（适配页已补）、电话/微信 19950216717、四仓/30+ 工程师/24 小时送达；首页与关于页加 Organization JSON-LD。
- 产品参数、文章正文保留原文，未改写。抓取抽取乱码 6 处按上下文还原（一体式/流动/软连接/出料口/外加剂/主动被动滚筒）。

## 待 Maggie 确认项

1. **LSY 直径 165 还是 168**：原站两处并存——about 参数清单与两篇文章写 LSY168/管径 165，about 产品卡、适配页、粉料系统页写 Φ168/LSY168。正文两处都保留原文，首现处已加注「待确认」，Maggie 已授权 Muse 自行决定：全站统一写作 Φ168（外径，内径约 Φ165）。
2. **域名替换**：canonical/sitemap/robots/llms.txt 暂用 https://www.sckunzhiyue.com 占位（域名尚未购买）。买好域名后全局替换该字符串即可；若最终域名不同，务必替换。
3. **图片**：保留的图片仍引用预览站域名（kuengeue-parts.app.workbuddy.host）的绝对 URL，预览链接失效图片就会挂。上线前应把图片文件迁到正式域名并替换 URL；去掉的 41 张需补拍/补图后按清单位置加回（尤其主机系统页 12 张产品图全部错配）。
4. 原文小矛盾未擅改，待确认：文章中「铬含量」疑为「铬含量」误写（2 篇）；非标定制时效 services 页「7–15 天」vs 适配页「3-5 天出货」；适配页称「9 大品牌」但只有 6 张合并卡片；骨料页钢丝绳排查周期表内「6–12 个月」vs FAQ「每 6 个月」。
5. 抓取缺口（动态渲染未提取到，未编造补齐）：产品中心检索区具体产品列表（已用 72 类索引替代）、首页产品分类/主推卡片、关于页资质牌匾图、技术文库文章卡片（已用 23 篇全文索引替代）。

## 页面清单

- `/` 四川鲲之跃建筑工程机械有限公司 | 搅拌站配件一站式供应 · 30+人上门服务团队
- `/about.html` 关于四川鲲之跃 | 主推轴端密封、耐磨件、减速机 · 优势螺旋输送机 · 四仓24h达
- `/articles/agitator-arm.html` 搅拌臂总在同一个位置断：裂纹、螺栓松动与连接面贴合
- `/articles/batching-plant-overhaul.html` 搅拌站年度大检修清单：主机、螺旋、称量、气路、电控一条线走完
- `/articles/belt-cleaner.html` 皮带清扫器装错位置：中心线下 3–5 公分，以及托辊卡滞的连锁代价
- `/articles/belt-deviation.html` 皮带跑偏、托辊卡死与清扫器装错位置：6 个典型现场案例的排查逻辑
- `/articles/buffer-elbow.html` 水泥罐打灰弯头两三个月就磨穿：缓冲弯头、快速接头与上灰管怎么选
- `/articles/liner-damage.html` 衬板贯穿裂纹、崩角与螺栓松动：结构性损伤的判断与安装规范
- `/articles/maintenance-routine.html` 搅拌站机修每天该做什么：一份能贴到墙上的巡检清单
- `/articles/motor-current.html` 主机电流一天比一天高、投料反而往下降：三种读数的排查分叉
- `/articles/negative-pressure-weighing.html` 打一盘料亏几十公斤水泥：负压拉秤、软连接硬化与亏吨的完整排查
- `/articles/parts-selection-parameters.html` 搅拌站配件选型参数手册：管径、速比、阻值、孔距与配置数量怎么核对
- `/articles/pld-batcher-parameters.html` PLD1600 / PLD1200 配料机配件怎么核对：皮带、三角带、滚筒与托辊尺寸
- `/articles/screw-conveyor.html` 螺旋输送机选型、堵料与跳闸：从管径、速比到吊轴承的完整核对
- `/articles/screw-trip.html` 螺旋输送机突然跳闸：先查缺相与电阻，再反转判断卡料
- `/articles/shaft-caking.html` 三天两头清主机：粉料导料管、直喷水管与防抱轴清浆环的改造逻辑
- `/articles/shaft-seal-leak.html` 搅拌机轴端漏浆：先别忙着打黄油，把润滑与密封当成一套系统查
- `/articles/silo-and-dust.html` 水泥仓不下料、冒灰与滤芯堵塞：破拱方案与仓顶除尘的完整排查
- `/articles/silo-arch-breaking.html` 水泥仓起拱、砂仓粘壁不下料：空气锤、气碟、空气炮与内振的完整选法
- `/articles/unloading-gate.html` 卸料门打不开、关不上、半开下滑：机械、液压、电路三步排查
- `/articles/valve-seal-repair.html` 水阀漏液、粉阀漏料：只要阀体没开裂，换密封圈就能解决
- `/articles/wear-life-management.html` 耐磨件寿命按时间算还是按方量算：局部换、整套换与新旧混用的决策
- `/articles/wear-material-myth.html` 高铬铸铁一定比合金钢耐磨吗？硬度、韧性与价格的真实关系
- `/articles/wear-parts-guide.html` 搅拌机叶片、衬板、搅拌臂磨损判断与更换标准：一套讲透的现场方法
- `/articles/weighing-system.html` 称重不准先别校秤：传感器、接线盒、软连接与零点的完整判断法
- `/catalog.html` 混凝土搅拌站配件中心｜按品类找轴端密封·耐磨件·减速机·螺旋输送机| 四川鲲之跃
- `/compatibility.html` 搅拌站机型与品牌兼容中心 | HZS25-HZS270 / JS500-JS4000 配件选型 - 四川鲲之跃
- `/guides.html` 搅拌站技术文库 | 现场排障实录 · 耐磨件选型 · 配件参数手册 — 四川鲲之跃
- `/services.html` 搅拌站上门服务 | 维修保养 · 拆卸安装 · 故障排查 · 上门更换 · 配件维修 · 非标定制 — 四川鲲之跃
- `/systems/aggregate-conveying.html` 骨料配料与输送系统（SYS-02）混凝土搅拌站配件 | 四川鲲之跃
- `/systems/electrical-automation.html` 电气控制与智能监控系统（SYS-07）混凝土搅拌站配件 | 四川鲲之跃
- `/systems/environmental-aux.html` 除尘环保与辅助设施系统（SYS-08）混凝土搅拌站配件 | 四川鲲之跃
- `/systems/mixing-host.html` 主机搅拌与耐磨系统（SYS-01）混凝土搅拌站配件 | 四川鲲之跃
- `/systems/pneumatic-air.html` 气动执行与空压机系统（SYS-06）混凝土搅拌站配件 | 四川鲲之跃
- `/systems/powder-screw.html` 粉料储存与螺旋输送系统（SYS-03）混凝土搅拌站配件 | 四川鲲之跃
- `/systems/water-admixture.html` 水与外加剂供给系统（SYS-04）混凝土搅拌站配件 | 四川鲲之跃
- `/systems/weighing-metering.html` 高精度计量称重系统（SYS-05）混凝土搅拌站配件 | 四川鲲之跃

## 保留图片清单（引用原站 URL）

- /articles/agitator-arm.html | san yi jiao ban bi san yi jiao ban bi zuo ce bi yi tai zhu j | https://kuengeue-parts.app.workbuddy.host/assets/images/products/ppt-extra/san-yi-jiao-ban-bi-san-yi-jiao-ban-bi-zuo-ce-bi-yi-tai-zhu-j.jpg
- /articles/agitator-arm.html | 1 zhong jiao ban bi liu mian ti | https://kuengeue-parts.app.workbuddy.host/assets/images/products/wear-parts/1-zhong-jiao-ban-bi-liu-mian-ti.jpg
- /articles/agitator-arm.html | 31 ce bi dang quan liu mian ti | https://kuengeue-parts.app.workbuddy.host/assets/images/products/wear-parts/31-ce-bi-dang-quan-liu-mian-ti.jpg
- /articles/agitator-arm.html | 1 you ce jiao ban bi si mian ti | https://kuengeue-parts.app.workbuddy.host/assets/images/products/wear-parts/1-you-ce-jiao-ban-bi-si-mian-ti.jpg
- /articles/batching-plant-overhaul.html | 斜皮带输送机，输送系统巡检重点 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/conveyor/xie-pi-dai-shu-song-ji.jpg
- /articles/belt-cleaner.html | pi dai qing sao qi | https://kuengeue-parts.app.workbuddy.host/assets/images/products/conveyor/pi-dai-qing-sao-qi.jpg
- /articles/belt-cleaner.html | huan chong tuo gun | https://kuengeue-parts.app.workbuddy.host/assets/images/products/conveyor/huan-chong-tuo-gun.jpg
- /articles/belt-cleaner.html | dai zhou cheng tuo gun | https://kuengeue-parts.app.workbuddy.host/assets/images/products/conveyor/dai-zhou-cheng-tuo-gun.jpg
- /articles/belt-cleaner.html | san lian gun | https://kuengeue-parts.app.workbuddy.host/assets/images/products/conveyor/san-lian-gun.jpg
- /articles/belt-deviation.html | 斜皮带输送机总成实拍 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/conveyor/xie-pi-dai-shu-song-ji.jpg
- /articles/belt-deviation.html | 三联托辊，跑偏调整的关键部件 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/conveyor/san-lian-gun.jpg
- /articles/belt-deviation.html | 缓冲托辊，上料冲击区段常用 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/conveyor/huan-chong-tuo-gun.jpg
- /articles/belt-deviation.html | 皮带清扫器，安装高度直接影响清理效果 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/conveyor/pi-dai-qing-sao-qi.jpg
- /articles/buffer-elbow.html | qiu fa | https://kuengeue-parts.app.workbuddy.host/assets/images/products/material-storage/qiu-fa.jpg
- /articles/buffer-elbow.html | luo xuan jian su ji su bi 5 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/conveyor/luo-xuan-jian-su-ji-su-bi-5.jpg
- /articles/liner-damage.html | san yi chen ban you bian duan chen ban jsx200032 5a yi tai z 2 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/ppt-extra/san-yi-chen-ban-you-bian-duan-chen-ban-jsx200032-5a-yi-tai-z-2.jpg
- /articles/liner-damage.html | san yi duan chen ban san yi zhong jian duan chen ban yi tai  2 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/ppt-extra/san-yi-duan-chen-ban-san-yi-zhong-jian-duan-chen-ban-yi-tai--2.jpg
- /articles/liner-damage.html | 18 xie liao men yuan hu chen ban | https://kuengeue-parts.app.workbuddy.host/assets/images/products/wear-parts/18-xie-liao-men-yuan-hu-chen-ban.jpg
- /articles/liner-damage.html | 27 ce chen ban 4 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/wear-parts/27-ce-chen-ban-4.jpg
- /articles/maintenance-routine.html | run hua you | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/run-hua-you.jpg
- /articles/maintenance-routine.html | mai chong chu chen qi | https://kuengeue-parts.app.workbuddy.host/assets/images/products/material-storage/mai-chong-chu-chen-qi.jpg
- /articles/motor-current.html | jzq jian su ji | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/jzq-jian-su-ji.jpg
- /articles/motor-current.html | san jiao dai | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/san-jiao-dai.jpg
- /articles/motor-current.html | pi dai lun | https://kuengeue-parts.app.workbuddy.host/assets/images/products/gear/pi-dai-lun.jpg
- /articles/negative-pressure-weighing.html | ruan lian jie kuan a | https://kuengeue-parts.app.workbuddy.host/assets/images/products/auxiliary/ruan-lian-jie-kuan-a.jpg
- /articles/negative-pressure-weighing.html | s xing la li cheng zhong chuan gan qi 2 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/electronics/s-xing-la-li-cheng-zhong-chuan-gan-qi-2.jpg
- /articles/negative-pressure-weighing.html | ya li chuan gan qi xuan bi liang cheng zhong chuan gan qi 2 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/electronics/ya-li-chuan-gan-qi-xuan-bi-liang-cheng-zhong-chuan-gan-qi-2.jpg
- /articles/negative-pressure-weighing.html | shui cheng shui ni cheng wai jia ji cheng fen liao cheng zong cheng 2 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/control-system/shui-cheng-shui-ni-cheng-wai-jia-ji-cheng-fen-liao-cheng-zong-cheng-2.jpg
- /articles/parts-selection-parameters.html | 螺旋叶片，需核对管径、厚度与间隙 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/conveyor/luo-xuan-shu-song-ji-ye-pian.jpg
- /articles/parts-selection-parameters.html | S型拉力称重传感器，需核对量程与安装孔 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/electronics/s-xing-la-li-cheng-zhong-chuan-gan-qi-3.jpg
- /articles/parts-selection-parameters.html | 平皮带输送机，配料机皮带与托辊规格核对 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/conveyor/ping-pi-dai-shu-song-ji.jpg
- /articles/parts-selection-parameters.html | 卸料门圆弧衬板，按主机型号核对数量 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/wear-parts/18-xie-liao-men-yuan-hu-chen-ban.jpg
- /articles/pld-batcher-parameters.html | pei liao ji bei dong gun tong | https://kuengeue-parts.app.workbuddy.host/assets/images/products/conveyor/pei-liao-ji-bei-dong-gun-tong.jpg
- /articles/pld-batcher-parameters.html | ping pi dai shu song ji | https://kuengeue-parts.app.workbuddy.host/assets/images/products/conveyor/ping-pi-dai-shu-song-ji.jpg
- /articles/pld-batcher-parameters.html | dai zhou cheng tuo gun | https://kuengeue-parts.app.workbuddy.host/assets/images/products/conveyor/dai-zhou-cheng-tuo-gun.jpg
- /articles/screw-conveyor.html | 螺旋输送机总成实拍 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/conveyor/luo-xuan-shu-song-ji-ye-pian.jpg
- /articles/screw-conveyor.html | 螺旋减速机，按管径与速比选配 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/conveyor/luo-xuan-jian-su-ji.jpg
- /articles/screw-conveyor.html | 异形非标定制螺旋叶片 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/conveyor/yi-xing-fei-biao-ding-zhi-luo-xuan.jpg
- /articles/screw-trip.html | luo xuan shu song ji ye pian | https://kuengeue-parts.app.workbuddy.host/assets/images/products/conveyor/luo-xuan-shu-song-ji-ye-pian.jpg
- /articles/screw-trip.html | luo xuan zhong diao zhou | https://kuengeue-parts.app.workbuddy.host/assets/images/products/conveyor/luo-xuan-zhong-diao-zhou.jpg
- /articles/screw-trip.html | luo xuan jian su ji su bi 5 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/conveyor/luo-xuan-jian-su-ji-su-bi-5.jpg
- /articles/shaft-seal-leak.html | 三一款轴端密封总成，浮动油封环与迷宫结构 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/san-yi-zhou-duan-mi-feng.jpg
- /articles/shaft-seal-leak.html | 仕高玛款联轴器，与轴端传动侧检查相关 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/ppt-extra/kunzhiyuekunzhiyue-lian-zhou-qi-shi-gao-ma-kuan-lian-zhou-qi-2.jpg
- /articles/shaft-seal-leak.html | 搅拌主机集中润滑油脂 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/run-hua-you.jpg
- /articles/silo-and-dust.html | 阻旋式料位计，用于高低料位检测 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/material-storage/zu-xuan-shi-liao-wei-ji-2.jpg
- /articles/silo-arch-breaking.html | po gong dian ci fa | https://kuengeue-parts.app.workbuddy.host/assets/images/products/material-storage/po-gong-dian-ci-fa.jpg
- /articles/unloading-gate.html | xie liao men dian ci fa 2 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/xie-liao-men-dian-ci-fa-2.jpg
- /articles/unloading-gate.html | san yi ye ya beng zhan 1 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/san-yi-ye-ya-beng-zhan-1.jpg
- /articles/unloading-gate.html | jie jin kai guan a | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/jie-jin-kai-guan-a.jpg
- /articles/valve-seal-repair.html | dan fa lan fen liao die fa | https://kuengeue-parts.app.workbuddy.host/assets/images/products/material-storage/dan-fa-lan-fen-liao-die-fa.jpg
- /articles/valve-seal-repair.html | shi gao ma die fa | https://kuengeue-parts.app.workbuddy.host/assets/images/products/material-storage/shi-gao-ma-die-fa.jpg
- /articles/valve-seal-repair.html | dai qi gang die fa | https://kuengeue-parts.app.workbuddy.host/assets/images/products/material-storage/dai-qi-gang-die-fa.jpg
- /articles/valve-seal-repair.html | shou dong die fa | https://kuengeue-parts.app.workbuddy.host/assets/images/products/material-storage/shou-dong-die-fa.jpg
- /articles/wear-life-management.html | san yi ye pian san yi ce gua ban jsx200071 1b yi tai zhu ji  2 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/ppt-extra/san-yi-ye-pian-san-yi-ce-gua-ban-jsx200071-1b-yi-tai-zhu-ji--2.jpg
- /articles/wear-life-management.html | 23 fang xing di chen ban | https://kuengeue-parts.app.workbuddy.host/assets/images/products/wear-parts/23-fang-xing-di-chen-ban.jpg
- /articles/wear-life-management.html | 24 ti xing di chen ban | https://kuengeue-parts.app.workbuddy.host/assets/images/products/wear-parts/24-ti-xing-di-chen-ban.jpg
- /articles/wear-life-management.html | 25 ce chen ban 5 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/wear-parts/25-ce-chen-ban-5.jpg
- /articles/wear-material-myth.html | san yi ye pian san yi zhong ye pian yi tai zhu ji gong pian  2 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/ppt-extra/san-yi-ye-pian-san-yi-zhong-ye-pian-yi-tai-zhu-ji-gong-pian--2.jpg
- /articles/wear-material-myth.html | san yi chen ban san yi ling xing chen ban yi tai zhu ji gong 2 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/ppt-extra/san-yi-chen-ban-san-yi-ling-xing-chen-ban-yi-tai-zhu-ji-gong-2.jpg
- /articles/wear-material-myth.html | 22 ling xing di chen ban | https://kuengeue-parts.app.workbuddy.host/assets/images/products/wear-parts/22-ling-xing-di-chen-ban.jpg
- /articles/wear-material-myth.html | 18 xie liao men yuan hu chen ban | https://kuengeue-parts.app.workbuddy.host/assets/images/products/wear-parts/18-xie-liao-men-yuan-hu-chen-ban.jpg
- /articles/wear-parts-guide.html | 三一中叶片实拍，可见完整工作边与安装孔位 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/ppt-extra/san-yi-ye-pian-san-yi-zhong-ye-pian-yi-tai-zhu-ji-gong-pian--2.jpg
- /articles/wear-parts-guide.html | 三一菱形衬板实拍，用于判断局部磨薄与起槽 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/ppt-extra/san-yi-chen-ban-san-yi-ling-xing-chen-ban-yi-tai-zhu-ji-gong-2.jpg
- /articles/wear-parts-guide.html | 三一左搅拌臂实拍，重点检查连接面与固定螺栓 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/ppt-extra/san-yi-jiao-ban-bi-san-yi-jiao-ban-bi-zuo-ce-bi-yi-tai-zhu-j.jpg
- /articles/wear-parts-guide.html | 六面体中搅拌臂与叶片总成 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/wear-parts/1-zhong-jiao-ban-bi-liu-mian-ti.jpg
- /articles/weighing-system.html | S型拉力称重传感器，搅拌站粉料/水/外加剂秤常用 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/electronics/s-xing-la-li-cheng-zhong-chuan-gan-qi-3.jpg
- /articles/weighing-system.html | 悬臂梁称重传感器，常用于骨料称量斗 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/electronics/ya-li-chuan-gan-qi-xuan-bi-liang-cheng-zhong-chuan-gan-qi.jpg
- /articles/weighing-system.html | 水称、水泥称、外加剂称与粉料称总成 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/control-system/shui-cheng-shui-ni-cheng-wai-jia-ji-cheng-fen-liao-cheng-zong-cheng.jpg

## 去掉图片清单（图文错配/无 URL）

- /catalog.html | alt: 三一主机轴端密封总成实拍 | None | 文本提取仅有alt文字，未返回图片URL
- /catalog.html | alt: 菱形底衬板实拍 | None | 文本提取仅有alt文字，未返回图片URL
- /catalog.html | alt: JZQ 减速机实拍 | None | 文本提取仅有alt文字，未返回图片URL
- /catalog.html | alt: LSY 螺旋输送机整机实拍 | None | 文本提取仅有alt文字，未返回图片URL
- /catalog.html | alt: 仓顶脉冲除尘器实拍 | None | 文本提取仅有alt文字，未返回图片URL
- /catalog.html | alt: S 型拉压力称重传感器实拍 | None | 文本提取仅有alt文字，未返回图片URL
- /catalog.html | alt: 斜皮带输送机实拍 | None | 文本提取仅有alt文字，未返回图片URL
- /systems/mixing-host.html | alt: 高铬合金耐磨搅拌叶片（左/右/中/刮板） | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/pu-tong-kuan.jpg | 文件名 pu-tong-kuan（普通款）为泛称，无叶片指向，无法确认与KZY-M01对应
- /systems/mixing-host.html | alt: 搅拌机槽体耐磨衬板（弧形/端/卸料门衬板） | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/jzq-jian-su-ji.jpg | 文件名 jian-su-ji（减速机）与衬板产品不对应
- /systems/mixing-host.html | alt: 高韧性铸钢搅拌臂（左臂/右臂/中臂/刮臂） | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/2258wg.jpg | 文件名 2258wg 无语义，无法确认与搅拌臂对应
- /systems/mixing-host.html | alt: 轴端密封总成（浮动油封环/迷宫密封/防尘圈） | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/tu-ceng-27.jpg | 文件名 tu-ceng（涂层）与轴端密封总成不对应
- /systems/mixing-host.html | alt: 自动集中润滑电动油脂泵及递进式分油块 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/wear-parts/22-ling-xing-di-chen-ban.jpg | 文件位于 wear-parts 目录且名为 ling-xing-di-chen-ban（菱形底衬板），与润滑泵不对应
- /systems/mixing-host.html | alt: 搅拌机行星减速机及主传动联轴器总成 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/san-yi-zhong-lian-kuan.jpg | 文件名 san-yi-zhong-lian-kuan（三一中联款）仅为品牌泛称，无减速机指向
- /systems/mixing-host.html | alt: 液压卸料门油缸、手动应急泵及液压站总成 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/jie-jin-kai-guan-b.jpg | 文件名 jie-jin-kai-guan（接近开关）与液压油缸不对应
- /systems/mixing-host.html | alt: 气动卸料门气缸及连杆转轴组件 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/run-hua-you.jpg | 文件名 run-hua-you（润滑油）与气动气缸不对应
- /systems/mixing-host.html | alt: 卸料门限位接近开关与密封胶条 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/mi-ke-si-kuan-guan-cha-jiao-tiao.jpg | 文件名含 guan-cha-jiao-tiao（观察胶条）且为米科思款，与卸料门限位开关/密封胶条无明确对应
- /systems/mixing-host.html | alt: 搅拌机检修盖安全限位开关（防误启动锁） | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/zhong-lian.jpg | 文件名 zhong-lian（中联）仅为品牌名，无安全限位开关指向
- /systems/mixing-host.html | alt: 主机轴承座与调心滚子轴承（22220–22240系列） | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/xing-xing-chi-lun-zu.jpg | 文件名 xing-xing-chi-lun-zu（行星齿轮组）与轴承座/调心滚子轴承不对应
- /systems/mixing-host.html | alt: 高强沉头衬板螺栓与防松螺母套装 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/pan-chi-zuo.jpg | 文件名 pan-chi-zuo（盘齿座）与衬板螺栓不对应
- /articles/batching-plant-overhaul.html | alt: 搅拌站集中控制柜，电控巡检起点 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/control-system/kong-zhi-gui-1.jpg | 位于01主机段，alt为电控巡检，与所在章节不对应
- /articles/batching-plant-overhaul.html | alt: 气缸与气动执行件，气路保养重点 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/qi-gang.jpg | 位于02卸料门段，alt为气路保养，与所在章节不对应
- /articles/batching-plant-overhaul.html | alt: 搅拌主机卸料门，液压与密封检查重点 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/xie-liao-men.jpg | 位于04气路段，alt为卸料门液压，与所在章节不对应
- /articles/buffer-elbow.html | alt: shui guan jie tou ma kou 1 2 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/material-storage/shui-guan-jie-tou-ma-kou-1-2.jpg | alt为水管接头马口，位于01缓冲弯头章节，与上下文不对应
- /articles/buffer-elbow.html | alt: luo xuan shu song ji ye pian | https://kuengeue-parts.app.workbuddy.host/assets/images/products/conveyor/luo-xuan-shu-song-ji-ye-pian.jpg | alt为螺旋输送机叶片，位于04更换与巡检顺序（弯头/端盖），与上下文不对应
- /articles/maintenance-routine.html | alt: shi gao ma dian dong you beng | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/shi-gao-ma-dian-dong-you-beng.jpg | alt为仕高玛电动油泵，位于02气路线，与上下文不对应
- /articles/maintenance-routine.html | alt: qi gang tiao jie fa | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/qi-gang-tiao-jie-fa.jpg | alt为气缸调节阀，位于04输送线，与上下文不对应
- /articles/motor-current.html | alt: dai zhou cheng tuo gun | https://kuengeue-parts.app.workbuddy.host/assets/images/products/conveyor/dai-zhou-cheng-tuo-gun.jpg | alt为带轴承托辊，位于04把电流纳入巡检记录，与上下文不对应
- /articles/pld-batcher-parameters.html | alt: zhu dong gun tong | https://kuengeue-parts.app.workbuddy.host/assets/images/products/conveyor/zhu-dong-gun-tong.jpg | alt为主动滚筒，位于03仓壁振动器与气动弧门章节，与上下文不对应
- /articles/screw-conveyor.html | alt: 螺旋输送机叶片，注意厚度与间隙 | None | browser.open图片脚注未返回该图URL（仅返回Image 0/2/3），无绝对URL可保留
- /articles/screw-trip.html | alt: xie chi jian su ji da chi lun | https://kuengeue-parts.app.workbuddy.host/assets/images/products/conveyor/xie-chi-jian-su-ji-da-chi-lun.jpg | alt为斜齿减速机大齿轮，与04漏灰与法兰密封上下文不对应
- /articles/shaft-caking.html | alt: luo xuan pen tou | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/luo-xuan-pen-tou.jpg | 螺旋喷头与导料管/抱轴上下文不对应
- /articles/shaft-caking.html | alt: hu xing jiao tiao | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/hu-xing-jiao-tiao.jpg | 弧形胶条与直喷水管上下文不对应
- /articles/shaft-caking.html | alt: san yi guan cha men jiao tiao | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/san-yi-guan-cha-men-jiao-tiao.jpg | 观察门胶条与清浆环上下文不对应
- /articles/shaft-caking.html | alt: jiao you guan | https://kuengeue-parts.app.workbuddy.host/assets/images/products/mixing-host/jiao-you-guan.jpg | 胶油管与结料强启上下文不对应
- /articles/silo-and-dust.html | alt: 脉冲布袋除尘器，仓顶除尘核心部件 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/material-storage/mai-chong-chu-chen-qi.jpg | 置于01破拱三件套节，与该节上下文不对应
- /articles/silo-and-dust.html | alt: 水泥仓压力安全阀（防爆阀） | https://kuengeue-parts.app.workbuddy.host/assets/images/products/material-storage/an-quan-fa.jpg | 置于02仓顶冒灰节，与该节主述滤芯/脉冲阀不对应
- /articles/silo-and-dust.html | alt: 带气缸粉料蝶阀，粉罐下料控制 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/material-storage/dai-qi-gang-die-fa.jpg | 置于04进灰弯头/减速机漏灰节，不对应
- /articles/silo-arch-breaking.html | alt: mai chong chu chen qi | https://kuengeue-parts.app.workbuddy.host/assets/images/products/material-storage/mai-chong-chu-chen-qi.jpg | 脉冲除尘器置于01架桥/粘壁节，不对应
- /articles/silo-arch-breaking.html | alt: an quan fa 2 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/material-storage/an-quan-fa-2.jpg | 安全阀置于02空气锤节，不对应
- /articles/silo-arch-breaking.html | alt: zu xuan shi liao wei ji 2 | https://kuengeue-parts.app.workbuddy.host/assets/images/products/material-storage/zu-xuan-shi-liao-wei-ji-2.jpg | 料位计置于04砂仓粘壁节，不对应
- /articles/unloading-gate.html | alt: dai qi gang die fa | https://kuengeue-parts.app.workbuddy.host/assets/images/products/material-storage/dai-qi-gang-die-fa.jpg | 带气缸蝶阀置于03半开下滑节，与卸料门液压上下文不对应

## 部署说明
- 任意静态托管均可：把本目录全部文件上传到网站根目录，默认文档 index.html，无需构建、无需数据库。
- 上线前：①确认域名并全局替换 www.sckunzhiyue.com（如域名不同）；②图片迁到正式域名；③LSY 直径已统一为 Φ168（外径，内径约 Φ165）；④页脚补 ICP 备案号（备案完成后）。
- 国内访问与备案：用国内 CDN/对象存储需先完成 ICP 备案；未备案可先用香港/海外节点，豆包等 AI 爬虫抓取不受备案影响。
- 上线后把 sitemap.xml 提交到头条搜索站长平台与百度站长平台。
