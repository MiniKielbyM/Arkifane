import { usb } from 'usb';

const devices = await usb.findDeviceByIds(0x2888, 0x501);

for (const device of devices) {
    console.log(device.productName); // WebUSB device
}

export default devices;