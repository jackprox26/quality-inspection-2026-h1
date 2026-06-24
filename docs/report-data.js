window.REPORT_DATA = {
  meta: {
    title: "品质检验部2026上半年年中汇报",
    subtitle: "上半年稳住质量与成本，推进稽查转型与售后策略验证",
    presenter: "Jack Geng",
    version: "v1.0.0",
    updated: "2026-06-23",
    footer: "品质检验部 2026 H1｜v1.0.0｜2026-06-23",
    duration: "约10:45，含转场约11:15"
  },
  nav: ["目标达成", "质检", "稽查", "售后", "下半年"],
  slides: [
    {
      id: "P01",
      page: 1,
      type: "cover",
      section: "封面",
      sectionProgress: "封面",
      navIndex: -1,
      title: "品质检验部2026上半年年中汇报",
      subtitle: "上半年稳住质量与成本，推进稽查转型与售后策略验证",
      presenter: "汇报人：Jack Geng",
      coverNav: "总体结果｜质检稳控｜稽查转型｜售后策略｜下半年计划",
      source: "来源：锁定汇报资料"
    },
    {
      id: "P02",
      page: 2,
      type: "kpi",
      section: "目标达成",
      sectionProgress: "目标达成 1/1",
      navIndex: 0,
      title: "四项核心指标全部达成，质量与成本双线受控",
      eyebrow: "总体结果 · 1/1",
      period: "数据周期：前三项截至2026-06-20；件均成本为2026年1-5月",
      source: "来源：锁定数据台账",
      kpis: [
        { name: "稽查QC责任占比", value: "0.35", unit: "%", target: "≤0.40%", status: "达成", nature: "实际" },
        { name: "误退率", value: "0.003", unit: "%", target: "≤0.05%", status: "达成", nature: "实际" },
        { name: "18H质检完成率", value: "97.22", unit: "%", target: "≥95%", status: "达成", nature: "实际" },
        { name: "成衣质检件均成本", value: "0.100", unit: "元/件", target: "≤0.113元/件", status: "达成", nature: "实际" }
      ],
      trendTitle: "成衣质检件均成本｜2026年1-5月",
      trendUnit: "单位：元/件",
      trendTarget: 0.113,
      trend: [
        { month: "1月", value: 0.118 },
        { month: "2月", value: 0.103 },
        { month: "3月", value: 0.099 },
        { month: "4月", value: 0.095 },
        { month: "5月", value: 0.090 }
      ],
      meaning: "四项指标均按目标达成，质量风险与件均成本同时受控。"
    },
    {
      id: "P03",
      page: 3,
      type: "costChain",
      section: "质检",
      sectionProgress: "质检 1/4",
      navIndex: 1,
      title: "成本模型落地并叠加质量合单，5月华南件均成本降至0.129元/件",
      hero: "0.129",
      heroUnit: "元/件",
      period: "周期：2026年上半年；4-5月成本按华南发货时口径展示",
      source: "来源：锁定数据台账",
      notes: "口径：华南、不含扣罚、发货时含税单价 / 单均发货件数折算；与KPI页0.100元/件分开展示。",
      steps: [
        { label: "合同落地", value: "19家", sub: "供应商合同签署｜2026-04-01生效", nature: "实际" },
        { label: "合单深度", value: "64.41 → 66.34", sub: "件/单｜2026年4月→5月", nature: "实际/模型口径" },
        { label: "件均成本", value: "0.132 → 0.129", sub: "元/件｜2026年4月→5月", nature: "实际/模型口径" }
      ],
      meaning: "成本模型上线后，合单深度提升把单价折算到更低件均成本。"
    },
    {
      id: "P04",
      page: 4,
      type: "volume",
      section: "质检",
      sectionProgress: "质检 2/4",
      navIndex: 1,
      title: "削峰填谷已形成月度调控动作，1月主动超配、5月主动收缩",
      hero: "86.8%",
      period: "周期：2026年1-6月；86.8%为截至2026-06-20口径",
      source: "来源：锁定数据台账",
      notes: "数据性质：实际、目标与测算；6月不表述为完整自然月，不宣称稳定收益。",
      months: [
        { month: "1月", actual: 74977, target: 71070, rate: 105.5 },
        { month: "2月", actual: 65134, target: 72971, rate: 89.3 },
        { month: "3月", actual: 85206, target: 98171, rate: 86.8 },
        { month: "4月", actual: 93352, target: 112316, rate: 83.1 },
        { month: "5月", actual: 96905, target: 124319, rate: 77.9 },
        { month: "6月", actual: 92542, target: 106211, rate: 87.1 }
      ],
      callouts: ["1月主动超配 +3907单/日", "5月主动收缩 -27414单/日"],
      meaning: "月度承接不按自然波动被动处理，而是形成超配与收缩动作。"
    },
    {
      id: "P05",
      page: 5,
      type: "machineStandard",
      section: "质检",
      sectionProgress: "质检 3/4",
      navIndex: 1,
      title: "低风险机审覆盖5%，49条标准通过五步闭环落地",
      period: "周期：2026年5-6月；标准数据截至2026年6月",
      source: "来源：锁定数据台账",
      stats: [
        { value: "5%", label: "当前低风险疵点机审覆盖", nature: "实际" },
        { value: "49条", label: "新增落地标准", nature: "实际" },
        { value: "24次", label: "BBC标准更新", nature: "实际" }
      ],
      timeline: ["2026-05-19 灰度上线", "2026-06-15 全部供应商测试开启"],
      flow: ["待审质检单", "低风险疵点识别", "机审分流", "人审保留/复核入口"],
      loop: ["收集", "评审", "配置", "培训", "复盘"],
      notes: "数据性质：实际；机审范围当前为2个疵点配置，保留人工复核入口。",
      meaning: "机审先从低风险范围灰度切入，标准通过闭环机制稳定落地。"
    },
    {
      id: "P06",
      page: 6,
      type: "measureOCR",
      section: "质检",
      sectionProgress: "质检 4/4",
      navIndex: 1,
      title: "量方耗时由207.4秒降至27.11秒，OCR三类识别率均超过91%",
      hero: "27.11秒/件",
      period: "周期：2026年上半年；OCR为当前单件单码识别率",
      source: "来源：锁定数据台账",
      measure: [
        { label: "人工测量", time: 207.4, timeLabel: "207.4秒/件", sample: "11221 SKU", efficiency: "15.91 SKU/H", nature: "实际/基线" },
        { label: "机器测量", time: 27.11, timeLabel: "27.11秒/件", sample: "4827 SKU", efficiency: "130.65 SKU/H", nature: "实际" }
      ],
      ocr: [
        { label: "标签纸", value: 98.54 },
        { label: "尺码唛", value: 97.19 },
        { label: "洗水唛", value: 91.92 }
      ],
      notes: "量方效率只计算测量时间，单位为SKU/H；耗时单位为秒/件。",
      meaning: "量方设备缩短测量时间，OCR三项识别率均超过91%。"
    },
    {
      id: "P07",
      page: 7,
      type: "inspectionFlow",
      section: "稽查",
      sectionProgress: "稽查 1/2",
      navIndex: 2,
      title: "取还货流程拆分让稽查员回归复核，人效由38提升至50单/人天",
      image: "assets/inspection-flow-compare.png",
      period: "数据周期：2026年3-5月",
      source: "来源：锁定数据台账",
      result: "38 → 50",
      resultUnit: "单/人天",
      coverage: "3/22子仓",
      timeline: [
        { month: "3月", text: "标准化：稽查人效与辅助岗人效配比调试" },
        { month: "4月", text: "系统化：取还货流程上线与灰度运营，迭代辅助岗SOP" },
        { month: "5月", text: "精益化：全稽查仓上线，完成辅助岗模式成本测算与推进" }
      ],
      notes: "数据性质：实际；辅助岗覆盖进度为完成子仓覆盖数/总稽查子仓数。",
      meaning: "辅助岗承接取还货节点，稽查员把时间回收到订单审核、实物复核和异常处理。"
    },
    {
      id: "P08",
      page: 8,
      type: "outsourcing",
      section: "稽查",
      sectionProgress: "稽查 2/2",
      navIndex: 2,
      title: "外包占比升至49%，5月质检支援使单价回升至19.2元/单",
      period: "周期：2025年5月、截至2026年5月；单价为2026年1月/4月/5月",
      source: "来源：锁定数据台账",
      share: [
        { label: "2025年5月", value: 36.83, nature: "基线" },
        { label: "截至2026年5月", value: 49, nature: "实际/测算" }
      ],
      volume: "外包单量68294单 / 稽查总单量139359单",
      prices: [
        { month: "1月", value: 19.4 },
        { month: "4月", value: 17.2 },
        { month: "5月", value: 19.2 }
      ],
      notes: "5月含质检支援；量方专项2-4次/月。单位：元/单。",
      meaning: "外包占比提升，但5月单价需要结合支援质检和量方专项扰动理解。"
    },
    {
      id: "P09",
      page: 9,
      type: "afterTrace",
      section: "售后",
      sectionProgress: "售后 1/2",
      navIndex: 3,
      title: "溯源改造使5月追诉金额较基线情景测算增加69.2万元",
      hero: "+69.2万元",
      period: "周期：2026年5月；辅助趋势为2026年1-5月",
      source: "来源：锁定数据台账",
      chain: [
        { label: "溯源成功率", value: "82.31%", sub: "+22.14pp", nature: "实际/测算" },
        { label: "生单转换率", value: "1.50%基线", sub: "+0.15pp", nature: "基线/测算" },
        { label: "追诉单量", value: "78.7万单", sub: "+7.7万单", nature: "测算" },
        { label: "实扣+预扣金额", value: "701.2万元", sub: "+69.2万元", nature: "测算" }
      ],
      monthly: [
        { month: "1月", orders: 60.9, amount: 532.1 },
        { month: "2月", orders: 65.7, amount: 438.5 },
        { month: "3月", orders: 62.9, amount: 627.1 },
        { month: "4月", orders: 63.5, amount: 651.5 },
        { month: "5月", orders: 86.4, amount: 770.4 }
      ],
      notes: "备注：基线情景测算以2026年3月生单转换率1.50%及2026年5月上游量5249.1万为输入，增量为5月实际较该基线情景的测算差值。",
      meaning: "溯源成功率提升，经生单转换率传导到追诉单量和金额增量。"
    },
    {
      id: "P10",
      page: 10,
      type: "afterAudit",
      section: "售后",
      sectionProgress: "售后 2/2",
      navIndex: 3,
      title: "智能审单使同等59.5万单下所需人天较基线情景测算减少46人天",
      hero: "-46人天",
      period: "周期：2026-05-24至2026-06-13",
      source: "来源：锁定数据台账",
      total: "59.5万单",
      metrics: [
        { label: "机审率", from: "59.88%", to: "71.47%", delta: "+11.59pp", nature: "测算/实际" },
        { label: "人审量", from: "23.9万单", to: "17.0万单", delta: "-6.9万单", nature: "测算/实际" },
        { label: "所需人天", from: "159人天", to: "113人天", delta: "-46人天", nature: "测算/实际" },
        { label: "人天产出比", from: "3.3万元/人天", to: "4.7万元/人天", delta: "+40.7%", nature: "测算" }
      ],
      notes: "备注：基线情景测算参考2026-04-05至2026-05-16智能审单基线期参数，折算规则完善周同等59.5万单业务量下的人审量、所需人天和人天产出比。",
      meaning: "机审覆盖提升后，人审量和人天投入下降，同等业务量下产出比提升。"
    },
    {
      id: "P11",
      page: 11,
      type: "roadmap",
      section: "下半年",
      sectionProgress: "下半年 1/2",
      navIndex: 4,
      title: "下半年三条路线同步推进：质检提效、稽查分岗、售后机审",
      hero: "3条路线",
      period: "周期：2026年Q3-Q4；数据性质：目标/规划/规则",
      source: "来源：锁定数据台账",
      lanes: [
        { name: "质检提效", q3: "扩大待审核机审过滤规则验证；推进单一疵点识别链路", q4: "形成稳定目标口径，进入可验收交付", target: "过滤10%｜提效10%" },
        { name: "稽查分岗", q3: "取还货等辅助动作由协同岗位集中承接，覆盖仓≥50%", q4: "分岗模式扩大到主要稽查仓，覆盖仓≥90%", target: "覆盖仓Q3≥50% / Q4≥90%" },
        { name: "售后机审", q3: "按一致率门槛筛选可进入机审的质量问题类型", q4: "售后机审覆盖率≥75%，流入规则保持稳定", target: "覆盖率≥75%｜一致率≥99%" }
      ],
      notes: "分岗后的成本改善来自动作拆分和岗位承接效率提升；公开页展示覆盖目标与验收口径。",
      meaning: "三条路线同时推进，以Q3动作、Q4交付和验收锚点对齐。"
    },
    {
      id: "P12",
      page: 12,
      type: "targets",
      section: "下半年",
      sectionProgress: "下半年 2/2",
      navIndex: 4,
      title: "五项验收指标把下半年计划转为可追踪交付",
      hero: "5项验收指标",
      period: "周期：2026年Q4及下半年；数据性质：目标/规则",
      source: "来源：锁定数据台账",
      targets: [
        { value: "10%", label: "待审核机审过滤", period: "2026年Q4", nature: "目标", meaning: "验收质检待审核单据的机审过滤能力" },
        { value: "10%", label: "单一疵点识别提效", period: "2026年Q4", nature: "目标", meaning: "验收系统识别单一疵点后的处理效率提升" },
        { value: "≥90%", label: "辅助岗覆盖仓", period: "2026年Q4", nature: "目标", meaning: "验收稽查分岗在仓维度的覆盖程度" },
        { value: "≥75%", label: "售后机审覆盖率", period: "2026年Q4", nature: "目标", meaning: "验收售后审单向机审承接的覆盖程度" },
        { value: "≥99%", label: "流入机审一致率门槛", period: "2026年下半年", nature: "规则", meaning: "验收进入机审的退货原因与质量问题类型一致性" }
      ],
      notes: "下半年以三条路线推进，以五项指标验收：质检看机审过滤和单一疵点识别，稽查看辅助岗覆盖仓，售后看机审覆盖率和一致率流入门槛。",
      meaning: "用目标和规则把计划转成可跟踪交付。"
    }
  ]
};
