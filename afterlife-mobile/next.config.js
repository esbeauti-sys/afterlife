/** v3 앱(public/v3.html)을 첫 화면으로, 이전 버전은 /v2 에서 볼 수 있어요. */
module.exports = {
  async rewrites() {
    return { beforeFiles: [{ source: '/', destination: '/v3.html' }] };
  },
  async headers() {
    return [{ source: '/v3.html', headers: [{ key: 'Cache-Control', value: 'no-cache' }] }];
  },
};
