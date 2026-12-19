import { usb } from 'usb';
import { setTimeout } from 'node:timers/promises';
import { styleText } from 'node:util';

import ProgressBar from 'progress';
import Startup from './startup.js';




await Startup();
console.log("\nSearching for VEX brain...");
var bar = new ProgressBar('[:bar] :percent :etas', { total: 12500, width: 50, complete: styleText('green', '█'), incomplete: styleText('grey', '░'), clear: true });
var device = await usb.findDeviceByIds(0x2888, 0x501);
async function findDevice() {
    for (let i = 0; i < 5 && !device; i++) {
        for (let j = 0; j < 2500; j++) {
            bar.tick();
            await setTimeout(1);
        }
        device = await usb.findDeviceByIds(0x2888, 0x501);
    }
    while (!device) {
        bar.terminate();
        console.log(styleText("redBright", 'VEX brain not found. Please ensure it is connected and try again.'));
        console.log(styleText("yellowBright", "Try again (Y/n)? "));
        await new Promise(resolve => {
            process.stdin.once('data', async (data) => {
                const input = data.toString().trim().toLowerCase();
                if (input === 'y' || input === '') {
                    console.log("\nSearching for VEX brain...");
                    bar = new ProgressBar('[:bar] :percent :etas', { total: 12500, width: 50, complete: styleText('green', '█'), incomplete: styleText('grey', '░'), clear: true });
                    for (let i = 0; i < 5 && !device; i++) {
                        for (let j = 0; j < 2500; j++) {
                            bar.tick();
                            await setTimeout(1);
                        }
                        device = await usb.findDeviceByIds(0x2888, 0x501);
                    }
                    resolve();
                } else {
                    console.log(styleText("redBright", 'Exiting...'));
                    process.exit(1);
                }
            });
        });
    }
}
if (!device) {
    await findDevice();
} else if (device) {
    bar.complete = true;
    bar.terminate();
    console.log(styleText("greenBright", "VEX brain found!"));
    usb.addEventListener('disconnect', (event) => {
        if (event.device === device) {
            console.log(styleText("redBright", "VEX brain disconnected!"));
            device = null;
        }
    });
    console.log(device);
    device.open();
}

export default device;