package app.orion.offline;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.Intent;
import android.widget.RemoteViews;

/** Home screen widget like the Google search bar: ask, say it, or snap a photo for the AI. */
public class OrionWidget extends AppWidgetProvider {
    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        for (int id : ids) {
            RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_orion);
            v.setOnClickPendingIntent(R.id.w_ask, open(c, "ask", 11));
            v.setOnClickPendingIntent(R.id.w_mic, open(c, "voice", 12));
            v.setOnClickPendingIntent(R.id.w_cam, open(c, "camera", 13));
            m.updateAppWidget(id, v);
        }
    }

    static PendingIntent open(Context c, String action, int code) {
        Intent i = new Intent(c, MainActivity.class)
                .setAction("app.orion.offline." + action)
                .putExtra("orion_action", action)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        return PendingIntent.getActivity(c, code, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }
}
