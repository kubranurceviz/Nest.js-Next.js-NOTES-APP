"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
const config_1 = require("@nestjs/config");
const user_entity_1 = require("./src/users/entities/user.entity");
const note_entity_1 = require("./src/notes/entities/note.entity");
const configService = new config_1.ConfigService();
exports.default = new typeorm_1.DataSource({
    type: 'postgres',
    url: process.env.DATABASE_URL || configService.get('DATABASE_URL'),
    entities: [user_entity_1.User, note_entity_1.Note],
    migrations: ['src/migrations/*.ts'],
    ssl: {
        rejectUnauthorized: false,
    },
});
//# sourceMappingURL=ormconfig.js.map