import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddKeycloakAuthProvider2026121300000000
    implements MigrationInterface
{
    name = 'AddKeycloakAuthProvider2026121300000000';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TYPE "public"."auth_authprovider_enum" ADD VALUE IF NOT EXISTS 'keycloak'
        `);
    }

    public async down(): Promise<void> {}
}
