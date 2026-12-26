# Upgrading from OSX Mavericks to OSX Yosemite (10.10)

Before upgrading to Yosemite, read [this first](https://jimlindley.com/blog/yosemite-upgrade-homebrew-tips/), as your upgrade could potentially take a few hours if you have a large `/usr` folder. After the upgrade finishes, log in to OS X and install all updates in the App Store. Once the updates are done, do the following: 

### 1. Install the latest Xcode CLT
```bash
xcode-select --install
```

### 2. Install Xcode 6.1
Sign into Apple Developer and download [Xcode 6.1 (not yet on the App Store)](https://developer.apple.com/downloads/download.action?path=Developer_Tools/xcode_6.1/xcode_6.1.dmg) 


### 3. Perform some maintenance on brew
```bash
mkdir /Library/Caches/Homebrew
brew update && brew upgrade && brew cleanup && brew prune
```

Note: These are handy aliases for making sure brew is always up to date:
```bash
alias update_all='brew update && brew upgrade && && brew prune && gem update --system'
alias cleanup_all='brew cleanup && brew cask cleanup'
alias update_and_clean='update_all && cleanup_all'
```

### 4. Reinstall and restart postgres
```bash
brew reinstall postgres
launchctl unload ~/Library/LaunchAgents/homebrew.mxcl.postgresql.plist
mkdir /usr/local/var/postgres/pg_tblspc
mkdir /usr/local/var/postgres/pg_twophase
mkdir /usr/local/var/postgres/pg_stat_tmp
launchctl load ~/Library/LaunchAgents/homebrew.mxcl.postgresql.plist
ARCHFLAGS="-arch x86_64" gem install pg
```

### 5. Reinstall Pow (Optional)
```bash
curl get.pow.cx/uninstall.sh | sh
curl get.pow.cx | sh
sudo pfctl -f /etc/pf.conf
sudo pfctl -e
```

Add this bash alias and run it if pow stops working: 
```bash
alias restart_pow='sudo pfctl -d && sudo pfctl -f /etc/pf.conf && sudo pfctl -e'
```
