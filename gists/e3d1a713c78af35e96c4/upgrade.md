This should be fairly straightforward. **Backup your Mac with Time Machine** before attempting an upgrade, and set aside 1-2 hours for it.

If you have Homebrew installed, you should do the following:

1.  **BEFORE INSTALLING EL CAPITAN**, move `/usr/local/` out of `/usr`

    ```sh
    sudo mv /usr/local ~/local
    ```
2. **AFTER INSTALLING EL CAPITAN**, merge the directory back into `/usr/local`
    
    ```sh
    sudo ditto -V ~/local /usr/local
    ```
    
Then, make sure you have the latest [Xcode (7.1 via the app store)](https://itunes.apple.com/us/app/xcode/id497799835?mt=12) and the developer CLI tools installed.

```sh
xcode-select --install
gcc -v 

# Configured with: --prefix=/Applications/Xcode.app/Contents/Developer//usr # --with-gxx-include-dir=/Applications/Xcode.app/Contents/Developer/Platforms/MacOSX.platform/Developer/SDKs/MacOSX10.11.sdk/usr/include/c++/4.2.1
# Apple LLVM version 7.0.0 (clang-700.1.76)
# Target: x86_64-apple-darwin15.0.0
# Thread model: posix
```

Next, run the following to see if there are any issues with Homebrew:

```sh
brew doctor
```

Then follow this [guide](https://github.com/Homebrew/homebrew/blob/master/share/doc/homebrew/El_Capitan_and_Homebrew.md) to fix any issues with Homebrew.

You should be all set after that!