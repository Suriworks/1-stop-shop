# Step-by-Step Hosting Guide – 1 Stop Smoke Shop

This guide will walk you through hosting your Next.js application on Spectrum Business Web Services.

## Prerequisites

- Access to Spectrum Business Web Services Control Panel
- Domain: your domain (e.g. shopat1stop.com)
- Node.js installed locally (for building)
- FTP/SFTP credentials (or cPanel File Manager access)
- SSH access (if available for Node.js hosting)

---

## Step 1: Build Your Next.js Application Locally

Before uploading, you need to build your application for production:

1. **Open Terminal/Command Prompt** in your project directory:
   ```bash
   cd "/path/to/1 Stop Shop"
   ```

2. **Install dependencies** (if not already done):
   ```bash
   npm install
   ```

3. **Build the production version**:
   ```bash
   npm run build
   ```

   This creates an optimized production build in the `.next` folder.

4. **Verify the build**:
   ```bash
   npm run start
   ```
   Test locally at `http://localhost:3000` to ensure everything works.

---

## Step 2: Determine Your Hosting Type

Spectrum Business Web Services typically offers two hosting options:

### Option A: Shared Hosting (cPanel-based)
- **Best for**: Static sites or simple Node.js apps
- **Limitations**: May have Node.js version restrictions
- **Setup**: Upload files via FTP/cPanel File Manager

### Option B: VPS/Dedicated Server
- **Best for**: Full Node.js applications
- **Advantages**: Full control, custom Node.js setup
- **Setup**: SSH access, PM2 or similar process manager

**Check your Spectrum control panel** to determine which type you have. Look for:
- cPanel access → Shared hosting
- SSH access → VPS/Dedicated

---

## Step 3: Prepare Files for Upload

### For Shared Hosting (Static Export - Recommended if Node.js isn't available):

If Spectrum shared hosting doesn't support Node.js, you'll need to export as static HTML:

1. **Update `next.config.js`** to enable static export:
   ```javascript
   /** @type {import('next').NextConfig} */
   const nextConfig = {
     output: 'export',
     images: {
       unoptimized: true,
       domains: ['images.unsplash.com', 'via.placeholder.com'],
     },
   }
   
   module.exports = nextConfig
   ```

2. **Rebuild**:
   ```bash
   npm run build
   ```

3. **Upload the `out` folder** contents to your web root (usually `public_html` or `www`)

### For VPS/Dedicated (Node.js Hosting):

Upload these files/folders:
- `.next/` (build output)
- `public/` (if exists)
- `package.json`
- `package-lock.json`
- `next.config.js`
- `tsconfig.json`
- `tailwind.config.ts`
- `postcss.config.js`
- `app/` (source files)
- `components/`
- `context/`

**Do NOT upload**:
- `node_modules/` (install on server)
- `.git/`
- Development files

---

## Step 4: Access Spectrum Control Panel

1. **Navigate to**: https://sitecontrol.bizclasshosting.com/SiteControl/composite/R03150815/plugins/dns/advanced.tile?domain=your-domain.com

2. **Sign in** with your Spectrum Business credentials

3. **Locate**:
   - **File Manager** or **FTP Settings**
   - **DNS Management**
   - **Node.js** or **Application Manager** (if available)

---

## Step 5: Upload Files

### Method A: Using cPanel File Manager

