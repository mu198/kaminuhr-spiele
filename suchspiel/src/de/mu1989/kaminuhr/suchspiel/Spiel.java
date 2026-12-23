package de.mu1989.kaminuhr.suchspiel;

import android.app.Activity;
import android.app.KeyguardManager;
import android.content.Intent;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

/** Das Spiel selbst steckt in assets/index.html. Hier: Vollbild und Tablet-PIN vor den Einstellungen. */
public class Spiel extends Activity {
    private static final int PIN = 1;
    private WebView web;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        web = new WebView(this);
        web.setBackgroundColor(0xFF140C08);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowContentAccess(false);
        s.setTextZoom(100); // die Schrift richtet sich nach der Bildschirmgroesse
        web.setVerticalScrollBarEnabled(false);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setHapticFeedbackEnabled(false);
        web.setOnLongClickListener(v -> true);
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean onRenderProcessGone(WebView w, RenderProcessGoneDetail d) { recreate(); return true; }
        });
        web.addJavascriptInterface(new Object() {
            @JavascriptInterface public void beenden() { runOnUiThread(() -> finish()); }
            @JavascriptInterface public void personal() { runOnUiThread(() -> personalFragen()); }
        }, "Geraet");
        web.loadUrl("file:///android_asset/index.html");
        setContentView(web);
        vollbild();
    }

    private void rufe(String js) { runOnUiThread(() -> { if (web != null) web.evaluateJavascript(js, null); }); }

    // ---------- Personal ----------
    @SuppressWarnings("deprecation")
    private void personalFragen() {
        KeyguardManager km = (KeyguardManager) getSystemService(KEYGUARD_SERVICE);
        if (km != null && km.isDeviceSecure()) {
            Intent i = km.createConfirmDeviceCredentialIntent("Einstellungen fürs Personal", "Bitte die PIN des Tablets eingeben.");
            if (i != null) try { startActivityForResult(i, PIN); return; } catch (Exception e) { }
        }
        rufe("personalDa()");
    }

    @Override protected void onActivityResult(int code, int ergebnis, Intent daten) {
        super.onActivityResult(code, ergebnis, daten);
        if (ergebnis == RESULT_OK && code == PIN) rufe("personalDa()");
    }

    // ---------- Fenster ----------
    @SuppressWarnings("deprecation")
    private void vollbild() {
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                c.hide(WindowInsets.Type.systemBars());
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN);
        }
    }

    @Override public void onWindowFocusChanged(boolean da) { super.onWindowFocusChanged(da); if (da) vollbild(); }
    @SuppressWarnings("deprecation")
    @Override public void onBackPressed() { rufe("zurueckTaste()"); }
    @Override protected void onPause() { super.onPause(); web.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
    @Override protected void onDestroy() {
        WebView w = web; web = null; w.destroy();
        super.onDestroy();
    }
}
