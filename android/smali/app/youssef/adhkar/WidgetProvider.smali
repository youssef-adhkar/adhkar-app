.class public Lapp/youssef/adhkar/WidgetProvider;
.super Landroid/appwidget/AppWidgetProvider;
.source "WidgetProvider.java"


# static fields
.field static final DHIKR:[Ljava/lang/String;


# direct methods
.method static constructor <clinit>()V
    .locals 7

    const-string v0, "\u0633\u0628\u062d\u0627\u0646 \u0627\u0644\u0644\u0647 \u0648\u0628\u062d\u0645\u062f\u0647\u060c \u0633\u0628\u062d\u0627\u0646 \u0627\u0644\u0644\u0647 \u0627\u0644\u0639\u0638\u064a\u0645"

    const-string v1, "\u0644\u0627 \u0625\u0644\u0647 \u0625\u0644\u0627 \u0627\u0644\u0644\u0647 \u0648\u062d\u062f\u0647 \u0644\u0627 \u0634\u0631\u064a\u0643 \u0644\u0647"

    const-string v2, "\u0627\u0644\u0644\u0647\u0645 \u0635\u0644\u0650\u0651 \u0648\u0633\u0644\u0650\u0651\u0645 \u0639\u0644\u0649 \u0646\u0628\u064a\u0646\u0627 \u0645\u062d\u0645\u062f"

    const-string v3, "\u0623\u0633\u062a\u063a\u0641\u0631 \u0627\u0644\u0644\u0647 \u0627\u0644\u0639\u0638\u064a\u0645 \u0648\u0623\u062a\u0648\u0628 \u0625\u0644\u064a\u0647"

    const-string v4, "\u0644\u0627 \u062d\u0648\u0644 \u0648\u0644\u0627 \u0642\u0648\u0629 \u0625\u0644\u0627 \u0628\u0627\u0644\u0644\u0647"

    const-string v5, "\u0627\u0644\u062d\u0645\u062f \u0644\u0644\u0647 \u0639\u0644\u0649 \u0643\u0644 \u062d\u0627\u0644"

    const-string v6, "\u0633\u0628\u062d\u0627\u0646 \u0627\u0644\u0644\u0647\u060c \u0648\u0627\u0644\u062d\u0645\u062f \u0644\u0644\u0647\u060c \u0648\u0644\u0627 \u0625\u0644\u0647 \u0625\u0644\u0627 \u0627\u0644\u0644\u0647\u060c \u0648\u0627\u0644\u0644\u0647 \u0623\u0643\u0628\u0631"

    .line 18
    filled-new-array/range {v0 .. v6}, [Ljava/lang/String;

    move-result-object v0

    sput-object v0, Lapp/youssef/adhkar/WidgetProvider;->DHIKR:[Ljava/lang/String;

    return-void
.end method

.method public constructor <init>()V
    .locals 0

    .line 16
    invoke-direct {p0}, Landroid/appwidget/AppWidgetProvider;-><init>()V

    return-void
.end method

.method public static arNum(Ljava/lang/String;)Ljava/lang/String;
    .locals 5

    if-nez p0, :cond_0

    const-string p0, ""

    return-object p0

    :cond_0
    const/16 v0, 0xa

    new-array v0, v0, [C

    .line 30
    fill-array-data v0, :array_0

    .line 31
    new-instance v1, Ljava/lang/StringBuilder;

    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    const/4 v2, 0x0

    .line 32
    :goto_0
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    move-result v3

    if-ge v2, v3, :cond_2

    .line 33
    invoke-virtual {p0, v2}, Ljava/lang/String;->charAt(I)C

    move-result v3

    const/16 v4, 0x30

    if-lt v3, v4, :cond_1

    const/16 v4, 0x39

    if-gt v3, v4, :cond_1

    add-int/lit8 v3, v3, -0x30

    .line 34
    aget-char v3, v0, v3

    :cond_1
    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    add-int/lit8 v2, v2, 0x1

    goto :goto_0

    .line 36
    :cond_2
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p0

    return-object p0

    nop

    :array_0
    .array-data 2
        0x660s
        0x661s
        0x662s
        0x663s
        0x664s
        0x665s
        0x666s
        0x667s
        0x668s
        0x669s
    .end array-data
.end method

.method public static left(J)Ljava/lang/String;
    .locals 7

    const-wide/32 v0, 0xea60

    cmp-long v2, p0, v0

    if-gtz v2, :cond_0

    const-string p0, "\u0627\u0644\u0622\u0646"

    return-object p0

    .line 41
    :cond_0
    div-long/2addr p0, v0

    const-wide/16 v0, 0x3c

    div-long v2, p0, v0

    rem-long/2addr p0, v0

    const-wide/16 v0, 0x0

    cmp-long v4, v2, v0

    const-string v5, " \u062f"

    const-string v6, "\u0628\u0627\u0642\u064a "

    if-lez v4, :cond_2

    .line 42
    invoke-static {v2, v3}, Ljava/lang/String;->valueOf(J)Ljava/lang/String;

    move-result-object v2

    invoke-static {v2}, Lapp/youssef/adhkar/WidgetProvider;->arNum(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v2

    cmp-long v0, p0, v0

    if-lez v0, :cond_1

    invoke-static {p0, p1}, Ljava/lang/String;->valueOf(J)Ljava/lang/String;

    move-result-object p0

    invoke-static {p0}, Lapp/youssef/adhkar/WidgetProvider;->arNum(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p0

    new-instance p1, Ljava/lang/StringBuilder;

    const-string v0, " "

    invoke-direct {p1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {p1, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p0

    goto :goto_0

    :cond_1
    const-string p0, ""

    :goto_0
    new-instance p1, Ljava/lang/StringBuilder;

    invoke-direct {p1, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {p1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v0, " \u0633"

    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p0

    return-object p0

    :cond_2
    const-wide/16 v0, 0x1

    .line 43
    invoke-static {v0, v1, p0, p1}, Ljava/lang/Math;->max(JJ)J

    move-result-wide p0

    invoke-static {p0, p1}, Ljava/lang/String;->valueOf(J)Ljava/lang/String;

    move-result-object p0

    invoke-static {p0}, Lapp/youssef/adhkar/WidgetProvider;->arNum(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p0

    new-instance p1, Ljava/lang/StringBuilder;

    invoke-direct {p1, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {p1, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p0

    return-object p0
.end method

.method public static refresh(Landroid/content/Context;)V
    .locals 3

    .line 48
    :try_start_0
    invoke-static {p0}, Landroid/appwidget/AppWidgetManager;->getInstance(Landroid/content/Context;)Landroid/appwidget/AppWidgetManager;

    move-result-object v0

    .line 49
    new-instance v1, Landroid/content/ComponentName;

    const-class v2, Lapp/youssef/adhkar/WidgetProvider;

    invoke-direct {v1, p0, v2}, Landroid/content/ComponentName;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    invoke-virtual {v0, v1}, Landroid/appwidget/AppWidgetManager;->getAppWidgetIds(Landroid/content/ComponentName;)[I

    move-result-object v1

    if-eqz v1, :cond_0

    .line 50
    array-length v2, v1

    if-lez v2, :cond_0

    invoke-static {p0, v0, v1}, Lapp/youssef/adhkar/WidgetProvider;->update(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :cond_0
    return-void
.end method

.method static update(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    .locals 16

    move-object/from16 v0, p0

    move-object/from16 v1, p2

    .line 61
    :try_start_0
    invoke-static/range {p0 .. p0}, Lapp/youssef/adhkar/PrayerTimes;->applySaved(Landroid/content/Context;)V

    .line 62
    invoke-static/range {p0 .. p0}, Lapp/youssef/adhkar/PrayerTimes;->zone(Landroid/content/Context;)Ljava/util/TimeZone;

    move-result-object v2

    .line 63
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v3

    .line 64
    invoke-static {v3, v4, v2}, Lapp/youssef/adhkar/PrayerTimes;->nextIndex(JLjava/util/TimeZone;)I

    move-result v5

    .line 65
    invoke-static {v3, v4, v2}, Lapp/youssef/adhkar/PrayerTimes;->nextTime(JLjava/util/TimeZone;)J

    move-result-wide v6

    .line 66
    new-instance v8, Ljava/text/SimpleDateFormat;

    const-string v9, "h:mm"

    new-instance v10, Ljava/util/Locale;

    const-string v11, "ar"

    invoke-direct {v10, v11}, Ljava/util/Locale;-><init>(Ljava/lang/String;)V

    invoke-direct {v8, v9, v10}, Ljava/text/SimpleDateFormat;-><init>(Ljava/lang/String;Ljava/util/Locale;)V

    .line 67
    invoke-virtual {v8, v2}, Ljava/text/SimpleDateFormat;->setTimeZone(Ljava/util/TimeZone;)V

    .line 68
    sget-object v2, Lapp/youssef/adhkar/PrayerTimes;->NAMES:[Ljava/lang/String;

    const/4 v9, 0x5

    invoke-static {v9, v5}, Ljava/lang/Math;->min(II)I

    move-result v5

    const/4 v9, 0x0

    invoke-static {v9, v5}, Ljava/lang/Math;->max(II)I

    move-result v5

    aget-object v2, v2, v5

    const-wide/32 v10, 0x5265c00

    .line 69
    div-long v10, v3, v10

    sget-object v5, Lapp/youssef/adhkar/WidgetProvider;->DHIKR:[Ljava/lang/String;

    array-length v12, v5

    int-to-long v12, v12

    rem-long/2addr v10, v12

    long-to-int v10, v10

    .line 70
    invoke-static {v10}, Ljava/lang/Math;->abs(I)I

    move-result v10

    aget-object v5, v5, v10

    .line 74
    new-instance v10, Landroid/content/Intent;

    const-class v11, Lapp/youssef/adhkar/MainActivity;

    invoke-direct {v10, v0, v11}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    const/high16 v11, 0x14000000

    .line 75
    invoke-virtual {v10, v11}, Landroid/content/Intent;->setFlags(I)Landroid/content/Intent;

    const/16 v11, 0x3ca

    const/high16 v12, 0xc000000

    .line 76
    invoke-static {v0, v11, v10, v12}, Landroid/app/PendingIntent;->getActivity(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object v10

    .line 78
    array-length v11, v1

    :goto_0
    if-ge v9, v11, :cond_0

    aget v12, v1, v9

    .line 79
    new-instance v13, Landroid/widget/RemoteViews;

    invoke-virtual/range {p0 .. p0}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    move-result-object v14

    const/high16 v15, 0x7f040000

    invoke-direct {v13, v14, v15}, Landroid/widget/RemoteViews;-><init>(Ljava/lang/String;I)V

    .line 80
    new-instance v14, Ljava/lang/StringBuilder;

    invoke-direct {v14}, Ljava/lang/StringBuilder;-><init>()V

    const-string v15, "\u0627\u0644\u0635\u0644\u0627\u0629 \u0627\u0644\u0642\u0627\u062f\u0645\u0629: "

    invoke-virtual {v14, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v14, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v14}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v14

    const v15, 0x7f030002

    invoke-virtual {v13, v15, v14}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V

    .line 81
    new-instance v14, Ljava/util/Date;

    invoke-direct {v14, v6, v7}, Ljava/util/Date;-><init>(J)V

    invoke-virtual {v8, v14}, Ljava/text/SimpleDateFormat;->format(Ljava/util/Date;)Ljava/lang/String;

    move-result-object v14

    invoke-static {v14}, Lapp/youssef/adhkar/WidgetProvider;->arNum(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v14

    const v15, 0x7f030004

    invoke-virtual {v13, v15, v14}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V

    sub-long v14, v6, v3

    .line 82
    invoke-static {v14, v15}, Lapp/youssef/adhkar/WidgetProvider;->left(J)Ljava/lang/String;

    move-result-object v14

    const v15, 0x7f030001

    invoke-virtual {v13, v15, v14}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V

    const/high16 v14, 0x7f030000

    .line 83
    invoke-virtual {v13, v14, v5}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V

    const v14, 0x7f030003

    .line 84
    invoke-virtual {v13, v14, v10}, Landroid/widget/RemoteViews;->setOnClickPendingIntent(ILandroid/app/PendingIntent;)V

    move-object/from16 v14, p1

    .line 85
    invoke-virtual {v14, v12, v13}, Landroid/appwidget/AppWidgetManager;->updateAppWidget(ILandroid/widget/RemoteViews;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    add-int/lit8 v9, v9, 0x1

    goto :goto_0

    :catch_0
    :cond_0
    return-void
.end method


# virtual methods
.method public onUpdate(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    .locals 0

    .line 56
    invoke-static {p1, p2, p3}, Lapp/youssef/adhkar/WidgetProvider;->update(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V

    return-void
.end method
