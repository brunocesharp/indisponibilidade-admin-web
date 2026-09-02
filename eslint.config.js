// @ts-check
const eslint = require('@eslint/js');
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');
const prettier = require('eslint-config-prettier');

module.exports = tseslint.config(
  // Configuração Global (incluindo "ignores")
  {
    // Ignora as pastas de build e dependências. O Angular já faz isso por padrão,
    // mas é uma boa prática manter explícito.
    ignores: ['**/node_modules/**', '**/dist/**'],
  },

  // Configuração para arquivos TypeScript (.ts)
  {
    files: ['**/*.ts'],
    // Estende as configurações recomendadas. A ordem é importante!
    extends: [
      eslint.configs.recommended, // Regras base do ESLint
      ...tseslint.configs.recommended, // Regras recomendadas para TypeScript
      ...tseslint.configs.stylistic, // Regras de estilo do TypeScript-ESLint
      ...angular.configs.tsRecommended, // Regras recomendadas para Angular com TypeScript
      prettier, // IMPORTANTE: SEMPRE POR ÚLTIMO para desativar regras conflitantes
    ],
    // Processador para analisar templates inline do Angular
    processor: angular.processInlineTemplates,
    // Regras personalizadas. Apenas regras de QUALIDADE, não de formatação.
    rules: {
      // Suas regras personalizadas (boas práticas)
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-debugger': 'error',
      'no-alert': 'error',
      eqeqeq: ['error', 'always'],
      'no-duplicate-imports': 'error',

      // Regras de qualidade específicas do TypeScript
      '@typescript-eslint/no-explicit-any': 'warn', // Alterado para 'warn' para não ser tão restritivo inicialmente
      '@typescript-eslint/explicit-function-return-type': ['warn', { allowExpressions: true }],
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/consistent-type-definitions': ['error', 'interface'],

      // Regras específicas do Angular (exemplos)
      '@angular-eslint/directive-selector': [
        'error',
        {
          type: 'attribute',
          prefix: 'app', // Use o prefixo do seu projeto
          style: 'camelCase',
        },
      ],
      '@angular-eslint/component-selector': [
        'error',
        {
          type: 'element',
          prefix: 'app', // Use o prefixo do seu projeto
          style: 'kebab-case',
        },
      ],
    },
  },

  // Configuração para arquivos de Template do Angular (.html)
  {
    files: ['**/*.html'],
    extends: [
      ...angular.configs.templateRecommended, // Regras recomendadas para templates
      ...angular.configs.templateAccessibility, // Regras de acessibilidade para templates
      prettier, // Desativa regras de formatação aqui também
    ],
    rules: {
      // Regras específicas para templates HTML.
      '@angular-eslint/template/button-has-type': 'error',
      '@angular-eslint/template/no-negated-async': 'error',
    },
  }
);
