module.exports = {
    name: 'clientReady',
    once: true,
    execute(client) {
        console.log(`🛡️ ChoppaBot [${client.user.tag}] is online and securing the server!`);
    },
};