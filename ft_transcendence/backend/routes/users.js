console.log('user.js yükleniyor')
const bcrypt = require('bcrypt')
console.log('bcrypt yüklendi')

async function userRoutes(fastify, options) {
    const db = options.db

    fastify.post('/register', {
        schema: {
            body: {
                type: 'object',
                required: ['alias', 'password'],
                properties: {
                    alias: { type: 'string', minLength: 3 },
                    password: { type: 'string', minLength: 6 }
                }
            }
        }
    }, async (request, reply) => {
        const { alias, password } = request.body

        try {
            const hashedPassword = await bcrypt.hash(password, 10)

            db.run(
                'INSERT INTO users (alias, password) VALUES (?, ?)',
                [alias, hashedPassword],
                function (err) {
                    if (err) {
                        if (err.message.includes('UNIQUE')) {
                            return reply.code(400).send({
                                error: 'Bu takma ad zaten alınmış.'
                            })
                        }

                        return reply.code(500).send({
                            error: 'Veritabanı hatası.'
                        })
                    }

                    return reply.code(201).send({
                        message: 'Başarıyla kayıt olundu!',
                        id: this.lastID
                    })
                }
            )
        } catch (err) {
            return reply.code(500).send({
                error: 'Hashleme hatası.'
            })
        }
    })
}

module.exports = userRoutes
