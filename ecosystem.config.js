// PM2 Ecosystem Configuration
// Use this file to manage your Next.js app with PM2
// Run: pm2 start ecosystem.config.js

module.exports = {
  apps: [
    {
      name: '1-stop-smoke-shop',
      script: 'npm',
      args: 'start',
      cwd: '/path/to/1 Stop Shop', // Update this path
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
        NEXT_PUBLIC_SITE_URL: 'https://your-domain.com',
      },
      error_file: './logs/err.log',
      out_file: './logs/out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      merge_logs: true,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
    },
  ],
};
