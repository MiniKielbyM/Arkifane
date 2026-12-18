import { usb } from 'usb';

const devices = await usb.getDevices();

for (const device of devices) {
    console.log(device.productName); // WebUSB device
}

export default devices;