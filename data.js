(function () {
  const HC = (window.HC = window.HC || {});

  HC.offices = [
    {
      id: 'beijing', city: '北京', en: 'BEIJING', tag: '总部', district: '朝阳区 · 国贸 CBD',
      address: '北京市朝阳区建国门外大街 1 号国贸大厦 A 座 36 层', phone: '010-8588 6120',
      director: '顾明远', directorTitle: '主任合伙人', founded: '2008', lawyers: 86,
      focus: ['重大商事争议', '刑事辩护', '资本市场'],
      intro: '汉宸总部，统筹全国六所重大复杂项目与跨区域协同。',
      kpi: { openCases: 46, deltaCases: '+5', collection: 386.2, target: 470, satisfaction: 98.9, trend: [26, 31, 29, 38, 35, 42, 46], collectionTrend: [42, 55, 48, 62, 70, 76, 82] },
      cases: [
        { id: 'bj-1', no: '（2026）京01民初482号', title: '华辰控股与中科置业股权转让纠纷', type: '商事争议', client: '华辰控股集团', lead: '顾明远', amount: 8600, amountText: '8,600 万元', stage: '一审审理', progress: 62, dueInDays: 2, status: '待开庭', nextNode: '第二次庭前会议', opened: '2026-09-18', summary: '围绕标的公司估值调整机制及股权转让款支付条件产生的重大商事争议，涉及反诉与财产保全。' },
        { id: 'bj-2', no: '（2026）京02刑初117号', title: '某科技公司高管职务侵占案', type: '刑事辩护', client: '周某', lead: '宋知衡', amount: 1200, amountText: '涉案 1,200 万元', stage: '审查起诉', progress: 45, dueInDays: 1, status: '进行中', nextNode: '提交不起诉法律意见', opened: '2026-10-26', summary: '针对资金往来性质与主观故意的核心争点，完成电子数据取证审查并提交不起诉法律意见。' },
        { id: 'bj-3', no: 'HCH-BJ-2026-063', title: '星澜医药并购云禾生物专项法律服务', type: '公司与并购', client: '星澜医药', lead: '许清和', amount: 3200, amountText: '交易额 3.2 亿元', stage: '尽职调查', progress: 74, dueInDays: 5, status: '进行中', nextNode: '交割文件定稿', opened: '2026-11-02', summary: '提供法律尽调、交易架构设计、知识产权核查及交割文件起草的全流程并购服务。' },
        { id: 'bj-4', no: '（2026）京0115民初9032号', title: '建设工程价款优先受偿权纠纷', type: '建设工程', client: '京诚建工', lead: '顾明远', amount: 540, amountText: '540 万元', stage: '已结案', progress: 100, dueInDays: 28, status: '已结案', nextNode: '结案归档', opened: '2026-04-11', summary: '代理施工方主张建设工程价款优先受偿权，一审全面胜诉并完成回款。' }
      ],
      schedules: [
        { dayOffset: 0, time: '09:30', type: '开庭', title: '华辰控股股权转让纠纷 · 第二次庭前会议', place: '北京市第一中级人民法院 第12法庭', caseId: 'bj-1', duration: '90 分钟' },
        { dayOffset: 0, time: '14:00', type: '会议', title: '星澜医药并购项目交割协调会', place: '北京事务所 · 36F 会议室 A', caseId: 'bj-3', duration: '60 分钟' },
        { dayOffset: 1, time: '10:00', type: '会见', title: '职务侵占案当事人会见', place: '北京市海淀区看守所', caseId: 'bj-2', duration: '60 分钟' },
        { dayOffset: 2, time: '15:30', type: '签约', title: '年度常年法律顾问续约', place: '国贸大厦 A 座 36 层 · 贵宾厅', caseId: '', duration: '45 分钟' },
        { dayOffset: 4, time: '09:00', type: '研讨', title: '跨境争议解决内部案例复盘', place: '北京事务所 · 中庭', caseId: '', duration: '120 分钟' }
      ],
      todos: [
        { id: 'bj-t1', title: '提交华辰控股第二次庭前会议证据目录', priority: '紧急', dueInDays: 0, tag: '案件', done: false },
        { id: 'bj-t2', title: '审核星澜医药交割文件清单', priority: '高', dueInDays: 0, tag: '并购', done: false },
        { id: 'bj-t3', title: '确认周某案不起诉法律意见书终稿', priority: '紧急', dueInDays: 1, tag: '刑事', done: false },
        { id: 'bj-t4', title: '回复中科置业代理意见函', priority: '高', dueInDays: 1, tag: '函件', done: false },
        { id: 'bj-t5', title: '审批团队 11 月工时与办案报销', priority: '普通', dueInDays: 2, tag: '行政', done: false },
        { id: 'bj-t6', title: '更新总部开放日嘉宾名单', priority: '普通', dueInDays: 3, tag: '品牌', done: true }
      ],
      clients: [
        { id: 'bj-c1', name: '华辰控股集团', industry: '综合投资', contact: '林蔚', phone: '138 1026 ****', level: 'A', matters: 4, fee: 1860, since: '2021', note: '集团及下属 6 家子公司常年法律顾问，重点覆盖并购、争议解决与合规。' },
        { id: 'bj-c2', name: '星澜医药', industry: '生物医药', contact: '顾清', phone: '139 1188 ****', level: 'A', matters: 2, fee: 620, since: '2024', note: '创新药企业，持续提供并购交易、License-out 及数据合规服务。' },
        { id: 'bj-c3', name: '京诚建工', industry: '建筑工程', contact: '韩立', phone: '136 0129 ****', level: 'B', matters: 3, fee: 280, since: '2022', note: '长期代理建设工程价款、工期索赔及分包合同争议。' }
      ],
      documents: [
        { id: 'bj-d1', title: '华辰控股股权转让纠纷代理意见书', type: '代理词', caseNo: '（2026）京01民初482号', updated: '今天 10:24', status: '待审阅' },
        { id: 'bj-d2', title: '周某涉嫌职务侵占罪不起诉法律意见书', type: '法律意见书', caseNo: '（2026）京02刑初117号', updated: '昨天 18:05', status: '待审阅' },
        { id: 'bj-d3', title: '星澜医药收购云禾生物股权转让协议（修订稿）', type: '合同审查', caseNo: 'HCH-BJ-2026-063', updated: '12月16日', status: '已定稿' },
        { id: 'bj-d4', title: '关于华辰控股财产保全申请的补充说明', type: '申请书', caseNo: '（2026）京01民初482号', updated: '12月15日', status: '已定稿' }
      ],
      invoices: [
        { id: 'bj-i1', no: '京字 2026-1182', client: '华辰控股集团', matter: '股权转让纠纷一审代理费', amount: 186, paid: 120, dueInDays: 5 },
        { id: 'bj-i2', no: '京字 2026-1096', client: '星澜医药', matter: '并购专项法律服务费（第二期）', amount: 96, paid: 96, dueInDays: -6 },
        { id: 'bj-i3', no: '京字 2026-1150', client: '京诚建工', matter: '建设工程价款纠纷代理费', amount: 58, paid: 20, dueInDays: -2 },
        { id: 'bj-i4', no: '京字 2026-1201', client: '华辰控股集团', matter: '2026 年第四季度常年顾问费', amount: 40, paid: 0, dueInDays: 12 }
      ],
      activities: [
        { who: '顾明远律师团队', text: '提交了华辰控股案代理意见书（第三稿）', time: '2 小时前', tone: 'purple' },
        { who: '许清和律师', text: '上传星澜医药法律尽调清单', time: '今天 09:10', tone: 'gold' },
        { who: '北京事务所', text: '周例会纪要已同步至知识库', time: '昨天 18:40', tone: 'blue' }
      ],
      notifications: [
        { id: 'bj-n1', title: '华辰控股案庭前会议提醒', text: '明天 09:30 于北京市第一中级人民法院第 12 法庭', time: '10 分钟前', unread: true },
        { id: 'bj-n2', title: '星澜医药并购项目新动态', text: '客户方已确认交割文件清单第二轮反馈', time: '1 小时前', unread: true },
        { id: 'bj-n3', title: '费用回款提醒', text: '京诚建工账单已超过约定付款日 2 天', time: '今天 08:30', unread: false }
      ]
    },
    {
      id: 'hefei', city: '合肥', en: 'HEFEI', tag: '直营事务所', district: '蜀山区 · 政务文化新区',
      address: '合肥市蜀山区潜山路 1111 号华润大厦 B 座 28 层', phone: '0551-6288 3160',
      director: '周砚秋', directorTitle: '高级合伙人', founded: '2014', lawyers: 42,
      focus: ['建设工程', '知识产权', '合规与风控'],
      intro: '深耕皖中，聚焦科创企业与先进制造的法律需求。',
      kpi: { openCases: 28, deltaCases: '+3', collection: 168.5, target: 240, satisfaction: 97.8, trend: [18, 21, 20, 24, 23, 26, 28], collectionTrend: [28, 34, 42, 46, 55, 62, 71] },
      cases: [
        { id: 'hf-1', no: '（2026）皖01民终2167号', title: '皖江新材与徽商物流买卖合同纠纷', type: '民商事争议', client: '皖江新材', lead: '周砚秋', amount: 1280, amountText: '1,280 万元', stage: '二审审理', progress: 68, dueInDays: 3, status: '待开庭', nextNode: '二审开庭', opened: '2026-08-12', summary: '围绕货物质量标准与违约金计算方式提起上诉，重点论证检验期间约定效力。' },
        { id: 'hf-2', no: 'HCH-HF-2026-041', title: '合创智能核心专利无效宣告应对', type: '知识产权', client: '合创智能', lead: '程亦安', amount: 450, amountText: '450 万元', stage: '口审准备', progress: 55, dueInDays: 4, status: '进行中', nextNode: '口头审理', opened: '2026-10-09', summary: '针对竞争对手提起的发明专利无效宣告请求，制定权利要求修改及答辩策略。' },
        { id: 'hf-3', no: 'HCH-HF-2026-058', title: '江淮建投 EPC 总承包合同合规审查', type: '合规与风控', client: '江淮建投', lead: '周砚秋', amount: 1800, amountText: '项目额 18 亿元', stage: '意见出具', progress: 80, dueInDays: 1, status: '进行中', nextNode: '提交合规意见书', opened: '2026-11-03', summary: '对联合体投标、分包管理及变更索赔条款进行全流程合规审查。' },
        { id: 'hf-4', no: '（2026）皖0104民初7715号', title: '某餐饮连锁特许经营合同纠纷', type: '民商事争议', client: '徽味坊', lead: '程亦安', amount: 86, amountText: '86 万元', stage: '已结案', progress: 100, dueInDays: 20, status: '已结案', nextNode: '结案归档', opened: '2026-05-20', summary: '代理品牌方处理加盟商解除合同争议，法院驳回对方主要诉请。' }
      ],
      schedules: [
        { dayOffset: 0, time: '10:00', type: '会议', title: '江淮建投合规意见终稿评审', place: '合肥事务所 · 28F 会议室', caseId: 'hf-3', duration: '60 分钟' },
        { dayOffset: 0, time: '15:00', type: '准备', title: '皖江新材买卖合同纠纷二审庭前准备', place: '合肥事务所 · 模拟法庭', caseId: 'hf-1', duration: '90 分钟' },
        { dayOffset: 1, time: '09:30', type: '口审', title: '合创智能专利无效口头审理', place: '国家知识产权局复审无效审理部（线上）', caseId: 'hf-2', duration: '120 分钟' },
        { dayOffset: 2, time: '14:30', type: '签约', title: '皖江新材二审委托补充协议签署', place: '华润大厦 B 座 28 层', caseId: 'hf-1', duration: '30 分钟' },
        { dayOffset: 3, time: '10:00', type: '拜访', title: '江淮建投法务部季度回访', place: '客户现场 · 滨湖新区', caseId: '', duration: '60 分钟' }
      ],
      todos: [
        { id: 'hf-t1', title: '提交江淮建投合规意见书终稿', priority: '紧急', dueInDays: 0, tag: '合规', done: false },
        { id: 'hf-t2', title: '整理合创智能专利口审权利要求修改稿', priority: '高', dueInDays: 0, tag: '知产', done: false },
        { id: 'hf-t3', title: '向皖江新材反馈二审庭审预案', priority: '高', dueInDays: 1, tag: '案件', done: false },
        { id: 'hf-t4', title: '归档徽味坊特许经营案裁判文书', priority: '普通', dueInDays: 2, tag: '归档', done: false },
        { id: 'hf-t5', title: '安排安徽大学法学院实习生带教计划', priority: '普通', dueInDays: 4, tag: '行政', done: false },
        { id: 'hf-t6', title: '更新合肥所知识产权案例库', priority: '普通', dueInDays: 1, tag: '知识库', done: true }
      ],
      clients: [
        { id: 'hf-c1', name: '皖江新材', industry: '新材料', contact: '汪磊', phone: '139 5608 ****', level: 'A', matters: 3, fee: 560, since: '2022', note: '主营高端合金材料，长期顾问及供应链争议处理客户。' },
        { id: 'hf-c2', name: '合创智能', industry: '智能制造', contact: '戴宁', phone: '138 6612 ****', level: 'A', matters: 2, fee: 340, since: '2023', note: '工业机器人企业，覆盖专利布局、无效应对及技术合同审查。' },
        { id: 'hf-c3', name: '江淮建投', industry: '基础设施', contact: '张弛', phone: '136 0551 ****', level: 'B', matters: 2, fee: 420, since: '2021', note: '承担多项重点基础设施投资建设，提供全过程合规支持。' }
      ],
      documents: [
        { id: 'hf-d1', title: '江淮建投 EPC 总承包合同合规审查意见书', type: '法律意见书', caseNo: 'HCH-HF-2026-058', updated: '今天 09:42', status: '待审阅' },
        { id: 'hf-d2', title: '合创智能专利无效宣告答辩意见陈述书', type: '法律意见书', caseNo: 'HCH-HF-2026-041', updated: '昨天 17:20', status: '待审阅' },
        { id: 'hf-d3', title: '皖江新材买卖合同纠纷二审上诉状', type: '起诉状', caseNo: '（2026）皖01民终2167号', updated: '12月15日', status: '已定稿' },
        { id: 'hf-d4', title: '徽味坊特许经营合同纠纷结案报告', type: '结案报告', caseNo: '（2026）皖0104民初7715号', updated: '12月12日', status: '已定稿' }
      ],
      invoices: [
        { id: 'hf-i1', no: '合字 2026-0368', client: '江淮建投', matter: 'EPC 合同合规审查专项服务费', amount: 72, paid: 50, dueInDays: -1 },
        { id: 'hf-i2', no: '合字 2026-0291', client: '皖江新材', matter: '买卖合同纠纷二审代理费', amount: 48, paid: 48, dueInDays: -8 },
        { id: 'hf-i3', no: '合字 2026-0340', client: '合创智能', matter: '专利无效宣告应对代理费', amount: 36, paid: 18, dueInDays: 4 },
        { id: 'hf-i4', no: '合字 2026-0375', client: '皖江新材', matter: '2026 年度常年法律顾问费（四季度）', amount: 12.5, paid: 0, dueInDays: 9 }
      ],
      activities: [
        { who: '周砚秋律师团队', text: '完成江淮建投合规意见书内部评审', time: '1 小时前', tone: 'purple' },
        { who: '程亦安律师', text: '提交合创智能专利口审准备清单', time: '今天 09:25', tone: 'gold' },
        { who: '合肥事务所', text: '皖中科创企业法律沙龙报名开启', time: '昨天 16:30', tone: 'blue' }
      ],
      notifications: [
        { id: 'hf-n1', title: '合规意见书待审阅', text: '江淮建投 EPC 合规意见书已提交终稿', time: '20 分钟前', unread: true },
        { id: 'hf-n2', title: '专利口审提醒', text: '明天 09:30 线上口头审理，请提前调试设备', time: '2 小时前', unread: true },
        { id: 'hf-n3', title: '回款提醒', text: '江淮建投账单已到约定付款日', time: '今天 09:00', unread: false }
      ]
    },
    {
      id: 'chengdu', city: '成都', en: 'CHENGDU', tag: '直营事务所', district: '高新区 · 交子公园商圈',
      address: '成都市高新区交子大道 177 号中海国际中心 J 座 22 层', phone: '028-8608 5290',
      director: '林知夏', directorTitle: '高级合伙人', founded: '2016', lawyers: 48,
      focus: ['民商事争议', '数据合规', '劳动与用工'],
      intro: '立足天府，辐射成渝双城经济圈，服务文旅、科技与消费产业。',
      kpi: { openCases: 34, deltaCases: '+6', collection: 214.8, target: 275, satisfaction: 98.3, trend: [20, 23, 27, 25, 29, 31, 34], collectionTrend: [36, 44, 50, 58, 63, 70, 78] },
      cases: [
        { id: 'cd-1', no: '（2026）川01民初1439号', title: '天府文旅与锦城置业合作开发合同纠纷', type: '商事争议', client: '天府文旅', lead: '林知夏', amount: 4300, amountText: '4,300 万元', stage: '一审审理', progress: 58, dueInDays: 2, status: '待开庭', nextNode: '证据交换', opened: '2026-09-05', summary: '涉及文旅综合体项目投资退出与收益分配争议，完成 6 组核心证据组织。' },
        { id: 'cd-2', no: 'HCH-CD-2026-072', title: '川西数据科技数据出境合规专项', type: '数据合规', client: '川西数据', lead: '唐予川', amount: 260, amountText: '260 万元', stage: '整改落地', progress: 72, dueInDays: 3, status: '进行中', nextNode: '提交整改报告', opened: '2026-10-15', summary: '开展数据映射与出境风险自评估，协助完成标准合同备案及整改。' },
        { id: 'cd-3', no: '成劳人仲字〔2026〕第 2218 号', title: '蜀韵餐饮集团劳动争议集体案件', type: '劳动与用工', client: '蜀韵餐饮', lead: '唐予川', amount: 320, amountText: '320 万元', stage: '仲裁审理', progress: 48, dueInDays: 1, status: '待开庭', nextNode: '劳动仲裁开庭', opened: '2026-10-28', summary: '代理集团旗下 18 家门店处理经济补偿及加班费集体争议，统一应诉口径。' },
        { id: 'cd-4', no: 'HCH-CD-2026-019', title: '锦官城地铁 TOD 项目全程法律服务', type: '公司与并购', client: '锦城发展', lead: '林知夏', amount: 6800, amountText: '项目投资 68 亿元', stage: '履约跟踪', progress: 85, dueInDays: 6, status: '进行中', nextNode: '季度风险复盘', opened: '2026-03-12', summary: '为轨道交通 TOD 综合开发项目提供合作架构、土地取得及履约跟踪法律服务。' }
      ],
      schedules: [
        { dayOffset: 0, time: '09:00', type: '开庭', title: '蜀韵餐饮劳动争议仲裁开庭', place: '成都市劳动人事争议仲裁院 第3庭', caseId: 'cd-3', duration: '120 分钟' },
        { dayOffset: 0, time: '13:30', type: '会议', title: '天府文旅证据交换庭前准备会', place: '成都事务所 · J座 22F 会议室', caseId: 'cd-1', duration: '60 分钟' },
        { dayOffset: 1, time: '10:00', type: '拜访', title: '川西数据整改报告预审沟通', place: '高新区客户现场', caseId: 'cd-2', duration: '90 分钟' },
        { dayOffset: 2, time: '09:30', type: '开庭', title: '天府文旅合作开发合同纠纷证据交换', place: '成都市中级人民法院 第8调解室', caseId: 'cd-1', duration: '90 分钟' },
        { dayOffset: 4, time: '14:00', type: '研讨', title: 'TOD 项目季度风险复盘会', place: '成都事务所 · 交子会议室', caseId: 'cd-4', duration: '120 分钟' }
      ],
      todos: [
        { id: 'cd-t1', title: '提交蜀韵餐饮集体劳动争议答辩材料', priority: '紧急', dueInDays: 0, tag: '劳动', done: false },
        { id: 'cd-t2', title: '复核天府文旅证据目录及质证意见', priority: '高', dueInDays: 0, tag: '案件', done: false },
        { id: 'cd-t3', title: '审阅川西数据出境风险自评估报告', priority: '高', dueInDays: 1, tag: '数据', done: false },
        { id: 'cd-t4', title: '准备 TOD 项目季度风险复盘材料', priority: '普通', dueInDays: 3, tag: '顾问', done: false },
        { id: 'cd-t5', title: '确认成都所开放日场地与物料', priority: '普通', dueInDays: 2, tag: '品牌', done: false },
        { id: 'cd-t6', title: '归档锦城发展 11 月履约备忘录', priority: '普通', dueInDays: -1, tag: '归档', done: true }
      ],
      clients: [
        { id: 'cd-c1', name: '天府文旅', industry: '文化旅游', contact: '白露', phone: '138 8216 ****', level: 'A', matters: 4, fee: 980, since: '2020', note: '大型文旅综合体投资运营企业，覆盖项目投资、争议解决与知识产权。' },
        { id: 'cd-c2', name: '川西数据', industry: '数据科技', contact: '罗宇', phone: '139 8003 ****', level: 'A', matters: 2, fee: 290, since: '2024', note: '数据要素服务商，持续提供数据合规、出境评估及隐私政策审查。' },
        { id: 'cd-c3', name: '蜀韵餐饮', industry: '连锁餐饮', contact: '陈蓉', phone: '135 5028 ****', level: 'B', matters: 2, fee: 210, since: '2023', note: '川味连锁餐饮集团，提供劳动用工、加盟及食品安全合规服务。' }
      ],
      documents: [
        { id: 'cd-d1', title: '天府文旅合作开发合同纠纷证据目录及质证意见', type: '代理词', caseNo: '（2026）川01民初1439号', updated: '今天 11:06', status: '待审阅' },
        { id: 'cd-d2', title: '数据出境风险自评估报告合规审阅意见', type: '法律意见书', caseNo: 'HCH-CD-2026-072', updated: '昨天 16:45', status: '待审阅' },
        { id: 'cd-d3', title: '蜀韵餐饮劳动争议仲裁答辩书', type: '申请书', caseNo: '成劳人仲字〔2026〕第 2218 号', updated: '12月16日', status: '已定稿' },
        { id: 'cd-d4', title: '锦官城 TOD 项目第三季度履约风险提示函', type: '律师函', caseNo: 'HCH-CD-2026-019', updated: '12月10日', status: '已定稿' }
      ],
      invoices: [
        { id: 'cd-i1', no: '成字 2026-0521', client: '天府文旅', matter: '合作开发合同纠纷一审代理费', amount: 68, paid: 40, dueInDays: 3 },
        { id: 'cd-i2', no: '成字 2026-0488', client: '川西数据', matter: '数据出境合规专项服务费（二期）', amount: 32, paid: 32, dueInDays: -4 },
        { id: 'cd-i3', no: '成字 2026-0503', client: '蜀韵餐饮', matter: '劳动争议集体案件代理费', amount: 26, paid: 13, dueInDays: -1 },
        { id: 'cd-i4', no: '成字 2026-0536', client: '锦城发展', matter: 'TOD 项目第四季度顾问费', amount: 35, paid: 0, dueInDays: 8 }
      ],
      activities: [
        { who: '林知夏律师团队', text: '完成天府文旅案证据目录复核', time: '35 分钟前', tone: 'purple' },
        { who: '唐予川律师', text: '上传蜀韵餐饮仲裁答辩书定稿', time: '今天 09:50', tone: 'gold' },
        { who: '成都事务所', text: '成渝双城数据合规闭门会开放报名', time: '昨天 17:15', tone: 'blue' }
      ],
      notifications: [
        { id: 'cd-n1', title: '今日开庭提醒', text: '09:00 蜀韵餐饮劳动争议仲裁开庭', time: '30 分钟前', unread: true },
        { id: 'cd-n2', title: '文档待审阅', text: '天府文旅证据目录已由团队提交', time: '1 小时前', unread: true },
        { id: 'cd-n3', title: '回款提醒', text: '蜀韵餐饮账单已到约定付款日', time: '今天 08:45', unread: false }
      ]
    },
    {
      id: 'wuhan', city: '武汉', en: 'WUHAN', tag: '直营事务所', district: '江岸区 · 汉口滨江',
      address: '武汉市江岸区中山大道 1515 号中信泰富大厦 18 层', phone: '027-8558 7420',
      director: '沈观澜', directorTitle: '高级合伙人', founded: '2015', lawyers: 45,
      focus: ['金融证券', '破产重整', '城市更新'],
      intro: '依江而兴，专注金融资本、困境资产与城市更新领域。',
      kpi: { openCases: 31, deltaCases: '+2', collection: 192.6, target: 280, satisfaction: 97.6, trend: [22, 25, 24, 27, 26, 29, 31], collectionTrend: [31, 38, 44, 51, 56, 64, 69] },
      cases: [
        { id: 'wh-1', no: '（2026）鄂01民初621号', title: '长江光电子与楚星资本股权回购纠纷', type: '金融证券', client: '楚星资本', lead: '沈观澜', amount: 5200, amountText: '5,200 万元', stage: '一审审理', progress: 64, dueInDays: 2, status: '待开庭', nextNode: '一审开庭', opened: '2026-08-20', summary: '围绕对赌回购触发条件及估值调整条款效力展开论证，涉案金额 5,200 万元。' },
        { id: 'wh-2', no: '（2026）鄂01破申27号', title: '江城重工破产重整投资人专项', type: '破产重整', client: '江城重工', lead: '贺云舟', amount: 12000, amountText: '重整投资 1.2 亿元', stage: '重整计划表决', progress: 56, dueInDays: 4, status: '进行中', nextNode: '第二次债权人会议', opened: '2026-07-02', summary: '协助产业投资人参与重整投资，设计共益债与留债清偿方案。' },
        { id: 'wh-3', no: 'HCH-WH-2026-066', title: '汉口历史街区城市更新合规服务', type: '城市更新', client: '汉口城更集团', lead: '沈观澜', amount: 760, amountText: '760 万元', stage: '方案论证', progress: 70, dueInDays: 3, status: '进行中', nextNode: '专家论证会', opened: '2026-10-11', summary: '为历史风貌街区征收、保留修缮与运营合作提供全流程法律支持。' },
        { id: 'wh-4', no: '（2026）鄂0102民初3880号', title: '楚韵传媒艺人经纪合同纠纷', type: '民商事争议', client: '楚韵传媒', lead: '贺云舟', amount: 190, amountText: '190 万元', stage: '已结案', progress: 100, dueInDays: 19, status: '已结案', nextNode: '结案归档', opened: '2026-04-09', summary: '代理经纪公司处理艺人单方解约争议，仲裁请求获大部分支持。' }
      ],
      schedules: [
        { dayOffset: 0, time: '09:30', type: '会议', title: '汉口城市更新专家论证会筹备', place: '武汉事务所 · 18F 会议室 A', caseId: 'wh-3', duration: '60 分钟' },
        { dayOffset: 0, time: '14:30', type: '听证', title: '江城重工重整债权人沟通会', place: '线上会议 · 腾讯会议', caseId: 'wh-2', duration: '90 分钟' },
        { dayOffset: 1, time: '09:00', type: '开庭', title: '长江光电子股权回购纠纷一审开庭', place: '武汉市中级人民法院 第5法庭', caseId: 'wh-1', duration: '150 分钟' },
        { dayOffset: 3, time: '10:00', type: '会议', title: '重整计划表决方案内部研讨', place: '武汉事务所 · 18F 会议室 B', caseId: 'wh-2', duration: '90 分钟' },
        { dayOffset: 5, time: '15:00', type: '拜访', title: '楚星资本年度法律服务回访', place: '客户现场 · 汉口滨江', caseId: '', duration: '60 分钟' }
      ],
      todos: [
        { id: 'wh-t1', title: '校对长江光电子案一审代理词及证据目录', priority: '紧急', dueInDays: 0, tag: '案件', done: false },
        { id: 'wh-t2', title: '审核江城重工重整计划草案表决说明', priority: '高', dueInDays: 1, tag: '重整', done: false },
        { id: 'wh-t3', title: '确认汉口城更专家论证会参会专家名单', priority: '高', dueInDays: 0, tag: '会议', done: false },
        { id: 'wh-t4', title: '向楚星资本发送庭前风险提示函', priority: '普通', dueInDays: 2, tag: '客户', done: false },
        { id: 'wh-t5', title: '整理破产重整典型案例汇编', priority: '普通', dueInDays: 4, tag: '知识库', done: false },
        { id: 'wh-t6', title: '完成武汉所消防演练登记', priority: '普通', dueInDays: -2, tag: '行政', done: true }
      ],
      clients: [
        { id: 'wh-c1', name: '楚星资本', industry: '金融投资', contact: '魏然', phone: '138 7132 ****', level: 'A', matters: 4, fee: 860, since: '2019', note: '私募股权投资机构，覆盖基金设立、投后争议及退出安排。' },
        { id: 'wh-c2', name: '江城重工', industry: '高端装备', contact: '陶然', phone: '139 9561 ****', level: 'A', matters: 2, fee: 1250, since: '2026', note: '大型装备制造企业，提供破产重整、债权谈判及投资人引入服务。' },
        { id: 'wh-c3', name: '汉口城更集团', industry: '城市更新', contact: '徐斌', phone: '136 0719 ****', level: 'B', matters: 3, fee: 390, since: '2022', note: '承担汉口历史风貌区更新改造，长期提供征收与项目合规服务。' }
      ],
      documents: [
        { id: 'wh-d1', title: '长江光电子股权回购纠纷一审代理词', type: '代理词', caseNo: '（2026）鄂01民初621号', updated: '今天 10:58', status: '待审阅' },
        { id: 'wh-d2', title: '江城重工重整计划草案表决说明', type: '法律意见书', caseNo: '（2026）鄂01破申27号', updated: '昨天 19:12', status: '待审阅' },
        { id: 'wh-d3', title: '汉口历史街区城市更新项目法律风险报告', type: '法律意见书', caseNo: 'HCH-WH-2026-066', updated: '12月15日', status: '已定稿' },
        { id: 'wh-d4', title: '致楚星资本庭前风险提示函', type: '律师函', caseNo: '（2026）鄂01民初621号', updated: '12月13日', status: '草稿' }
      ],
      invoices: [
        { id: 'wh-i1', no: '武字 2026-0419', client: '楚星资本', matter: '股权回购纠纷一审代理费', amount: 84, paid: 50, dueInDays: 6 },
        { id: 'wh-i2', no: '武字 2026-0382', client: '江城重工', matter: '重整投资人专项法律服务费（一期）', amount: 75, paid: 75, dueInDays: -10 },
        { id: 'wh-i3', no: '武字 2026-0405', client: '汉口城更集团', matter: '城市更新专项法律服务费（三期）', amount: 42, paid: 21, dueInDays: 2 },
        { id: 'wh-i4', no: '武字 2026-0427', client: '楚星资本', matter: '基金合规常年顾问费（四季度）', amount: 18, paid: 0, dueInDays: -3 }
      ],
      activities: [
        { who: '沈观澜律师团队', text: '完成长江光电子案代理词统稿', time: '48 分钟前', tone: 'purple' },
        { who: '贺云舟律师', text: '上传江城重工第二次债权人会议材料', time: '今天 09:35', tone: 'gold' },
        { who: '武汉事务所', text: '困境资产投资系列闭门会顺利举办', time: '昨天 18:00', tone: 'blue' }
      ],
      notifications: [
        { id: 'wh-n1', title: '开庭提醒', text: '明天 09:00 长江光电子案一审开庭', time: '25 分钟前', unread: true },
        { id: 'wh-n2', title: '重整债权人会议', text: '今天 14:30 线上沟通会，请准备表决说明', time: '1 小时前', unread: true },
        { id: 'wh-n3', title: '逾期账单提醒', text: '楚星资本基金合规顾问费已逾期 3 天', time: '今天 08:20', unread: false }
      ]
    },
    {
      id: 'changsha', city: '长沙', en: 'CHANGSHA', tag: '直营事务所', district: '岳麓区 · 湖南金融中心',
      address: '长沙市岳麓区潇湘北路 1088 号楷林国际 C 座 26 层', phone: '0731-8898 3260',
      director: '蒋南乔', directorTitle: '高级合伙人', founded: '2018', lawyers: 36,
      focus: ['刑事合规', '知识产权', '家事财富'],
      intro: '扎根湖湘，以刑事合规与知识产权双轮驱动，守护创新与财富。',
      kpi: { openCases: 26, deltaCases: '+4', collection: 142.3, target: 195, satisfaction: 98.1, trend: [15, 18, 19, 21, 22, 24, 26], collectionTrend: [24, 30, 36, 44, 52, 61, 74] },
      cases: [
        { id: 'cs-1', no: '（2026）湘01知民初308号', title: '湘江智造商业秘密侵权纠纷', type: '知识产权', client: '湘江智造', lead: '蒋南乔', amount: 1500, amountText: '1,500 万元', stage: '一审审理', progress: 60, dueInDays: 2, status: '待开庭', nextNode: '证据交换', opened: '2026-08-28', summary: '涉及核心工艺参数与客户名单的商业秘密保护，完成技术秘密非公知性鉴定申请。' },
        { id: 'cs-2', no: '（2026）湘01刑初86号', title: '星城投资高管职务犯罪辩护', type: '刑事辩护', client: '刘某', lead: '蒋南乔', amount: 980, amountText: '涉案 980 万元', stage: '法院审理', progress: 52, dueInDays: 4, status: '待开庭', nextNode: '庭前会议', opened: '2026-09-22', summary: '围绕资金性质与自首情节开展辩护，已完成卷宗电子化审查及专家论证。' },
        { id: 'cs-3', no: 'HCH-CS-2026-033', title: '岳麓科创企业合规体系建设项目', type: '合规与风控', client: '岳麓科创', lead: '苏晚晴', amount: 280, amountText: '280 万元', stage: '体系落地', progress: 76, dueInDays: 3, status: '进行中', nextNode: '合规培训交付', opened: '2026-09-30', summary: '搭建覆盖招投标、采购、财务及数据安全的合规管理体系并开展全员培训。' },
        { id: 'cs-4', no: 'HCH-CS-2026-050', title: '某家族企业股权传承与财富规划', type: '家事财富', client: '何氏家族', lead: '苏晚晴', amount: 420, amountText: '资产规模 4.2 亿元', stage: '方案执行', progress: 82, dueInDays: 7, status: '进行中', nextNode: '家族信托架构签约', opened: '2026-10-08', summary: '设计家族宪章、股权信托及税务居民身份安排，实现企业与家族财富有序传承。' }
      ],
      schedules: [
        { dayOffset: 0, time: '10:00', type: '会议', title: '湘江智造证据交换准备会', place: '长沙事务所 · 26F 会议室', caseId: 'cs-1', duration: '60 分钟' },
        { dayOffset: 0, time: '15:00', type: '培训', title: '岳麓科创合规培训试讲', place: '岳麓科创园 · 路演厅', caseId: 'cs-3', duration: '90 分钟' },
        { dayOffset: 1, time: '09:30', type: '会见', title: '星城投资案当事人庭前会见', place: '长沙市第一看守所', caseId: 'cs-2', duration: '60 分钟' },
        { dayOffset: 2, time: '09:00', type: '开庭', title: '湘江智造商业秘密纠纷证据交换', place: '长沙市中级人民法院 第9法庭', caseId: 'cs-1', duration: '90 分钟' },
        { dayOffset: 4, time: '14:30', type: '签约', title: '何氏家族信托架构签约仪式', place: '楷林国际 C 座 26 层 · 贵宾室', caseId: 'cs-4', duration: '60 分钟' }
      ],
      todos: [
        { id: 'cs-t1', title: '提交湘江智造商业秘密案证据交换意见', priority: '紧急', dueInDays: 0, tag: '知产', done: false },
        { id: 'cs-t2', title: '确认星城投资案庭前会议辩护提纲', priority: '紧急', dueInDays: 1, tag: '刑事', done: false },
        { id: 'cs-t3', title: '完善岳麓科创合规培训课件及测试题', priority: '高', dueInDays: 0, tag: '合规', done: false },
        { id: 'cs-t4', title: '复核何氏家族信托架构协议条款', priority: '高', dueInDays: 2, tag: '家事', done: false },
        { id: 'cs-t5', title: '整理长沙所青年律师模拟法庭排期', priority: '普通', dueInDays: 4, tag: '行政', done: false },
        { id: 'cs-t6', title: '归档岳麓科创合规手册初稿', priority: '普通', dueInDays: -1, tag: '归档', done: true }
      ],
      clients: [
        { id: 'cs-c1', name: '湘江智造', industry: '先进制造', contact: '彭越', phone: '138 7310 ****', level: 'A', matters: 3, fee: 520, since: '2021', note: '高端装备制造企业，持续提供知识产权保护与商业秘密体系建设。' },
        { id: 'cs-c2', name: '岳麓科创', industry: '科技服务', contact: '夏雨', phone: '139 7482 ****', level: 'B', matters: 2, fee: 230, since: '2024', note: '国有科创平台，提供合规体系建设与日常法律顾问服务。' },
        { id: 'cs-c3', name: '星城投资', industry: '国资平台', contact: '黄杰', phone: '136 0731 ****', level: 'A', matters: 2, fee: 470, since: '2022', note: '城市发展投资平台，覆盖投融资合规、刑事风险防控及争议解决。' }
      ],
      documents: [
        { id: 'cs-d1', title: '湘江智造商业秘密纠纷证据交换意见书', type: '代理词', caseNo: '（2026）湘01知民初308号', updated: '今天 10:12', status: '待审阅' },
        { id: 'cs-d2', title: '星城投资高管职务犯罪案庭前会议辩护提纲', type: '法律意见书', caseNo: '（2026）湘01刑初86号', updated: '昨天 17:52', status: '待审阅' },
        { id: 'cs-d3', title: '岳麓科创合规管理手册（试行版）', type: '法律意见书', caseNo: 'HCH-CS-2026-033', updated: '12月16日', status: '已定稿' },
        { id: 'cs-d4', title: '何氏家族股权信托意向书', type: '合同审查', caseNo: 'HCH-CS-2026-050', updated: '12月14日', status: '草稿' }
      ],
      invoices: [
        { id: 'cs-i1', no: '湘字 2026-0257', client: '湘江智造', matter: '商业秘密侵权纠纷代理费', amount: 55, paid: 30, dueInDays: 4 },
        { id: 'cs-i2', no: '湘字 2026-0219', client: '岳麓科创', matter: '合规体系建设专项服务费（二期）', amount: 36, paid: 36, dueInDays: -7 },
        { id: 'cs-i3', no: '湘字 2026-0248', client: '何氏家族', matter: '家族财富传承专项服务费', amount: 42, paid: 21, dueInDays: -2 },
        { id: 'cs-i4', no: '湘字 2026-0263', client: '星城投资', matter: '2026 年度法律顾问费（四季度）', amount: 15, paid: 0, dueInDays: 10 }
      ],
      activities: [
        { who: '蒋南乔律师团队', text: '完成湘江智造案证据交换意见书', time: '1 小时前', tone: 'purple' },
        { who: '苏晚晴律师', text: '更新岳麓科创合规培训日程', time: '今天 09:15', tone: 'gold' },
        { who: '长沙事务所', text: '第五期湘江青年法律人沙龙成功举办', time: '昨天 17:40', tone: 'blue' }
      ],
      notifications: [
        { id: 'cs-n1', title: '培训试讲提醒', text: '今天 15:00 岳麓科创园路演厅', time: '18 分钟前', unread: true },
        { id: 'cs-n2', title: '文档待审阅', text: '湘江智造证据交换意见书已提交', time: '1 小时前', unread: true },
        { id: 'cs-n3', title: '回款提醒', text: '何氏家族二期款项已逾期 2 天', time: '今天 08:30', unread: false }
      ]
    },
    {
      id: 'suzhou', city: '苏州', en: 'SUZHOU', tag: '直营事务所', district: '工业园区 · 金鸡湖畔',
      address: '苏州市工业园区苏州大道东 265 号现代传媒广场 15 层', phone: '0512-6298 5180',
      director: '陆景行', directorTitle: '高级合伙人', founded: '2017', lawyers: 40,
      focus: ['涉外投资', '公司并购', '数据合规'],
      intro: '链接长三角与全球市场，服务外向型经济与生物医药产业。',
      kpi: { openCases: 29, deltaCases: '+3', collection: 205.7, target: 255, satisfaction: 98.5, trend: [17, 20, 22, 23, 25, 27, 29], collectionTrend: [34, 42, 48, 56, 64, 73, 81] },
      cases: [
        { id: 'sz-1', no: 'CIETAC-SH-2026-1182', title: '姑苏纳米与德国艾克森跨境投资争议', type: '涉外投资', client: '姑苏纳米', lead: '陆景行', amount: 6800, amountText: '6,800 万元', stage: '仲裁审理', progress: 65, dueInDays: 2, status: '待开庭', nextNode: '贸仲开庭', opened: '2026-08-06', summary: '依据中德双边投资协定与合资协议，代理跨境股权回购及技术许可争议仲裁。' },
        { id: 'sz-2', no: 'HCH-SZ-2026-071', title: '园区生物医药企业股权收购项目', type: '公司并购', client: '东吴医药', lead: '陆景行', amount: 15000, amountText: '交易额 1.5 亿元', stage: '尽职调查', progress: 50, dueInDays: 5, status: '进行中', nextNode: '尽调报告提交', opened: '2026-11-10', summary: '为上市公司收购创新药企提供尽调、知识产权核查与交易文件起草。' },
        { id: 'sz-3', no: 'HCH-SZ-2026-064', title: '吴中制造企业数据合规与跨境传输', type: '数据合规', client: '吴中精工', lead: '温以宁', amount: 310, amountText: '310 万元', stage: '整改落地', progress: 73, dueInDays: 1, status: '进行中', nextNode: '合规文件评审', opened: '2026-10-18', summary: '针对跨国集团 ERP 数据汇聚场景，完成数据分类分级及出境路径设计。' },
        { id: 'sz-4', no: '（2026）苏0591民初5508号', title: '金鸡湖商业管理公司服务合同纠纷', type: '民商事争议', client: '金鸡湖商管', lead: '温以宁', amount: 460, amountText: '460 万元', stage: '已结案', progress: 100, dueInDays: 21, status: '已结案', nextNode: '结案归档', opened: '2026-05-14', summary: '代理商业管理公司追索物业服务费及违约金，判决生效并执行完毕。' }
      ],
      schedules: [
        { dayOffset: 0, time: '09:30', type: '会议', title: '东吴医药并购尽调周会', place: '苏州事务所 · 15F 会议室 A', caseId: 'sz-2', duration: '60 分钟' },
        { dayOffset: 0, time: '14:00', type: '准备', title: '姑苏纳米涉外仲裁开庭准备会', place: '苏州事务所 · 模拟仲裁庭', caseId: 'sz-1', duration: '120 分钟' },
        { dayOffset: 1, time: '10:00', type: '评审', title: '吴中精工数据合规文件评审', place: '吴中区客户现场', caseId: 'sz-3', duration: '90 分钟' },
        { dayOffset: 2, time: '09:00', type: '开庭', title: '跨境投资争议仲裁开庭', place: '中国国际经济贸易仲裁委员会 · 上海分会', caseId: 'sz-1', duration: '180 分钟' },
        { dayOffset: 4, time: '15:00', type: '签约', title: '金鸡湖商管常年顾问续约', place: '现代传媒广场 15 层', caseId: '', duration: '45 分钟' }
      ],
      todos: [
        { id: 'sz-t1', title: '确认姑苏纳米仲裁开庭陈述及证据册', priority: '紧急', dueInDays: 0, tag: '仲裁', done: false },
        { id: 'sz-t2', title: '完成吴中精工数据合规评审意见', priority: '紧急', dueInDays: 1, tag: '数据', done: false },
        { id: 'sz-t3', title: '汇总东吴医药知识产权尽调发现', priority: '高', dueInDays: 0, tag: '并购', done: false },
        { id: 'sz-t4', title: '安排涉外仲裁英文口译及庭审设备', priority: '高', dueInDays: 1, tag: '行政', done: false },
        { id: 'sz-t5', title: '更新苏州所涉外业务业绩清单', priority: '普通', dueInDays: 3, tag: '知识库', done: false },
        { id: 'sz-t6', title: '归档金鸡湖商管案执行回款凭证', priority: '普通', dueInDays: -2, tag: '归档', done: true }
      ],
      clients: [
        { id: 'sz-c1', name: '姑苏纳米', industry: '纳米新材料', contact: '沈一鸣', phone: '138 6218 ****', level: 'A', matters: 3, fee: 720, since: '2020', note: '纳米功能材料企业，提供跨境合资、技术许可及国际仲裁服务。' },
        { id: 'sz-c2', name: '东吴医药', industry: '生物医药', contact: '顾漫', phone: '139 1357 ****', level: 'A', matters: 2, fee: 680, since: '2023', note: '上市生物医药企业，覆盖并购重组、License-in 及合规顾问。' },
        { id: 'sz-c3', name: '吴中精工', industry: '精密制造', contact: '周明', phone: '136 1620 ****', level: 'B', matters: 2, fee: 310, since: '2024', note: '汽车零部件出口企业，提供数据合规、国际贸易与用工法律服务。' }
      ],
      documents: [
        { id: 'sz-d1', title: '姑苏纳米涉外仲裁开庭陈述意见', type: '代理词', caseNo: 'CIETAC-SH-2026-1182', updated: '今天 11:20', status: '待审阅' },
        { id: 'sz-d2', title: '吴中精工数据跨境传输合规评审意见', type: '法律意见书', caseNo: 'HCH-SZ-2026-064', updated: '昨天 18:28', status: '待审阅' },
        { id: 'sz-d3', title: '东吴医药股权收购法律尽职调查清单（第二轮）', type: '法律意见书', caseNo: 'HCH-SZ-2026-071', updated: '12月16日', status: '草稿' },
        { id: 'sz-d4', title: '金鸡湖商管服务合同纠纷结案报告', type: '结案报告', caseNo: '（2026）苏0591民初5508号', updated: '12月11日', status: '已定稿' }
      ],
      invoices: [
        { id: 'sz-i1', no: '苏字 2026-0612', client: '姑苏纳米', matter: '涉外投资争议仲裁代理费', amount: 88, paid: 44, dueInDays: 3 },
        { id: 'sz-i2', no: '苏字 2026-0580', client: '东吴医药', matter: '股权收购专项服务费（一期）', amount: 70, paid: 70, dueInDays: -5 },
        { id: 'sz-i3', no: '苏字 2026-0598', client: '吴中精工', matter: '数据合规专项服务费（二期）', amount: 32, paid: 16, dueInDays: -1 },
        { id: 'sz-i4', no: '苏字 2026-0621', client: '金鸡湖商管', matter: '2026 年度常年法律顾问费（四季度）', amount: 16, paid: 0, dueInDays: 6 }
      ],
      activities: [
        { who: '陆景行律师团队', text: '完成姑苏纳米仲裁开庭陈述统稿', time: '40 分钟前', tone: 'purple' },
        { who: '温以宁律师', text: '上传吴中精工数据合规评审意见', time: '今天 09:55', tone: 'gold' },
        { who: '苏州事务所', text: '长三角企业出海合规私享会开放报名', time: '昨天 18:10', tone: 'blue' }
      ],
      notifications: [
        { id: 'sz-n1', title: '仲裁开庭提醒', text: '后天 09:00 于贸仲上海分会开庭，请提前核对证据册', time: '15 分钟前', unread: true },
        { id: 'sz-n2', title: '评审提醒', text: '明天 10:00 吴中精工数据合规文件评审', time: '2 小时前', unread: true },
        { id: 'sz-n3', title: '逾期账单提醒', text: '吴中精工二期服务费已逾期 1 天', time: '今天 08:40', unread: false }
      ]
    }
  ];

  HC.services = [
    { id: 'criminal', name: '刑事辩护', short: '侦查介入 · 庭审辩护', icon: 'shield', desc: '在刑事诉讼全阶段为当事人提供及时、审慎、有力的辩护，并在企业刑事风险发生前建立防火墙。', scope: ['侦查阶段会见与取保候审', '审查起诉阶段法律意见', '一审、二审及再审庭审辩护', '企业刑事合规与反舞弊调查'], lawyers: [{ name: '宋知衡', office: '北京' }, { name: '蒋南乔', office: '长沙' }] },
    { id: 'dispute', name: '民商事争议', short: '合同 · 股权 · 侵权', icon: 'scale', desc: '以诉讼、仲裁与谈判调解等多元方式，为客户设计最优争议解决方案并实现商业目标。', scope: ['合同与债权债务纠纷', '股权与公司控制权争议', '侵权与产品责任索赔', '财产保全与强制执行'], lawyers: [{ name: '顾明远', office: '北京' }, { name: '林知夏', office: '成都' }] },
    { id: 'ma', name: '公司与并购', short: '治理 · 投资 · 尽调', icon: 'building', desc: '覆盖企业设立、治理、投融资、并购重组到退出的全生命周期，让每一次交易更稳妥。', scope: ['法律尽职调查', '交易架构与文件起草', '公司治理与股东协议', '并购交割与投后整合'], lawyers: [{ name: '许清和', office: '北京' }, { name: '陆景行', office: '苏州' }] },
    { id: 'capital', name: '资本市场', short: 'IPO · 债券 · 基金', icon: 'trending-up', desc: '为企业对接多层次资本市场提供专业支持，兼顾融资效率与持续合规。', scope: ['境内上市与再融资', '债券与资产证券化', '私募基金设立与备案', '上市公司常年合规'], lawyers: [{ name: '沈观澜', office: '武汉' }, { name: '许清和', office: '北京' }] },
    { id: 'ip', name: '知识产权', short: '专利 · 商标 · 商业秘密', icon: 'badge', desc: '从权利布局到侵权维权，构建覆盖创造、运用、保护、管理全链条的知识产权策略。', scope: ['专利商标申请与布局', '商业秘密保护体系', '知识产权侵权诉讼', '专利无效与行政保护'], lawyers: [{ name: '程亦安', office: '合肥' }, { name: '蒋南乔', office: '长沙' }] },
    { id: 'compliance', name: '合规与风控', short: '数据 · 反舞弊 · 体系', icon: 'clipboard', desc: '把合规要求转化为可落地的制度与流程，帮助企业识别风险、稳健经营。', scope: ['企业合规体系建设', '数据合规与出境评估', '反商业贿赂与反舞弊', '行政调查应对'], lawyers: [{ name: '周砚秋', office: '合肥' }, { name: '唐予川', office: '成都' }] },
    { id: 'labor', name: '劳动与用工', short: '仲裁 · 制度 · 股权激励', icon: 'users', desc: '兼顾企业用工效率与劳动者合法权益，为客户提供务实、可执行的用工解决方案。', scope: ['劳动仲裁与诉讼', '规章制度与员工手册', '股权激励与竞业限制', '裁员安置与集体协商'], lawyers: [{ name: '唐予川', office: '成都' }, { name: '温以宁', office: '苏州' }] },
    { id: 'construction', name: '建设工程与地产', short: '工程款 · EPC · 城市更新', icon: 'landmark', desc: '深谙建设工程与房地产行业规则，为投资人、承包商与开发商提供全过程法律服务。', scope: ['工程价款与工期索赔', 'EPC 总承包合同管理', '城市更新与征收补偿', '物业与商业租赁争议'], lawyers: [{ name: '周砚秋', office: '合肥' }, { name: '沈观澜', office: '武汉' }] },
    { id: 'finance', name: '金融与破产', short: '金融诉讼 · 重整 · 不良资产', icon: 'wallet', desc: '在复杂金融交易与困境资产处置中，帮助客户控制风险、回收价值、重塑经营。', scope: ['金融借款与担保纠纷', '不良资产收购处置', '破产重整与和解', '债权申报与债权人权益保护'], lawyers: [{ name: '沈观澜', office: '武汉' }, { name: '贺云舟', office: '武汉' }] },
    { id: 'global', name: '涉外与跨境', short: '跨境投资 · 贸易 · 仲裁', icon: 'globe', desc: '以国际化视野和本地化执行能力，陪伴中国企业稳健走向全球市场。', scope: ['境外投资与 ODI 备案', '国际贸易与海关合规', '国际商事仲裁', '跨境争议与判决承认执行'], lawyers: [{ name: '陆景行', office: '苏州' }, { name: '温以宁', office: '苏州' }] },
    { id: 'family', name: '家事与财富传承', short: '婚姻 · 信托 · 传承', icon: 'heart', desc: '以审慎与温度守护家庭与家族企业，统筹婚姻家事、财富保护与代际传承。', scope: ['婚姻家事与财产分割', '家族信托与保险金信托', '遗嘱与继承安排', '家族企业治理与传承'], lawyers: [{ name: '苏晚晴', office: '长沙' }, { name: '林知夏', office: '成都' }] },
    { id: 'government', name: '行政与政府顾问', short: '复议 · 诉讼 · 决策合规', icon: 'briefcase', desc: '服务行政机关与企事业单位，在行政决策、执法与争议化解中提供专业支撑。', scope: ['行政复议与行政诉讼', '政府与国企常年顾问', '重大行政决策合法性审查', 'PPP 与特许经营'], lawyers: [{ name: '周砚秋', office: '合肥' }, { name: '沈观澜', office: '武汉' }] }
  ];

  HC.news = [
    {
      id: 'n1', category: '律所新闻', title: '汉宸律师事务所 2026 年度合伙人会议在京举行', date: '2026-12-16', cover: 'assets/news-forum.jpg', readTime: '3 分钟',
      excerpt: '六地事务所合伙人齐聚北京，围绕“专业立所、协同强所”共议下一阶段发展蓝图。',
      content: [
        '12 月 14 日至 15 日，汉宸律师事务所 2026 年度合伙人会议在北京总部举行。来自北京、合肥、成都、武汉、长沙、苏州六地事务所的合伙人及业务骨干代表齐聚一堂，总结年度工作，研判行业趋势，共商发展路径。',
        '会议指出，过去一年汉宸在重大商事争议、企业合规、知识产权与跨境法律服务等领域保持稳健增长，六地事务所协同办案机制日趋成熟，跨区域项目交付效率与客户体验持续提升。',
        '围绕 2027 年度重点工作，会议明确将坚持“专业立所、协同强所、数字赋能”三条主线，持续完善青年律师培养体系，加快一站式工作台升级，以更高质量的法律服务回应客户多样化需求。',
        '会议期间，还举行了年度优秀案例、优秀团队与特别贡献奖颁奖仪式。'
      ]
    },
    {
      id: 'n2', category: '律所新闻', title: '汉宸成都事务所焕新启用，一站式服务再升级', date: '2026-12-12', cover: 'assets/news-meeting.jpg', readTime: '2 分钟',
      excerpt: '成都事务所迁入中海国际中心 J 座 22 层，以更开放的办公空间承载成渝区域法律服务。',
      content: [
        '近日，汉宸律师事务所成都事务所正式焕新启用。新办公区位于成都高新区交子大道中海国际中心 J 座 22 层，地处交子公园商圈核心区域。',
        '新办公区设置了客户洽谈区、模拟仲裁庭、案件研讨室与共享办公区，可更好支持争议解决、数据合规、劳动用工等团队的协同作业，并为客户提供更舒适的沟通体验。',
        '成都事务所负责人林知夏律师表示，团队将继续深耕成渝双城经济圈，以专业能力和数字化工具提升服务响应速度，做客户身边值得信赖的长期法律伙伴。'
      ]
    },
    {
      id: 'n3', category: '律所新闻', title: '汉宸与三所高校法学院共建涉外法治人才实践基地', date: '2026-12-08', cover: 'assets/hero-hanchen.jpg', readTime: '2 分钟',
      excerpt: '六地事务所将同步开放涉外争议、跨境投资与合规方向的实习与联合研究岗位。',
      content: [
        '12 月 6 日，汉宸律师事务所与三所高校法学院签署涉外法治人才联合培养协议，共同建设校外实践教育基地。',
        '根据协议，双方将在实务课程开发、模拟仲裁、课题研究及实习实训等方面开展深度合作。汉宸苏州与北京事务所将率先开放涉外争议解决、跨境投资与数据合规方向的实践岗位。',
        '汉宸始终重视法律人才培养，未来将持续把一线项目经验转化为教学资源，助力更多青年法律人成长。'
      ]
    },
    {
      id: 'n4', category: '专业洞察', title: '新《公司法》实施后，董事责任风险与履职边界', date: '2026-12-15', cover: 'assets/news-research.jpg', readTime: '5 分钟',
      excerpt: '从忠实勤勉义务的司法认定出发，梳理董事在关联交易、资本充实与清算环节的履职要点。',
      content: [
        '新《公司法》进一步强化了董事、监事及高级管理人员的忠实义务与勤勉义务，董事在资本充实、关联交易审查、清算义务等环节的责任边界更加清晰。',
        '从近期公开裁判文书看，法院在认定董事是否勤勉履职时，更加关注其是否实际参与决策、是否提出异议并记载于会议记录，以及是否对异常事项尽到合理核查义务。',
        '我们建议企业尽快完善董事会议事规则与授权体系，对重大关联交易、对外担保与资金往来建立留痕机制；董事个人亦应审慎关注公司资本状况，在发现异常时及时以书面方式提出异议。'
      ]
    },
    {
      id: 'n5', category: '专业洞察', title: '数据出境新规落地：企业合规路径的五个关键动作', date: '2026-12-10', cover: 'assets/news-meeting.jpg', readTime: '4 分钟',
      excerpt: '识别数据出境场景、完成分类分级、选择合适的出境路径，是当前企业合规工作的重中之重。',
      content: [
        '随着数据跨境流动监管规则持续细化，企业需要从“是否出境、出境什么、出境到哪里”三个维度，准确识别自身的数据出境场景。',
        '结合项目经验，我们建议企业重点完成五项动作：绘制数据流转地图、开展数据分类分级、评估出境必要性、选择标准合同或安全评估等合规路径，并建立持续监督与事件响应机制。',
        '数据合规不是一次性项目，而是融入业务流程的长期治理能力。企业法务、信息安全与业务部门应形成协同机制，定期复核出境场景变化。'
      ]
    },
    {
      id: 'n6', category: '专业洞察', title: '股权回购条款效力争议的裁判趋势观察', date: '2026-12-05', cover: 'assets/news-research.jpg', readTime: '4 分钟',
      excerpt: '结合近年典型案例，分析回购触发条件、行权期限与履约保障安排中的高频争点。',
      content: [
        '股权回购条款是投资交易中常见的退出保障安排，实践中围绕回购触发条件是否成就、行权是否超过合理期限、回购义务主体是否明确等问题的争议不断增加。',
        '从裁判趋势看，法院倾向于尊重商事主体的意思自治，同时会综合审查公司资本维持原则、股东权利义务对等等因素。投资人与创始股东在缔约阶段应尽可能明确回购价款计算方式与担保安排。',
        '对于已进入争议阶段的项目，建议同步评估回购义务人的偿付能力，并及时采取财产保全等措施，避免“胜诉难执行”的局面。'
      ]
    },
    {
      id: 'n7', category: '通知公告', title: '关于汉宸律师事务所 2027 年度常年法律顾问选聘的公告', date: '2026-12-14', cover: 'assets/news-forum.jpg', readTime: '2 分钟',
      excerpt: '汉宸六地事务所同步启动 2027 年度常年法律顾问服务团队选聘工作，欢迎符合条件的律师报名。',
      content: [
        '为进一步提升常年法律顾问服务品质，汉宸律师事务所现启动 2027 年度常年法律顾问服务团队选聘工作。',
        '本次选聘面向六地事务所执业律师及团队，重点考察专业能力、行业经验、响应效率与协同服务意识。入选团队将纳入事务所统一顾问服务体系，参与客户需求对接与项目交付。',
        '请有意向的律师于 2026 年 12 月 26 日前通过一站式工作台“通知公告”栏目提交申报材料。'
      ]
    },
    {
      id: 'n8', category: '通知公告', title: '严正声明：警惕冒用汉宸律师事务所名义的诈骗行为', date: '2026-12-03', cover: 'assets/hero-hanchen.jpg', readTime: '1 分钟',
      excerpt: '汉宸从不以任何形式要求当事人向个人账户转账，请社会公众提高警惕、注意甄别。',
      content: [
        '近期，有不法分子冒用汉宸律师事务所及本所律师名义，通过社交软件联系当事人，谎称可代理案件并诱导其向个人账户转账。',
        '为此，本所严正声明：汉宸律师事务所所有收费均以事务所名义出具正式合同与发票，并通过对公账户收取，绝不会要求任何当事人向个人账户或非本所账户付款。',
        '如遇可疑情况，请通过本网站公布的六地事务所电话核实，或向公安机关报案。'
      ]
    }
  ];

  HC.templates = [
    { id: 'complaint', name: '民事起诉状', icon: 'file-text', desc: '适用于合同、侵权等民商事一审案件', type: '起诉状' },
    { id: 'letter', name: '律师函', icon: 'send', desc: '用于催告、告知、权利主张与谈判施压', type: '律师函' },
    { id: 'opinion', name: '法律意见书', icon: 'book-open', desc: '用于专项问题分析、合规评估与风险提示', type: '法律意见书' },
    { id: 'contract', name: '合同审查意见', icon: 'clipboard', desc: '输出合同风险条款清单与修改建议', type: '合同审查' }
  ];

  HC.dateAfter = function (offset) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + offset);
    return d;
  };
  HC.weekNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  HC.fmtMD = function (offset, withWeek) {
    const d = HC.dateAfter(offset);
    const s = `${d.getMonth() + 1}月${d.getDate()}日`;
    return withWeek ? `${s} ${HC.weekNames[d.getDay()]}` : s;
  };
  HC.dueLabel = function (offset) {
    if (offset < 0) return `已逾期 ${Math.abs(offset)} 天`;
    if (offset === 0) return '今天';
    if (offset === 1) return '明天';
    return HC.fmtMD(offset, false);
  };
  HC.todayText = function () {
    const d = new Date();
    return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日 · ${HC.weekNames[d.getDay()]}`;
  };
  HC.greeting = function () {
    const h = new Date().getHours();
    if (h < 6) return '夜深了';
    if (h < 9) return '早上好';
    if (h < 12) return '上午好';
    if (h < 14) return '中午好';
    if (h < 18) return '下午好';
    return '晚上好';
  };
  HC.invoiceStatus = function (inv) {
    if (inv.paid >= inv.amount) return '已回款';
    if (inv.paid > 0) return '部分回款';
    return '待回款';
  };

  HC.buildDocContent = function (doc, office) {
    if (doc.content) return doc.content;
    const c = doc.client || (office.clients[0] && office.clients[0].name) || '委托方';
    const type = doc.type || '法律意见书';
    const head = `汉宸律师事务所\nHANCHEN LAW FIRM · ${office.city}事务所`;
    if (type === '起诉状') {
      return `${head}\n\n民事起诉状\n\n原告：${c}\n被告：${doc.counterparty || '相关责任方'}\n案由：${doc.cause || doc.caseType || '合同纠纷'}\n\n诉讼请求：\n一、判令被告向原告支付欠付款项及相应违约金（暂计人民币 ${doc.amount || '以诉讼请求明细为准'}）；\n二、判令被告承担本案全部诉讼费用。\n\n事实与理由：\n原告与被告签订相关协议后，已依约履行主要义务。被告未按约定期限履行付款义务，经原告多次催告仍未履行，已构成违约。为维护原告合法权益，特依据《中华人民共和国民事诉讼法》相关规定向贵院提起诉讼，恳请依法支持原告全部诉讼请求。\n\n此致\n${doc.court || '有管辖权的人民法院'}\n\n具状人：${c}\n${HC.todayText().slice(0, 11)}\n\n（注：本文件由汉宸一站式工作台根据案件信息生成，提交前请由主办律师复核。）`;
    }
    if (type === '律师函') {
      return `${head}\n\n律 师 函\n\n致：${doc.counterparty || '相关方'}\n\n汉宸律师事务所接受${c}的委托，就贵方未按约履行相关义务一事，特致函如下：\n\n一、根据委托方提供的资料，双方签署的协议合法有效，委托方已依约履行相应义务。\n二、贵方未在约定期限内履行相应义务，已构成违约，应依法承担继续履行、支付违约金及赔偿损失等责任。\n三、请贵方于收到本函之日起五日内与委托方联系并妥善处理相关事宜。逾期未处理的，本所将根据授权采取进一步法律措施，由此产生的一切法律后果由贵方承担。\n\n特此函告。\n\n汉宸律师事务所 ${office.city}事务所\n经办律师：${doc.lawyer || office.director} 律师\n${HC.todayText().slice(0, 11)}\n\n（注：本文件由汉宸一站式工作台生成，发出前请由主办律师复核。）`;
    }
    if (type === '合同审查') {
      return `${head}\n\n合同审查法律意见\n\n审查对象：${doc.title.replace(/（修订稿）|合同审查意见/g, '')}\n委托方：${c}\n审查日期：${HC.todayText().slice(0, 11)}\n\n一、审查范围\n本意见基于委托方提供的合同文本及背景资料，就合同主体、交易结构、权利义务安排、违约责任及争议解决条款进行审查。\n\n二、主要风险提示\n1. 付款条件与验收标准约定较为笼统，建议明确节点、期限及逾期付款违约责任；\n2. 知识产权归属与许可范围条款建议进一步细化，避免后续权属争议；\n3. 单方解除权触发情形建议限缩并设置合理通知期与补救期；\n4. 争议解决条款建议统一选择仲裁或诉讼，并明确管辖机构。\n\n三、修改建议\n建议在签署前补充附件清单与交付标准，增加保密及数据合规条款，并对关键义务设置可量化的违约责任。\n\n汉宸律师事务所 ${office.city}事务所\n经办律师：${doc.lawyer || office.director} 律师\n\n（注：本文件由汉宸一站式工作台辅助生成，仅供内部审阅参考。）`;
    }
    return `${head}\n\n法律意见书\n\n致：${c}\n事由：关于${doc.title.replace(/法律意见书|合规审查意见书|评审意见/g, '')}的法律分析\n\n一、基本事实\n根据委托方提供的资料及说明，本所律师就相关事项进行了审慎核查与分析。\n\n二、法律分析\n1. 关于交易及行为的合法性：现有材料显示相关安排未违反法律、行政法规的效力性强制性规定，但仍需关注履行过程中的合规义务。\n2. 关于潜在风险：建议重点防范履约能力变化、证据留存不足及第三方权利主张等风险，并提前设置应对预案。\n3. 关于责任边界：应通过书面协议明确各方权利义务、责任限额及争议解决方式。\n\n三、结论与建议\n我们建议委托方在推进相关事项前，完善内部决策与授权文件，妥善保存履行证据，并按本意见所列要点逐项落实风险缓释措施。\n\n汉宸律师事务所 ${office.city}事务所\n经办律师：${doc.lawyer || office.director} 律师\n${HC.todayText().slice(0, 11)}\n\n（注：本文件由汉宸一站式工作台辅助生成，仅供内部审阅参考。）`;
  };

  HC.provinceMap = function (officeId, opts = {}) {
    const geo = window.HC_GEO || {};
    const g = geo[officeId] || geo.beijing;
    if (!g) return '';
    const uid = opts.uid || 'pm';
    const gid = `pmGrad-${uid}`;
    const [lx, ly, fs, anchor] = g.label;
    const [px, py] = g.pin;
    return `<svg class="pm-map" viewBox="0 0 ${g.w} ${g.h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="汉宸${g.city}事务所 · ${g.provFull}${g.area}区位示意图">
      <defs>
        <linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#7d21a9"></stop>
          <stop offset="1" stop-color="#4a1265"></stop>
        </linearGradient>
      </defs>
      <title>汉宸${g.city}事务所 · ${g.provFull}${g.area}</title>
      <path class="pm-bg" d="${g.bg}" fill-rule="evenodd"></path>
      <path class="pm-land" d="${g.off}" fill-rule="evenodd"></path>
      <path class="pm-target" d="${g.on}" fill="url(#${gid})" fill-rule="evenodd"></path>
      <g class="pm-mark" transform="translate(${px} ${py})">
        <circle class="pm-halo" r="12"></circle>
        <circle class="pm-dot" r="4.2"></circle>
      </g>
      <text class="pm-label" x="${lx}" y="${ly}" text-anchor="${anchor}" style="font-size:${fs}px">${g.city}</text>
    </svg>`;
  };

  HC.officeById = function (id) {
    return HC.offices.find(o => o.id === id) || HC.offices[0];
  };
})();
