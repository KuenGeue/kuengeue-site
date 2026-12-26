/**
 * 四川鲲之跃建筑工程机械有限公司 - 混凝土搅拌站全系零配件数据库
 * Single Source of Truth for Static Catalog & GEO Structured Data
 */

window.KUENGEUE_DATA = {
  company: {
    name: "四川鲲之跃建筑工程机械有限公司",
    shortName: "四川鲲之跃",
    englishName: "Sichuan Kuengeue Construction Engineering Machinery Co., Ltd.",
    slogan: "为搅拌站用户提供更全更耐用的配件；更好更省心的服务",
    phone: "19950216717",
    wechat: "19950216717",
    address: "四川省成都市青白江区大同西路大同工业园2号1栋1层6",
    warehouses: ["四川（成都青白江总部仓）", "重庆仓", "河南仓", "安徽仓"],
    serviceTeam: "30余名专职售后工程技术人员，提供上门维修、安装调试、设备改造、配件更换及免费故障咨询",
    region: "四川、重庆、河南、安徽四大大型现货仓库联动 · 多数地区24小时内送达",
    placeholderImg: "assets/images/part-placeholder.jpg"
  },

  subsystems: [
    {
      id: "mixing-host",
      code: "SYS-01",
      name: "主机搅拌与耐磨系统",
      en: "Mixing Host & Wear Parts",
      summary: "涵盖双卧轴/立轴行星搅拌机全套耐磨叶片、衬板、搅拌臂、轴端密封总成、集中润滑及卸料门机构。",
      coreTags: ["高铬合金叶片", "弧形/端衬板", "轴端浮动密封", "行星减速机", "液压卸料门", "集中润滑泵"],
      partCount: 12
    },
    {
      id: "aggregate-conveying",
      code: "SYS-02",
      name: "骨料配料与输送系统",
      en: "Aggregate Batching & Conveying",
      summary: "覆盖PLD配料机气动闸门、平/斜皮带输送机托辊滚筒、上料提升机料斗钢丝绳及防粘耐磨衬板。",
      coreTags: ["槽型/缓冲托辊", "电动滚筒", "提升机料斗", "配料机弧形门", "防跑偏/拉绳开关", "EP/NN输送带"],
      partCount: 10
    },
    {
      id: "powder-screw",
      code: "SYS-03",
      name: "粉料储存与螺旋输送系统",
      en: "Powder Silo & Screw Conveyor",
      summary: "覆盖LSY168-323螺旋输送机叶片吊轴承、水泥仓顶脉冲除尘器、安全阀、阻旋料位计、助流气垫及粉料蝶阀。",
      coreTags: ["LSY螺旋叶片/吊轴承", "V1FS/V2FS粉料蝶阀", "仓顶压力安全阀", "阻旋料位计", "流化助流气垫", "脉冲布袋除尘器"],
      partCount: 10
    },
    {
      id: "water-admixture",
      code: "SYS-04",
      name: "水与外加剂供给系统",
      en: "Water & Admixture Supply",
      summary: "包含清水离心泵、304/316不锈钢耐腐蚀外加剂泵、电动/气动蝶阀、电磁流量计、喷淋雾化喷嘴及高压清洗系统。",
      coreTags: ["外加剂不锈钢泵", "清水离心泵", "气动/电动蝶阀", "电磁流量计", "主机喷淋头", "高压清洗机总成"],
      partCount: 8
    },
    {
      id: "weighing-metering",
      code: "SYS-05",
      name: "高精度计量称重系统",
      en: "Weighing & Metering System",
      summary: "全系列S型拉式/剪切梁/柱式称重传感器、防浪涌接线盒、多通道称重仪表、称量斗气动放料阀及防尘软连接。",
      coreTags: ["S型称重传感器", "剪切梁传感器", "防浪涌接线盒", "称重控制仪表", "称斗软连接", "振动器/防风拉杆"],
      partCount: 8
    },
    {
      id: "pneumatic-air",
      code: "SYS-06",
      name: "气动执行与空压机系统",
      en: "Pneumatic & Compressed Air",
      summary: "空压机三滤与冷干机配件、气源三联件FRL、SC/DNC气缸、GT/AT蝶阀气动执行器、电磁换向阀及高压气管接头。",
      coreTags: ["SC/DNC标准气缸", "GT/AT气动执行器", "4V系列电磁阀", "气源三联件FRL", "螺杆空压机三滤", "PU高压气管接头"],
      partCount: 8
    },
    {
      id: "electrical-automation",
      code: "SYS-07",
      name: "电气控制与智能监控系统",
      en: "Electrical Control & Automation",
      summary: "工控机主机、PLC模块、触摸屏HMI、交流接触器/变频器/断路器、声光报警、接近/行程开关及料斗高清监控。",
      coreTags: ["PLC控制器模块", "变频器/软启动器", "接触器/热继电器", "行程/接近开关", "工控触摸屏", "高清监视器"],
      partCount: 8
    },
    {
      id: "environmental-aux",
      code: "SYS-08",
      name: "除尘环保与辅助设施系统",
      en: "Dust Collection & Environmental",
      summary: "覆盖主机/配料站覆膜滤筒脉冲除尘器、砂石分离机叶片筛网、压滤机滤板滤布、喷雾降尘喷嘴及冬夏温控组件。",
      coreTags: ["覆膜滤筒/滤袋", "脉冲电磁阀/控制仪", "砂石分离机叶片", "压滤机滤布滤板", "雾森降尘喷嘴", "冬季水箱电加热"],
      partCount: 8
    }
  ],

  parts: [
    // SYS-01 主机搅拌与耐磨系统 (12)
    {
      sku: "KZY-M01",
      system: "mixing-host",
      systemName: "主机搅拌系统",
      name: "高铬合金耐磨搅拌叶片（左/右/中/刮板）",
      material: "Cr15Mo / Cr20 / Cr26 高铬铸铁",
      specs: "硬度 HRC58-64 · 冲击韧性 ≥8 J/cm²",
      models: "JS500 / JS750 / JS1000 / JS1500 / JS2000 / JS3000 / JS4000",
      cycle: "4万–8万方混凝土（视骨料莫氏硬度）",
      desc: "精密金属型铸造并经淬火+回火热处理，流线型推料角设计减少抱轴粘料，适配三一、中联、徐工、仕高玛、南方路机等主流双卧轴主机。"
    },
    {
      sku: "KZY-M02",
      system: "mixing-host",
      systemName: "主机搅拌系统",
      name: "搅拌机槽体耐磨衬板（弧形/端/卸料门衬板）",
      material: "高铬铸铁 / Mn13高锰钢 / 聚氨酯复合",
      specs: "厚度 16–28mm · 沉头螺栓精密配合",
      models: "JS500–JS4000 / MAO / MSO / BHS DKX",
      cycle: "6万–12万方混凝土",
      desc: "提供A/B/C区弧形底衬板、左右端面扇形衬板及卸料门衬板全套配齐，支持来图/实测孔距定制非标加厚耐磨衬板。"
    },
    {
      sku: "KZY-M03",
      system: "mixing-host",
      name: "高韧性铸钢搅拌臂（左臂/右臂/中臂/刮臂）",
      systemName: "主机搅拌系统",
      material: "ZG35CrMo / QT600-3 球墨铸铁",
      specs: "内部UT探伤 · 夹角45°/60°/90°可选",
      models: "HZS50–HZS270 各品牌双卧轴主机",
      cycle: "15万–25万方（受严重冲击时核查裂纹）",
      desc: "采用高强度合金铸钢配合精密数控铣削键槽，抗折断与抗疲劳性能优异，避免大粒径卵石卡阻导致断臂停机。"
    },
    {
      sku: "KZY-M04",
      system: "mixing-host",
      systemName: "主机搅拌系统",
      name: "轴端密封总成（浮动油封环/迷宫密封/防尘圈）",
      material: "15Cr3Mo合金密封环 + 氟橡胶O型圈 + 耐磨轴套",
      specs: "耐压 ≥0.6MPa · 高温防漏浆多道阻隔",
      models: "仕高玛MAO/仕高玛2000-4500、三一、中联、建友JS系列",
      cycle: "6–12个月或每3–5万方重点检查",
      desc: "针对搅拌机最易发漏浆痛点，采用双道浮动油封+V型骨架油封+反向螺旋排浆槽+高压黄油阻隔四级密封结构，彻底保护主轴轴承。"
    },
    {
      sku: "KZY-M05",
      system: "mixing-host",
      systemName: "主机搅拌系统",
      name: "自动集中润滑电动油脂泵及递进式分油块",
      material: "高碳钢泵芯 + 铝合金阀体",
      specs: "工作压力 20–30MPa · DC24V / AC380V",
      models: "全系列 JS / SICOMA / BHS 主机",
      cycle: "泵芯与分配器 12–24个月校检",
      desc: "为轴端密封持续注入00#/0#极压锂基脂，解决传统单线阻尼堵塞导致某侧轴端缺油抱死问题，带低液位与过压报警输出。"
    },
    {
      sku: "KZY-M06",
      system: "mixing-host",
      systemName: "主机搅拌系统",
      name: "搅拌机行星减速机及主传动联轴器总成",
      material: "20CrMnTi渗碳淬火齿轮 + 球铁箱体",
      specs: "速比 22.4–36.8 · 齿面硬度 HRC58-62",
      models: "JS1000 / JS1500 / JS2000 / JS3000 / 仕高玛",
      cycle: "长期部件（首保500h换齿轮油，后每2000h）",
      desc: "原厂配套同尺寸安装法兰，低噪音、大扭矩，含输入梅花弹性联轴器、三角皮带（SPC/SPB）及输入输出油封包。"
    },
    {
      sku: "KZY-M07",
      system: "mixing-host",
      systemName: "主机搅拌系统",
      name: "液压卸料门油缸、手动应急泵及液压站总成",
      material: "45#调质活塞杆镀硬铬 + 进口格莱圈密封",
      specs: "额定压力 16MPa · 含电磁换向阀/溢流阀",
      models: "HZS60 / HZS90 / HZS120 / HZS180 / HZS240",
      cycle: "油缸密封包 12个月 · 液压油每2000h",
      desc: "支持半开/全开多档位行程开关定位卸料，配备停电手动应急泄压泵，确保满载断电时能迅速排空罐内混凝土防止凝结。"
    },
    {
      sku: "KZY-M08",
      system: "mixing-host",
      systemName: "主机搅拌系统",
      name: "气动卸料门气缸及连杆转轴组件",
      material: "硬质氧化铝合金缸筒 + 40Cr调质转轴",
      specs: "缸径 Φ125–Φ200mm · 双耳环/脚座安装",
      models: "JS500 / JS750 / JS1000 / 仕高玛部分机型",
      cycle: "密封圈 12个月",
      desc: "标配磁性开关感应位置，耐粉尘抗冲击，适配中小型商混站与工程拌和站气动卸料机构。"
    },
    {
      sku: "KZY-M09",
      system: "mixing-host",
      systemName: "主机搅拌系统",
      name: "卸料门限位接近开关与密封胶条",
      material: "耐磨耐油氯丁橡胶 + IP67电感式传感器",
      specs: "DC24V NPN/PNP · 检测距 8–15mm",
      models: "全品牌搅拌主机卸料门通用",
      cycle: "胶条 3–6个月",
      desc: "防止稀料或自密实混凝土从卸料门边缘滴漏，精确反馈开门/关门到位信号至工控PLC。"
    },
    {
      sku: "KZY-M10",
      system: "mixing-host",
      systemName: "主机搅拌系统",
      name: "搅拌机检修盖安全限位开关（防误启动锁）",
      material: "铸铝防水壳体 + 镀银双触点",
      specs: "IP67 · 强制断开机械联锁",
      models: "符合国家商混站安全生产强制规范",
      cycle: "24个月定期测试",
      desc: "检修人员打开主机顶盖清罐时强制切断主电机控制回路，杜绝误操作启动事故。"
    },
    {
      sku: "KZY-M11",
      system: "mixing-host",
      systemName: "主机搅拌系统",
      name: "主机轴承座与调心滚子轴承（22220–22240系列）",
      material: "GCr15轴承钢 · C3游隙",
      specs: "高径向/轴向重载冲击能力",
      models: "JS750–JS4000 主轴支撑端",
      cycle: "2–4年（取决于轴端密封维护）",
      desc: "提供剖分式与整体式主轴轴承座、紧定套、锁紧螺母及原装/一线品牌重型调心滚子轴承。"
    },
    {
      sku: "KZY-M12",
      system: "mixing-host",
      systemName: "主机搅拌系统",
      name: "高强沉头衬板螺栓与防松螺母套装",
      material: "10.9级 / 12.9级合金钢发黑处理",
      specs: "M16 / M20 / M24 方颈/内六角沉头",
      models: "各型号搅拌机衬板与叶片紧固",
      cycle: "随衬板/叶片同步更换（严禁重复使用疲劳螺栓）",
      desc: "配备防松碟形垫圈或尼龙锁紧螺母及耐腐防卡黄油帽，防止混凝土震动导致螺栓松脱打碎叶片。"
    },

    // SYS-02 骨料配料与输送系统 (10)
    {
      sku: "KZY-A01",
      system: "aggregate-conveying",
      systemName: "骨料配料输送",
      name: "配料机气动弧形门/直开闸门与衬板",
      material: "Q345B主体 + NM400耐磨衬板",
      specs: "单开门/双开门 · 附带限位挡板",
      models: "PLD800 / PLD1200 / PLD1600 / PLD2400 / PLD3200 / PLD4800",
      cycle: "衬板 6–12个月",
      desc: "开关动作敏捷不卡大石子，关门严密无漏砂现象，显著提升骨料动态计量精度。"
    },
    {
      sku: "KZY-A02",
      system: "aggregate-conveying",
      systemName: "骨料配料输送",
      name: "配料仓壁振动器（ZF/YZS系列）",
      material: "高强铸铁壳体 + 全铜耐高温线包",
      specs: "激振力 1.5–12kN · 380V 50Hz",
      models: "各类砂石骨料斗防起拱下料",
      cycle: "18–36个月",
      desc: "解决湿砂、石粉粘仓不起拱问题，配备防脱落减震安装底座。"
    },
    {
      sku: "KZY-A03",
      system: "aggregate-conveying",
      systemName: "骨料配料输送",
      name: "输送机槽型上托辊组、缓冲托辊及回程托辊",
      material: "无缝高频焊管 + 迷宫防水防尘轴承",
      specs: "Φ89 / Φ108 / Φ133mm · 带宽 650–1200mm",
      models: "平皮带机 / 斜皮带机通用",
      cycle: "12–24个月",
      desc: "缓冲托辊采用高弹性耐磨橡胶圈吸收落料冲击；旋转阻力小，密封防砂浆水侵入。"
    },
    {
      sku: "KZY-A04",
      system: "aggregate-conveying",
      systemName: "骨料配料输送",
      name: "外装式/油冷式电动滚筒与包胶传动滚筒",
      material: "人字形/菱形耐磨橡胶包胶 + 淬火齿轮",
      specs: "功率 7.5–55kW · 带逆止防倒转装置",
      models: "B650 / B800 / B1000 / B1200 斜皮带机",
      cycle: "包胶层 18–30个月",
      desc: "高摩擦系数防雨天打滑，内置逆止器防止满载斜皮带停机倒溜造成堆料。"
    },
    {
      sku: "KZY-A05",
      system: "aggregate-conveying",
      systemName: "骨料配料输送",
      name: "聚酯/尼龙橡胶输送带（平皮带/人字花纹斜带）",
      material: "EP150 / EP200 / NN200 高强骨架层",
      specs: "带宽 650 / 800 / 1000 / 1200mm · 4+2 / 5+2胶厚",
      models: "配料机平皮带及大倾角上料斜皮带",
      cycle: "24–48个月（支持现场热硫化或冷粘接头）",
      desc: "覆盖胶抗撕裂耐老化，支持18°–25°大倾角人字形挡边裙边定制，不撒料不滑料。"
    },
    {
      sku: "KZY-A06",
      system: "aggregate-conveying",
      systemName: "骨料配料输送",
      name: "双向拉绳开关与两级防跑偏开关",
      material: "IP67防水压铸铝外壳 + 微动开关",
      specs: "AC220V/380V · 带手动复位拨杆",
      models: "皮带输送机全线安全标配",
      cycle: "24个月功能点检",
      desc: "皮带跑偏超过12°报警、25°自动停机；沿线任意位置拉绳急停，保障巡检安全。"
    },
    {
      sku: "KZY-A07",
      system: "aggregate-conveying",
      systemName: "骨料配料输送",
      name: "聚氨酯/合金刮板皮带清扫器（头轮/空段）",
      material: "高耐磨聚氨酯 / 碳化钨合金刀头",
      specs: "弹簧恒压自动补偿调节",
      models: "B650–B1200 头部卸料及回程段",
      cycle: "刮板刀片 4–8个月",
      desc: "有效刮除粘附在皮带表面的湿砂水泥浆，防止托辊结块偏磨并减少站区扬尘撒料。"
    },
    {
      sku: "KZY-A08",
      system: "aggregate-conveying",
      systemName: "骨料配料输送",
      name: "提升机上料斗、轨道滚轮与防坠装置",
      material: "Q345B加厚斗体 + 40Cr淬火导轨轮",
      specs: "0.5m³–2.0m³ · 含斗门开闭滚轮与缓冲块",
      models: "HZS25 / HZS35 / HZS50 / HZS75 提升斗站",
      cycle: "滚轮 12个月 · 斗底衬板 12个月",
      desc: "解决提升斗站爬坡跑偏、斗门关不严及防断绳安全隐患，提升稳定静音。"
    },
    {
      sku: "KZY-A09",
      system: "aggregate-conveying",
      systemName: "骨料配料输送",
      name: "卷扬提升机钢丝绳、制动电机与电磁抱闸",
      material: "6×37+FC 镀锌航空/矿用高强钢丝绳",
      specs: "Φ14–Φ22mm · 破断拉力符合GB/T20118",
      models: "提升斗式工程搅拌站（JS500–JS1500）",
      cycle: "钢丝绳 6–12个月强制排查断丝",
      desc: "配套卷扬机抱闸摩擦片、上限位/防冲顶限位开关及双保险防松绳压板。"
    },
    {
      sku: "KZY-A10",
      system: "aggregate-conveying",
      systemName: "骨料配料输送",
      name: "骨料过渡斗/待料斗耐磨衬板（NM400/聚氨酯）",
      material: "NM400耐磨钢板 / 15mm高分子聚乙烯板",
      specs: "降噪防冲击 · 防湿砂粘斗壁",
      models: "主机上方骨料储料斗、斜皮带头漏斗",
      cycle: "12–24个月",
      desc: "解决雨季机制砂粘挂待料斗导致下料不净、影响配合比及混料的问题。"
    },

    // SYS-03 粉料储存与螺旋输送系统 (10)
    {
      sku: "KZY-P01",
      system: "powder-screw",
      systemName: "粉料与螺旋系统",
      name: "LSY螺旋输送机整机及分段螺旋叶片轴",
      material: "锰钢耐磨叶片（厚度6–10mm）",
      specs: "管径 Φ168 / Φ219 / Φ273 / Φ323mm",
      models: "水泥、粉煤灰、矿粉、膨胀剂输送",
      cycle: "叶片 18–36个月（视粉料磨蚀性）",
      desc: "采用变螺距防堵料结构，法兰精确同轴定位，支持3米至15米任意角度与长度组合。"
    },
    {
      sku: "KZY-P02",
      system: "powder-screw",
      systemName: "粉料与螺旋系统",
      name: "螺旋输送机吊轴承（中间悬吊轴承）与花键套",
      material: "铸铁/球铁壳体 + 粉末冶金自润滑轴瓦/密封轴承",
      specs: "适配 Φ168 / Φ219 / Φ273 / Φ323 螺旋机",
      models: "LSY系列通用（带注油嘴或免维护型）",
      cycle: "6–12个月重点维护",
      desc: "高密封防粉尘侵入设计，大幅降低吊轴承抱死断轴及异响故障，附带连接花键轴与定位螺栓。"
    },
    {
      sku: "KZY-P03",
      system: "powder-screw",
      systemName: "粉料与螺旋系统",
      name: "螺旋机头部万向节、头尾轴承座及斜齿轮减速箱",
      material: "40Cr合金钢十字轴 + 硬化斜齿轮箱",
      specs: "可调角度 0–45° · 油封+毛毡双密封",
      models: "LSY219 / LSY273 / LSY323 通用",
      cycle: "轴承与油封 12个月",
      desc: "解决螺旋机进料口与出料口万向球头万向节磨损旷动及减速机渗油问题。"
    },
    {
      sku: "KZY-P04",
      system: "powder-screw",
      systemName: "粉料与螺旋系统",
      name: "V1FS / V2FS 手动及气动粉料蝶阀（水泥蝶阀）",
      material: "高压压铸铝合金阀体 + 耐磨高分子阀板",
      specs: "DN150 / DN200 / DN250 / DN300",
      models: "水泥仓下料口、螺旋机接口、粉料秤放料口",
      cycle: "阀套密封圈 12–18个月",
      desc: "配焊接法兰或对夹法兰，耐磨密封圈可单独更换，启闭扭矩小，严密锁粉不漏灰。"
    },
    {
      sku: "KZY-P05",
      system: "powder-screw",
      systemName: "粉料与螺旋系统",
      name: "水泥仓顶压力安全阀（防爆压负压双功能阀）",
      material: "碳钢防锈壳体 + 不锈钢弹簧与配重盘",
      specs: "口径 Φ273mm · 正压开启+5000Pa / 负压-500Pa",
      models: "50t–500t 散装粉料筒仓标配",
      cycle: "每季度人工手动拨动防卡死",
      desc: "防止散装粉料罐车打灰超压爆仓或仓顶除尘器堵塞导致抽瘪筒仓的核心安全保障。"
    },
    {
      sku: "KZY-P06",
      system: "powder-screw",
      systemName: "粉料与螺旋系统",
      name: "水泥仓顶脉冲布袋/滤芯除尘器及原装滤芯",
      material: "聚酯覆膜滤料（PTFE）+ 镀锌骨架",
      specs: "过滤面积 24㎡ · 含脉冲反吹/振动电机清灰",
      models: "各型号立式/卧式水泥仓顶",
      cycle: "滤芯/滤袋 6–12个月（切忌受潮结块）",
      desc: "打灰时高效排空仓内空气并将粉尘阻留在仓内，杜绝仓顶冒灰环保处罚，提供单买滤芯与防雨罩配件。"
    },
    {
      sku: "KZY-P07",
      system: "powder-screw",
      systemName: "粉料与螺旋系统",
      name: "阻旋式料位计 / 重锤料位计（防粉尘缠绕型）",
      material: "铝合金防爆接线盒 + 不锈钢叶片与轴封",
      specs: "AC220V / DC24V · 含加长保护套管",
      models: "粉料仓高/低料位报警控制",
      cycle: "18–24个月",
      desc: "双重油封隔绝水泥粉尘进入电机减速腔，精准触发满仓声光报警与停止打灰联锁。"
    },
    {
      sku: "KZY-P08",
      system: "powder-screw",
      systemName: "粉料与螺旋系统",
      name: "破拱流化器（助流气垫/脉冲喷吹气嘴）",
      material: "烧结青铜 / 硅胶膜片单向气嘴",
      specs: "工作气压 0.2–0.6MPa · G1/4 / G3/8接口",
      models: "水泥仓锥斗防架桥助流下料",
      cycle: "12–24个月",
      desc: "利用压缩空气在锥斗内壁形成气膜流化层，快速疏通板结起拱的水泥与矿粉，确保螺旋机满管上料。"
    },
    {
      sku: "KZY-P09",
      system: "powder-screw",
      systemName: "粉料与螺旋系统",
      name: "散装水泥上灰管耐磨弯头、快速接头与球阀",
      material: "加厚无缝管 / 内衬陶瓷耐磨弯头",
      specs: "DN100（Φ108mm）· 4寸阴阳快速接头",
      models: "粉料罐底上灰立管与罐车接口",
      cycle: "弯头 24–36个月",
      desc: "解决上灰弯头长期受高速水泥颗粒冲刷磨穿漏灰难题，配高精度防漏垫圈与防误打锁。"
    },
    {
      sku: "KZY-P10",
      system: "powder-screw",
      systemName: "粉料与螺旋系统",
      name: "粉料称量软连接（硅胶布/耐磨帆布防尘套）",
      material: "双层硅胶涂覆玻纤布 + 不锈钢喉箍",
      specs: "Φ200 / Φ250 / Φ300 · 长度定制",
      models: "螺旋机出料口至粉料秤、粉料秤至主机",
      cycle: "6–12个月",
      desc: "兼具优良柔韧性（消除对电子秤称重的力传导干扰）与高气密耐压性，避免冲灰破袋。"
    },

    // SYS-04 水与外加剂供给系统 (8)
    {
      sku: "KZY-W01",
      system: "water-admixture",
      systemName: "水与外加剂系统",
      name: "搅拌站供水离心泵（大流量清水/回收水泵）",
      material: "铸铁/不锈钢叶轮 + 耐磨机械密封",
      specs: "3kW–11kW · 流量 25–80m³/h · 扬程 18–32m",
      models: "HZS50–HZS270 主机供水与配水",
      cycle: "机封 12个月",
      desc: "针对搅拌站回收压滤水含微量碱渣的特点强化轴封与叶轮抗磨性，配止回阀与底阀。"
    },
    {
      sku: "KZY-W02",
      system: "water-admixture",
      systemName: "水与外加剂系统",
      name: "SUS304/316不锈钢耐腐蚀外加剂泵（磁力/离心）",
      material: "304/316不锈钢泵头 + 氟橡胶密封",
      specs: "0.75kW–2.2kW · 耐聚羧酸减水剂/早强剂",
      models: "各类液体外加剂罐打入称量斗",
      cycle: "18–24个月",
      desc: "彻底防止酸碱性外加剂结晶腐蚀泵体卡死，提供全不锈钢法兰与防回流单向阀。"
    },
    {
      sku: "KZY-W03",
      system: "water-admixture",
      systemName: "水与外加剂系统",
      name: "液体气动蝶阀 / 气动球阀 / 防结晶角座阀",
      material: "不锈钢阀板 + EPDM/PTFE阀座",
      specs: "DN25 / DN40 / DN50 / DN80 / DN100",
      models: "水秤/外加剂秤进水与放料阀门",
      cycle: "阀座密封 12–18个月",
      desc: "关闭零滴漏！精准控制水与减水剂的粗称与精称，防止滴漏导致混凝土塌落度失控。"
    },
    {
      sku: "KZY-W04",
      system: "water-admixture",
      systemName: "水与外加剂系统",
      name: "电磁流量计 / 涡轮流量计（外加剂/水计量）",
      material: "PTFE衬里 + 316L/哈氏合金电极",
      specs: "4–20mA / RS485 / 脉冲输出 · 精度 ±0.5%",
      models: "水与外加剂辅助校验或直接计量",
      cycle: "24个月定期校准",
      desc: "实时监测液体流量与累计量，有效防止外加剂空管打空或管道结晶堵塞无报警。"
    },
    {
      sku: "KZY-W05",
      system: "water-admixture",
      systemName: "水与外加剂系统",
      name: "搅拌机高压喷淋水嘴 / 雾化喷淋管总成",
      material: "黄铜 / 304不锈钢广角扇形喷嘴",
      specs: "1/2寸 / 3/4寸外螺纹 · 防堵大通径",
      models: "JS500–JS4000 主机顶盖喷水管",
      cycle: "6–12个月清理或更换",
      desc: "实现加压水在罐内均匀雾化喷洒，冲洗主轴与罐壁粘料并缩短混凝土匀质搅拌时间。"
    },
    {
      sku: "KZY-W06",
      system: "water-admixture",
      systemName: "水与外加剂系统",
      name: "主机高压清洗柱塞泵与清洗管路组件",
      material: "铜泵头 + 陶瓷柱塞",
      specs: "压力 15–22MPa · 流量 15–25L/min",
      models: "搅拌主机自动高压水洗系统",
      cycle: "陶瓷柱塞水封 6–12个月",
      desc: "替代传统人工下罐敲渣，每班结束后自动高压冲洗叶片与搅拌臂残留混凝土。"
    },
    {
      sku: "KZY-W07",
      system: "water-admixture",
      systemName: "水与外加剂系统",
      name: "不锈钢Y型过滤器与外加剂透明视镜",
      material: "304不锈钢滤网（40–80目）+ 钢化硼硅玻璃",
      specs: "DN25–DN80 法兰/内丝接口",
      models: "外加剂泵前及电磁流量计前端保护",
      cycle: "每月拆洗滤网",
      desc: "拦截外加剂沉淀絮状物与杂物，保护泵叶轮及精密计量阀门不被卡堵。"
    },
    {
      sku: "KZY-W08",
      system: "water-admixture",
      systemName: "水与外加剂系统",
      name: "耐压钢丝软管与快装卡箍法兰垫片包",
      material: "EPDM三元乙丙橡胶 / 透明PVC钢丝增强管",
      specs: "Φ32–Φ110mm · 耐酸碱防爆裂",
      models: "液体称量斗软连接及管路减震",
      cycle: "12–18个月",
      desc: "消除液体泵启停水锤震动对称重传感器的影响，确保水秤和外加剂秤回零稳定。"
    },

    // SYS-05 高精度计量称重系统 (8)
    {
      sku: "KZY-S01",
      system: "weighing-metering",
      systemName: "计量称重系统",
      name: "S型拉压力称重传感器（水泥/水/外加剂秤）",
      material: "合金钢镀镍 / 不锈钢激光焊接密封",
      specs: "量程 50kg / 100kg / 200kg / 500kg / 1t / 2t · IP68",
      models: "各类吊挂式粉料秤、水秤、外加剂秤",
      cycle: "24–48个月（防电焊击穿与过载）",
      desc: "C3级高精度输出（2.0mV/V），抗偏载与温度漂移能力强，标配M12/M16关节轴承吊环。"
    },
    {
      sku: "KZY-S02",
      system: "weighing-metering",
      systemName: "计量称重系统",
      name: "剪切梁式称重传感器（骨料配料机称量斗）",
      material: "高强合金钢防水防潮灌封",
      specs: "量程 500kg / 1t / 2t / 3t / 5t · IP67",
      models: "PLD配料机、独立骨料斗、地磅过渡秤",
      cycle: "24–48个月",
      desc: "耐冲击抗侧向震动，适用于沙石大流量冲击工况，配压头与防倾覆限位螺杆。"
    },
    {
      sku: "KZY-S03",
      system: "weighing-metering",
      systemName: "计量称重系统",
      name: "不锈钢防浪涌称重接线盒（3/4/6/8线制）",
      material: "304不锈钢防水壳体 + 精密电位器",
      specs: "IP67 · 内置TVS防雷防浪涌保护",
      models: "多传感器并联信号汇总与偏载调平",
      cycle: "36个月",
      desc: "解决潮湿雨季接线盒受潮导致称重数值跳变、零点漂移故障，支持每路角差单独微调。"
    },
    {
      sku: "KZY-S04",
      system: "weighing-metering",
      systemName: "计量称重系统",
      name: "多通道数字称重仪表与称重变送器",
      material: "工业抗干扰金属面板",
      specs: "RS485 Modbus / 4–20mA · 采样频率 ≥100Hz",
      models: "适配中联/三一/思伟/博硕/山推工控系统",
      cycle: "36–60个月",
      desc: "高精度A/D转换，具备自动去皮、落差自动修正及欠称超称实时告警功能。"
    },
    {
      sku: "KZY-S05",
      system: "weighing-metering",
      systemName: "计量称重系统",
      name: "称量斗防风拉杆、关节轴承与限位螺栓",
      material: "304不锈钢杆端关节轴承 + 45#钢拉杆",
      specs: "M12 / M16 / M20 正反牙调节",
      models: "高空粉料秤、水秤防摇晃抗风稳秤",
      cycle: "18–24个月",
      desc: "防止风吹或罐内气流冲击导致粉料秤左右晃动、数字乱跳，保持垂直受力不卡滞。"
    },
    {
      sku: "KZY-S06",
      system: "weighing-metering",
      systemName: "计量称重系统",
      name: "水泥/矿粉秤量斗放料气动蝶阀与排气管",
      material: "铝合金气动蝶阀 + 透气除尘软管",
      specs: "DN200 / DN250 / DN300 · 配透气平衡袋",
      models: "粉料称量斗向主机投料口",
      cycle: "密封圈 12个月",
      desc: "配套均衡排气管消除主机内正压回吹对粉料秤准确度的干扰，加快放粉速度不挂壁。"
    },
    {
      sku: "KZY-S07",
      system: "weighing-metering",
      systemName: "计量称重系统",
      name: "称重信号四芯/六芯屏蔽电缆",
      material: "高密度铜网+铝箔双层屏蔽",
      specs: "RVVP 4×0.5 / 6×0.5mm² · 抗变频器干扰",
      models: "传感器至接线盒、接线盒至控制室",
      cycle: "随线路老化或鼠咬检查更换",
      desc: "有效隔绝主机电机与变频器强电磁干扰，保障微弱毫伏级称重信号传输零失真。"
    },
    {
      sku: "KZY-S08",
      system: "weighing-metering",
      systemName: "计量称重系统",
      name: "M1级铸铁/不锈钢标准校准砝码",
      material: "灰口铸铁防锈漆 / 304不锈钢",
      specs: "20kg / 25kg / 50kg / 500kg 标准手提砝码",
      models: "搅拌站日常计量自检与商检标定",
      cycle: "永久耐用（定期计量院检定）",
      desc: "保证每一方混凝土的水泥、外加剂、骨料配方精确度，降低原材料浪费并确保标号合格。"
    },

    // SYS-06 气动执行与空压机系统 (8)
    {
      sku: "KZY-Q01",
      system: "pneumatic-air",
      systemName: "气动与空压系统",
      name: "SC / DNC / MAL 标准气缸及专用密封修复包",
      material: "高强精拉铝合金缸筒 + 镀硬铬活塞杆",
      specs: "缸径 Φ50 / 63 / 80 / 100 / 125mm · 行程定制",
      models: "配料机门、待料斗门、卸料辅助门",
      cycle: "密封包 12个月",
      desc: "配备前后缓冲调节与磁性感应环，耐水泥粉尘耐磨防尘圈，支持整缸及单买修理包。"
    },
    {
      sku: "KZY-Q02",
      system: "pneumatic-air",
      systemName: "气动与空压系统",
      name: "GT / AT 系列齿轮齿条式气动执行器",
      material: "硬质阳极氧化铝挤出缸体",
      specs: "GT52 / GT63 / GT75 / GT92 / GT105 双作用",
      models: "驱动V1FS/V2FS粉料蝶阀与液体蝶阀",
      cycle: "24–36个月",
      desc: "输出扭矩平稳，顶部符合NAMUR标准可直接安装阀位回讯器与板式电磁阀。"
    },
    {
      sku: "KZY-Q03",
      system: "pneumatic-air",
      systemName: "气动与空压系统",
      name: "4V210 / 4V310 / 4V410 二位五通电磁换向阀",
      material: "高精度先导阀芯 + 铜芯防水线圈",
      specs: "DC24V / AC220V · 单电控/双电控",
      models: "亚德客/SMC规格通用阀岛与单阀",
      cycle: "12–24个月",
      desc: "换向灵敏不卡阀，附带消声器、节流接头与汇流板（4联至12联），支持低温防冻线圈。"
    },
    {
      sku: "KZY-Q04",
      system: "pneumatic-air",
      systemName: "气动与空压系统",
      name: "气源处理器三联件（FRL 过滤/调压/油雾器）",
      material: "金属防护罩聚碳酸酯杯 / 铝合金调压阀",
      specs: "AC2000 / AC3000 / AC4000 / AC5000 · 自动排水",
      models: "空压机总管路及配料机独立气路分支",
      cycle: "滤芯每6个月清洁或更换",
      desc: "高效滤除压缩空气中的冷凝水与油污杂质，防止冬季气缸和电磁阀结冰卡死。"
    },
    {
      sku: "KZY-Q05",
      system: "pneumatic-air",
      systemName: "气动与空压系统",
      name: "螺杆空压机三滤一油（空滤/油滤/油分/专用油）",
      material: "HV进口玻纤滤纸 + 合成空压机油",
      specs: "适配 7.5kW–37kW 螺杆机（阿特拉斯/英格索兰/开山等）",
      models: "搅拌站气源主机定期保养",
      cycle: "每2000小时标准维保",
      desc: "一站式配齐空压机年度保养耗材，降低排气含油量与高温跳机风险。"
    },
    {
      sku: "KZY-Q06",
      system: "pneumatic-air",
      systemName: "气动与空压系统",
      name: "冷冻式干燥机与储气罐安全阀/自动排水器",
      material: "不锈钢板翅换热器 + 黄铜安全阀",
      specs: "处理量 1.5–6.0m³/min · 露点 2–10℃",
      models: "商混站干燥无水气源保障",
      cycle: "安全阀每年校验一次",
      desc: "从源头彻底解决气路积水问题，大幅延长电磁阀、气缸及粉料助流系统寿命。"
    },
    {
      sku: "KZY-Q07",
      system: "pneumatic-air",
      systemName: "气动与空压系统",
      name: "高压PU气管、尼龙管与全铜金属快插接头",
      material: "聚氨酯PU / PA12尼龙 + 镀镍黄铜",
      specs: "Φ6 / Φ8 / Φ10 / Φ12 / Φ16mm · 耐压 1.2MPa",
      models: "全站气动控制管路布线",
      cycle: "户外暴晒管路 18–24个月",
      desc: "抗低温脆裂与紫外线老化，全铜锁爪快插接头不漏气不脱管。"
    },
    {
      sku: "KZY-Q08",
      system: "pneumatic-air",
      systemName: "气动与空压系统",
      name: "阀门限位开关盒（回讯器）与手拉阀",
      material: "压铸铝IP67防水防爆壳体",
      specs: "红绿机械可视开度指示 · 双微动开关",
      models: "安装在GT/AT气动蝶阀顶部",
      cycle: "24个月",
      desc: "同时向操作室电脑反馈蝴蝶阀“开到位/关到位”信号，并在现场一目了然判断阀门开闭状态。"
    },

    // SYS-07 电气控制与智能监控系统 (8)
    {
      sku: "KZY-E01",
      system: "electrical-automation",
      systemName: "电气与自控系统",
      name: "搅拌站PLC可编程控制器及模拟量/数字量模块",
      material: "工业级防尘防震电路板",
      specs: "兼容西门子S7-200/1200/1500、三菱FX、欧姆龙",
      models: "各型号搅拌站控制核心替代与扩容",
      cycle: "36–60个月",
      desc: "提供原装或高可靠兼容模块及程序备份恢复服务，解决I/O点烧毁、通讯中断问题。"
    },
    {
      sku: "KZY-E02",
      system: "electrical-automation",
      systemName: "电气与自控系统",
      name: "交流接触器、热过载继电器与塑壳断路器",
      material: "高银含量触点 + 阻燃壳体",
      specs: "9A–400A · 适配施耐德/正泰/ABB/德力西规格",
      models: "主机主电机、斜皮带、螺旋机、水泵动力柜",
      cycle: "主接触器触点每年检查",
      desc: "抗高频繁启停电弧烧蚀，保护主电机不过载烧包，提供成套配电柜元件清单配单。"
    },
    {
      sku: "KZY-E03",
      system: "electrical-automation",
      systemName: "电气与自控系统",
      name: "变频器与软启动器（主电机/斜皮带/螺旋机）",
      material: "独立风道防粉尘散热设计",
      specs: "5.5kW–110kW · 三相380V",
      models: "重载启动降电流冲击及精确调速控制",
      cycle: "定期吹扫散热风道",
      desc: "大幅降低大功率搅拌主机与斜皮带满载启动时的电网冲击，支持螺旋机精称变频降速防超差。"
    },
    {
      sku: "KZY-E04",
      system: "electrical-automation",
      systemName: "电气与自控系统",
      name: "控制室工业级操作台、急停按钮与中间继电器",
      material: "金属面板 + 24V直流隔离继电器组",
      specs: "14脚/8脚带LED指示 · 底座可插拔",
      models: "全站手动/自动切换控制面板",
      cycle: "高频继电器 12–24个月",
      desc: "将PLC弱电输出与外部交流接触器完全电气隔离，防止外部短路烧毁PLC主板。"
    },
    {
      sku: "KZY-E05",
      system: "electrical-automation",
      systemName: "电气与自控系统",
      name: "工控机主机（研华/研祥规格）与双屏工业显示器",
      material: "无风扇全封闭防尘机箱",
      specs: "多串口RS232/485 + 工业级固态硬盘",
      models: "安装混凝土生产管理软件（ERP/配料系统）",
      cycle: "36–60个月",
      desc: "24小时连续开机稳定运行，适配商混站高温高尘控制室环境。"
    },
    {
      sku: "KZY-E06",
      system: "electrical-automation",
      systemName: "电气与自控系统",
      name: "接近开关、行程开关与光电开关传感器包",
      material: "黄铜镀镍 / 不锈钢防水",
      specs: "M12 / M18 / M30 · DC24V / AC220V",
      models: "卸料门限位、提升斗极限位、罐车放料感应",
      cycle: "12–18个月",
      desc: "抗泥浆溅射与震动误触发，感应准确稳定。"
    },
    {
      sku: "KZY-E07",
      system: "electrical-automation",
      systemName: "电气与自控系统",
      name: "强光防尘监控摄像头（卸料口/骨料仓/主机内窥）",
      material: "IP67防水防尘金属壳 + 200万/400万高清",
      specs: "PoE供电 / 强逆光抑制 / 红外夜视",
      models: "监控搅拌罐车接料对位与料斗余料",
      cycle: "24–36个月",
      desc: "操作员无需离开控制室即可清晰查看罐车接料口、上料皮带及骨料仓存料实况。"
    },
    {
      sku: "KZY-E08",
      system: "electrical-automation",
      systemName: "电气与自控系统",
      name: "DC24V开关电源、控制变压器与声光报警器",
      material: "过载短路自动保护模组",
      specs: "5A / 10A / 20A 稳压电源 · 110dB声光警报",
      models: "电磁阀、称重仪表、料位报警供电",
      cycle: "24–36个月",
      desc: "提供纯净稳定的24V直流电源，杜绝电压波动引发电磁阀吸合无力或系统重启。"
    },

    // SYS-08 除尘环保与辅助设施系统 (8)
    {
      sku: "KZY-H01",
      system: "environmental-aux",
      systemName: "除尘环保系统",
      name: "主机及待料斗脉冲除尘器（含防静电覆膜滤筒）",
      material: "PTFE覆膜聚酯无纺布 + 碳钢喷塑箱体",
      specs: "Φ325×660mm / Φ160×600mm 滤筒 · 含骨架",
      models: "搅拌楼主机收尘、骨料下料口收尘",
      cycle: "滤筒 6–12个月",
      desc: "过滤精度达0.3微米，拒水防油不易板结糊袋，确保搅拌站厂界粉尘排放达标环保验收。"
    },
    {
      sku: "KZY-H02",
      system: "environmental-aux",
      systemName: "除尘环保系统",
      name: "脉冲电磁阀（淹没式/直角式）与脉冲控制仪",
      material: "压铸铝阀体 + 耐油耐寒膜片",
      specs: "1寸 / 1.5寸 / 2寸 · 6–24路可编程控制仪",
      models: "仓顶除尘器及主楼脉冲反吹清灰系统",
      cycle: "膜片 12–18个月",
      desc: "喷吹清灰瞬间爆发力强、气耗低，解决除尘器阻力升高憋灰冒烟难题。"
    },
    {
      sku: "KZY-H03",
      system: "environmental-aux",
      systemName: "除尘环保系统",
      name: "砂石分离机螺旋叶片、筛网筒与耐磨轴承座",
      material: "高锰钢 / NM400耐磨衬条 + 304筛网",
      specs: "滚筒式 / 螺旋式分离机全套易损件",
      models: "处理站内退料及罐车洗车废水废渣",
      cycle: "衬条/叶片 6–12个月",
      desc: "实现混凝土残渣石子、砂子与泥浆水高效分离零排放，配件耐酸碱耐砂石磨耗。"
    },
    {
      sku: "KZY-H04",
      system: "environmental-aux",
      systemName: "除尘环保系统",
      name: "浆水压滤机滤板、隔膜板与高强丙纶滤布",
      material: "增强聚丙烯（PP）滤板 + 单丝防堵滤布",
      specs: "800×800 / 1000×1000 / 1250×1250mm",
      models: "商混站废浆泥水压滤成饼回用清水",
      cycle: "滤布 3–6个月",
      desc: "透水性好、卸饼剥离快、不易堵塞，帮助搅拌站实现生产废水100%循环利用。"
    },
    {
      sku: "KZY-H05",
      system: "environmental-aux",
      systemName: "除尘环保系统",
      name: "料场高压喷雾降尘喷嘴、柱塞泵与电磁控水阀",
      material: "红宝石/不锈钢微雾喷头 + 铜管件",
      specs: "工作压力 4–7MPa · 雾滴 5–15μm",
      models: "骨料堆场、进出料道、车辆冲洗通道降尘",
      cycle: "喷嘴定期防垢清洗",
      desc: "高效抑尘不打湿骨料导致含水率波动，助力绿色三星环保示范搅拌站建设。"
    },
    {
      sku: "KZY-H06",
      system: "environmental-aux",
      systemName: "除尘环保系统",
      name: "离心引风机与耐磨防爆风叶轮",
      material: "Q345耐磨碳钢动平衡叶轮",
      specs: "2.2kW–15kW · 风量 3000–18000m³/h",
      models: "主机脉冲除尘器与皮带廊道抽尘",
      cycle: "轴承 18–24个月",
      desc: "经过G4.0级高精度动平衡校正，风压足、震动小、低噪音运行。"
    },
    {
      sku: "KZY-H07",
      system: "environmental-aux",
      systemName: "除尘环保系统",
      name: "搅拌站冬季水箱电加热管与智能温控箱",
      material: "SUS316L防垢不锈钢加热棒",
      specs: "3kW / 6kW / 9kW / 12kW · 380V带漏保",
      models: "冬季施工混凝土拌合热水加热",
      cycle: "12–24个月定期除垢",
      desc: "保障高寒及西南高原冬季施工混凝土出机温度达标，防冻防干烧多重保护。"
    },
    {
      sku: "KZY-H08",
      system: "environmental-aux",
      systemName: "除尘环保系统",
      name: "主楼外封隔音彩钢密封条与接料防溅橡胶帘",
      material: "高弹抗老化EPDM橡胶 / 夹布耐磨胶板",
      specs: "厚度 8–15mm · 宽度按需裁切",
      models: "卸料口接料斗、主楼缝隙降噪封尘",
      cycle: "12–24个月",
      desc: "防止混凝土罐车接料瞬间飞溅撒料，降低主楼周边噪音与粉尘外溢。"
    }
  ],

  compatibilityMatrix: [
    {
      stationModel: "HZS25 / HZS35",
      hostModel: "JS500 / JS750",
      hostCapacity: "0.5m³ / 0.75m³",
      bladeCount: "14–16 片 (高铬 Cr15/Cr20)",
      linerType: "弧形板 + 端板 + 门板 (约24–30块)",
      screwSpec: "LSY168 / LSY219",
      scaleLoad: "水泥秤 300–500kg (S型传感器)",
      brands: "建友、方圆、长城、三一、中联小型工程站"
    },
    {
      stationModel: "HZS50 / HZS60",
      hostModel: "JS1000 / MAO1500",
      hostCapacity: "1.0m³",
      bladeCount: "18–24 片 (Cr20 高铬合金)",
      linerType: "弧形衬板 + 左右侧衬板 (约36–44块)",
      screwSpec: "LSY219 / LSY273",
      scaleLoad: "水泥秤 500–800kg · 骨料秤 2t×4",
      brands: "三一、中联、徐工、仕高玛、南方路机"
    },
    {
      stationModel: "HZS75 / HZS90",
      hostModel: "JS1500 / MAO2250",
      hostCapacity: "1.5m³",
      bladeCount: "24–28 片 (Cr20/Cr26 高铬)",
      linerType: "加厚高铬弧形衬板 (约44–56块)",
      screwSpec: "LSY273",
      scaleLoad: "水泥秤 1000kg · 骨料秤 3t×4",
      brands: "三一、中联、徐工、山推建友、仕高玛"
    },
    {
      stationModel: "HZS120 / HZS150",
      hostModel: "JS2000 / MAO3000",
      hostCapacity: "2.0m³",
      bladeCount: "28–32 片 (Cr26 耐磨高铬)",
      linerType: "重型22–25mm高铬衬板 (约56–68块)",
      screwSpec: "LSY273 / LSY323",
      scaleLoad: "水泥秤 1500kg · 骨料秤 3t–5t×4",
      brands: "三一HZS120、中联120、南方路机HZS120、仕高玛2000"
    },
    {
      stationModel: "HZS180 / HZS240",
      hostModel: "JS3000 / MAO4500 / BHS DKX3.0",
      hostCapacity: "3.0m³",
      bladeCount: "36–44 片 (Cr26 / 复合高铬)",
      linerType: "重型25–28mm高铬衬板 (约68–84块)",
      screwSpec: "LSY323 (大排量)",
      scaleLoad: "水泥秤 2000kg · 骨料秤 5t×4",
      brands: "三一180/240、中联180/240、徐工、仕高玛3000、BHS"
    },
    {
      stationModel: "HZS270 / 特大型水工站",
      hostModel: "JS4000 / MAO6000 / 4.0–4.5m³",
      hostCapacity: "4.0m³–4.5m³",
      bladeCount: "44–52 片 (超硬Cr26+碳化钨定制)",
      linerType: "特厚高铬锰钢复合衬板",
      screwSpec: "LSY323 双管并列或大扭矩定制",
      scaleLoad: "水泥秤 2500–3000kg · 骨料秤 7.5t×4",
      brands: "大型高铁梁场、水电水利工程站、特大型商混站"
    }
  ],

  guides: [
    {
      id: "shaft-seal-leakage",
      tag: "核心维修白皮书",
      readTime: "6 分钟深度阅读",
      title: "双卧轴搅拌机轴端密封漏浆原因排查与彻底根治方案",
      summary: "轴端漏浆是搅拌站最高发、危害最大的故障之一，一旦水泥浆侵入主轴轴承会导致减速机及主轴抱死。本文给出从油封选型、间隙调整到集中润滑压力校核的完整排查矩阵。",
      points: [
        "四道典型原因：1）集中润滑分油块堵塞或泵压力不足（正常需≥18MPa）；2）浮动油封环装反或O型圈老化失去弹性；3）主轴轴套磨损出现沟槽；4）混凝土装载超方导致液面长期淹没轴头。",
        "黄金更换法则：每次更换浮动油封环时，必须同步测量耐磨轴套径向跳动与表面光洁度，并清洗递进式分配器内陈旧结块黄油。",
        "润滑脂选型规范：冬季高寒或低温地区建议改用00#或000#半流体极压锂基脂，防止管路冻堵。"
      ]
    },
    {
      id: "blade-liner-selection",
      tag: "耐磨材质选型",
      readTime: "5 分钟深度阅读",
      title: "搅拌叶片与衬板材质对比：Cr15、Cr20、Cr26 与高锰钢如何选？",
      summary: "不同地区骨料（河卵石、花岗岩、玄武岩机制砂、石灰石）硬度差异巨大，盲目选用普通铸铁或单一锰钢会大幅拉高单方混凝土配件成本。",
      points: [
        "Cr20/Cr26 高铬合金铸铁（HRC58-64）：抗磨粒磨损能力极强，最适合花岗岩、玄武岩机制砂与高标号混凝土工况，使用寿命可达普通合金的2–3倍。",
        "Mn13 高锰钢：具备加工硬化特性，抗大粒径卵石高冲击不易碎裂，推荐用于水利工程大石子、重载粗骨料搅拌衬板。",
        "间隙调整标准：新装叶片与衬板间隙应控制在 5–8mm；当间隙磨损超过 15mm 时应及时推进调节孔位或更换，否则易造成抱轴和搅拌不均。"
      ]
    },
    {
      id: "weighing-calibration",
      tag: "计量精准控制",
      readTime: "5 分钟深度阅读",
      title: "混凝土搅拌站称重系统误差超标、数字跳变排查与标定指南",
      summary: "计量不准不仅直接影响混凝土28天抗压强度合格率，还会造成水泥、减水剂等高价值原材料隐性亏损。系统化梳理机械干涉与电气故障定位步骤。",
      points: [
        "机械干涉排查（占故障70%）：检查称斗软连接是否绷紧、防风拉杆是否卡死、限位螺栓间隙（应留3–5mm）、称斗排气管是否堵塞产生憋压。",
        "电气故障定位：使用万用表测量传感器激励电压（通常DC10V/12V）及信号输出毫伏值（空载零点应在额定输出±2%内），排查接线盒是否受潮。",
        "周期标定建议：水秤与外加剂秤建议每周空零点核查、每月标准砝码校验；水泥秤与骨料秤每季度或更换传感器后必须执行三点线性标定。"
      ]
    },
    {
      id: "powder-silo-screw",
      tag: "粉料系统运维",
      readTime: "4 分钟深度阅读",
      title: "水泥仓打灰爆仓预防与螺旋输送机卡堵断轴维护要点",
      summary: "散装罐车高压打灰和螺旋机长时间停机结块，是引发环保冒灰和安全事故的高发点。建立仓顶安全阀、除尘器与螺旋吊轴承三道防线。",
      points: [
        "防止仓顶冒灰与爆仓：每次打灰前必须启动仓顶脉冲除尘器振打/反吹；每季度人工校验仓顶压力安全阀配重盘是否灵活起跳。",
        "螺旋机吊轴承延寿技巧：保持每次连续上料后尽量排空斜管尾部积料，定期检查中间吊轴承注油状况；安装变螺距叶片可显著降低进料段堵料扭矩。",
        "潮湿天气防结块：雨季停机超过48小时，应排空螺旋机内水泥，并检查V1FS手动/气动蝶阀密封圈是否破损进潮。"
      ]
    },
    {
      id: "pneumatic-winter",
      tag: "气动与阀门运维",
      readTime: "4 分钟深度阅读",
      title: "气动蝶阀关闭不严与低温天气电磁阀结冰卡滞解决方案",
      summary: "气动系统占搅拌站停机故障的30%以上，多源于压缩空气含水含油及气缸密封老化。从气源处理到执行器扭矩匹配全面解析。",
      points: [
        "气源除水核心：螺杆空压机后必须配置储气罐自动排水器+冷冻式干燥机+FRL气源三联件，保证进入电磁阀的压缩空气干燥无水。",
        "蝶阀漏料原因：检查V1FS/V2FS阀套橡胶圈是否被粗颗粒磨损，或气动执行器GT输出扭矩不足（供气压力需稳定在 0.55–0.75MPa）。",
        "紧急处理：气温低于0℃时每日早班排空储气罐积水，必要时为FRL三联件及主电磁阀岛加装电伴热带。"
      ]
    },
    {
      id: "spare-parts-inventory",
      tag: "站长备件规划",
      readTime: "6 分钟深度阅读",
      title: "商混站与工程拌和站“零停机”常备易损件清单与储备定额",
      summary: "混凝土生产具有连续不可中断特性，罐车等待时单小时停机损失远超配件本身价值。四川鲲之跃为您整理双线120/180站科学备件储备模型。",
      points: [
        "A类必储急用件（2小时内必须能换上）：电磁换向阀(4V210/310)各2个、常见行程/接近开关4个、S型称重传感器1–2只、轴端密封包1套、气缸密封包2套、交流接触器/中间继电器若干。",
        "B类计划更换件（按方量周期备货）：高铬搅拌叶片1套、槽体弧形/端衬板1套、仓顶除尘滤芯1套、螺旋机吊轴承2套、外加剂泵机封2套。",
        "C类紧急调拨件（依托区域现货仓）：行星减速机总成、电动滚筒、整根螺旋输送机——可通过四川鲲之跃成都青白江仓储中心实现省内当日/次日达。"
      ]
    }
  ],

  faqs: [
    {
      q: "四川鲲之跃建筑工程机械有限公司供应哪些品牌的混凝土搅拌站配件？",
      a: "四川鲲之跃全系供应并兼容三一重工（SANY）、中联重科（Zoomlion）、徐工（XCMG）、南方路机（NFLG）、仕高玛（SICOMA）、BHS、山推建友（Janeoo）、方圆集团、利勃海尔等国内外主流混凝土搅拌站（HZS25–HZS270）及双卧轴/立轴行星搅拌主机（JS500–JS4000）全系统零配件。"
    },
    {
      q: "如何确保购买的搅拌叶片、衬板、轴端密封与我方现有搅拌站完全匹配？",
      a: "只需提供以下任意一项信息即可实现零误差选型：1）搅拌站/主机品牌及型号（如三一HZS120、仕高玛MAO3000等）；2）原配件照片与关键孔距/尺寸实测值；3）主机铭牌照片。添加微信或致电 19950216717，我们的技术工程师可在15分钟内为您核对图纸与实物尺寸并出具报价清单。"
    },
    {
      q: "高铬合金（Cr20/Cr26）耐磨叶片和普通合金叶片寿命差多少？",
      a: "在机制砂、花岗岩及高标号混凝土高磨损工况下，经过正规淬火+回火热处理的 Cr20/Cr26 高铬合金叶片表面硬度可达 HRC58-64，实际单套寿命可达 4万–8万方混凝土，是普通铸铁或低铬叶片的 2 至 3 倍，显著减少下罐更换频次与人工停机成本。"
    },
    {
      q: "四川鲲之跃有哪些仓库？发货时效和售后上门服务覆盖哪些地区？",
      a: "公司在四川（成都青白江区大同西路大同工业园2号1栋1层6）、重庆、河南、安徽均建有大型配件现货仓库，四仓联动就近发运，覆盖周边及全国多数地区可实现24小时内送达；同时售后部拥有30余名专业技术工程师，提供搅拌站上门维修、安装调试、设备改造、易损件更换及免费搅拌站故障技术咨询服务（热线/微信：19950216717）。"
    },
    {
      q: "是否支持工程项目部按月/按批次整站易损件打包报价与开票？",
      a: "支持。针对高铁梁场、水电站、高速公路标段及大型商混站客户，我们可提供全站易损件年度储备方案、BOM清单整单配货、对公合同及正规增值税专用发票，确保项目部合规采购、配件品质可追溯。"
    },
    {
      q: "搅拌机轴端密封老是漏浆怎么办？只换油封能解决吗？",
      a: "如果发现轴端漏浆，切勿仅更换单只外层油封。必须同步检查三项核心点：1）主轴耐磨轴套是否磨出深槽；2）自动集中润滑电动油泵及递进式分油块是否堵塞导致缺油；3）浮动油封环及O型圈弹力是否失效。建议采用四川鲲之跃成套轴端密封总成+轴套同步更换，并清洗润滑油路。"
    }
  ]
};
