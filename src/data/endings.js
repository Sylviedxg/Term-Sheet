export const endings = {
    term_sheet: {
        id: 'term_sheet',
        title: 'Term Sheet到手',
        subtitle: '击败99%',
        emoji: '🏆',
        description: `第48小时，你收到了一封邮件。
主题：[Term Sheet] XXX Capital × 你的公司名
你盯着屏幕看了很久。
不是因为不相信，而是因为你突然想起了那些没有回复的邮件，那些会议室里的沉默，那些凌晨盯着数据的夜晚。
你回复了一个字：好。
然后你关上了电脑。真正的战争，才刚刚开始。`
    },
    dd: {
        id: 'dd',
        title: '进入DD',
        subtitle: '击败85%',
        emoji: '📋',
        description: `他们说要做尽调。
这是好消息。
也是你最不确定的开始。
DD阶段平均持续6周。6周里，他们会看你所有的数据，所有的合同，所有的承诺是否兑现。
你打开了你的文件夹，发现有些数字，你自己也不确定是不是真的。`
    },
    rejected: {
        id: 'rejected',
        title: '被FA忽悠',
        subtitle: '击败20%',
        emoji: '🎭',
        description: `FA说他们有独家资源。
三个月后，你意识到那些「独家资源」就是一份公开可查的VC名单。
你花了跑道里最宝贵的12周，换来了30封模板回复。
你学到了一件事：在融资这件事上，中间人永远先保护自己。`
    },
    broke: {
        id: 'broke',
        title: '跑道断裂',
        subtitle: '击败35%',
        emoji: '💀',
        description: `你的银行账户余额：¥3,247。
你的天使投资人发来消息：「后续有进展了吗？」
你盯着这条消息，不知道怎么回。
这不是失败。这只是，这一次，你的钱比你的机会跑得更快。`
    },
    burnout: {
        id: 'burnout',
        title: '创始人崩溃',
        subtitle: '击败15%',
        emoji: '🧠',
        description: `你在卫生间的地板上坐了三个小时。
不是因为哭，而是因为你突然不知道为什么要站起来。
你的联合创始人打来电话。你没有接。
创业不是不可以。但有时候，你需要先回答一个更基本的问题：你还好吗？`
    },
    strategic: {
        id: 'strategic',
        title: '战略投资人',
        subtitle: '击败70%',
        emoji: '🤝',
        description: `他们给钱了。
但合同里有一条：他们的业务部门有优先购买权。
你拿到了钱。
你也知道自己让渡了什么。
有时候，活下来比保持纯粹更重要。
你只是还不知道，这个判断，是对的还是错的。`
    },
    quit: {
        id: 'quit',
        title: '主动放弃',
        subtitle: '击败0%',
        emoji: '🚪',
        description: `你关掉了那个VC名单的Excel。
不是因为放弃，而是因为你终于想清楚了一件事：
你不是真的想要那笔钱，你只是害怕失去那个梦想。
这是两件不同的事。
你打开了产品后台，看了一眼那800个DAU。
其中有一个，今天连续用了40分钟。
也许，这才是你该盯着的那个数字。`
    }
};

export function determineEnding(resources, flags) {
    const { runway, trust, story, morale } = resources;

    if (flags.includes('gave_up') || flags.includes('paused_fundraising')) {
        return endings.quit;
    }

    if (flags.includes('strategic_investor')) {
        return endings.strategic;
    }

    if (flags.includes('dd_failed')) {
        return endings.rejected;
    }

    if (runway <= 0) {
        return endings.broke;
    }

    if (morale <= 0) {
        return endings.burnout;
    }

    if (trust >= 80 && story >= 40 && flags.includes('clear_ask')) {
        return endings.term_sheet;
    }

    if (trust >= 60) {
        return endings.dd;
    }

    return endings.rejected;
}

export function getEnding(endingId) {
    return endings[endingId] || null;
}
