import js from '@eslint/js'
import prettier from 'eslint-config-prettier'
import vue from 'eslint-plugin-vue'
import ts from 'typescript-eslint'

export default ts.config(
  { ignores: ['dist', 'node_modules'] },
  js.configs.recommended,
  ts.configs.recommended,
  vue.configs['flat/recommended'],
  { files: ['**/*.vue'], languageOptions: { parserOptions: { parser: ts.parser } } },
  // TypeScript 已檢查未定義的名稱，no-undef 會誤報瀏覽器內建物件
  { files: ['**/*.{ts,vue}'], rules: { 'no-undef': 'off' } },
  prettier,
)
