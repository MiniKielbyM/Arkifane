# Arkifane
VEXCOM web client for directly interfacing with VEX robotics brain component 

# Prerequisites
- [Node.js >= v12.22.0](https://nodejs.org/), which includes `npm`.
- OS:
    - i686-pc-windows-msvc
    - x86_64-apple-darwin
    - x86_64-pc-windows-msvc
    - x86_64-unknown-linux-gnu
    - x86_64-unknown-linux-musl
    - aarch64-apple-darwin
    - aarch64-pc-windows-msvc
    - aarch64-unknown-linux-gnu
    - aarch64-unknown-linux-musl
    - armv7-unknown-linux-gnueabihf



# Setup
## Linux
ensure dependencies are installed.<br>
- ##### Ubuntu / Debian
    `sudo apt-get update`<br>
    `sudo apt-get install -y build-essential libudev-dev`<br>

- ##### Fedora / REHL
    `sudo dnf groupinstall "Development Tools"`<br>
    `sudo dnf install systemd-devel`<br>

- ##### Arch Linux
    `sudo pacman -S base-devel systemd-libs`<br>

If you experience `LIBUSB_ACCESS_ERROR`, you may need to modify your udev and permission rules in order to access your desired device. Along the lines of:
`SUBSYSTEM=="usb", ATTR{idVendor}=="USB-VENDOR-ID", ATTR{idProduct}=="USB-PRODUCT-ID", MODE="0660", GROUP="GROUP-YOUR-USER-IS-IN"`
 

## Windows
If you are a device vendor, consider implementing [WCID](https://github.com/pbatard/libwdi/wiki/WCID-Devices) to get WinUSB driver support automatically. Otherwise, you can install a WinUSB driver using [Zadig](http://zadig.akeo.ie/).

## Troubleshooting
For libusb issues, please refer to the FAQ at https://github.com/libusb/libusb/wiki/FAQ

## Installing dependencies
All dependencies are under [package.json](package.json), to install run `npm install`.

# Credits
- README setup instructions [Node-USB Documentation](https://node-usb.github.io/node-usb-rs/)

# Licensure
- Node-USB is licensed under [MIT](https://node-usb.github.io/node-usb/LICENSE.md), and subject to [LPGL](https://github.com/libusb/libusb/blob/main/COPYING) as it contains libusb.