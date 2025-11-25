const { VK } = require('vk-io');

const vk = new VK({
    token: 'vk1.a.SykQ965j3dyL_d1ChqqELr7fgIDObUNhkwYE6u8YiKL_xyF2YYgScAR6sE7Y9dGXNQCi5EXAmYOe82zFMtKCqyCYkbK_UdWqBnrB1pTJ9Tjmgbm2TKbXU2VIYHMCOsl-DMywfDBRkGXmShmXjfl33YisNJczeXeF58_L_0c2YlurEHc3x5LKljsACI4M-uV99u2_rk9FBSMm9vMLjzobPA'
});

const activatedUsers = new Set();
const adminUsers = new Set();

vk.updates.on('message_new', async (context) => {
    const userId = context.senderId;
    const text = context.text.toLowerCase();

    if (text === '/start') {
        activatedUsers.add(userId);
        await context.send('Бот активирован! Теперь выдайте админ права (звезду) для полного доступа.');
        return;
    }

    if (!activatedUsers.has(userId)) {
        return;
    }

    if (!adminUsers.has(userId)) {
        try {
            const [member] = await vk.api.messages.getConversationMembers({
                peer_id: context.peerId
            });
            
            if (member && member.is_admin) {
                adminUsers.add(userId);
            } else {
                return;
            }
        } catch (error) {
            return;
        }
    }

    if (text === '/help') {
        await context.send('тест\n/start - активация бота');
    }
});

vk.updates.start().then(() => {
    console.log('Бот запущен');
}).catch(console.error);