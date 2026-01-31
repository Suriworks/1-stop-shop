# Quick Deployment Reference – 1 Stop Smoke Shop

## 🚀 Fast Track Deployment

### Option 1: Static Export (Easiest - Shared Hosting)

```bash
# 1. Update next.config.js to include:
output: 'export',
images: { unoptimized: true }

# 2. Build
npm run build

# 3. Upload 'out' folder contents to public_html via FTP/cPanel
```

### Option 2: Node.js Hosting (VPS/Dedicated)

```bash
# 1. Build locally
npm run build

# 2. Upload files (excluding node_modules) via FTP/SFTP

# 3. SSH into server
ssh username@your-server

# 4. Install and start
cd ~/public_html
npm install --production
npm start

# 5. Use PM2 for process management
npm install -g pm2
pm2 start npm --name "1-stop-smoke-shop" -- start
pm2 save
```

---

## 📋 Spectrum Control Panel Checklist

1. **Login**: https://sitecontrol.bizclasshosting.com
2. **DNS Settings**: 
   - A Record: `@` → Your hosting IP
   - CNAME: `www` → your domain (e.g. shopat1stop.com)
3. **File Upload**: Use File Manager or FTP
4. **SSL Certificate**: Enable Let's Encrypt
5. **Domain**: Add your domain to hosting account

---

## 🔧 Configuration Files

- **`.htaccess`**: Apache configuration (for shared hosting)
- **`ecosystem.config.js`**: PM2 configuration (for Node.js hosting)
- **`deploy.sh`**: Automated deployment script

---

## 📞 Support

- **Full Guide**: See `HOSTING_GUIDE.md`
- **Spectrum Support**: Check control panel for contact info

---

## ⚡ Quick Commands

```bash
# Build for production
npm run build

# Test production build locally
npm run start

# Run deployment script
./deploy.sh
```
