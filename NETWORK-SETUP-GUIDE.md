# 🌐 PharmaSpot Network Setup Guide

This guide explains how to configure PharmaSpot for multi-system network access and VPN connectivity.

## 📋 Table of Contents

1. [Quick Start](#quick-start)
2. [Network Modes](#network-modes)
3. [Local Network Setup](#local-network-setup)
4. [VPN Setup](#vpn-setup)
5. [Firewall Configuration](#firewall-configuration)
6. [Troubleshooting](#troubleshooting)
7. [Security Considerations](#security-considerations)

## 🚀 Quick Start

### For Immediate Network Access:

1. **Run the Network Server**:

   ```bash
   # Double-click on start-network-server.bat
   # OR run manually:
   set PHARMASPOT_MODE=network
   npm run start
   ```

2. **Connect from Other Computers**:
   - Double-click `start-network-client.bat`
   - Enter the server computer's IP address when prompted
   - Login with: username=`admin`, password=`admin`

## 🔧 Network Modes

PharmaSpot supports three deployment modes:

### 1. 🏠 Standalone Mode (Default)

- **Use Case**: Single computer
- **Access**: `localhost:3000` only
- **Script**: `start-standalone.bat`

### 2. 🌐 Network Mode

- **Use Case**: Local network (LAN/WiFi)
- **Access**: Any computer on the same network
- **Script**: `start-network-server.bat` (server), `start-network-client.bat` (clients)

### 3. 🔒 VPN Mode

- **Use Case**: Remote access via VPN
- **Access**: Through VPN connection
- **Script**: `start-vpn-server.bat`

## 🏢 Local Network Setup

### Step 1: Prepare the Server Computer

1. **Choose a Server Computer**:
   - This will be the main computer running the database
   - Should have good performance and reliability
   - Will need to stay on during business hours

2. **Start the Network Server**:

   ```bash
   # Option 1: Use the script
   start-network-server.bat

   # Option 2: Manual setup
   set PHARMASPOT_MODE=network
   set PHARMASPOT_PORT=3000
   npm run start
   ```

3. **Note the Server IP**:
   - The server will display its IP address on startup
   - Example: `http://192.168.1.100:3000`

### Step 2: Configure Client Computers

1. **Install PharmaSpot** on each client computer
2. **Start Client Mode**:
   ```bash
   start-network-client.bat
   ```
3. **Enter Server IP** when prompted (e.g., `192.168.1.100`)

### Step 3: Test the Setup

1. **Access from Server**: `http://localhost:3000`
2. **Access from Clients**: `http://SERVER_IP:3000`
3. **Login**: Use `admin` / `admin` on all systems
4. **Verify Data Sync**: Add a product on one system, check it appears on others

## 🌍 VPN Setup

### Prerequisites

- VPN server (OpenVPN, WireGuard, etc.)
- Port forwarding configured
- Static IP or dynamic DNS

### Step 1: Configure VPN Server

1. **Install VPN Server Software**:
   - OpenVPN, WireGuard, or similar
   - Configure to forward port 3000

2. **Set Port Forwarding**:
   - Router: Forward port 3000 to server computer
   - VPN: Allow traffic on port 3000

### Step 2: Start PharmaSpot VPN Server

```bash
start-vpn-server.bat
# Enter your VPN server's public IP when prompted
```

### Step 3: Connect VPN Clients

1. **Connect to VPN** on client computers
2. **Start PharmaSpot Client**:
   ```bash
   start-network-client.bat
   # Enter VPN server IP (e.g., vpn.yourcompany.com or VPN IP)
   ```

## 🔥 Firewall Configuration

### Windows Firewall

**Automatic Setup** (Recommended):

```bash
# Run as Administrator
netsh advfirewall firewall add rule name="PharmaSpot Server" dir=in action=allow protocol=TCP localport=3000
```

**Manual Setup**:

1. Open Windows Defender Firewall
2. Click "Advanced settings"
3. Click "Inbound Rules" → "New Rule"
4. Select "Port" → Next
5. Select "TCP" → Specific local ports: `3000`
6. Allow the connection
7. Apply to all profiles
8. Name: "PharmaSpot Server"

### Router Configuration (for VPN)

1. **Access Router Admin Panel**:
   - Usually `192.168.1.1` or `192.168.0.1`

2. **Configure Port Forwarding**:
   - External Port: `3000`
   - Internal Port: `3000`
   - Internal IP: Server computer's local IP
   - Protocol: TCP

## 🔧 Troubleshooting

### Common Issues

#### 1. "Cannot Connect to Server"

**Solutions**:

- Check server is running: `start-network-server.bat`
- Verify IP address is correct
- Check firewall settings
- Ensure both computers are on same network

#### 2. "Database Not Syncing"

**Solutions**:

- All clients must connect to the same server IP
- Check network connectivity
- Restart server if needed
- Verify file permissions on server

#### 3. "Slow Performance"

**Solutions**:

- Check network speed
- Use wired connection instead of WiFi
- Close unnecessary applications on server
- Consider SSD storage for database

#### 4. VPN Connection Issues

**Solutions**:

- Verify VPN is connected
- Check port forwarding on router
- Test with local network first
- Confirm VPN allows port 3000

### Network Diagnostics

**Test Server Accessibility**:

```bash
# From client computer
ping SERVER_IP
telnet SERVER_IP 3000
```

**Check Server Status**:

```bash
# Visit in browser
http://SERVER_IP:3000
# Should show server status JSON
```

## 🛡️ Security Considerations

### Network Security

1. **Change Default Passwords**:
   - Login to PharmaSpot
   - Go to Users → Admin → Change Password
   - Create strong passwords for all users

2. **Network Isolation**:
   - Use dedicated VLAN for POS systems
   - Separate from guest WiFi
   - Regular network monitoring

3. **Access Control**:
   - Use staff accounts with appropriate permissions
   - Disable admin account after creating user accounts
   - Regular access audits

### VPN Security

1. **Strong VPN Configuration**:
   - Use WireGuard or OpenVPN with strong encryption
   - Certificate-based authentication
   - Regular certificate rotation

2. **Monitoring**:
   - Log all VPN connections
   - Monitor unusual access patterns
   - Set up connection alerts

## 📊 Performance Optimization

### Server Requirements

- **Minimum**: 4GB RAM, Dual-core CPU
- **Recommended**: 8GB RAM, Quad-core CPU, SSD storage
- **Network**: Gigabit Ethernet preferred

### Database Optimization

- Regular database backups
- Periodic cleanup of old transactions
- Monitor disk space usage
- Consider database replication for high availability

## 🔄 Backup and Recovery

### Automatic Backup Setup

1. **Locate Database Files**:
   - Path shown in server startup logs
   - Usually in `%APPDATA%/PharmaSpot/`

2. **Setup Scheduled Backup**:
   - Use Windows Task Scheduler
   - Copy database files to network location
   - Test restore procedures regularly

### Manual Backup

```bash
# Copy database directory
xcopy "%APPDATA%\PharmaSpot" "\\backup-server\pharmaspot-backup\" /E /H /C /I
```

## 📞 Support

### Getting Help

1. **Check Server Logs**:
   - Console output shows detailed connection info
   - Note any error messages

2. **Network Testing**:
   - Use ping and telnet to test connectivity
   - Check Windows Event Viewer for errors

3. **Database Issues**:
   - Check disk space on server
   - Verify file permissions
   - Consider database repair tools

### Configuration Files

**Important Files**:

- `network-config.js` - Network settings
- `server.js` - Server configuration
- `assets/js/pos.js` - Client configuration

**Environment Variables**:

- `PHARMASPOT_MODE` - deployment mode
- `PHARMASPOT_PORT` - server port
- `PHARMASPOT_VPN_IP` - VPN server IP

---

## 🎯 Success Checklist

- [ ] Server starts successfully with network mode
- [ ] Firewall configured to allow port 3000
- [ ] Client computers can connect to server IP
- [ ] Data syncs between all systems
- [ ] Users can login on all systems
- [ ] Receipts print from any terminal
- [ ] Backups configured and tested

**Need more help?** Check the console output for detailed configuration information and error messages.
