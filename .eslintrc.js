module.exports = {
  env: {
    node: true,      // Môi trường thực thi Node.js
    commonjs: true,  // Sử dụng chuẩn CommonJS (require/exports)
    es2021: true,    // Hỗ trợ các tính năng Javascript đời 2021
  },
  extends: ['eslint:recommended', 'prettier'], // Kết hợp quy tắc chuẩn và Prettier
};