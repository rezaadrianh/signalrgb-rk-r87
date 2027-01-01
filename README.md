# Royal Kludge R87 RGB Wired for SignalRGB

Custom SignalRGB plugin for the **Royal Kludge R87 RGB Wired** with USB ID **`258A:00F6`**. It maps the 87 key LEDs on the ANSI TKL layout. Side lighting is currently unsupported. Plugin loading and USB output were verified on Windows with SignalRGB 2.5.86.

## Install on Windows

1. Connect the keyboard using a USB data cable. To confirm the revision, look for vendor ID `0x258A` and product ID `0x00F6` in SignalRGB under **Settings → Device Information**.
2. Open the [plugin file](Royal_Kludge_R87_RGB_Wired.js) on GitHub and click **Download raw file**. Save it as `Royal_Kludge_R87_RGB_Wired.js`.
3. In **Settings → Device Information**, click **Open User Directory**. Open the `Plugins` subfolder and copy the downloaded `.js` file into it. Create the `Plugins` folder if needed.
4. Quit SignalRGB completely from its system-tray menu, then reopen it. In **Devices**, select **Royal Kludge R87 RGB Wired**. Under the device's **Settings** tab, the plugin source should say **User Plugin**.

## Use the lighting controls

1. Open **Devices → Royal Kludge R87 RGB Wired → Lighting**.
2. Set **Lighting Mode** to **Canvas** to follow the active SignalRGB effect. Use **Open In Layouts** to position the keyboard in your layout if the effect varies by position.
3. To test the keyboard by itself, set **Lighting Mode** to **Forced** and pick a **Forced Color**. Try red or blue, then switch back to **Canvas** to resume syncing with your other devices.

If the keyboard is missing from **Devices**, check the USB ID, the `.js` extension, and that the file is in the user `Plugins` folder. If red and green are reversed, toggle **Swap Red and Green** in the keyboard's **Lighting** tab.

To uninstall the plugin, remove `Royal_Kludge_R87_RGB_Wired.js` from the user `Plugins` folder and restart SignalRGB.

[SignalRGB user plugin documentation](https://docs.signalrgb.com/developer/plugins/how-is-a-plugin-loaded-/)
