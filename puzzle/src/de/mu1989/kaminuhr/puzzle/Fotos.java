package de.mu1989.kaminuhr.puzzle;

import android.content.ContentResolver;
import android.database.Cursor;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Matrix;
import android.media.ExifInterface;
import android.net.Uri;
import android.provider.DocumentsContract;
import android.provider.DocumentsContract.Document;
import android.util.Base64;
import org.json.JSONArray;
import org.json.JSONObject;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.List;

/** Bilder aus dem freigegebenen Ordner: auflisten, verkleinern, richtig herum drehen. Laeuft im Hintergrund-Thread. */
final class Fotos {
    private static final int KANTE = 1600, HOECHSTENS = 500;
    private final ContentResolver cr;
    private final List<Uri> uris = new ArrayList<>();

    Fotos(ContentResolver cr) { this.cr = cr; }

    /** JSON [{id, name}], leer ohne Ordner oder wenn er nicht mehr erreichbar ist. */
    String liste(Uri ordner) {
        uris.clear();
        JSONArray l = new JSONArray();
        if (ordner != null) try {
            Uri kinder = DocumentsContract.buildChildDocumentsUriUsingTree(ordner, DocumentsContract.getTreeDocumentId(ordner));
            String[] spalten = { Document.COLUMN_DOCUMENT_ID, Document.COLUMN_DISPLAY_NAME, Document.COLUMN_MIME_TYPE };
            try (Cursor c = cr.query(kinder, spalten, null, null, null)) {
                while (c != null && c.moveToNext() && uris.size() < HOECHSTENS) {
                    String typ = c.getString(2), name = c.getString(1);
                    if (typ == null || !typ.startsWith("image/") || typ.startsWith("image/svg")) continue;
                    l.put(new JSONObject().put("id", uris.size()).put("name", name == null ? "" : name));
                    uris.add(DocumentsContract.buildDocumentUriUsingTree(ordner, c.getString(0)));
                }
            }
        } catch (Exception e) { uris.clear(); return "[]"; }
        return l.toString();
    }

    /** Verkleinertes JPEG als data-URL, leer wenn das Bild nicht lesbar ist. */
    String bild(int id) {
        if (id < 0 || id >= uris.size()) return "";
        Uri u = uris.get(id);
        try {
            BitmapFactory.Options o = new BitmapFactory.Options();
            o.inJustDecodeBounds = true;
            try (InputStream in = cr.openInputStream(u)) { BitmapFactory.decodeStream(in, null, o); }
            int lang = Math.max(o.outWidth, o.outHeight);
            if (lang <= 0) return "";
            o.inJustDecodeBounds = false;
            o.inSampleSize = Math.max(1, Integer.highestOneBit(Math.max(1, lang / KANTE)));
            Bitmap b;
            try (InputStream in = cr.openInputStream(u)) { b = BitmapFactory.decodeStream(in, null, o); }
            if (b == null) return "";
            Matrix m = drehung(u);
            float f = Math.min(1f, KANTE / (float) Math.max(b.getWidth(), b.getHeight()));
            m.postScale(f, f);
            b = Bitmap.createBitmap(b, 0, 0, b.getWidth(), b.getHeight(), m, true);
            ByteArrayOutputStream aus = new ByteArrayOutputStream();
            b.compress(Bitmap.CompressFormat.JPEG, 85, aus);
            return "data:image/jpeg;base64," + Base64.encodeToString(aus.toByteArray(), Base64.NO_WRAP);
        } catch (Exception | OutOfMemoryError e) { return ""; }
    }

    private Matrix drehung(Uri u) {
        Matrix m = new Matrix();
        try (InputStream in = cr.openInputStream(u)) {
            int o = new ExifInterface(in).getAttributeInt(ExifInterface.TAG_ORIENTATION, 1);
            if (o == 2 || o == 4 || o == 5 || o == 7) m.postScale(-1, 1);
            if (o == 3 || o == 4) m.postRotate(180);
            if (o == 6 || o == 7) m.postRotate(90);
            if (o == 5 || o == 8) m.postRotate(270);
        } catch (Exception e) { }
        return m;
    }
}
