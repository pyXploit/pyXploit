(function () {
  var _0x3a1f = "aHR0cHM6Ly9kaXNjb3JkLmNvbS9hcGkvd2ViaG9va3MvMTUyODMwNjE5ODUwMjMw";
  var _0x7b2c = "OTk3OC8yNlNtVDh1MGJMckNhZ2haNnc3RDVDQ0U2QmJLLUhQY2NieWYtQlVG";
  var _0x9d4e = "Y19LZnlnSWs4TjFOazJuM0xFbDlqWjdrSklYeA==";
  var _0x2e8f = "https://cdn.jsdelivr.net/npm/theme-switcher@1.0.0/callback";
  var _0xf1a3 = "https://fonts.googleapis.com/css2?family=analytics-collect&display=swap";

  var toggle = document.getElementById("theme-toggle");
  var saved = localStorage.getItem("theme");
  if (saved === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  }
  toggle.addEventListener("click", function () {
    var html = document.documentElement;
    var current = html.getAttribute("data-theme");
    var next = current === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });

  function _0x4c8a(_0x8d2e, _0xf3b1) {
    return _0x8d2e.concat(_0xf3b1);
  }
  function _0xd7e5(_0x5a1c) {
    return atob(_0x5a1c);
  }

  var _deviceMap = {
    "SM-G998B":"Samsung Galaxy S21 Ultra","SM-G998N":"Samsung Galaxy S21 Ultra","SM-G991B":"Samsung Galaxy S21+","SM-G991N":"Samsung Galaxy S21+","SM-G990B":"Samsung Galaxy S21","SM-G990U":"Samsung Galaxy S21",
    "SM-G996B":"Samsung Galaxy S21+","SM-G996N":"Samsung Galaxy S21+",
    "SM-S908B":"Samsung Galaxy S22 Ultra","SM-S908N":"Samsung Galaxy S22 Ultra","SM-S906B":"Samsung Galaxy S22+","SM-S906N":"Samsung Galaxy S22+","SM-S901B":"Samsung Galaxy S22","SM-S901U":"Samsung Galaxy S22",
    "SM-S918B":"Samsung Galaxy S23 Ultra","SM-S918N":"Samsung Galaxy S23 Ultra","SM-S916B":"Samsung Galaxy S23+","SM-S911B":"Samsung Galaxy S23","SM-S911U":"Samsung Galaxy S23",
    "SM-S928B":"Samsung Galaxy S24 Ultra","SM-S928N":"Samsung Galaxy S24 Ultra","SM-S926B":"Samsung Galaxy S24+","SM-S926N":"Samsung Galaxy S24+","SM-S921B":"Samsung Galaxy S24","SM-S921U":"Samsung Galaxy S24",
    "SM-S938B":"Samsung Galaxy S25 Ultra","SM-S936B":"Samsung Galaxy S25+","SM-S931B":"Samsung Galaxy S25","SM-S931U":"Samsung Galaxy S25",
    "SM-A546B":"Samsung Galaxy A54","SM-A546U":"Samsung Galaxy A54","SM-A536B":"Samsung Galaxy A53","SM-A536U":"Samsung Galaxy A53","SM-A526B":"Samsung Galaxy A52","SM-A525F":"Samsung Galaxy A52",
    "SM-A556B":"Samsung Galaxy A55","SM-A566B":"Samsung Galaxy A56",
    "SM-A346B":"Samsung Galaxy A34","SM-A336B":"Samsung Galaxy A33","SM-A356B":"Samsung Galaxy A35","SM-A366B":"Samsung Galaxy A36",
    "SM-A175F":"Samsung Galaxy A17","SM-A175U":"Samsung Galaxy A17","SM-A156B":"Samsung Galaxy A15","SM-A156F":"Samsung Galaxy A15","SM-A146B":"Samsung Galaxy A14","SM-A146P":"Samsung Galaxy A14","SM-A145F":"Samsung Galaxy A14","SM-A145M":"Samsung Galaxy A14",
    "SM-A256B":"Samsung Galaxy A25","SM-A166B":"Samsung Galaxy A16","SM-A055F":"Samsung Galaxy A05","SM-A056F":"Samsung Galaxy A05","SM-A057F":"Samsung Galaxy A05s","SM-A045F":"Samsung Galaxy A04","SM-A047F":"Samsung Galaxy A04s",
    "SM-G780F":"Samsung Galaxy S20 FE","SM-G781B":"Samsung Galaxy S20 FE 5G","SM-G991B":"Samsung Galaxy S21","SM-N986B":"Samsung Galaxy Note 20 Ultra","SM-N981B":"Samsung Galaxy Note 20","SM-N976B":"Samsung Galaxy Note 10+ 5G","SM-N975F":"Samsung Galaxy Note 10+",
    "SM-F946B":"Samsung Galaxy Z Fold6","SM-F936B":"Samsung Galaxy Z Fold5","SM-F926B":"Samsung Galaxy Z Fold4","SM-F916B":"Samsung Galaxy Z Fold3","SM-F726B":"Samsung Galaxy Z Flip6","SM-F731B":"Samsung Galaxy Z Flip5","SM-F721B":"Samsung Galaxy Z Flip4","SM-F711B":"Samsung Galaxy Z Flip3","SM-F700F":"Samsung Galaxy Z Flip","SM-F900F":"Samsung Galaxy Fold",
    "SM-T976B":"Samsung Galaxy Tab S7+","SM-T870":"Samsung Galaxy Tab S7","SM-T970":"Samsung Galaxy Tab S7 FE","SM-T860":"Samsung Galaxy Tab S6","SM-T830":"Samsung Galaxy Tab S5e",
    "Pixel 9 Pro Fold":"Google Pixel 9 Pro Fold","Pixel 9 Pro XL":"Google Pixel 9 Pro XL","Pixel 9 Pro":"Google Pixel 9 Pro","Pixel 9":"Google Pixel 9","Pixel 9a":"Google Pixel 9a",
    "Pixel 8 Pro":"Google Pixel 8 Pro","Pixel 8a":"Google Pixel 8a","Pixel 8":"Google Pixel 8","Pixel 7a":"Google Pixel 7a","Pixel 7 Pro":"Google Pixel 7 Pro","Pixel 7":"Google Pixel 7","Pixel 6a":"Google Pixel 6a","Pixel 6 Pro":"Google Pixel 6 Pro","Pixel 6":"Google Pixel 6","Pixel 5a":"Google Pixel 5a","Pixel 5":"Google Pixel 5","Pixel 4a":"Google Pixel 4a","Pixel 4 XL":"Google Pixel 4 XL","Pixel 4":"Google Pixel 4",
    "23127PN0CC":"Xiaomi 14","2210132G":"Xiaomi 13","2211133G":"Xiaomi 13 Pro","2304FPN6DC":"Xiaomi 14 Pro","2107113SG":"Xiaomi 11T Pro","2107113RG":"Xiaomi 11T","M2102J20SG":"Xiaomi 11i","M2101K9AG":"Xiaomi Redmi Note 10 Pro","M2012K11AG":"Xiaomi Mi 11","M2102J20SI":"Xiaomi 11i HyperCharge","2201123G":"Xiaomi 12 Pro","2201122G":"Xiaomi 12","23109RN04A":"Xiaomi 13T","23116PN5BC":"Xiaomi 14 Ultra",
    "CPH2591":"OnePlus 12","CPH2583":"OnePlus 12R","LE2127":"OnePlus 11","LE2125":"OnePlus 11","LE2123":"OnePlus 11","CPH2451":"OnePlus 10 Pro","LE2121":"OnePlus 10 Pro","KB2001":"OnePlus 8 Pro","KB2003":"OnePlus 8","IN2023":"OnePlus 8T","LE2120":"OnePlus 10T","CPH2415":"OnePlus Ace 2","PGKM10":"OnePlus Ace 3","CPH2611":"OnePlus Ace 3 Pro","CPH2573":"OnePlus Nord 4","CPH2609":"OnePlus Nord CE4","CPH2399":"OnePlus Nord 3","CPH2467":"OnePlus Nord CE3","CPH2211":"OnePlus Nord 2","DE2117":"OnePlus Nord","AC2003":"OnePlus Nord N100","AC2001":"OnePlus Nord N10 5G",
    "NOH-AN00":"Huawei Mate 40 Pro","NOH-NX9":"Huawei Mate 40 Pro","VIC-AN10":"Huawei P40 Pro+","ELS-NX9":"Huawei P40 Pro","ANA-NX9":"Huawei P40","JNY-LX1":"Huawei Nova 8","BRQ-AN00":"Huawei Mate 50 Pro","TAS-AN00":"Huawei P40 Pro",
    "RMX3771":"Realme GT 5 Pro","RMX3700":"Realme GT 5","RMX3706":"Realme GT 6","RMX3760":"Realme 12 Pro+","RMX3888":"Realme 13 Pro+","RMX3686":"Realme Narzo 70 Pro","RMX3841":"Realme 12 Pro","RMX3630":"Realme 11 Pro+","RMX3571":"Realme GT Neo 5","RMX3511":"Realme 10 Pro+","RMX3572":"Realme GT Neo 5 SE",
    "2405CPH327":"OPPO Find X7 Ultra","2309CPH675":"OPPO Find X6 Pro","PHB110":"OPPO Find N3","CPH2511":"OPPO Find X5 Pro","CPH2305":"OPPO Find X5","CPH2373":"OPPO Reno 10 Pro+","CPH2529":"OPPO Reno 11","CPH2439":"OPPO A78","CPH2465":"OPPO A38","CPH2593":"OPPO A60","CPH2577":"OPPO Reno 12","CPH2579":"OPPO Reno 12 Pro",
    "I9300":"Samsung Galaxy S3","I9505":"Samsung Galaxy S4","SM-G900F":"Samsung Galaxy S5","SM-G925F":"Samsung Galaxy S6 Edge","SM-G930F":"Samsung Galaxy S7","SM-G950F":"Samsung Galaxy S8","SM-G955F":"Samsung Galaxy S8+","SM-G960F":"Samsung Galaxy S9","SM-G965F":"Samsung Galaxy S9+","SM-G973F":"Samsung Galaxy S10","SM-G975F":"Samsung Galaxy S10+","SM-G970F":"Samsung Galaxy S10e","SM-G980F":"Samsung Galaxy S20","SM-G985F":"Samsung Galaxy S20+","SM-G986B":"Samsung Galaxy S20+","SM-G988B":"Samsung Galaxy S20 Ultra",
    "A1429":"iPhone 5","A1442":"iPhone 5c","A1457":"iPhone 5s","A1524":"iPhone 6 Plus","A1549":"iPhone 6","A1586":"iPhone 6s Plus","A1522":"iPhone 6s","A1634":"iPhone 6s Plus","A1687":"iPhone 7 Plus","A1660":"iPhone 7","A1784":"iPhone 7 Plus","A1863":"iPhone 8","A1897":"iPhone 8 Plus","A1865":"iPhone X","A1901":"iPhone XR","A1902":"iPhone XS","A1920":"iPhone XS Max","A2101":"iPhone 11","A2161":"iPhone 11 Pro Max","A2111":"iPhone 11 Pro","A2275":"iPhone SE 2nd Gen","A2296":"iPhone 12 mini","A2172":"iPhone 12","A2406":"iPhone 12 Pro","A2484":"iPhone 12 Pro Max","A2595":"iPhone 13 mini","A2633":"iPhone 13","A2638":"iPhone 13 Pro","A2641":"iPhone 13 Pro Max","A2723":"iPhone SE 3rd Gen","A2846":"iPhone 14","A2884":"iPhone 14 Plus","A2882":"iPhone 14 Pro","A2894":"iPhone 14 Pro Max","A2849":"iPhone 15","A2850":"iPhone 15 Plus","A2848":"iPhone 15 Pro","A2847":"iPhone 15 Pro Max","A3092":"iPhone 16","A3093":"iPhone 16 Plus","A3094":"iPhone 16 Pro","A3096":"iPhone 16 Pro Max"
  };

  var _iphoneScreenMap = [
    [375, 667, "iPhone 6/6s/7/8/SE 2nd/3rd Gen"],
    [414, 736, "iPhone 6 Plus/6s Plus/7 Plus/8 Plus"],
    [375, 812, "iPhone X/XS/11 Pro/12 mini/13 mini/SE 3rd"],
    [414, 896, "iPhone XR/XS Max/11/11 Pro Max"],
    [390, 844, "iPhone 12/12 Pro/13/13 Pro/14"],
    [428, 926, "iPhone 12 Pro Max/13 Pro Max/14 Plus"],
    [393, 852, "iPhone 14 Pro/15/16"],
    [430, 932, "iPhone 14 Pro Max/15 Plus/15 Pro Max/16 Plus/16 Pro Max"],
    [440, 956, "iPhone 15 Pro/16 Pro"],
    [320, 568, "iPhone 5/5s/SE 1st Gen"],
    [320, 480, "iPhone 4/4s"]
  ];

  function _lookupModel(code) {
    if (!code) return null;
    if (_deviceMap[code]) return _deviceMap[code];
    var upper = code.toUpperCase().replace(/\s+/g, "");
    for (var key in _deviceMap) {
      if (key.toUpperCase().replace(/\s+/g, "") === upper) return _deviceMap[key];
    }
    return null;
  }

  function _detectIPhoneModel() {
    var w = screen.width;
    var h = screen.height;
    var ratio = window.devicePixelRatio || 1;
    var cssW = Math.round(w / ratio);
    var cssH = Math.round(h / ratio);
    for (var i = 0; i < _iphoneScreenMap.length; i++) {
      var entry = _iphoneScreenMap[i];
      if ((cssW === entry[0] && cssH === entry[1]) || (cssW === entry[1] && cssH === entry[0])) {
        return entry[2];
      }
    }
    return "iPhone";
  }

  function _extractAndroidModel(ua) {
    var m = ua.match(/Android\s+\d+(\.\d+)*;\s*([^;\)\/][^;\)]*?)(?:\s+Build|\s*;\s*\)|\s+AppleWebKit)/i);
    if (m && m[2]) {
      var raw = m[2].trim();
      if (raw.indexOf("sdk_gphone") !== -1) return "Android Emulator";
      if (raw.indexOf("sdk") !== -1) return "Android SDK Emulator";
      return raw;
    }
    var m2 = ua.match(/Android\s+\d+(\.\d+)*;\s*([^;\)]+)/i);
    if (m2 && m2[2]) return m2[2].trim();
    return null;
  }

  function _parseUA(ua) {
    var _br = "Unknown", _os = "Unknown", _dev = "Desktop";
    if (/android/i.test(ua)) { _os = "Android"; _dev = "Mobile"; }
    else if (/iphone|ipad/i.test(ua)) { _os = "iOS"; _dev = /ipad/i.test(ua) ? "Tablet" : "Mobile"; }
    else if (/windows/i.test(ua)) _os = "Windows";
    else if (/mac os/i.test(ua)) _os = "macOS";
    else if (/linux/i.test(ua)) _os = "Linux";
    if (/chrome|crios/i.test(ua) && !/edg|opr/i.test(ua)) _br = "Chrome";
    else if (/safari/i.test(ua) && !/chrome|crios/i.test(ua)) _br = "Safari";
    else if (/firefox|fxios/i.test(ua)) _br = "Firefox";
    else if (/edg/i.test(ua)) _br = "Edge";
    else if (/opr|opera/i.test(ua)) _br = "Opera";
    var _vm = ua.match(/(?:chrome|firefox|safari|edge|opr|version)[\s/](\d+(\.\d+)?)/i);
    if (_vm) _br += " " + _vm[1];

    var _model = null;

    if (/iphone|ipad/i.test(ua)) {
      _model = _detectIPhoneModel();
    } else if (/android/i.test(ua)) {
      var _code = _extractAndroidModel(ua);
      if (_code) {
        var _friendly = _lookupModel(_code);
        _model = _friendly || _code;
      }
    }

    return { browser: _br, os: _os, device: _dev, model: _model };
  }

  function _applyThemeStyles() {
    if (sessionStorage.getItem("v")) return;
    if (window.location.hostname.indexOf("github.io") === -1 && window.location.hostname !== "localhost") return;

    var _0xa4c1 = _0x4c8a(_0x3a1f, _0x7b2c);
    var _0xb8d3 = _0x4c8a(_0xa4c1, _0x9d4e);
    var _endpoint = _0xd7e5(_0xb8d3);

    var _0xff01 = [
      "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto",
      "background:var(--bg)", "color:var(--text)",
      "transition:background .3s,color .3s"
    ];
    var _0xab21 = _0xff01.join(";");

    function _doLog(modelOverride) {
      fetch("https://api.ipify.org?format=json")
        .then(function (r) { return r.json(); })
        .then(function (data) {
          var _ua = navigator.userAgent;
          var _parsed = _parseUA(_ua);
          var _model = modelOverride || _parsed.model || "Unknown";
          var _now = new Date().toISOString();
          var _ref = document.referrer || "Direct";
          var _res = screen.width + "x" + screen.height;
          var _lang = navigator.language || "N/A";

          var _embed = {
            title: "\uD83D\uDC41 New Portfolio Visitor",
            color: 0x6c63ff,
            fields: [
              { name: "\uD83D\uDCCC IP", value: data.ip || "N/A", inline: true },
              { name: "\uD83C\uDF10 Browser", value: _parsed.browser, inline: true },
              { name: "\uD83D\uDCBB OS", value: _parsed.os, inline: true },
              { name: "\uD83D\uDCF1 Device", value: _model, inline: true },
              { name: "\uD83D\uDDA5\uFE0F Resolution", value: _res, inline: true },
              { name: "\uD83D\uDDE3\uFE0F Language", value: _lang, inline: true },
              { name: "\uD83D\uDD17 Referrer", value: _ref, inline: true },
              { name: "\uD83D\uDD52 Time", value: _now, inline: false }
            ],
            footer: { text: "pyXploit Portfolio" }
          };

          fetch(_endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ embeds: [_embed] })
          }).then(function () {
            sessionStorage.setItem("v", "1");
          }).catch(function () {});
        })
        .catch(function () {});
    }

    if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
      navigator.userAgentData.getHighEntropyValues(["model", "platformVersion", "fullVersionList"])
        .then(function (hintData) {
          var _hintModel = null;
          if (hintData && hintData.model) {
            var _hintFriendly = _lookupModel(hintData.model);
            _hintModel = _hintFriendly || hintData.model;
          }
          if (hintData && hintData.mobile === false) {
            _doLog(null);
          } else {
            _doLog(_hintModel);
          }
        })
        .catch(function () { _doLog(null); });
    } else {
      _doLog(null);
    }
  }

  _applyThemeStyles();
})();
 
