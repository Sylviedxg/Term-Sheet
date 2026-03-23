export const storyNodes = [
    {
        id: 'node_01',
        title: '第0周：决定融资',
        scene: '你的出租屋，凌晨，Excel打开着',
        content: '屏幕的蓝光映在你脸上。财务模型的数字在眼前跳动。runway还剩8周。是时候做决定了。',
        blackMirrorText: '你的联合创始人上周离职了。他没有解释原因。',
        week: 0,
        choices: [
            {
                text: '立刻开始做BP，边做边融',
                effects: { runway: 0, trust: 0, story: -10, morale: -10 },
                flag: 'rushed_bp',
                nextNode: 'node_02'
            },
            {
                text: '再打磨产品一个月再融',
                effects: { runway: -4, trust: 0, story: +20, morale: 0 },
                flag: 'polished_product',
                nextNode: 'node_02'
            },
            {
                text: '找老朋友介绍，走关系链',
                effects: { runway: 0, trust: +15, story: 0, morale: 0 },
                flag: 'warm_intro',
                nextNode: 'node_02'
            },
            {
                text: '先找FA代理',
                effects: { runway: -1, trust: 0, story: 0, morale: -5 },
                flag: 'hired_fa',
                nextNode: 'node_02'
            },
            {
                text: '算了，回去找工作',
                effects: { runway: 0, trust: 0, story: 0, morale: 0 },
                flag: 'gave_up',
                nextNode: 'quit'
            }
        ]
    },
    {
        id: 'node_02',
        title: '第1周：冷启动',
        scene: '咖啡厅，你打开了一个VC名单',
        content: '屏幕上是一份精心整理的VC名单。50个名字，50种可能。你的手指悬在键盘上方。',
        blackMirrorText: '你发出去的第一封BP邮件，对方的自动回复是：「我们目前不接受主动投递。」',
        week: 1,
        choices: [
            {
                text: '群发BP给50个VC',
                effects: { runway: 0, trust: 0, story: -20, morale: -10 },
                flag: 'mass_sent',
                nextNode: 'node_03'
            },
            {
                text: '精选5个VC，认真定制BP',
                effects: { runway: -1, trust: +10, story: -10, morale: 0 },
                flag: 'targeted_pitch',
                nextNode: 'node_03'
            },
            {
                text: '走温暖引荐线',
                effects: { runway: 0, trust: +20, story: 0, morale: 0 },
                flag: 'used_warm_intro',
                requiresFlag: 'warm_intro',
                nextNode: 'node_03'
            },
            {
                text: '参加创业大赛刷曝光',
                effects: { runway: -2, trust: +5, story: +15, morale: -15 },
                flag: 'won_competition',
                nextNode: 'node_03'
            },
            {
                text: '直接找到某头部VC的VP发消息',
                effects: { runway: 0, trust: 0, story: 0, morale: -20 },
                randomEffects: {
                    trust: { success: +25, fail: -10 }
                },
                flag: 'cold_dm',
                nextNode: 'node_03'
            }
        ]
    },
    {
        id: 'node_03',
        title: '第2周：第一次真实回应',
        scene: '你收到了第一封「感兴趣」的邮件',
        content: '邮件通知弹出的那一刻，你的心跳漏了一拍。「感兴趣」——这两个字像是黑暗中的一束光。',
        blackMirrorText: '你打开对方的微信朋友圈，发现他上周刚投了你的竞争对手。',
        week: 2,
        choices: [
            {
                text: '立刻回复，约明天见面',
                effects: { runway: 0, trust: +10, story: 0, morale: -5 },
                flag: 'fast_response',
                nextNode: 'node_04_q1'
            },
            {
                text: '先调查这个VC，做足功课再回',
                effects: { runway: -1, trust: +15, story: +10, morale: 0 },
                flag: 'researched_vc',
                nextNode: 'node_04_q1'
            },
            {
                text: '同时撬动另外两家VC制造竞争',
                effects: { runway: 0, trust: +20, story: 0, morale: -15 },
                flag: 'created_fomo',
                requiresTrust: 40,
                nextNode: 'node_04_q1'
            },
            {
                text: '这家不是目标投资人，礼貌拒绝',
                effects: { runway: 0, trust: 0, story: 0, morale: 0 },
                flag: 'rejected_wrong_vc',
                nextNode: 'node_04_q1'
            },
            {
                text: '临时修改BP里的数据让它「好看一点」',
                effects: { runway: 0, trust: +5, story: 0, morale: -10 },
                flag: 'faked_data',
                requiresFlag: 'rushed_bp',
                nextNode: 'node_04_q1'
            }
        ]
    },
    {
        id: 'node_04_q1',
        title: '第3周：关键会面',
        scene: '某写字楼26层，落地窗，你坐在沙发上',
        content: '投资人放下咖啡杯，目光锐利地看向你。',
        question: '你的竞争对手是谁？',
        blackMirrorText: '会议结束后，对方说「我们会保持联系的」。你回到楼道，发现自己不确定这是好消息还是坏消息。',
        week: 3,
        choices: [
            {
                text: '「我们没有竞争对手」',
                effects: { runway: 0, trust: -15, story: 0, morale: 0 },
                flag: 'naive_answer',
                nextNode: 'node_04_q2'
            },
            {
                text: '「行业里有X和Y，但我们的差异化是…」',
                effects: { runway: 0, trust: +10, story: 0, morale: 0 },
                nextNode: 'node_04_q2'
            },
            {
                text: '「市场还早，竞争格局未定」',
                effects: { runway: 0, trust: +5, story: 0, morale: 0 },
                flag: 'vague_answer',
                nextNode: 'node_04_q2'
            }
        ]
    },
    {
        id: 'node_04_q2',
        title: '第3周：关键会面',
        scene: '某写字楼26层，落地窗，你坐在沙发上',
        content: '投资人微微点头，继续追问。',
        question: '为什么是你？',
        week: 3,
        choices: [
            {
                text: '讲团队背景和经历',
                effects: { runway: 0, trust: +10, story: 0, morale: 0 },
                nextNode: 'node_04_q3'
            },
            {
                text: '讲对这个问题的执念和洞察',
                effects: { runway: 0, trust: +20, story: 0, morale: 0 },
                flag: 'compelling_why',
                nextNode: 'node_04_q3'
            },
            {
                text: '「我们在这个行业做了10年」',
                effects: { runway: 0, trust: +5, story: 0, morale: 0 },
                conditionalEffects: {
                    noBackgroundFlag: { trust: -20 }
                },
                flag: 'lied_background',
                nextNode: 'node_04_q3'
            }
        ]
    },
    {
        id: 'node_04_q3',
        title: '第3周：关键会面',
        scene: '某写字楼26层，落地窗，你坐在沙发上',
        content: '投资人翻了翻手中的BP，问出最后一个问题。',
        question: '你现在需要多少钱，怎么花？',
        week: 3,
        choices: [
            {
                text: '报一个精准数字并给出详细规划',
                effects: { runway: 0, trust: +15, story: 0, morale: 0 },
                flag: 'clear_ask',
                nextNode: 'node_05'
            },
            {
                text: '「我们灵活，看你们的想法」',
                effects: { runway: 0, trust: -10, story: 0, morale: 0 },
                flag: 'no_ask',
                nextNode: 'node_05'
            },
            {
                text: '报一个偏高的数字「留空间谈」',
                effects: { runway: 0, trust: -5, story: 0, morale: 0 },
                flag: 'inflated_ask',
                nextNode: 'node_05'
            }
        ]
    },
    {
        id: 'node_05',
        title: '第4周：等待与博弈',
        scene: '你的手机，消息列表，已读未回',
        content: '会面已经过去三天了。对方的微信头像安静地躺在聊天列表里，最后一条消息是你发的「期待您的反馈」。',
        blackMirrorText: '你看到那个VC在朋友圈分享了一篇文章：「为什么我们不投早期项目」。',
        week: 4,
        ddTrigger: {
            requiresFlag: 'faked_data',
            text: '对方发来一封邮件，标题：数据核实问题',
            effects: { trust: -40 },
            flag: 'dd_failed'
        },
        choices: [
            {
                text: '每天发一条跟进消息',
                effects: { runway: 0, trust: -10, story: 0, morale: -15 },
                flag: 'over_chased',
                nextNode: 'node_06'
            },
            {
                text: '等一周，发一条有价值的更新',
                effects: { runway: -1, trust: +10, story: 0, morale: 0 },
                flag: 'smart_followup',
                nextNode: 'node_06'
            },
            {
                text: '找共同认识的人侧面打听',
                effects: { runway: 0, trust: 0, story: 0, morale: 0 },
                randomEffects: {
                    trust: { success: +5, fail: -10 }
                },
                flag: 'asked_around',
                nextNode: 'node_06'
            },
            {
                text: '同期拿到另一家TS，制造压力',
                effects: { runway: 0, trust: +30, story: 0, morale: 0 },
                flag: 'competing_term_sheet',
                requiresTrust: 70,
                nextNode: 'node_06'
            },
            {
                text: '跑道快断了，接受战略投资人',
                effects: { runway: 0, trust: 0, story: 0, morale: 0 },
                flag: 'strategic_investor',
                requiresRunway: 2,
                nextNode: 'strategic'
            }
        ]
    },
    {
        id: 'node_06',
        title: '第8周：终局',
        scene: 'Demo Day现场 / 你的出租屋',
        content: '八周过去了。你的runway即将耗尽，但你还站在这里。今天是Demo Day，聚光灯已经亮起。',
        blackMirrorText: '你看了一眼手机，银行余额只够再发一个月工资了。',
        week: 8,
        choices: [
            {
                text: '上台pitch，all in',
                effects: { runway: 0, trust: 0, story: -30, morale: -20 },
                flag: 'pitched_demo_day',
                nextNode: 'ending_judge'
            },
            {
                text: '不上台，1v1约谈目标投资人',
                effects: { runway: -1, trust: +10, story: 0, morale: 0 },
                flag: 'private_meeting',
                nextNode: 'ending_judge'
            },
            {
                text: '宣布暂停融资，专注产品',
                effects: { runway: 0, trust: 0, story: 0, morale: 0 },
                flag: 'paused_fundraising',
                nextNode: 'quit'
            }
        ]
    }
];

export function getStoryNode(nodeId) {
    return storyNodes.find(node => node.id === nodeId) || null;
}
