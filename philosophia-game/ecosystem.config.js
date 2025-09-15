export default {
  apps: [{
    name: 'philosophia-game',
    script: 'npm',
    args: 'run dev -- --host',
    cwd: '/home/user/webapp/philosophia-game',
    env: {
      NODE_ENV: 'development'
    },
    max_restarts: 10,
    min_uptime: '10s',
    restart_delay: 4000
  }]
};