const { createDefaultPreset } = require("ts-jest");

const tsJestTransformCfg = createDefaultPreset().transform;

/** @type {import("jest").Config} **/
module.exports = {
  preset: 'ts-jest',
  testMatch: ['**/tests/**/*.test.ts'],
  testEnvironment: "node",
  transform: {
    ...tsJestTransformCfg,
  },
};