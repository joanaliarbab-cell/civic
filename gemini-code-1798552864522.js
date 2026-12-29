function launchSystemApp(pkg, fallbackLabel) {
  if (window.HeadUnitBridge && typeof window.HeadUnitBridge.openApp === "function") {
    window.HeadUnitBridge.openApp(pkg);
  } else {
    alert(fallbackLabel + " bridge unavailable");
  }
}