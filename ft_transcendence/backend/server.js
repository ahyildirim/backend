const fastify = require('fastify')({ logger: true }); // Fastify kütüphanesini dahil eder ve logger'ı etkinleştirir. Her şeyi otomatik loglar.

// Basit bir GET endpoint'i tanımlar. Get isteği yapıldığında içinde tanımladığımız şey çalışır.
fastify.get('/', async (request, reply) => {
  return { hello: 'world', project: 'ft_transcendence'}; // İstek yapıldığında "hello: world, project: ft_transcendence" kayıtları olan bir JSON döner.
});

const start = async () => {
    try {
        await fastify.listen({ port: 3000 }); // Sunucuyu 3000 portunda dinlemeye başlar.
    } catch (err) {
        fastify.log.error(err);
        process.exit(1);
    }
}

start()