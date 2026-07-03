const { RAID_LIMIT, RAID_TIME_FRAME, AUTO_ROLE_ID } = require('../config/config.json');

module.exports = {
    name: 'guildMemberAdd',

    async execute(member, client) {

        // --------------------
        // AUTO ROLE
        // --------------------
        try {
            await member.roles.add(AUTO_ROLE_ID);
            console.log(`✅ Gave Crew-Mates role to ${member.user.tag}`);
        } catch (error) {
            console.error("❌ Failed to give auto role:", error);
        }

        // --------------------
        // ANTI RAID
        // --------------------
        const now = Date.now();

        client.recentJoins.push(now);

        client.recentJoins = client.recentJoins.filter(
            timestamp => now - timestamp < RAID_TIME_FRAME
        );

        if (client.recentJoins.length > RAID_LIMIT) {

            console.log(`🚨 RAID DETECTED! ${member.user.tag}`);

            try {

                if (member.kickable) {

                    await member.kick(
                        "Auto-Mod: Anti Raid Protection"
                    );

                }

            } catch (error) {

                console.error(error);

            }

        }

    },
};