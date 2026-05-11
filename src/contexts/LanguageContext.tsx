
import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'zh' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  zh: {
    // Navbar
    'nav.home': '首页',
    'nav.applications': '应用场景',
    'nav.products': '产品',
    'nav.about': '关于我们',
    'nav.contact': '联系我们',

    // Hero
    'hero.title.lead': 'CHARGE',
    'hero.title.accent': '驶向未来',
    'hero.subtitle': '',
    'hero.desc':
      '面向新一代飞行器的超高功率密度电推进系统——功率覆盖 1 kW 至 2 MW，可支持最大约 8 吨级平台。',
    'hero.cta.submit': '了解 Maya 系列',
    'hero.cta.products': '了解更多信息',

    // Philosophy
    'philosophy.title.line1': '系统级推进，',
    'philosophy.title.line2': '为飞行而生。',
    'philosophy.desc':
      'NoEE 提供一体化与模块化两种形态的航空电推进系统。通过高功率密度电机、SiC 逆变器、热管理与多物理场设计，我们为不同机型、任务剖面与取证路径定制推进架构。',
    'philosophy.efficiency': '高功重比',
    'philosophy.redundancy': '容错与高可靠',
    'philosophy.airworthiness': '面向适航的工程',
    'label.maya_controller': 'Maya 核心控制器',
    'label.exploration': '探索序列',
    'label.high_efficiency': '高效率',
    'label.redundancy': '冗余容错',
    'label.airworthiness': '适航标准',

    // Applications (home cards)
    'apps.title': '驱动下一代可持续航空',
    'apps.fixedwing.title': '电动固定翼 / eCTOL 飞机',
    'apps.fixedwing.desc':
      '面向跑道运行的电动飞机，支持高效巡航、可靠起飞与轻量推进集成，航程、商载与系统效率至关重要。',
    'apps.evtol.title': '载客 eVTOL / 先进空中交通',
    'apps.evtol.desc': '以高峰值推力、冗余架构与航空级系统集成，助力更安全垂直起降。',
    'apps.cargo.title': '货运无人机 / 重载平台',
    'apps.cargo.desc': '在长航时、重载荷与复杂航线下，提供稳定扭矩与高效持续输出。',
    'apps.hydrogen.title': '氢电 / 燃料电池飞机',
    'apps.hydrogen.desc': '兼容新一代燃料电池与高电压配电架构的宽电压集成能力。',
    'apps.more': '查看全部',
    'label.market': '应用领域',
    'applications.page_kicker': '使命驱动',
    'applications.page_title_line1': '为任务而设计',
    'applications.page_title_line2': '定义电动航空',

    // Matrix
    'matrix.title': '系列',
    'matrix.lineup_alt': 'Maya 系列推进产品阵容示意',
    'matrix.mass': '净重',
    'matrix.power': '峰值功率',
    'matrix.voltage': '工作电压',
    'label.hardware': '产品矩阵',
    'card.weight': '重量分布',
    'card.energy': '能量转化',
    'card.rated_power': '额定功率',
    'card.peak_power': '峰值功率',

    // Heritage
    'heritage.kicker': '研究积淀',
    'heritage.headline': '从学术卓越到可飞工程',
    'heritage.desc':
      'NoEE 扎根于电力电子、电机与航空电气化的深度研究，源自 PEMC 研究生态；团队在高密度电机、SiC 功率电子、热管理与推进系统集成方面具备扎实积累。',
    'heritage.desc2':
      '今天，我们将前沿研究转化为面向主机厂与新兴航空平台的、可量产导向的推进产品。',
    'heritage.img_alt': '推进系统研究与实验室验证',
    'heritage.stat_pemc': 'PEMC',
    'heritage.stat_pemc_label': '研究起点',
    'heritage.stat_aircraft': '机型',
    'heritage.stat_aircraft_label': '项目经验',
    'heritage.stat_system': '系统',
    'heritage.stat_system_label': '集成能力',

    // CTA
    'cta.title': '寻找匹配的推进方案？',
    'cta.desc':
      '向我们描述飞机与任务需求，系统工程师将在约 24–48 小时内给出初步推进评估，包括功率区间、电压平台、集成要点与后续建议。',
    'cta.button': '提交需求',

    // About/Misc
    'about.research_center': '研发中心',
    'about.careers': '加入我们',
    'about.vision': '公司愿景',

    // Footer
    'footer.desc':
      'NoEE 研发高功率密度电推进系统，融合电机、逆变器与热管理技术，服务先进航空平台。',
    'footer.products': '产品',
    'footer.about': '关于',
    'footer.contact': '联系方式',
    'footer.navApplications': '应用场景',
    'footer.navAbout': '关于 NoEE',
    'footer.wechat.title': '微信公众号',
    'footer.wechat.desc': '关注 NoEE，获取产品动态、工程观点与公司资讯。',
    'footer.address': '中国 · 宁波',
    'footer.copyright_line': 'TeamNoEE e-proplusion Technology Co., Ltd.',

    // Product detail
    'product.maya_20.desc':
      '面向小型无人机与分布式升力应用的紧凑、轻量推进方案。',
    'product.maya_20.core0_title': '高功率密度',
    'product.maya_20.core0_body':
      '20 kW 级紧凑推进单元，峰值输出可达 40 kW，为小无人机与分布式升力应用提供出色功重比表现。',
    'product.maya_20.core1_title': '紧凑轻量设计',
    'product.maya_20.core1_body':
      '轻量系统架构与紧凑外形兼顾，Maya 20 面向安装空间、载荷裕度与推进总重均需严格控制的航空平台。',
    'product.maya_20.core2_title': '风冷架构',
    'product.maya_20.core2_body':
      '风冷路径降低冷却系统复杂度，便于小型电动航空平台的集成、维护与部署。',
    'product.maya_20.core3_title': '任务适配',
    'product.maya_20.core3_body':
      '面向小型无人机、分布式推进布局及对高效、可靠、易集成推进有需求的轻型电动航空应用而优化。',
    'product.maya_70.desc': '面向中型飞机平台、强调高效持续功率的高密度推进方案。',
    'product.maya_70.core0_title': '一体化集成',
    'product.maya_70.core0_body':
      'Maya 70 将推进电机与专用控制器架构深度融合，简化系统拓扑，兼顾更快响应、更简洁线缆与更便捷机体级集成。',
    'product.maya_70.core1_title': '液冷热管理',
    'product.maya_70.core1_body':
      '液冷散热在高占空比运行下仍可支撑稳定持续输出功率，有助在严苛飞行工况中维持热性能与功率边界。',
    'product.maya_70.core2_title': '容错与高可靠',
    'product.maya_70.core2_body':
      '面向容错与任务连续性设计取向，在推进安全与不间断运行更受关注的航空场景中，提供更高层级的系统可信度。',
    'product.maya_70.core3_title': '中大型平台适配',
    'product.maya_70.core3_body':
      '面向中型无人机、eVTOL 验证机及先进电动航空平台的高密度推进方案，在高效率连续功率与系统集成弹性之间取得平衡。',
    'product.maya_80.desc':
      '面向先进无人机与 eVTOL，在集成度、可靠性与功重比上取得平衡。',
    'product.maya_80.core0_title': '宽压与工作窗口',
    'product.maya_80.core0_body':
      '面向更宽的运行电压窗口设计，使 Maya 80 能够与多种动力电池体系、高压配电拓扑及机体电气集成要求进行灵活匹配。',
    'product.maya_80.core1_title': '强健设计',
    'product.maya_80.core1_body':
      '为满足苛刻的无人机与 eVTOL 应用场景，以更稳健的推进系统架构支撑复杂飞行环境下的可靠运转。',
    'product.maya_80.core2_title': '模块化架构',
    'product.maya_80.core2_body':
      '模块化电机与控制配置提升了机体布置、散热路径设计与维护可达方面的灵活性，适配多样化平台诉求。',
    'product.maya_80.core3_title': '场景与平台适配',
    'product.maya_80.core3_body':
      '面向先进无人机、eVTOL 验证平台与分布式电动推进等应用的高密度方案，在连续功率效率、系统集成弹性与高可靠性之间寻求平衡。',
    'product.maya_190.desc': '面向更大机型架构与高要求飞行剖面的大功率一体化推进。',
    'product.maya_190.core0_title': '6,000 rpm 级高速电机',
    'product.maya_190.core0_body':
      'Maya 190 面向最高约 6000 rpm 的高转速工况进行设计，以更强劲的大功率推进能力支撑更大吨位平台与高推力场景。',
    'product.maya_190.core1_title': '涵道风扇应用优化',
    'product.maya_190.core1_body':
      '面向涵道风扇推进构型进行优化，在气动效率、布置空间与推进响应等约束下，支持更紧凑的高推力集成方案。',
    'product.maya_190.core2_title': '电机–逆变–热管理一体化架构',
    'product.maya_190.core2_body':
      '将电机、逆变与热管理整合为紧凑的推进核心，降低机体级集成复杂度，并有助于系统效率与封装尺寸的综合优化。',
    'product.maya_190.core3_title': '低振动设计取向',
    'product.maya_190.core3_body':
      '强调在大功率输出工况下抑制振动与阶次激励，以利于更平顺的推力品质、机体结构兼容性以及系统级可信度。',
    'product.maya_120_200.desc':
      '面向新一代大功率电动与混动飞机的可扩展推进架构。',
    'product.maya_120.desc':
      '面向新一代大功率电动与混动飞机的高功率水冷推进单元，覆盖 120 kW 级额定与短时峰值输出需求。',
    'product.maya_200.desc':
      '面向新一代大功率电动与混动飞机的高功率水冷推进单元，覆盖 200 kW 级额定与峰值输出需求。',
    'product.maya_120_200.core0_title': '基于 SiC 的功率电子',
    'product.maya_120_200.core0_body':
      'Maya 200 采用 SiC 器件的功率电子拓扑，以支持更高效率的能量转换、更低的系统损耗以及更优的热表现，服务大功率电动与混动航空应用。',
    'product.maya_120_200.core1_title': '超高效率取向',
    'product.maya_120_200.core1_body':
      '面向苛刻占空与高负荷循环下的高效率运行进行设计，助力航电与推进协同优化任务续航、并在系统层面缓和热负担。',
    'product.maya_120_200.core2_title': '双绕组与双直流母线架构',
    'product.maya_120_200.core2_body':
      '双绕组与双直流母线拓扑提升系统冗余度，在选定故障条件下支持持续运行能力，增强对安全攸关航空场景的推进可信性。',
    'product.maya_120_200.core3_title': '在线故障检测',
    'product.maya_120_200.core3_body':
      '内建在线故障检测能力，支持实时状态监测与更早的异常识别，以利于运行安全、维护效率与机体级可靠性的综合提升。',
    'product.detail.gallery': '产品图集',
    'product.detail.overview_block': '产品概览',
    'product.detail.core_tech': '核心技术要点',
    'product.detail.specs_title': '技术规格',
    'product.detail.hero_params': '关键参数一览',
    'product.detail.back_products': '返回产品列表',
    'product.detail.cta_engineering': 'GET STARTED',
    'product.spec.model': '型号',
    'product.spec.winding': '绕组',
    'product.spec.rated': '额定功率',
    'product.spec.peak': '峰值功率',
    'product.spec.mass': '重量',
    'product.spec.cooling': '冷却方式',
    'product.spec.max_speed': '最高转速',

    // Applications — detail page
    'applications.evtol.title': 'eVTOL / 载客先进空中交通',
    'applications.evtol.subtitle': '载客 eVTOL 与先进空中交通',
    'applications.evtol.body':
      '对载客飞行器而言，推进不仅是推力，更是全包线内的安全裕度、冗余与信心。NoEE 以高功率密度推进支持 eVTOL 开发者，覆盖垂直起降、过渡阶段与面向取证的工程开发。',
    'applications.evtol.f0': '冗余推进架构',
    'applications.evtol.f1': '面向认证的开发支持',
    'applications.evtol.f2': '低噪声集成潜力',
    'applications.uav.title': '货运无人机与重载平台',
    'applications.uav.subtitle': '货运无人机与重载平台',
    'applications.uav.body':
      '货运与作业型无人机面临长航线、重载荷、多变天气与高Duty Cycle。NoEE 推进系统强调稳定扭矩、高效持续输出与任务关键型集成可靠性。',
    'applications.uav.f0': '稳定高扭矩输出',
    'applications.uav.f1': '高效持续运行',
    'applications.uav.f2': '面向严苛环境的设计',
    'applications.uav.f3': '响应灵敏的功率控制',
    'applications.fuel.title': '氢电飞机',
    'applications.fuel.subtitle': '氢电与燃料电池飞机',
    'applications.fuel.body':
      '氢电飞机需要与电堆、高压配电与复杂热架构协同工作的推进系统。NoEE 支持宽电压平台集成与系统级优化，助力零排放飞行路径。',
    'applications.fuel.f0': '宽电压平台兼容',
    'applications.fuel.f1': '电机–逆变器–热管理一体化',
    'applications.fuel.f2': '燃料电池系统接口支持',
    'applications.fuel.f3': '迈向零直接排放',

    // Products page
    'products.kicker': 'Maya 推进核心',
    'products.hero_title': '系列化电推进系统',
    'products.intro':
      '围绕电机、逆变器与热管理一体化设计的产品家族，面向对功率密度、可靠性与系统效率有高要求的航空平台。',
    'products.th.model': '型号',
    'products.th.rated': '额定功率',
    'products.th.peak': '峰值功率',
    'products.th.cooling': '冷却',
    'products.th.weight': '重量',
    'products.tech_title_line1': '即可飞行',
    'products.tech_title_line2': '即可交付',
    'products.bullet0': '双三相冗余架构',
    'products.bullet1': '基于 SiC 的高效逆变平台',
    'products.bullet2': '集成热管理',
    'products.bullet3': '面向适航与取证的开发逻辑',
    'products.diagram_alt': '示意图：从半导体晶圆、功率模块到叠层母排、PCB 与散热基板的等距分解。',

    // About page
    'about.page.kicker': '我们的积淀',
    'about.page.hero': '从推进核心推动航空脱碳',
    'about.page.section_title': '扎根卓越，赋能未来',
    'about.page.section_p':
      'NoEE 是一家总部位于中国宁波的航空电推进公司。依托电机、电力电子与飞机电气化的研究根基，我们致力于将先进工程转化为面向下一代飞机的可靠一体化推进产品。',
    'about.page.section_blurb':
      '我们与追求更高功率密度、更强系统集成，以及能够应对飞行研发真实挑战的推进架构的飞机开发者携手合作。',
    'about.page.patents_label': '核心专利申请',
    'about.page.rd_ratio_label': '研发人员占比',
    'about.page.lab_alt': 'NoEE 研发与测试实验室',
    'about.page.highlights_title': '公司亮点',
    'about.page.milestones_title': '里程碑',
    'about.highlight0': '研发驱动的工程团队',
    'about.highlight1': '一体化与模块化推进架构',
    'about.highlight2': '基于 SiC 的电力电子平台',
    'about.highlight3': '面向适航的开发',
    'about.highlight4': '聚焦航空电推进',
    'about.ms0.title': '研究奠基',
    'about.ms0.desc':
      '创始团队在 PEMC 研究生态内，于高密度电机与航空电气化方向开展深入研究。',
    'about.ms1.title': '飞机电气化项目经验',
    'about.ms1.desc':
      '团队参与多项飞机电气化研发项目，积累大功率电驱动与系统级集成经验。',
    'about.ms2.title': 'Maya 原型开发',
    'about.ms2.desc':
      '完成首款高集成 Maya 推进原型开发与测试，从研究验证迈向产品化工程的关键一步。',
    'about.ms3.title': '主机厂合作与产品部署',
    'about.ms3.desc':
      '与多家飞行器开发商展开合作，支持推进集成、测试与面向新兴电动航空平台的取证导向开发。',

    // Contact page
    'contact.watermark': '需求',
    'contact.title': '工程需求与定制方案',
    'contact.subtitle':
      '提交您的需求，系统工程师将在约 24–48 小时内回复初步推进评估。',
    'contact.section.general': '基本信息',
    'contact.section.application': '应用与场景',
    'contact.section.performance': '性能指标',
    'contact.section.environment': '环境与冷却',
    'contact.section.cost': '成本、周期与批量',
    'contact.lbl.firstName': '名 *',
    'contact.ph.firstName': '名',
    'contact.lbl.lastName': '姓 *',
    'contact.ph.lastName': '姓',
    'contact.lbl.company': '公司 *',
    'contact.ph.company': '公司法定全称',
    'contact.lbl.title': '职位 *',
    'contact.ph.title': '您的职务',
    'contact.lbl.phone': '电话',
    'contact.ph.phone': '+86 …',
    'contact.lbl.email': '邮箱 *',
    'contact.ph.email': 'email@company.com',
    'contact.lbl.productType': '产品类型 *',
    'contact.opt.select': '请选择…',
    'contact.product.engine': '发动机',
    'contact.product.generator': '发电机',
    'contact.product.inverter': '逆变器',
    'contact.product.turbine': '涡轮 / 涡轴',
    'contact.lbl.applicationDomain': '应用领域 *',
    'contact.domain.evtol': 'eVTOL',
    'contact.domain.fixed_wing': '固定翼',
    'contact.domain.multi_rotor': '多旋翼',
    'contact.domain.other': '其他',
    'contact.lbl.intendedUse': '用途说明',
    'contact.ph.intendedUse': '简述任务剖面、运行环境与约束条件…',
    'contact.lbl.maxContinuousPowerKw': '最大持续功率 (kW) *',
    'contact.ph.kw': 'kW',
    'contact.lbl.maxRpm': '最高转速 (RPM)',
    'contact.ph.rpm': 'RPM',
    'contact.lbl.minBusVoltageVdc': '最低母线电压 (Vdc)',
    'contact.ph.vdc': 'Vdc',
    'contact.lbl.maxBusVoltageVdc': '最高母线电压 (Vdc)',
    'contact.lbl.peakPowerKw': '峰值功率 (kW)',
    'contact.lbl.peakDurationSec': '峰值持续时间 (s)',
    'contact.ph.sec': 's',
    'contact.lbl.targetMassKg': '目标质量 (kg)',
    'contact.ph.kg': 'kg',
    'contact.lbl.maxDiameterMm': '最大直径 (mm)',
    'contact.ph.mm': 'mm',
    'contact.lbl.maxLengthMm': '最大长度 (mm)',
    'contact.cb.redundancy': '需要多逆变器 / 内部冗余',
    'contact.cb.directDrive': '需要直驱（无减速器）',
    'contact.lbl.performanceOther': '性能 — 其他要求',
    'contact.ph.performanceOther': '其他性能约束或备注…',
    'contact.lbl.coolingMedium': '冷却介质',
    'contact.ph.coolingMedium': '例如：水乙二醇、油',
    'contact.lbl.minCoolantTempC': '冷却液最低温度 (°C)',
    'contact.ph.degc': '°C',
    'contact.lbl.maxCoolantTempC': '冷却液最高温度 (°C)',
    'contact.lbl.minAmbientTempC': '环境最低温度 (°C)',
    'contact.lbl.maxAmbientTempC': '环境最高温度 (°C)',
    'contact.lbl.ipRating': '防护等级 (IP)',
    'contact.ph.ipRating': '例如 IP67',
    'contact.lbl.maxAltitudeFt': '最大工作高度 (ft)',
    'contact.ph.ft': 'ft',
    'contact.lbl.environmentOther': '环境 — 其他要求',
    'contact.ph.environmentOther': '其他环境约束或备注…',
    'contact.lbl.targetCostUsd': '目标单价 (USD)',
    'contact.ph.usd': 'USD',
    'contact.lbl.annualProductionVolume': '年产能需求',
    'contact.ph.unitsPerYear': '台 / 年',
    'contact.lbl.firstUnitDeliveryDate': '首台交付目标日期',
    'contact.submit': '提交需求',
    'contact.err.unavailable': '服务暂时不可用，请稍后重试。',
    'contact.err.submit': '提交失败，请检查填写内容或稍后重试。',
    'contact.err.network': '网络连接失败，请检查网络后重试。',
    'contact.success.title': '感谢 — 已收到您的需求',
    'contact.success.body': '应用工程师正在审阅您提交的参数，我们将在 48 小时内通过邮件发送初步评估。',
    'contact.success.again': '再提交一条需求',
    'contact.map.title': '位置地图',
    'contact.address': '中国浙江省宁波市鄞州区金达路788号',
    'contact.map.openGoogle': '在 Google 地图中打开',
    'contact.map.openAmap': '在高德地图中打开',
    'contact.map.note': '若地图无法加载，可能是网络无法访问 Google，请使用高德链接查看位置。',
    'contact.nda.title': '保密协议 (NDA)',
    'contact.nda.body':
      '航空项目往往涉及敏感信息。在开展详细技术讨论前，如有需要，我们可配合签署双向保密协议。',
  },
  en: {
    // Navbar
    'nav.home': 'Home',
    'nav.applications': 'Applications',
    'nav.products': 'Products',
    'nav.about': 'About Us',
    'nav.contact': 'Contact Us',
    
    // Hero
    'hero.title.lead': 'CHARGE',
    'hero.title.accent': 'INTO FUTURE',
    'hero.subtitle': '',
    'hero.desc':
      'Ultra-high power-density electric propulsion systems engineered for next-generation aircraft — from 1 kW to 2 MW, supporting platforms up to 8 tons.',
    'hero.cta.submit': 'Explore Maya Series',
    'hero.cta.products': 'For More Information',
    
    // Philosophy
    'philosophy.title.line1': 'System-Level Propulsion,',
    'philosophy.title.line2': 'Ready to Fly.',
    'philosophy.desc':
      'NoEE develops aviation electric propulsion systems across both integrated and modular configurations. By combining high power-density motors, SiC-based inverters, thermal management and multi-physics design, we deliver propulsion architectures tailored to different aircraft platforms, mission profiles and certification pathways.',
    'philosophy.efficiency': 'High Power-to-Weight Ratio',
    'philosophy.redundancy': 'Fault-Tolerant Reliability',
    'philosophy.airworthiness': 'Certification-Oriented Engineering',
    'label.maya_controller': 'Maya Core Controller',
    'label.exploration': 'Exploration Sequence',
    'label.high_efficiency': 'High Efficiency',
    'label.redundancy': 'Redundancy',
    'label.airworthiness': 'Airworthiness',

    // Applications
    'apps.title': 'Powering the Next Generation of Sustainable Aviation',
    'apps.fixedwing.title': 'Electric Fixed-Wing / eCTOL Aircraft',
    'apps.fixedwing.desc':
      'Supporting efficient cruise, reliable take-off performance and lightweight propulsion integration for runway-based electric aircraft, where range, payload and system efficiency are critical.',
    'apps.evtol.title': 'Passenger eVTOL / Advanced Air Mobility',
    'apps.evtol.desc':
      'Enabling safer vertical lift with high peak thrust, redundant architecture and aviation-grade system integration.',
    'apps.cargo.title': 'Cargo UAV / Heavy-Lift Platforms',
    'apps.cargo.desc':
      'Delivering stable high-torque output and efficient operation for long-endurance, heavy-payload and complex-route missions.',
    'apps.hydrogen.title': 'Hydrogen-Electric Aircraft',
    'apps.hydrogen.desc':
      'Supporting wide-voltage integration with next-generation fuel-cell and high-voltage power distribution architectures.',
    'apps.more': 'View all',
    'label.market': 'Application areas',
    'applications.page_kicker': 'Mission-Driven',
    'applications.page_title_line1': 'Engineered for the Missions',
    'applications.page_title_line2': 'Defining Electric Aviation',

    // Matrix
    'matrix.title': 'Series',
    'matrix.lineup_alt': 'Maya electric propulsion product lineup',
    'matrix.mass': 'Net Mass',
    'matrix.power': 'Peak Power',
    'matrix.voltage': 'Operational Voltage',
    'label.hardware': 'Product Matrix',
    'card.weight': 'Weight Distribution',
    'card.energy': 'Energy Throughput',
    'card.rated_power': 'Rated Power',
    'card.peak_power': 'Peak Power',

    // Heritage
    'heritage.kicker': 'Research Heritage',
    'heritage.headline': 'From Academic Excellence to Flight-Ready Engineering',
    'heritage.desc':
      'NoEE was founded on deep research roots in power electronics, electric machines and aviation electrification. Originating from the PEMC research ecosystem, our team brings together expertise in high-density electric machines, SiC-based power electronics, thermal management and propulsion system integration.',
    'heritage.desc2':
      'Today, we translate advanced research into production-oriented propulsion products for aircraft OEMs and emerging aviation platforms.',
    'heritage.img_alt': 'Propulsion research and laboratory validation',
    'heritage.stat_pemc': 'PEMC',
    'heritage.stat_pemc_label': 'Research Origin',
    'heritage.stat_aircraft': 'Aircraft',
    'heritage.stat_aircraft_label': 'Programme Experience',
    'heritage.stat_system': 'System',
    'heritage.stat_system_label': 'Integration Capability',

    // CTA
    'cta.title': 'Looking for the Right Propulsion Match?',
    'cta.desc':
      'Share your aircraft requirements with us. Our system engineers will provide an initial propulsion assessment within 24–48 hours, including power range, voltage platform, integration considerations and next-step recommendations.',
    'cta.button': 'Submit Your Requirements',

    // About/Misc
    'about.research_center': 'R&D Center',
    'about.careers': 'Careers',
    'about.vision': 'Our Vision',

    // Footer
    'footer.desc':
      'NoEE develops high power-density electric propulsion systems combining motor, inverter and thermal management technologies for advanced aviation platforms.',
    'footer.products': 'Products',
    'footer.about': 'About',
    'footer.contact': 'Contact Info',
    'footer.navApplications': 'Applications',
    'footer.navAbout': 'About NoEE',
    'footer.wechat.title': 'WeChat Official Account',
    'footer.wechat.desc':
      'Follow NoEE for product updates, engineering insights and company news.',
    'footer.address': 'Ningbo, China',
    'footer.copyright_line': 'TeamNoEE e-proplusion Technology Co., Ltd.',

    // Products descriptions (Internal keys)
    'product.maya_20.desc':
      'Compact, lightweight propulsion for small UAVs and distributed lift applications.',
    'product.maya_20.core0_title': 'High Power Density',
    'product.maya_20.core0_body':
      'A compact 20 kW-class propulsion unit with peak output capability up to 40 kW, designed to deliver strong power-to-weight performance for small UAVs and distributed lift applications.',
    'product.maya_20.core1_title': 'Compact & Lightweight Design',
    'product.maya_20.core1_body':
      'With a lightweight system architecture and compact form factor, Maya 20 is designed for aircraft platforms where installation space, payload margin and total propulsion weight are critical.',
    'product.maya_20.core2_title': 'Air-Cooled Architecture',
    'product.maya_20.core2_body':
      'The air-cooled design reduces cooling system complexity and supports easier integration, maintenance and deployment for small electric aircraft platforms.',
    'product.maya_20.core3_title': 'Mission Fit',
    'product.maya_20.core3_body':
      'Optimised for small UAVs, distributed propulsion layouts and lightweight electric aircraft requiring efficient, reliable and easy-to-integrate propulsion.',
    'product.maya_70.desc':
      'A high-density propulsion solution for medium-scale aircraft platforms requiring efficient continuous power.',
    'product.maya_70.core0_title': 'All-in-one',
    'product.maya_70.core0_body':
      'Maya 70 integrates the propulsion motor with a dedicated controller architecture, reducing system complexity and supporting faster response, cleaner wiring and easier aircraft-level integration.',
    'product.maya_70.core1_title': 'Liquid-Cooled Thermal Management',
    'product.maya_70.core1_body':
      'The liquid-cooled thermal design supports stable continuous power output under higher-duty-cycle operation, helping maintain thermal performance in demanding flight conditions.',
    'product.maya_70.core2_title': 'Fault-Tolerant Reliability',
    'product.maya_70.core2_body':
      'Designed with fault-tolerant operation in mind, Maya 70 supports higher system reliability for aviation applications where propulsion safety and operational continuity are essential.',
    'product.maya_70.core3_title': 'Medium-Power Platform Fit',
    'product.maya_70.core3_body':
      'A high-density propulsion solution for medium-scale UAVs, eVTOL demonstrators and advanced electric aircraft platforms requiring efficient continuous power and strong integration flexibility.',
    'product.maya_80.desc':
      'Designed for advanced UAV and eVTOL platforms where integration, reliability and power-to-weight ratio are critical.',
    'product.maya_80.core0_title': 'Wide Voltage Range',
    'product.maya_80.core0_body':
      'Designed to support a wide operating voltage window, Maya 80 enables flexible matching with different battery systems, high-voltage power distribution architectures and aircraft-level integration requirements.',
    'product.maya_80.core1_title': 'Robust Design',
    'product.maya_80.core1_body':
      'Built for demanding UAV and eVTOL applications, Maya 80 is engineered with a robust propulsion architecture to support reliable operation under complex flight conditions.',
    'product.maya_80.core2_title': 'Modular Architecture',
    'product.maya_80.core2_body':
      'The modular motor and controller configuration provides greater flexibility for aircraft layout, thermal management design and maintenance access, making Maya 80 suitable for diverse platform requirements.',
    'product.maya_80.core3_title': 'Platform Fit',
    'product.maya_80.core3_body':
      'A high-density propulsion solution for advanced UAVs, eVTOL demonstrators and distributed electric propulsion platforms requiring strong reliability, efficient continuous power and flexible integration.',
    'product.maya_190.desc':
      'High-power integrated propulsion for larger aircraft architectures and demanding flight envelopes.',
    'product.maya_190.core0_title': '6,000 RPM High-Speed Motor',
    'product.maya_190.core0_body':
      'Maya 190 is designed for high-speed operation up to 6,000 rpm, supporting high-power propulsion performance for larger aircraft platforms and demanding thrust requirements.',
    'product.maya_190.core1_title': 'Ducted-Fan Optimised',
    'product.maya_190.core1_body':
      'Optimised for ducted-fan propulsion architectures, Maya 190 supports compact high-thrust integration for aircraft platforms where aerodynamic efficiency, packaging and propulsion response are critical.',
    'product.maya_190.core2_title': 'Integrated Motor–Inverter–Thermal Architecture',
    'product.maya_190.core2_body':
      'Maya 190 integrates the motor, inverter and thermal management system into a compact propulsion core, reducing aircraft-level integration complexity while improving system efficiency and packaging.',
    'product.maya_190.core3_title': 'Low Vibration Design',
    'product.maya_190.core3_body':
      'The system is designed to reduce vibration during high-power operation, supporting smoother propulsion performance, structural compatibility and aircraft-level reliability.',
    'product.maya_120_200.desc':
      'Scalable propulsion architecture for next-generation high-power electric and hybrid-electric aircraft.',
    'product.maya_120.desc':
      'High-power liquid-cooled propulsion for next-generation electric and hybrid-electric aircraft in the 120 kW class.',
    'product.maya_200.desc':
      'High-power liquid-cooled propulsion for next-generation electric and hybrid-electric aircraft in the 200 kW class.',
    'product.maya_120_200.core0_title': 'SiC-Based Power Electronics',
    'product.maya_120_200.core0_body':
      'Maya 200 adopts SiC-based power electronics to support high-efficiency power conversion, reduced system losses and improved thermal performance for high-power electric and hybrid-electric aircraft applications.',
    'product.maya_120_200.core1_title': 'Ultra-High Efficiency',
    'product.maya_120_200.core1_body':
      'Designed for high-efficiency operation across demanding duty cycles, Maya 200 helps aircraft developers improve propulsion efficiency, extend mission endurance and reduce thermal burden at the system level.',
    'product.maya_120_200.core2_title': 'Dual-Winding & Dual-DC-Bus Architecture',
    'product.maya_120_200.core2_body':
      'The dual-winding and dual-DC-bus architecture enhances system redundancy and supports continued operation under selected fault conditions, improving propulsion reliability for safety-critical aviation applications.',
    'product.maya_120_200.core3_title': 'Online Fault Detection',
    'product.maya_120_200.core3_body':
      'Built-in online fault detection supports real-time system monitoring and early fault identification, helping improve operational safety, maintenance efficiency and aircraft-level reliability.',
    'product.detail.gallery': 'Product imagery',
    'product.detail.overview_block': 'Product overview',
    'product.detail.core_tech': 'Key Technical Elements',
    'product.detail.specs_title': 'Technical specifications',
    'product.detail.hero_params': 'Key parameters at a glance',
    'product.detail.back_products': 'Back to products',
    'product.detail.cta_engineering': 'GET STARTED',
    'product.spec.model': 'Model',
    'product.spec.winding': 'Winding',
    'product.spec.rated': 'Rated power',
    'product.spec.peak': 'Peak power',
    'product.spec.mass': 'Weight',
    'product.spec.cooling': 'Cooling',
    'product.spec.max_speed': 'Max speed',

    // Applications — detail page (Applications.tsx)
    'applications.evtol.title': 'eVTOL / Passenger AAM',
    'applications.evtol.subtitle': 'Passenger eVTOL & Advanced Air Mobility',
    'applications.evtol.body':
      'For passenger-carrying aircraft, propulsion is not just about thrust — it is about safety margin, redundancy and confidence across the flight envelope. NoEE supports eVTOL developers with high power-density propulsion systems designed for vertical lift, transition phases and certification-oriented development.',
    'applications.evtol.f0': 'Redundant propulsion architecture',
    'applications.evtol.f1': 'Certification-oriented development support',
    'applications.evtol.f2': 'Low-noise integration potential',
    'applications.uav.title': 'Cargo UAV & Heavy-Lift Platforms',
    'applications.uav.subtitle': 'Cargo UAV & Heavy-Lift Platforms',
    'applications.uav.body':
      'Cargo and utility UAVs operate in demanding conditions — long routes, heavy payloads, variable weather and frequent duty cycles. NoEE propulsion systems are developed to deliver stable torque, efficient continuous output and robust integration for mission-critical operations.',
    'applications.uav.f0': 'Stable high-torque output',
    'applications.uav.f1': 'Efficient continuous operation',
    'applications.uav.f2': 'Designed for demanding environments',
    'applications.uav.f3': 'Responsive power control',
    'applications.fuel.title': 'Hydrogen-Electric Aircraft',
    'applications.fuel.subtitle': 'Hydrogen-Electric & Fuel-Cell Aircraft',
    'applications.fuel.body':
      'Hydrogen-electric aircraft require propulsion systems that can work seamlessly with fuel-cell stacks, high-voltage distribution and complex thermal architectures. NoEE supports wide-voltage platform integration and system-level optimisation for zero-emission flight pathways.',
    'applications.fuel.f0': 'Wide-voltage platform compatibility',
    'applications.fuel.f1': 'Motor–inverter–thermal integration',
    'applications.fuel.f2': 'Fuel-cell system interface support',
    'applications.fuel.f3': 'Pathway to zero direct emissions',

    // Products page
    'products.kicker': 'Maya Propulsion Core',
    'products.hero_title': 'Series Electric Propulsion Systems',
    'products.intro':
      'A scalable product family offering motor, inverter and thermal management system.',
    'products.th.model': 'Model',
    'products.th.rated': 'Rated Power',
    'products.th.peak': 'Peak Power',
    'products.th.cooling': 'Cooling',
    'products.th.weight': 'Weight',
    'products.tech_title_line1': 'Ready to Fly',
    'products.tech_title_line2': 'Ready for Sale',
    'products.bullet0': 'Dual three-phase redundant architecture',
    'products.bullet1': 'SiC-based high-efficiency inverter platform',
    'products.bullet2': 'Integrated thermal management',
    'products.bullet3': 'Designed with certification-oriented development logic',
    'products.diagram_alt':
      'Isometric diagram: from semiconductor wafer through power modules to layered assembly with busbars, PCB, and thermal baseplate.',

    // About page
    'about.page.kicker': 'Our Heritage',
    'about.page.hero': 'Decarbonising Aviation from the Propulsion Core',
    'about.page.section_title': "Rooted in excellence, empowering what's next",
    'about.page.section_p':
      'NoEE is an aviation electric propulsion company based in Ningbo, China. Built on research roots in electric machines, power electronics and aircraft electrification, we focus on turning advanced engineering into reliable, integrated propulsion products for the next generation of aircraft.',
    'about.page.section_blurb':
      'We work with aircraft developers seeking higher power density, stronger system integration and propulsion architectures prepared for the realities of flight development.',
    'about.page.patents_label': 'Core patent applications',
    'about.page.rd_ratio_label': 'R&D personnel ratio',
    'about.page.lab_alt': 'NoEE R&D and testing laboratory',
    'about.page.highlights_title': 'Company Highlights',
    'about.page.milestones_title': 'Milestones',
    'about.highlight0': 'R&D-Led Engineering Team',
    'about.highlight1': 'Integrated & Modular Propulsion Architectures',
    'about.highlight2': 'SiC-Based Power Electronics Platform',
    'about.highlight3': 'Certification-Oriented Development',
    'about.highlight4': 'Aviation Electric Propulsion Focus',
    'about.ms0.title': 'Research Foundation',
    'about.ms0.desc':
      'The founding team began deep research in high-density electric machines and aviation electrification within the PEMC research ecosystem.',
    'about.ms1.title': 'Aircraft Electrification Programme Experience',
    'about.ms1.desc':
      'The team participated in key aircraft electrification research and development programmes, building experience in high-power electric drive systems and system-level integration.',
    'about.ms2.title': 'Maya Prototype Development',
    'about.ms2.desc':
      'The first highly integrated Maya propulsion prototype was developed and tested, marking a key step from research validation to product-oriented engineering.',
    'about.ms3.title': 'OEM Collaboration & Product Deployment',
    'about.ms3.desc':
      'NoEE entered collaboration with multiple aircraft developers, supporting propulsion integration, testing and certification-oriented development for emerging electric aviation platforms.',

    // Contact page
    'contact.watermark': 'INTAKE',
    'contact.title': 'Engineering intake & custom solutions',
    'contact.subtitle':
      'Submit your requirements and our systems engineers will respond with an initial propulsion assessment within 24–48 hours.',
    'contact.section.general': 'General information',
    'contact.section.application': 'Application',
    'contact.section.performance': 'Performance',
    'contact.section.environment': 'Environment',
    'contact.section.cost': 'Cost, timing & volume',
    'contact.lbl.firstName': 'First name *',
    'contact.ph.firstName': 'First name',
    'contact.lbl.lastName': 'Last name *',
    'contact.ph.lastName': 'Last name',
    'contact.lbl.company': 'Company *',
    'contact.ph.company': 'Legal company name',
    'contact.lbl.title': 'Job title *',
    'contact.ph.title': 'Your role',
    'contact.lbl.phone': 'Phone',
    'contact.ph.phone': '+1 … / +86 …',
    'contact.lbl.email': 'Email *',
    'contact.ph.email': 'email@company.com',
    'contact.lbl.productType': 'Product type *',
    'contact.opt.select': 'Select…',
    'contact.product.engine': 'Engine',
    'contact.product.generator': 'Generator',
    'contact.product.inverter': 'Inverter',
    'contact.product.turbine': 'Turbine / turboshaft',
    'contact.lbl.applicationDomain': 'Application domain *',
    'contact.domain.evtol': 'eVTOL',
    'contact.domain.fixed_wing': 'Fixed-wing',
    'contact.domain.multi_rotor': 'Multi-rotor',
    'contact.domain.other': 'Other',
    'contact.lbl.intendedUse': 'Intended use',
    'contact.ph.intendedUse': 'Brief mission profile, operating conditions, and constraints…',
    'contact.lbl.maxContinuousPowerKw': 'Max continuous power (kW) *',
    'contact.ph.kw': 'kW',
    'contact.lbl.maxRpm': 'Max speed (RPM)',
    'contact.ph.rpm': 'RPM',
    'contact.lbl.minBusVoltageVdc': 'Min bus voltage (Vdc)',
    'contact.ph.vdc': 'Vdc',
    'contact.lbl.maxBusVoltageVdc': 'Max bus voltage (Vdc)',
    'contact.lbl.peakPowerKw': 'Peak power (kW)',
    'contact.lbl.peakDurationSec': 'Peak duration (s)',
    'contact.ph.sec': 's',
    'contact.lbl.targetMassKg': 'Target mass (kg)',
    'contact.ph.kg': 'kg',
    'contact.lbl.maxDiameterMm': 'Max diameter (mm)',
    'contact.ph.mm': 'mm',
    'contact.lbl.maxLengthMm': 'Max length (mm)',
    'contact.cb.redundancy': 'Multiple inverters / internal redundancy required',
    'contact.cb.directDrive': 'Direct drive required (no gearbox)',
    'contact.lbl.performanceOther': 'Performance — other requirements',
    'contact.ph.performanceOther': 'Additional performance constraints or notes…',
    'contact.lbl.coolingMedium': 'Cooling medium',
    'contact.ph.coolingMedium': 'e.g. water–glycol, oil',
    'contact.lbl.minCoolantTempC': 'Min coolant temperature (°C)',
    'contact.ph.degc': '°C',
    'contact.lbl.maxCoolantTempC': 'Max coolant temperature (°C)',
    'contact.lbl.minAmbientTempC': 'Min ambient temperature (°C)',
    'contact.lbl.maxAmbientTempC': 'Max ambient temperature (°C)',
    'contact.lbl.ipRating': 'IP rating',
    'contact.ph.ipRating': 'e.g. IP67',
    'contact.lbl.maxAltitudeFt': 'Max altitude (ft)',
    'contact.ph.ft': 'ft',
    'contact.lbl.environmentOther': 'Environment — other requirements',
    'contact.ph.environmentOther': 'Additional environmental constraints or notes…',
    'contact.lbl.targetCostUsd': 'Target unit cost (USD)',
    'contact.ph.usd': 'USD',
    'contact.lbl.annualProductionVolume': 'Annual production volume',
    'contact.ph.unitsPerYear': 'units / year',
    'contact.lbl.firstUnitDeliveryDate': 'Target first-unit delivery date',
    'contact.submit': 'Submit inquiry',
    'contact.err.unavailable': 'The service is temporarily unavailable. Please try again later.',
    'contact.err.submit': 'Submission failed. Please check your entries or try again later.',
    'contact.err.network': 'Connection failed. Please check your network and try again.',
    'contact.success.title': 'Thank you — request received',
    'contact.success.body':
      'Our applications engineers are reviewing your parameters. We will email a preliminary assessment within 48 hours.',
    'contact.success.again': 'Submit another request',
    'contact.map.title': 'Location map',
    'contact.address': '788 Jinda Road, Yinzhou District, Ningbo, Zhejiang Province, China',
    'contact.map.openGoogle': 'Open in Google Maps',
    'contact.map.openAmap': 'Open in Amap',
    'contact.map.note':
      'If the map does not load, your network may be unable to reach Google — use the Amap link to view the location.',
    'contact.nda.title': 'Non-disclosure (NDA)',
    'contact.nda.body':
      'Aviation programmes are often sensitive. Before detailed technical discussions, we can support mutual NDAs when required.',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    const k = key as keyof typeof translations['en'];
    const primary = translations[language][k];
    if (primary !== undefined && primary !== '') return primary;
    const fallback = translations.en[k];
    return fallback !== undefined ? fallback : key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return context;
};
