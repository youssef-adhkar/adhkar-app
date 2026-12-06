.class public Lapp/youssef/adhkar/WidgetAsk;
.super Landroid/appwidget/AppWidgetProvider;
.source "WidgetAsk.java"


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 17
    invoke-direct {p0}, Landroid/appwidget/AppWidgetProvider;-><init>()V

    return-void
.end method

.method public static refresh(Landroid/content/Context;)V
    .locals 3

    .line 21
    :try_start_0
    invoke-static {p0}, Landroid/appwidget/AppWidgetManager;->getInstance(Landroid/content/Context;)Landroid/appwidget/AppWidgetManager;

    move-result-object v0

    .line 22
    new-instance v1, Landroid/content/ComponentName;

    const-class v2, Lapp/youssef/adhkar/WidgetAsk;

    invoke-direct {v1, p0, v2}, Landroid/content/ComponentName;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    invoke-virtual {v0, v1}, Landroid/appwidget/AppWidgetManager;->getAppWidgetIds(Landroid/content/ComponentName;)[I

    move-result-object v1

    if-eqz v1, :cond_0

    .line 23
    array-length v2, v1

    if-lez v2, :cond_0

    invoke-static {p0, v0, v1}, Lapp/youssef/adhkar/WidgetAsk;->update(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :cond_0
    return-void
.end method

.method static update(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    .locals 12

    .line 32
    :try_start_0
    invoke-static {p0}, Lapp/youssef/adhkar/PrayerTimes;->applySaved(Landroid/content/Context;)V

    .line 33
    invoke-static {p0}, Lapp/youssef/adhkar/PrayerTimes;->zone(Landroid/content/Context;)Ljava/util/TimeZone;

    move-result-object v0

    .line 34
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v1

    .line 35
    invoke-static {v1, v2, v0}, Lapp/youssef/adhkar/PrayerTimes;->nextIndex(JLjava/util/TimeZone;)I

    move-result v3

    .line 36
    invoke-static {v1, v2, v0}, Lapp/youssef/adhkar/PrayerTimes;->nextTime(JLjava/util/TimeZone;)J

    move-result-wide v1

    .line 37
    new-instance v4, Ljava/text/SimpleDateFormat;

    const-string v5, "h:mm"

    new-instance v6, Ljava/util/Locale;

    const-string v7, "ar"

    invoke-direct {v6, v7}, Ljava/util/Locale;-><init>(Ljava/lang/String;)V

    invoke-direct {v4, v5, v6}, Ljava/text/SimpleDateFormat;-><init>(Ljava/lang/String;Ljava/util/Locale;)V

    .line 38
    invoke-virtual {v4, v0}, Ljava/text/SimpleDateFormat;->setTimeZone(Ljava/util/TimeZone;)V

    const/4 v0, 0x1

    if-ne v3, v0, :cond_0

    const/4 v3, 0x2

    .line 40
    :cond_0
    sget-object v5, Lapp/youssef/adhkar/PrayerTimes;->NAMES:[Ljava/lang/String;

    const/4 v6, 0x5

    invoke-static {v6, v3}, Ljava/lang/Math;->min(II)I

    move-result v6

    const/4 v7, 0x0

    invoke-static {v7, v6}, Ljava/lang/Math;->max(II)I

    move-result v6

    aget-object v5, v5, v6

    .line 43
    new-instance v6, Landroid/content/Intent;

    const-class v8, Lapp/youssef/adhkar/MainActivity;

    invoke-direct {v6, p0, v8}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    const/high16 v8, 0x14000000

    .line 44
    invoke-virtual {v6, v8}, Landroid/content/Intent;->setFlags(I)Landroid/content/Intent;

    const-string v8, "ask"

    .line 45
    invoke-virtual {v6, v8, v0}, Landroid/content/Intent;->putExtra(Ljava/lang/String;I)Landroid/content/Intent;

    const-string v0, "pi"

    .line 46
    invoke-virtual {v6, v0, v3}, Landroid/content/Intent;->putExtra(Ljava/lang/String;I)Landroid/content/Intent;

    const-string v0, "pn"

    .line 47
    invoke-virtual {v6, v0, v5}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    const/16 v0, 0x3cc

    const/high16 v3, 0xc000000

    .line 48
    invoke-static {p0, v0, v6, v3}, Landroid/app/PendingIntent;->getActivity(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object v0

    .line 49
    array-length v3, p2

    :goto_0
    if-ge v7, v3, :cond_1

    aget v6, p2, v7

    .line 50
    new-instance v8, Landroid/widget/RemoteViews;

    invoke-virtual {p0}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    move-result-object v9

    const v10, 0x7f040001

    invoke-direct {v8, v9, v10}, Landroid/widget/RemoteViews;-><init>(Ljava/lang/String;I)V

    const-string v9, "\u0635\u0644\u064a\u062a\u061f"

    const v10, 0x7f030007

    .line 51
    invoke-virtual {v8, v10, v9}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V

    .line 52
    new-instance v9, Ljava/util/Date;

    invoke-direct {v9, v1, v2}, Ljava/util/Date;-><init>(J)V

    invoke-virtual {v4, v9}, Ljava/text/SimpleDateFormat;->format(Ljava/util/Date;)Ljava/lang/String;

    move-result-object v9

    invoke-static {v9}, Lapp/youssef/adhkar/WidgetProvider;->arNum(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v9

    new-instance v10, Ljava/lang/StringBuilder;

    invoke-direct {v10}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v10, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v11, " \u00b7 "

    invoke-virtual {v10, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v10, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v10}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v9

    const v10, 0x7f030006

    invoke-virtual {v8, v10, v9}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V

    const-string v9, "\u0627\u0636\u063a\u0637 \u0644\u062a\u0633\u062c\u064a\u0644 \u0635\u0644\u0627\u062a\u0643"

    const v10, 0x7f030005

    .line 53
    invoke-virtual {v8, v10, v9}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V

    const v9, 0x7f030008

    .line 54
    invoke-virtual {v8, v9, v0}, Landroid/widget/RemoteViews;->setOnClickPendingIntent(ILandroid/app/PendingIntent;)V

    .line 55
    invoke-virtual {p1, v6, v8}, Landroid/appwidget/AppWidgetManager;->updateAppWidget(ILandroid/widget/RemoteViews;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    add-int/lit8 v7, v7, 0x1

    goto :goto_0

    :catch_0
    :cond_1
    return-void
.end method


# virtual methods
.method public onUpdate(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    .locals 0

    .line 28
    invoke-static {p1, p2, p3}, Lapp/youssef/adhkar/WidgetAsk;->update(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V

    return-void
.end method
