const { SPAM_LIMIT, SPAM_TIME_FRAME } = require('../config/config.json');

module.exports = {
    name: 'messageCreate',
    async execute(message, client) {
        if (message.author.bot || !message.guild) return;

        const userId = message.author.id;
        const now = Date.now();

        // Initialize user cache
        if (!client.messageCache.has(userId)) {
            client.messageCache.set(userId, []);
        }

        const userMessages = client.messageCache.get(userId);
        userMessages.push(now);

        // Filter out old messages
        const recentMessages = userMessages.filter(
            (timestamp) => now - timestamp < SPAM_TIME_FRAME
        );
        client.messageCache.set(userId, recentMessages);

        // Punish spammer
        if (recentMessages.length > SPAM_LIMIT) {
            try {
                const member = await message.guild.members.fetch(userId);

                if (member.manageable) {
                    await member.timeout(
                        5 * 60 * 1000,
                        'Auto-Mod: Spamming detected'
                    );

                    await message.channel.send(
                        `🚨 **${message.author.tag}** has been timed out for 5 minutes for spamming.`
                    );
                }

                await message.delete().catch(() => {});
                client.messageCache.delete(userId); // Clear cache after timeout
            } catch (error) {
                console.error('Failed to timeout user:', error);
            }
        }
    },
};