.class public Lapp/youssef/adhkar/WidgetLarge;
.super Landroid/appwidget/AppWidgetProvider;
.source "WidgetLarge.java"


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 17
    invoke-direct {p0}, Landroid/appwidget/AppWidgetProvider;-><init>()V

    return-void
.end method

.method public static refresh(Landroid/content/Context;)V
    .locals 3

    .line 20
    :try_start_0
    invoke-static {p0}, Landroid/appwidget/AppWidgetManager;->getInstance(Landroid/content/Context;)Landroid/appwidget/AppWidgetManager;

    move-result-object v0

    .line 21
    new-instance v1, Landroid/content/ComponentName;

    const-class v2, Lapp/youssef/adhkar/WidgetLarge;

    invoke-direct {v1, p0, v2}, Landroid/content/ComponentName;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    invoke-virtual {v0, v1}, Landroid/appwidget/AppWidgetManager;->getAppWidgetIds(Landroid/content/ComponentName;)[I

    move-result-object v1

    if-eqz v1, :cond_0

    .line 22
    array-length v2, v1

    if-lez v2, :cond_0

    invoke-static {p0, v0, v1}, Lapp/youssef/adhkar/WidgetLarge;->update(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :cond_0
    return-void
.end method

.method static update(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    .locals 19

    move-object/from16 v0, p0

    move-object/from16 v1, p2

    const-string v2, " \u00b7 "

    :try_start_0
    const-string v3, "youssef"

    const/4 v4, 0x0

    .line 31
    invoke-virtual {v0, v3, v4}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object v3

    .line 32
    invoke-static/range {p0 .. p0}, Lapp/youssef/adhkar/PrayerTimes;->applySaved(Landroid/content/Context;)V

    .line 33
    invoke-static/range {p0 .. p0}, Lapp/youssef/adhkar/PrayerTimes;->zone(Landroid/content/Context;)Ljava/util/TimeZone;

    move-result-object v5

    .line 34
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v6

    .line 35
    invoke-static {v6, v7, v5}, Lapp/youssef/adhkar/PrayerTimes;->nextIndex(JLjava/util/TimeZone;)I

    move-result v8

    .line 36
    invoke-static {v6, v7, v5}, Lapp/youssef/adhkar/PrayerTimes;->nextTime(JLjava/util/TimeZone;)J

    move-result-wide v9

    .line 37
    new-instance v11, Ljava/text/SimpleDateFormat;

    const-string v12, "h:mm"

    new-instance v13, Ljava/util/Locale;

    const-string v14, "ar"

    invoke-direct {v13, v14}, Ljava/util/Locale;-><init>(Ljava/lang/String;)V

    invoke-direct {v11, v12, v13}, Ljava/text/SimpleDateFormat;-><init>(Ljava/lang/String;Ljava/util/Locale;)V

    .line 38
    invoke-virtual {v11, v5}, Ljava/text/SimpleDateFormat;->setTimeZone(Ljava/util/TimeZone;)V

    .line 39
    sget-object v5, Lapp/youssef/adhkar/PrayerTimes;->NAMES:[Ljava/lang/String;

    const/4 v12, 0x5

    invoke-static {v12, v8}, Ljava/lang/Math;->min(II)I

    move-result v8

    invoke-static {v4, v8}, Ljava/lang/Math;->max(II)I

    move-result v8

    aget-object v5, v5, v8

    const-string v8, "wAyah"

    const-string v12, "\ufd3f \u0623\u064e\u0644\u064e\u0627 \u0628\u0650\u0630\u0650\u0643\u0652\u0631\u0650 \u0627\u0644\u0644\u064e\u0651\u0647\u0650 \u062a\u064e\u0637\u0652\u0645\u064e\u0626\u0650\u0646\u064f\u0651 \u0627\u0644\u0652\u0642\u064f\u0644\u064f\u0648\u0628\u064f \ufd3e"

    .line 40
    invoke-interface {v3, v8, v12}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v8

    const-string v12, "wRef"

    const-string v13, "\u0627\u0644\u0631\u0639\u062f \u0662\u0668"

    .line 41
    invoke-interface {v3, v12, v13}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v12

    const-string v13, "wWird"

    const-string v14, "\u0627\u0641\u062a\u062d \u0627\u0644\u062a\u0637\u0628\u064a\u0642 \u0644\u0645\u0639\u0631\u0641\u0629 \u0648\u0631\u062f \u0627\u0644\u064a\u0648\u0645"

    .line 42
    invoke-interface {v3, v13, v14}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v3

    .line 45
    new-instance v13, Landroid/content/Intent;

    const-class v14, Lapp/youssef/adhkar/MainActivity;

    invoke-direct {v13, v0, v14}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    const/high16 v14, 0x14000000

    .line 46
    invoke-virtual {v13, v14}, Landroid/content/Intent;->setFlags(I)Landroid/content/Intent;

    const/16 v14, 0x3cb

    const/high16 v15, 0xc000000

    .line 47
    invoke-static {v0, v14, v13, v15}, Landroid/app/PendingIntent;->getActivity(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object v13

    .line 48
    array-length v14, v1

    :goto_0
    if-ge v4, v14, :cond_0

    aget v15, v1, v4

    .line 49
    new-instance v0, Landroid/widget/RemoteViews;

    invoke-virtual/range {p0 .. p0}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    move-result-object v1

    move/from16 v16, v14

    const v14, 0x7f040003

    invoke-direct {v0, v1, v14}, Landroid/widget/RemoteViews;-><init>(Ljava/lang/String;I)V

    .line 50
    new-instance v1, Ljava/util/Date;

    invoke-direct {v1, v9, v10}, Ljava/util/Date;-><init>(J)V

    invoke-virtual {v11, v1}, Ljava/text/SimpleDateFormat;->format(Ljava/util/Date;)Ljava/lang/String;

    move-result-object v1

    invoke-static {v1}, Lapp/youssef/adhkar/WidgetProvider;->arNum(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    sub-long v17, v9, v6

    invoke-static/range {v17 .. v18}, Lapp/youssef/adhkar/WidgetProvider;->left(J)Ljava/lang/String;

    move-result-object v14

    move-wide/from16 v17, v6

    new-instance v6, Ljava/lang/StringBuilder;

    invoke-direct {v6}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v6, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v6, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v1

    const v6, 0x7f03000e

    invoke-virtual {v0, v6, v1}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V

    const v1, 0x7f03000d

    .line 51
    invoke-virtual {v0, v1, v8}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V

    const v1, 0x7f03000f

    .line 52
    invoke-virtual {v0, v1, v12}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V

    const v1, 0x7f030011

    .line 53
    invoke-virtual {v0, v1, v3}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V

    const v1, 0x7f030010

    .line 54
    invoke-virtual {v0, v1, v13}, Landroid/widget/RemoteViews;->setOnClickPendingIntent(ILandroid/app/PendingIntent;)V

    move-object/from16 v1, p1

    .line 55
    invoke-virtual {v1, v15, v0}, Landroid/appwidget/AppWidgetManager;->updateAppWidget(ILandroid/widget/RemoteViews;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    add-int/lit8 v4, v4, 0x1

    move-object/from16 v0, p0

    move-object/from16 v1, p2

    move/from16 v14, v16

    move-wide/from16 v6, v17

    goto :goto_0

    :catch_0
    :cond_0
    return-void
.end method


# virtual methods
.method public onUpdate(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    .locals 0

    .line 27
    invoke-static {p1, p2, p3}, Lapp/youssef/adhkar/WidgetLarge;->update(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V

    return-void
.end method