1. **Log into Spectrum Control Panel**
2. **Open File Manager**
3. **Navigate to** `public_html` (or `www` or your domain's root folder)
4. **Upload files**:
   - For static export: Upload contents of `out` folder
   - For Node.js: Upload project files (excluding `node_modules`)

### Method B: Using FTP/SFTP

1. **Get FTP credentials** from Spectrum Control Panel:
   - Host: Usually `ftp.your-domain.com` or provided IP
   - Username: Your account username
   - Password: Your FTP password
   - Port: 21 (FTP) or 22 (SFTP)

2. **Use FTP client** (FileZilla, Cyberduck, or command line):
   ```bash
   # Example using SFTP
   sftp username@ftp.your-domain.com
   cd public_html
   put -r .next
   put package.json
   # ... upload other files
   ```

---

## Step 6: Set Up Node.js Environment (VPS/Dedicated Only)

If you have Node.js hosting:

1. **SSH into your server**:
   ```bash
   ssh username@your-server-ip
   ```

2. **Navigate to your project directory**:
   ```bash
   cd ~/public_html  # or wherever you uploaded files
   ```

3. **Install Node.js** (if not installed):
   ```bash
   # Check version
   node --version
   # Should be 18+ for Next.js 14
   ```

4. **Install dependencies**:
   ```bash
   npm install --production
   ```

5. **Set up process manager** (PM2 recommended):
   ```bash
   npm install -g pm2
   pm2 start npm --name "1-stop-smoke-shop" -- start
   pm2 save
   pm2 startup  # Follow instructions to enable on boot
   ```

---

## Step 7: Configure DNS Settings

1. **In Spectrum Control Panel**, navigate to **DNS Management** or **Advanced DNS**

2. **Set up DNS records**:

   **For Static Hosting (Shared)**:
   - **A Record**: Point `@` (root domain) to your hosting IP
   - **CNAME**: Point `www` to `your-domain.com`

   **For Node.js Hosting (VPS)**:
   - **A Record**: Point `@` to your VPS IP address
   - **CNAME**: Point `www` to `your-domain.com`

3. **Wait for DNS propagation** (24-48 hours, usually faster)

---

## Step 8: Configure Domain and SSL

1. **Add domain** in Spectrum Control Panel:
   - Domain: `your-domain.com`
   - Document root: `public_html` (or your upload location)

2. **Set up SSL Certificate**:
   - Look for **SSL/TLS** section in control panel
   - Enable **Let's Encrypt** (free) or install your certificate
   - Force HTTPS redirect

---

## Step 9: Configure Next.js for Production

Create or update `.env.production` on your server:

```env
NODE_ENV=production
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

If using Node.js hosting, update `package.json` scripts:
```json
{
  "scripts": {
    "start": "next start -p 3000",
    "start:prod": "NODE_ENV=production next start -p 3000"
  }
}
```

---

## Step 10: Set Up Reverse Proxy (If Needed)

If your Node.js app runs on port 3000, configure reverse proxy:

### Using Apache (.htaccess in public_html):
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteRule ^(.*)$ http://localhost:3000/$1 [P,L]
</IfModule>
```

### Using Nginx (if available):
```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## Step 11: Test Your Website

1. **Wait for DNS propagation** (check with: `nslookup your-domain.com`)

2. **Visit your site**:
   - http://your-domain.com
   - https://your-domain.com (after SSL setup)

3. **Test all pages**:
   - Homepage
   - Products
   - Cart
   - Checkout
   - About
   - Contact

---

## Step 12: Monitor and Maintain

1. **Set up monitoring**:
   - Use PM2 monitoring: `pm2 monit`
   - Set up uptime monitoring (UptimeRobot, Pingdom)

2. **Regular updates**:
   - Keep dependencies updated
   - Monitor for security updates

3. **Backups**:
   - Set up automated backups through Spectrum Control Panel
   - Keep local backups of your code

---

## Troubleshooting

### Issue: 500 Internal Server Error
- Check server logs in Spectrum Control Panel
- Verify Node.js version compatibility
- Check file permissions (should be 755 for directories, 644 for files)

### Issue: Site Not Loading
- Verify DNS propagation: `dig your-domain.com`
- Check if port 3000 is open (for Node.js)
- Verify files uploaded correctly

### Issue: Images Not Loading
- Check `next.config.js` image configuration
- Verify image domains are whitelisted
- For static export, ensure `unoptimized: true`

### Issue: API Routes Not Working
- Static export doesn't support API routes
- Use VPS/Dedicated hosting for full Next.js features
- Or use external API service

---

## Alternative: Use Vercel (Easier for Next.js)

If Spectrum hosting proves difficult, consider:

1. **Deploy to Vercel** (free tier available):
   ```bash
   npm install -g vercel
   vercel
   ```

2. **Point Spectrum DNS to Vercel**:
   - In Spectrum DNS, set CNAME to Vercel's provided domain
   - Or use A records to Vercel IPs

This is often easier for Next.js applications.

---

## Support Contacts

- **Spectrum Business Support**: Check your control panel for support contact
- **Next.js Documentation**: https://nextjs.org/docs/deployment

---

## Quick Checklist

- [ ] Built application locally (`npm run build`)
- [ ] Determined hosting type (Shared vs VPS)
- [ ] Uploaded files to server
- [ ] Installed Node.js dependencies (if VPS)
- [ ] Configured DNS records
- [ ] Set up SSL certificate
- [ ] Configured reverse proxy (if needed)
- [ ] Tested website functionality
- [ ] Set up monitoring and backups

---

**Last Updated**: January 2026
**Domain**: your-domain.com
**Platform**: Next.js 14
