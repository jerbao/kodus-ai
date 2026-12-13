# Pendências

- [ ] 2026-12-13 libs/identity/infrastructure/adapters/services/auth/auth.service.ts:600: sem testes automatizados do login só-Keycloak (verifyKeycloakToken, recusa de outro provedor, 404 em apps/api/src/main.ts:134); só lab manual. limit: regressão em update do upstream passa sem aviso. trigger: próximo rebase do fork. origin: 9c13db18a. card: t_28aa032b
- [ ] 2026-12-13 libs/identity/infrastructure/adapters/services/auth/auth.service.ts:114: refresh não consulta o Keycloak; remover do grupo kodus-admins não derruba sessão aberta. limit: acesso dura até o refresh expirar. trigger: segundo usuário ou revogação de acesso. origin: revisão revisor-2 de 777bf22fc. card: t_fe0061ea
- [ ] 2026-12-13 libs/identity/application/use-cases/auth/oauth-login.use-case.ts:48: 1º login com e-mail novo cria organização nova; entrada por convite não testada. limit: segundo usuário cai em org separada. trigger: convidar outra pessoa. origin: 777bf22fc. card: t_d8f2ccad
