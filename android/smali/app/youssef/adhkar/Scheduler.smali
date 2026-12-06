.class public final Lapp/youssef/adhkar/Scheduler;
.super Ljava/lang/Object;
.source "Scheduler.java"


# static fields
.field static final REQ:I = 0x7d1

.field static final REQ_ASK:I = 0x7d3

.field static final REQ_ASK_RETRY:I = 0x7d4

.field static final REQ_HEARTBEAT:I = 0x7d2

.field static final REQ_HIJRI:I = 0x7d7

.field static final REQ_PRAYER_SNOOZE:I = 0x7d6

.field static final REQ_ROTA:I = 0x7d5


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 26
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method private static clock(Landroid/content/Context;J)Ljava/lang/String;
    .locals 1

    .line 38
    :try_start_0
    invoke-static {p0}, Landroid/text/format/DateFormat;->getTimeFormat(Landroid/content/Context;)Ljava/text/DateFormat;

    move-result-object p0

    new-instance v0, Ljava/util/Date;

    invoke-direct {v0, p1, p2}, Ljava/util/Date;-><init>(J)V

    invoke-virtual {p0, v0}, Ljava/text/DateFormat;->format(Ljava/util/Date;)Ljava/lang/String;

    move-result-object p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    return-object p0

    :catch_0
    const-string p0, ""

    return-object p0
.end method

.method private static midnight(JLjava/util/TimeZone;)J
    .locals 0

    .line 53
    invoke-static {p2}, Ljava/util/Calendar;->getInstance(Ljava/util/TimeZone;)Ljava/util/Calendar;

    move-result-object p2

    .line 54
    invoke-virtual {p2, p0, p1}, Ljava/util/Calendar;->setTimeInMillis(J)V

    const/16 p0, 0xb

    const/4 p1, 0x0

    .line 55
    invoke-virtual {p2, p0, p1}, Ljava/util/Calendar;->set(II)V

    const/16 p0, 0xc

    .line 56
    invoke-virtual {p2, p0, p1}, Ljava/util/Calendar;->set(II)V

    const/16 p0, 0xd

    .line 57
    invoke-virtual {p2, p0, p1}, Ljava/util/Calendar;->set(II)V

    const/16 p0, 0xe

    .line 58
    invoke-virtual {p2, p0, p1}, Ljava/util/Calendar;->set(II)V

    .line 59
    invoke-virtual {p2}, Ljava/util/Calendar;->getTimeInMillis()J

    move-result-wide p0

    return-wide p0
.end method

.method static on(Landroid/content/Context;Ljava/lang/String;Z)Z
    .locals 0

    .line 33
    invoke-static {p0}, Lapp/youssef/adhkar/Scheduler;->sp(Landroid/content/Context;)Landroid/content/SharedPreferences;

    move-result-object p0

    invoke-interface {p0, p1, p2}, Landroid/content/SharedPreferences;->getBoolean(Ljava/lang/String;Z)Z

    move-result p0

    return p0
.end method

.method private static prefInt(Landroid/content/Context;Ljava/lang/String;I)I
    .locals 2

    :try_start_0
    const-string v0, "youssef"

    const/4 v1, 0x0

    .line 46
    invoke-virtual {p0, v0, v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object p0

    const-string v0, ""

    invoke-interface {p0, p1, v0}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object p0

    if-eqz p0, :cond_0

    .line 47
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    move-result p1

    if-lez p1, :cond_0

    invoke-static {p0}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    move-result p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    return p0

    :catch_0
    :cond_0
    return p2
.end method

.method public static scheduleAsk(Landroid/content/Context;)V
    .locals 22

    move-object/from16 v0, p0

    const-string v1, "ask"

    const/4 v2, 0x1

    .line 352
    invoke-static {v0, v1, v2}, Lapp/youssef/adhkar/Scheduler;->on(Landroid/content/Context;Ljava/lang/String;Z)Z

    move-result v3

    if-nez v3, :cond_0

    return-void

    .line 353
    :cond_0
    invoke-static/range {p0 .. p0}, Lapp/youssef/adhkar/PrayerTimes;->zone(Landroid/content/Context;)Ljava/util/TimeZone;

    move-result-object v3

    .line 354
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v4

    const-string v6, "askMin"

    const/16 v7, 0xc

    .line 355
    invoke-static {v0, v6, v7}, Lapp/youssef/adhkar/Scheduler;->prefInt(Landroid/content/Context;Ljava/lang/String;I)I

    move-result v6

    if-lt v6, v2, :cond_2

    const/16 v8, 0x3c

    if-le v6, v8, :cond_1

    goto :goto_0

    :cond_1
    move v7, v6

    :cond_2
    :goto_0
    const-wide/16 v8, 0x0

    const/4 v10, -0x1

    move-wide v12, v8

    const/4 v11, 0x0

    :goto_1
    const/4 v14, 0x2

    if-gt v11, v14, :cond_7

    if-gez v10, :cond_7

    int-to-long v14, v11

    const-wide/32 v16, 0x5265c00

    mul-long v14, v14, v16

    add-long/2addr v14, v4

    .line 361
    invoke-static {v14, v15, v3}, Lapp/youssef/adhkar/PrayerTimes;->times(JLjava/util/TimeZone;)[J

    move-result-object v14

    const/4 v15, 0x0

    :goto_2
    const/4 v6, 0x6

    if-ge v15, v6, :cond_6

    if-ne v15, v2, :cond_3

    move-object/from16 v19, v3

    goto :goto_3

    .line 364
    :cond_3
    aget-wide v17, v14, v15

    move-object/from16 v19, v3

    int-to-long v2, v7

    const-wide/32 v20, 0xea60

    mul-long v2, v2, v20

    add-long v17, v17, v2

    add-long v20, v4, v20

    cmp-long v2, v17, v20

    if-lez v2, :cond_5

    cmp-long v2, v12, v8

    if-eqz v2, :cond_4

    cmp-long v2, v17, v12

    if-gez v2, :cond_5

    :cond_4
    move v10, v15

    move-wide/from16 v12, v17

    :cond_5
    :goto_3
    add-int/lit8 v15, v15, 0x1

    move-object/from16 v3, v19

    const/4 v2, 0x1

    goto :goto_2

    :cond_6
    move-object/from16 v19, v3

    add-int/lit8 v11, v11, 0x1

    const/4 v2, 0x1

    goto :goto_1

    :cond_7
    if-gez v10, :cond_8

    return-void

    .line 369
    :cond_8
    new-instance v2, Landroid/content/Intent;

    const-class v3, Lapp/youssef/adhkar/NotifyReceiver;

    invoke-direct {v2, v0, v3}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    const-string v3, "t"

    .line 370
    invoke-virtual {v2, v3, v1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    const-string v1, "pi"

    .line 371
    invoke-virtual {v2, v1, v10}, Landroid/content/Intent;->putExtra(Ljava/lang/String;I)Landroid/content/Intent;

    .line 372
    sget-object v1, Lapp/youssef/adhkar/PrayerTimes;->NAMES:[Ljava/lang/String;

    aget-object v1, v1, v10

    const-string v3, "pn"

    invoke-virtual {v2, v3, v1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    const/16 v1, 0x7d3

    const/high16 v3, 0xc000000

    .line 375
    invoke-static {v0, v1, v2, v3}, Landroid/app/PendingIntent;->getBroadcast(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object v1

    const-string v2, "alarm"

    .line 376
    invoke-virtual {v0, v2}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Landroid/app/AlarmManager;

    if-nez v0, :cond_9

    return-void

    :cond_9
    const/4 v2, 0x0

    .line 379
    :try_start_0
    invoke-virtual {v0, v2, v12, v13, v1}, Landroid/app/AlarmManager;->setExactAndAllowWhileIdle(IJLandroid/app/PendingIntent;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    goto :goto_4

    .line 382
    :catch_0
    :try_start_1
    invoke-virtual {v0, v2, v12, v13, v1}, Landroid/app/AlarmManager;->set(IJLandroid/app/PendingIntent;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    :catch_1
    :goto_4
    return-void
.end method

.method public static scheduleAskRetry(Landroid/content/Context;ILjava/lang/String;)V
    .locals 5

    .line 388
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v0

    const-wide/32 v2, 0xdbba0

    add-long/2addr v0, v2

    .line 389
    new-instance v2, Landroid/content/Intent;

    const-class v3, Lapp/youssef/adhkar/NotifyReceiver;

    invoke-direct {v2, p0, v3}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    const-string v3, "t"

    const-string v4, "ask"

    .line 390
    invoke-virtual {v2, v3, v4}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    const-string v3, "pi"

    .line 391
    invoke-virtual {v2, v3, p1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;I)Landroid/content/Intent;

    const-string p1, "pn"

    .line 392
    invoke-virtual {v2, p1, p2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    const/16 p1, 0x7d4

    const/high16 p2, 0xc000000

    .line 395
    invoke-static {p0, p1, v2, p2}, Landroid/app/PendingIntent;->getBroadcast(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object p1

    const-string p2, "alarm"

    .line 396
    invoke-virtual {p0, p2}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object p0

    check-cast p0, Landroid/app/AlarmManager;

    if-nez p0, :cond_0

    return-void

    :cond_0
    const/4 p2, 0x0

    .line 399
    :try_start_0
    invoke-virtual {p0, p2, v0, v1, p1}, Landroid/app/AlarmManager;->setExactAndAllowWhileIdle(IJLandroid/app/PendingIntent;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    goto :goto_0

    .line 402
    :catch_0
    :try_start_1
    invoke-virtual {p0, p2, v0, v1, p1}, Landroid/app/AlarmManager;->set(IJLandroid/app/PendingIntent;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    :catch_1
    :goto_0
    return-void
.end method

.method public static scheduleHijri(Landroid/content/Context;)V
    .locals 7

    .line 431
    invoke-static {}, Ljava/util/Calendar;->getInstance()Ljava/util/Calendar;

    move-result-object v0

    const/16 v1, 0xb

    const/4 v2, 0x7

    .line 432
    invoke-virtual {v0, v1, v2}, Ljava/util/Calendar;->set(II)V

    const/16 v1, 0xc

    const/16 v2, 0x1e

    .line 433
    invoke-virtual {v0, v1, v2}, Ljava/util/Calendar;->set(II)V

    const/16 v1, 0xd

    const/4 v2, 0x0

    .line 434
    invoke-virtual {v0, v1, v2}, Ljava/util/Calendar;->set(II)V

    const/16 v1, 0xe

    .line 435
    invoke-virtual {v0, v1, v2}, Ljava/util/Calendar;->set(II)V

    .line 436
    invoke-virtual {v0}, Ljava/util/Calendar;->getTimeInMillis()J

    move-result-wide v0

    .line 437
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v3

    const-wide/32 v5, 0xea60

    add-long/2addr v3, v5

    cmp-long v3, v0, v3

    if-gtz v3, :cond_0

    const-wide/32 v3, 0x5265c00

    add-long/2addr v0, v3

    .line 438
    :cond_0
    new-instance v3, Landroid/content/Intent;

    const-class v4, Lapp/youssef/adhkar/NotifyReceiver;

    invoke-direct {v3, p0, v4}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    const-string v4, "t"

    const-string v5, "hijri"

    .line 439
    invoke-virtual {v3, v4, v5}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    const/16 v4, 0x7d7

    const/high16 v5, 0xc000000

    .line 442
    invoke-static {p0, v4, v3, v5}, Landroid/app/PendingIntent;->getBroadcast(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object v3

    const-string v4, "alarm"

    .line 443
    invoke-virtual {p0, v4}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object p0

    check-cast p0, Landroid/app/AlarmManager;

    if-nez p0, :cond_1

    return-void

    .line 446
    :cond_1
    :try_start_0
    invoke-virtual {p0, v2, v0, v1, v3}, Landroid/app/AlarmManager;->setExactAndAllowWhileIdle(IJLandroid/app/PendingIntent;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    goto :goto_0

    .line 449
    :catch_0
    :try_start_1
    invoke-virtual {p0, v2, v0, v1, v3}, Landroid/app/AlarmManager;->set(IJLandroid/app/PendingIntent;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    :catch_1
    :goto_0
    return-void
.end method

.method public static scheduleNext(Landroid/content/Context;)V
    .locals 53

    move-object/from16 v0, p0

    .line 63
    invoke-static/range {p0 .. p0}, Lapp/youssef/adhkar/Notifications;->ensureChannels(Landroid/content/Context;)V

    .line 64
    :try_start_0
    invoke-static/range {p0 .. p0}, Lapp/youssef/adhkar/Scheduler;->scheduleHijri(Landroid/content/Context;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 65
    :catch_0
    invoke-static/range {p0 .. p0}, Lapp/youssef/adhkar/PrayerTimes;->zone(Landroid/content/Context;)Ljava/util/TimeZone;

    move-result-object v1

    .line 66
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v2

    const-string v4, "prayer"

    const/4 v5, 0x1

    .line 73
    invoke-static {v0, v4, v5}, Lapp/youssef/adhkar/Scheduler;->on(Landroid/content/Context;Ljava/lang/String;Z)Z

    move-result v6

    const-string v7, "pre"

    .line 74
    invoke-static {v0, v7, v5}, Lapp/youssef/adhkar/Scheduler;->on(Landroid/content/Context;Ljava/lang/String;Z)Z

    move-result v7

    const-string v8, "content"

    .line 76
    invoke-static {v0, v8, v5}, Lapp/youssef/adhkar/Scheduler;->on(Landroid/content/Context;Ljava/lang/String;Z)Z

    move-result v9

    const-string v10, "adhkar"

    .line 77
    invoke-static {v0, v10, v5}, Lapp/youssef/adhkar/Scheduler;->on(Landroid/content/Context;Ljava/lang/String;Z)Z

    move-result v11

    const-string v12, "wird"

    .line 78
    invoke-static {v0, v12, v5}, Lapp/youssef/adhkar/Scheduler;->on(Landroid/content/Context;Ljava/lang/String;Z)Z

    move-result v13

    const/16 v14, 0x14

    const-string v15, "wirdHour"

    .line 79
    invoke-static {v0, v15, v14}, Lapp/youssef/adhkar/Scheduler;->prefInt(Landroid/content/Context;Ljava/lang/String;I)I

    move-result v14

    .line 80
    invoke-static/range {p0 .. p0}, Lapp/youssef/adhkar/Scheduler;->sp(Landroid/content/Context;)Landroid/content/SharedPreferences;

    move-result-object v5

    move-object/from16 v17, v4

    const-string v4, "20"

    invoke-interface {v5, v15, v4}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v4

    const-string v5, "fajr"

    invoke-virtual {v5, v4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v4

    const-string v5, "hourlyFrom"

    const/16 v15, 0x8

    .line 81
    invoke-static {v0, v5, v15}, Lapp/youssef/adhkar/Scheduler;->prefInt(Landroid/content/Context;Ljava/lang/String;I)I

    move-result v5

    const-string v15, "hourlyTo"

    move-object/from16 v18, v8

    const/16 v8, 0x16

    .line 82
    invoke-static {v0, v15, v8}, Lapp/youssef/adhkar/Scheduler;->prefInt(Landroid/content/Context;Ljava/lang/String;I)I

    move-result v8

    const-string v15, "preMin"

    move-object/from16 v19, v10

    const/16 v10, 0xa

    .line 83
    invoke-static {v0, v15, v10}, Lapp/youssef/adhkar/Scheduler;->prefInt(Landroid/content/Context;Ljava/lang/String;I)I

    move-result v15

    const-string v10, "wirdMin"

    mul-int/lit8 v14, v14, 0x3c

    .line 84
    invoke-static {v0, v10, v14}, Lapp/youssef/adhkar/Scheduler;->prefInt(Landroid/content/Context;Ljava/lang/String;I)I

    move-result v10

    const-string v14, "hourlyFromMin"

    mul-int/lit8 v5, v5, 0x3c

    .line 85
    invoke-static {v0, v14, v5}, Lapp/youssef/adhkar/Scheduler;->prefInt(Landroid/content/Context;Ljava/lang/String;I)I

    move-result v5

    const-string v14, "hourlyToMin"

    mul-int/lit8 v8, v8, 0x3c

    .line 86
    invoke-static {v0, v14, v8}, Lapp/youssef/adhkar/Scheduler;->prefInt(Landroid/content/Context;Ljava/lang/String;I)I

    move-result v8

    .line 88
    :try_start_1
    new-instance v14, Lorg/json/JSONArray;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_2

    move/from16 v21, v5

    :try_start_2
    invoke-static/range {p0 .. p0}, Lapp/youssef/adhkar/Scheduler;->sp(Landroid/content/Context;)Landroid/content/SharedPreferences;

    move-result-object v5
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_3

    move-object/from16 v22, v12

    :try_start_3
    const-string v12, "customRem"
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_1

    move/from16 v23, v9

    :try_start_4
    const-string v9, "[]"

    invoke-interface {v5, v12, v9}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v5

    invoke-direct {v14, v5}, Lorg/json/JSONArray;-><init>(Ljava/lang/String;)V
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_4

    goto :goto_1

    :catch_1
    move/from16 v23, v9

    goto :goto_0

    :catch_2
    move/from16 v21, v5

    :catch_3
    move/from16 v23, v9

    move-object/from16 v22, v12

    :catch_4
    :goto_0
    const/4 v14, 0x0

    :goto_1
    const/16 v5, 0x1f4

    const-wide/16 v24, 0x0

    move-wide/from16 v29, v24

    const/4 v9, 0x0

    const/16 v26, 0x0

    const/16 v27, 0x0

    const/16 v28, 0x0

    const/16 v31, -0x1

    :goto_2
    const-string v12, "t"

    move/from16 v32, v5

    const/4 v5, 0x1

    if-gt v9, v5, :cond_26

    move/from16 v33, v6

    int-to-long v5, v9

    const-wide/32 v34, 0x5265c00

    mul-long v5, v5, v34

    add-long/2addr v5, v2

    .line 92
    invoke-static {v5, v6, v1}, Lapp/youssef/adhkar/PrayerTimes;->times(JLjava/util/TimeZone;)[J

    move-result-object v36

    move/from16 v37, v9

    move-object/from16 v38, v12

    const/4 v9, 0x0

    :goto_3
    const/4 v12, 0x6

    const-wide/16 v39, 0x3e8

    if-ge v9, v12, :cond_6

    const/4 v12, 0x1

    if-ne v9, v12, :cond_0

    move/from16 v45, v7

    move/from16 v44, v8

    move/from16 v46, v10

    move-object/from16 v43, v14

    goto/16 :goto_5

    .line 95
    :cond_0
    sget-object v12, Lapp/youssef/adhkar/PrayerTimes;->NAMES:[Ljava/lang/String;

    aget-object v12, v12, v9

    if-eqz v33, :cond_2

    .line 97
    aget-wide v41, v36, v9

    add-long v43, v2, v39

    cmp-long v43, v41, v43

    if-lez v43, :cond_2

    cmp-long v43, v29, v24

    if-eqz v43, :cond_1

    cmp-long v43, v41, v29

    if-gez v43, :cond_2

    :cond_1
    add-int/lit8 v32, v9, 0xa

    move-object/from16 v43, v14

    .line 100
    new-instance v14, Ljava/lang/StringBuilder;

    move/from16 v44, v8

    const-string v8, "\u062d\u0627\u0646 \u0648\u0642\u062a \u0635\u0644\u0627\u0629 "

    invoke-direct {v14, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v14, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v14}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v27

    const-string v26, "adhan"

    const-string v28, "\u0627\u0644\u0644\u0647 \u0623\u0643\u0628\u0631. \u0642\u0645 \u0644\u0644\u0635\u0644\u0627\u0629\u060c \u0648\u062a\u0630\u0643\u0651\u0631 \u0623\u0630\u0643\u0627\u0631 \u0645\u0627 \u0628\u0639\u062f \u0627\u0644\u0635\u0644\u0627\u0629."

    move-wide/from16 v29, v41

    goto :goto_4

    :cond_2
    move/from16 v44, v8

    move-object/from16 v43, v14

    :goto_4
    if-eqz v7, :cond_5

    .line 105
    aget-wide v41, v36, v9

    move v14, v7

    int-to-long v7, v15

    const-wide/32 v45, 0xea60

    mul-long v7, v7, v45

    sub-long v41, v41, v7

    add-long v39, v2, v39

    cmp-long v39, v41, v39

    if-lez v39, :cond_4

    cmp-long v39, v29, v24

    if-eqz v39, :cond_3

    cmp-long v39, v41, v29

    if-gez v39, :cond_4

    :cond_3
    add-int/lit8 v26, v9, 0x14

    move/from16 v45, v14

    .line 108
    new-instance v14, Ljava/lang/StringBuilder;

    move/from16 v46, v10

    const-string v10, "\u0628\u0627\u0642\u064a "

    invoke-direct {v14, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v14, v15}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    const-string v10, " \u062f\u0642\u0627\u0626\u0642 \u0639\u0644\u0649 \u0635\u0644\u0627\u0629 "

    invoke-virtual {v14, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v14, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v14}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v10

    add-long v7, v41, v7

    .line 109
    invoke-static {v0, v7, v8}, Lapp/youssef/adhkar/Scheduler;->clock(Landroid/content/Context;J)Ljava/lang/String;

    move-result-object v7

    new-instance v8, Ljava/lang/StringBuilder;

    const-string v12, "\u0627\u0644\u0648\u0642\u062a \u0627\u0644\u0622\u0646 "

    invoke-direct {v8, v12}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v8, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v7, ". \u0627\u0633\u062a\u0639\u062f \u0644\u0644\u0635\u0644\u0627\u0629."

    invoke-virtual {v8, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v8}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v7

    move-object/from16 v28, v7

    move-object/from16 v27, v10

    move/from16 v32, v26

    move-wide/from16 v29, v41

    move-object/from16 v26, v17

    goto :goto_5

    :cond_4
    move/from16 v46, v10

    move/from16 v45, v14

    goto :goto_5

    :cond_5
    move/from16 v45, v7

    move/from16 v46, v10

    :goto_5
    add-int/lit8 v9, v9, 0x1

    move-object/from16 v14, v43

    move/from16 v8, v44

    move/from16 v7, v45

    move/from16 v10, v46

    goto/16 :goto_3

    :cond_6
    move/from16 v45, v7

    move/from16 v44, v8

    move/from16 v46, v10

    move-object/from16 v43, v14

    if-eqz v11, :cond_9

    const/4 v7, 0x3

    new-array v8, v7, [J

    const/4 v9, 0x0

    .line 115
    aget-wide v41, v36, v9

    const-wide/32 v47, 0x124f80

    add-long v41, v41, v47

    aput-wide v41, v8, v9

    aget-wide v9, v36, v7

    const-wide/32 v41, 0x124f80

    add-long v9, v9, v41

    const/4 v12, 0x1

    aput-wide v9, v8, v12

    const/4 v9, 0x5

    aget-wide v9, v36, v9

    const-wide/32 v41, 0x5265c0

    add-long v9, v9, v41

    const/4 v12, 0x2

    aput-wide v9, v8, v12

    const-string v9, "\u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0645\u0633\u0627\u0621"

    const-string v10, "\u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0646\u0648\u0645"

    const-string v12, "\u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0635\u0628\u0627\u062d"

    .line 116
    filled-new-array {v12, v9, v10}, [Ljava/lang/String;

    move-result-object v9

    const-string v10, "\u0648\u0642\u062a \u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0645\u0633\u0627\u0621. \u0645\u0646 \u0642\u0627\u0644\u0647\u0627 \u062d\u064a\u0646 \u064a\u0645\u0633\u064a \u0623\u064f\u062c\u064a\u0631 \u0645\u0646 \u0627\u0644\u062c\u0646 \u062d\u062a\u0649 \u064a\u0635\u0628\u062d. 21 \u0630\u0643\u0631\u064b\u0627."

    const-string v12, "\u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0646\u0648\u0645: \u0627\u062c\u0645\u0639 \u0643\u0641\u064a\u0643 \u0648\u0627\u0646\u0641\u062b \u0641\u064a\u0647\u0645\u0627 \u0648\u0627\u0642\u0631\u0623 \u0627\u0644\u0625\u062e\u0644\u0627\u0635 \u0648\u0627\u0644\u0641\u0644\u0642 \u0648\u0627\u0644\u0646\u0627\u0633\u060c \u062b\u0645 \u0627\u0645\u0633\u062d \u0628\u0647\u0645\u0627 \u062c\u0633\u062f\u0643 \u062b\u0644\u0627\u062b\u064b\u0627."

    const-string v14, "\u0648\u0642\u062a \u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0635\u0628\u0627\u062d. \u0627\u0628\u062f\u0623 \u0628\u0622\u064a\u0629 \u0627\u0644\u0643\u0631\u0633\u064a \u062b\u0645 \u0627\u0644\u0645\u0639\u0648\u0630\u0627\u062a \u062b\u0644\u0627\u062b\u064b\u0627. 23 \u0630\u0643\u0631\u064b\u0627 \u0641\u064a \u0627\u0646\u062a\u0638\u0627\u0631\u0643."

    .line 117
    filled-new-array {v14, v10, v12}, [Ljava/lang/String;

    move-result-object v10

    const/4 v12, 0x0

    :goto_6
    if-ge v12, v7, :cond_9

    .line 119
    aget-wide v41, v8, v12

    add-long v47, v2, v39

    cmp-long v14, v41, v47

    if-lez v14, :cond_8

    cmp-long v14, v29, v24

    if-eqz v14, :cond_7

    cmp-long v14, v41, v29

    if-gez v14, :cond_8

    :cond_7
    add-int/lit16 v14, v12, 0x1f4

    .line 122
    aget-object v26, v9, v12

    aget-object v27, v10, v12

    move/from16 v32, v14

    move-object/from16 v28, v27

    move-wide/from16 v29, v41

    move-object/from16 v27, v26

    move-object/from16 v26, v19

    :cond_8
    add-int/lit8 v12, v12, 0x1

    goto :goto_6

    :cond_9
    const/16 v8, 0xc

    const/16 v9, 0xb

    const/16 v10, 0xd

    if-eqz v13, :cond_c

    if-eqz v4, :cond_a

    const/4 v12, 0x0

    .line 130
    aget-wide v41, v36, v12

    const-wide/32 v47, 0x1b7740

    add-long v41, v41, v47

    goto :goto_7

    :cond_a
    const/4 v12, 0x0

    .line 132
    invoke-static {v1}, Ljava/util/Calendar;->getInstance(Ljava/util/TimeZone;)Ljava/util/Calendar;

    move-result-object v14

    .line 133
    invoke-virtual {v14, v5, v6}, Ljava/util/Calendar;->setTimeInMillis(J)V

    .line 134
    div-int/lit8 v7, v46, 0x3c

    invoke-virtual {v14, v9, v7}, Ljava/util/Calendar;->set(II)V

    .line 135
    rem-int/lit8 v7, v46, 0x3c

    invoke-virtual {v14, v8, v7}, Ljava/util/Calendar;->set(II)V

    .line 136
    invoke-virtual {v14, v10, v12}, Ljava/util/Calendar;->set(II)V

    const/16 v7, 0xe

    .line 137
    invoke-virtual {v14, v7, v12}, Ljava/util/Calendar;->set(II)V

    .line 138
    invoke-virtual {v14}, Ljava/util/Calendar;->getTimeInMillis()J

    move-result-wide v41

    :goto_7
    add-long v47, v2, v39

    cmp-long v7, v41, v47

    if-lez v7, :cond_c

    cmp-long v7, v29, v24

    if-eqz v7, :cond_b

    cmp-long v7, v41, v29

    if-gez v7, :cond_c

    :cond_b
    const/16 v32, 0x208

    const-string v27, "\u0648\u0631\u062f \u0627\u0644\u0642\u0631\u0622\u0646"

    const-string v28, "\u0648\u0631\u062f \u0627\u0644\u0642\u0631\u0622\u0646 \u0627\u0644\u064a\u0648\u0645 15 \u0635\u0641\u062d\u0629. \u0627\u0641\u062a\u062d \u0627\u0644\u0645\u0635\u062d\u0641 \u0648\u0627\u0642\u0631\u0623 \u0648\u0631\u062f\u0643\u060c \u0648\u0635\u0641\u062d\u0629 \u062d\u0641\u0638\u0643 \u0645\u0646 \u062c\u0632\u0621 \u0639\u0645\u0651."

    move-object/from16 v26, v22

    move-wide/from16 v29, v41

    :cond_c
    move/from16 v12, v21

    move/from16 v7, v44

    :goto_8
    if-gt v12, v7, :cond_10

    .line 148
    div-int/lit8 v14, v12, 0x3c

    .line 149
    invoke-static {v1}, Ljava/util/Calendar;->getInstance(Ljava/util/TimeZone;)Ljava/util/Calendar;

    move-result-object v10

    .line 150
    invoke-virtual {v10, v5, v6}, Ljava/util/Calendar;->setTimeInMillis(J)V

    .line 151
    invoke-virtual {v10, v9, v14}, Ljava/util/Calendar;->set(II)V

    .line 152
    rem-int/lit8 v9, v12, 0x3c

    invoke-virtual {v10, v8, v9}, Ljava/util/Calendar;->set(II)V

    const/4 v8, 0x0

    const/16 v9, 0xd

    .line 153
    invoke-virtual {v10, v9, v8}, Ljava/util/Calendar;->set(II)V

    const/16 v9, 0xe

    .line 154
    invoke-virtual {v10, v9, v8}, Ljava/util/Calendar;->set(II)V

    .line 155
    invoke-virtual {v10}, Ljava/util/Calendar;->getTimeInMillis()J

    move-result-wide v8

    add-long v47, v2, v39

    cmp-long v10, v8, v47

    if-gtz v10, :cond_d

    goto :goto_9

    :cond_d
    cmp-long v10, v29, v24

    if-eqz v10, :cond_f

    cmp-long v10, v8, v29

    if-gez v10, :cond_e

    goto :goto_a

    :cond_e
    :goto_9
    move/from16 v48, v4

    move/from16 v49, v7

    move/from16 v47, v11

    goto :goto_b

    .line 158
    :cond_f
    :goto_a
    invoke-static {v2, v3, v1}, Lapp/youssef/adhkar/Scheduler;->midnight(JLjava/util/TimeZone;)J

    move-result-wide v26

    move/from16 v47, v11

    div-long v10, v26, v34

    long-to-int v10, v10

    mul-int/lit8 v10, v10, 0x18

    add-int/2addr v10, v14

    .line 159
    invoke-static {v10}, Ljava/lang/Math;->abs(I)I

    move-result v10

    sget-object v11, Lapp/youssef/adhkar/Content;->HOURLY:[Ljava/lang/String;

    array-length v11, v11

    rem-int/2addr v10, v11

    add-int/lit16 v14, v14, 0x12c

    .line 161
    invoke-static {v0, v8, v9}, Lapp/youssef/adhkar/Scheduler;->clock(Landroid/content/Context;J)Ljava/lang/String;

    move-result-object v11

    move/from16 v48, v4

    new-instance v4, Ljava/lang/StringBuilder;

    move/from16 v49, v7

    const-string v7, "\u062a\u0630\u0643\u064a\u0631 \u0627\u0644\u0633\u0627\u0639\u0629 "

    invoke-direct {v4, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v4, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v4

    .line 162
    sget-object v7, Lapp/youssef/adhkar/Content;->HOURLY:[Ljava/lang/String;

    aget-object v7, v7, v10

    const-string v10, "remind"

    move-object/from16 v27, v4

    move-object/from16 v28, v7

    move-wide/from16 v29, v8

    move-object/from16 v26, v10

    move/from16 v32, v14

    :goto_b
    add-int/lit8 v12, v12, 0x3c

    move/from16 v11, v47

    move/from16 v4, v48

    move/from16 v7, v49

    const/16 v8, 0xc

    const/16 v9, 0xb

    const/16 v10, 0xd

    goto/16 :goto_8

    :cond_10
    move/from16 v48, v4

    move/from16 v49, v7

    move/from16 v47, v11

    const-string v4, ""

    if-eqz v43, :cond_1d

    const/4 v7, 0x0

    .line 168
    :goto_c
    invoke-virtual/range {v43 .. v43}, Lorg/json/JSONArray;->length()I

    move-result v8

    if-ge v7, v8, :cond_1d

    move-object/from16 v14, v43

    .line 170
    :try_start_5
    invoke-virtual {v14, v7}, Lorg/json/JSONArray;->getJSONObject(I)Lorg/json/JSONObject;

    move-result-object v8

    const-string v9, "on"

    const/4 v10, 0x1

    .line 171
    invoke-virtual {v8, v9, v10}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    move-result v9
    :try_end_5
    .catch Ljava/lang/Exception; {:try_start_5 .. :try_end_5} :catch_5

    if-nez v9, :cond_11

    :catch_5
    move-object/from16 v50, v14

    move/from16 v20, v15

    move-object/from16 v10, v38

    const/4 v14, -0x1

    move/from16 v38, v13

    goto/16 :goto_10

    :cond_11
    move-object/from16 v10, v38

    const/4 v9, -0x1

    .line 172
    :try_start_6
    invoke-virtual {v8, v10, v9}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    move-result v11
    :try_end_6
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_6} :catch_b

    if-ltz v11, :cond_1b

    const/16 v9, 0x59f

    if-le v11, v9, :cond_12

    goto/16 :goto_f

    .line 174
    :cond_12
    :try_start_7
    invoke-static {v1}, Ljava/util/Calendar;->getInstance(Ljava/util/TimeZone;)Ljava/util/Calendar;

    move-result-object v9

    .line 175
    invoke-virtual {v9, v5, v6}, Ljava/util/Calendar;->setTimeInMillis(J)V

    .line 176
    div-int/lit8 v12, v11, 0x3c
    :try_end_7
    .catch Ljava/lang/Exception; {:try_start_7 .. :try_end_7} :catch_8

    move/from16 v38, v13

    const/16 v13, 0xb

    :try_start_8
    invoke-virtual {v9, v13, v12}, Ljava/util/Calendar;->set(II)V

    .line 177
    rem-int/lit8 v11, v11, 0x3c

    const/16 v12, 0xc

    invoke-virtual {v9, v12, v11}, Ljava/util/Calendar;->set(II)V

    const/16 v11, 0xd

    const/4 v12, 0x0

    .line 178
    invoke-virtual {v9, v11, v12}, Ljava/util/Calendar;->set(II)V

    const/16 v11, 0xe

    .line 179
    invoke-virtual {v9, v11, v12}, Ljava/util/Calendar;->set(II)V

    const-string v11, "d"

    .line 180
    invoke-virtual {v8, v11}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;

    move-result-object v11

    if-eqz v11, :cond_15

    .line 181
    invoke-virtual {v11}, Lorg/json/JSONArray;->length()I

    move-result v12

    if-lez v12, :cond_15

    invoke-virtual {v11}, Lorg/json/JSONArray;->length()I

    move-result v12

    const/4 v13, 0x7

    if-ge v12, v13, :cond_15

    const/4 v12, 0x7

    .line 182
    invoke-virtual {v9, v12}, Ljava/util/Calendar;->get(I)I

    move-result v12
    :try_end_8
    .catch Ljava/lang/Exception; {:try_start_8 .. :try_end_8} :catch_9

    const/4 v13, 0x1

    sub-int/2addr v12, v13

    move-object/from16 v50, v14

    const/4 v13, 0x0

    const/16 v43, 0x0

    .line 184
    :goto_d
    :try_start_9
    invoke-virtual {v11}, Lorg/json/JSONArray;->length()I

    move-result v14
    :try_end_9
    .catch Ljava/lang/Exception; {:try_start_9 .. :try_end_9} :catch_a

    if-ge v13, v14, :cond_14

    move/from16 v20, v15

    const/4 v14, -0x1

    :try_start_a
    invoke-virtual {v11, v13, v14}, Lorg/json/JSONArray;->optInt(II)I

    move-result v15

    if-ne v15, v12, :cond_13

    const/16 v43, 0x1

    :cond_13
    add-int/lit8 v13, v13, 0x1

    move/from16 v15, v20

    goto :goto_d

    :cond_14
    move/from16 v20, v15

    const/4 v14, -0x1

    if-nez v43, :cond_16

    goto/16 :goto_10

    :cond_15
    move-object/from16 v50, v14

    move/from16 v20, v15

    const/4 v14, -0x1

    .line 187
    :cond_16
    invoke-virtual {v9}, Ljava/util/Calendar;->getTimeInMillis()J

    move-result-wide v11
    :try_end_a
    .catch Ljava/lang/Exception; {:try_start_a .. :try_end_a} :catch_c

    add-long v51, v2, v39

    cmp-long v9, v11, v51

    if-gtz v9, :cond_17

    goto :goto_10

    :cond_17
    cmp-long v9, v29, v24

    if-eqz v9, :cond_18

    cmp-long v9, v11, v29

    if-gez v9, :cond_1c

    :cond_18
    :try_start_b
    const-string v26, "remind"

    .line 190
    rem-int/lit8 v9, v7, 0x5a
    :try_end_b
    .catch Ljava/lang/Exception; {:try_start_b .. :try_end_b} :catch_7

    add-int/lit16 v9, v9, 0x2bc

    :try_start_c
    const-string v13, "l"

    .line 191
    invoke-virtual {v8, v13, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v13

    .line 192
    invoke-virtual {v13}, Ljava/lang/String;->length()I

    move-result v15

    if-lez v15, :cond_19

    goto :goto_e

    :cond_19
    const-string v13, "\u062a\u0630\u0643\u064a\u0631\u0643"

    :goto_e
    move-object/from16 v27, v13

    const-string v13, "b"

    .line 193
    invoke-virtual {v8, v13, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v28

    .line 194
    invoke-virtual/range {v28 .. v28}, Ljava/lang/String;->length()I

    move-result v8

    if-nez v8, :cond_1a

    invoke-static {v0, v11, v12}, Lapp/youssef/adhkar/Scheduler;->clock(Landroid/content/Context;J)Ljava/lang/String;

    move-result-object v8

    new-instance v13, Ljava/lang/StringBuilder;

    invoke-direct {v13}, Ljava/lang/StringBuilder;-><init>()V

    const-string v15, "\u062d\u0627\u0646 \u0645\u0648\u0639\u062f \u062a\u0630\u0643\u064a\u0631\u0643 \u0627\u0644\u0630\u064a \u0627\u062e\u062a\u0631\u062a\u0647 ("

    invoke-virtual {v13, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v13, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v8, ")."

    invoke-virtual {v13, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v13}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v28
    :try_end_c
    .catch Ljava/lang/Exception; {:try_start_c .. :try_end_c} :catch_6

    :catch_6
    :cond_1a
    move/from16 v32, v9

    :catch_7
    move-wide/from16 v29, v11

    goto :goto_10

    :catch_8
    :cond_1b
    :goto_f
    move/from16 v38, v13

    :catch_9
    move-object/from16 v50, v14

    :catch_a
    move/from16 v20, v15

    const/4 v14, -0x1

    goto :goto_10

    :catch_b
    move/from16 v38, v13

    move-object/from16 v50, v14

    move/from16 v20, v15

    move v14, v9

    :catch_c
    :cond_1c
    :goto_10
    add-int/lit8 v7, v7, 0x1

    move/from16 v15, v20

    move/from16 v13, v38

    move-object/from16 v43, v50

    move-object/from16 v38, v10

    goto/16 :goto_c

    :cond_1d
    move/from16 v20, v15

    move-object/from16 v10, v38

    move-object/from16 v50, v43

    const/4 v14, -0x1

    move/from16 v38, v13

    const-string v7, "ayah"

    const/4 v8, 0x0

    .line 200
    invoke-static {v0, v7, v8}, Lapp/youssef/adhkar/Scheduler;->on(Landroid/content/Context;Ljava/lang/String;Z)Z

    move-result v7

    if-eqz v7, :cond_1f

    .line 202
    :try_start_d
    invoke-static/range {p0 .. p0}, Lapp/youssef/adhkar/Scheduler;->sp(Landroid/content/Context;)Landroid/content/SharedPreferences;

    move-result-object v7

    const-string v8, "ayahPool"

    invoke-interface {v7, v8, v4}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v7

    const-string v8, "ayahMin"

    const/16 v9, 0x1e0

    .line 203
    invoke-static {v0, v8, v9}, Lapp/youssef/adhkar/Scheduler;->prefInt(Landroid/content/Context;Ljava/lang/String;I)I

    move-result v8

    if-eqz v7, :cond_1f

    .line 204
    invoke-virtual {v7}, Ljava/lang/String;->length()I

    move-result v9

    const/16 v11, 0xa

    if-le v9, v11, :cond_1f

    if-ltz v8, :cond_1f

    const/16 v9, 0x5a0

    if-ge v8, v9, :cond_1f

    .line 205
    new-instance v9, Lorg/json/JSONArray;

    invoke-direct {v9, v7}, Lorg/json/JSONArray;-><init>(Ljava/lang/String;)V

    .line 206
    invoke-static {v1}, Ljava/util/Calendar;->getInstance(Ljava/util/TimeZone;)Ljava/util/Calendar;

    move-result-object v7

    .line 207
    invoke-virtual {v7, v5, v6}, Ljava/util/Calendar;->setTimeInMillis(J)V

    .line 208
    div-int/lit8 v11, v8, 0x3c

    const/16 v12, 0xb

    invoke-virtual {v7, v12, v11}, Ljava/util/Calendar;->set(II)V

    .line 209
    rem-int/lit8 v8, v8, 0x3c

    const/16 v11, 0xc

    invoke-virtual {v7, v11, v8}, Ljava/util/Calendar;->set(II)V

    const/16 v8, 0xd

    const/4 v11, 0x0

    .line 210
    invoke-virtual {v7, v8, v11}, Ljava/util/Calendar;->set(II)V

    const/16 v8, 0xe

    .line 211
    invoke-virtual {v7, v8, v11}, Ljava/util/Calendar;->set(II)V

    .line 212
    invoke-virtual {v7}, Ljava/util/Calendar;->getTimeInMillis()J

    move-result-wide v7

    .line 213
    invoke-virtual {v9}, Lorg/json/JSONArray;->length()I

    move-result v11

    if-lez v11, :cond_1f

    add-long v11, v2, v39

    cmp-long v11, v7, v11

    if-lez v11, :cond_1f

    cmp-long v11, v29, v24

    if-eqz v11, :cond_1e

    cmp-long v11, v7, v29

    if-gez v11, :cond_1f

    .line 214
    :cond_1e
    invoke-static {v7, v8, v1}, Lapp/youssef/adhkar/Scheduler;->midnight(JLjava/util/TimeZone;)J

    move-result-wide v11

    div-long v11, v11, v34

    long-to-int v11, v11

    .line 215
    invoke-static {v11}, Ljava/lang/Math;->abs(I)I

    move-result v11

    invoke-virtual {v9}, Lorg/json/JSONArray;->length()I

    move-result v12

    rem-int/2addr v11, v12

    invoke-virtual {v9, v11}, Lorg/json/JSONArray;->getJSONObject(I)Lorg/json/JSONObject;

    move-result-object v9
    :try_end_d
    .catch Ljava/lang/Exception; {:try_start_d .. :try_end_d} :catch_f

    const/16 v11, 0x18b

    :try_start_e
    const-string v12, "\u0622\u064a\u0629 \u0627\u0644\u064a\u0648\u0645"

    .line 217
    invoke-virtual {v9, v10, v12}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v10
    :try_end_e
    .catch Ljava/lang/Exception; {:try_start_e .. :try_end_e} :catch_e

    :try_start_f
    const-string v12, "b"

    .line 218
    invoke-virtual {v9, v12, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v4
    :try_end_f
    .catch Ljava/lang/Exception; {:try_start_f .. :try_end_f} :catch_d

    move-object/from16 v28, v4

    :catch_d
    move-wide/from16 v29, v7

    move-object/from16 v27, v10

    :goto_11
    move/from16 v32, v11

    move-object/from16 v26, v18

    goto :goto_12

    :catch_e
    move-wide/from16 v29, v7

    goto :goto_11

    :catch_f
    :cond_1f
    :goto_12
    if-eqz v23, :cond_25

    const/16 v4, 0x11

    const/16 v7, 0x15

    const/16 v8, 0x9

    const/16 v9, 0xd

    .line 225
    filled-new-array {v8, v9, v4, v7}, [I

    move-result-object v4

    const/4 v7, 0x0

    :goto_13
    const/4 v8, 0x4

    if-ge v7, v8, :cond_25

    .line 227
    aget v8, v4, v7

    .line 228
    invoke-static {v1}, Ljava/util/Calendar;->getInstance(Ljava/util/TimeZone;)Ljava/util/Calendar;

    move-result-object v10

    .line 229
    invoke-virtual {v10, v5, v6}, Ljava/util/Calendar;->setTimeInMillis(J)V

    const/16 v11, 0xb

    .line 230
    invoke-virtual {v10, v11, v8}, Ljava/util/Calendar;->set(II)V

    const/16 v8, 0xc

    const/4 v12, 0x0

    .line 231
    invoke-virtual {v10, v8, v12}, Ljava/util/Calendar;->set(II)V

    .line 232
    invoke-virtual {v10, v9, v12}, Ljava/util/Calendar;->set(II)V

    const/16 v13, 0xe

    .line 233
    invoke-virtual {v10, v13, v12}, Ljava/util/Calendar;->set(II)V

    .line 234
    invoke-virtual {v10}, Ljava/util/Calendar;->getTimeInMillis()J

    move-result-wide v41

    add-long v43, v2, v39

    cmp-long v10, v41, v43

    if-gtz v10, :cond_20

    goto :goto_15

    :cond_20
    cmp-long v10, v29, v24

    if-eqz v10, :cond_21

    cmp-long v10, v41, v29

    if-gez v10, :cond_24

    .line 237
    :cond_21
    invoke-static {v2, v3, v1}, Lapp/youssef/adhkar/Scheduler;->midnight(JLjava/util/TimeZone;)J

    move-result-wide v43

    div-long v8, v43, v34

    long-to-int v8, v8

    mul-int/lit8 v8, v8, 0x4

    add-int/2addr v8, v7

    .line 238
    invoke-static {v8}, Ljava/lang/Math;->abs(I)I

    move-result v8

    .line 241
    rem-int/lit8 v9, v7, 0x2

    if-nez v9, :cond_22

    .line 242
    invoke-static {v0, v8}, Lapp/youssef/adhkar/Content;->hadithText(Landroid/content/Context;I)Ljava/lang/String;

    move-result-object v9

    const-string v15, "\u062d\u062f\u064a\u062b \u0627\u0644\u064a\u0648\u0645"

    move/from16 v31, v8

    goto :goto_14

    .line 246
    :cond_22
    invoke-static {v0, v8}, Lapp/youssef/adhkar/Content;->tipText(Landroid/content/Context;I)Ljava/lang/String;

    move-result-object v9

    const-string v15, "\u0645\u0639\u0644\u0648\u0645\u0629 \u0627\u0644\u064a\u0648\u0645"

    :goto_14
    if-eqz v9, :cond_24

    .line 249
    invoke-virtual {v9}, Ljava/lang/String;->isEmpty()Z

    move-result v8

    if-eqz v8, :cond_23

    goto :goto_15

    :cond_23
    add-int/lit16 v8, v7, 0x190

    move/from16 v32, v8

    move-object/from16 v28, v9

    move-object/from16 v27, v15

    move-object/from16 v26, v18

    move-wide/from16 v29, v41

    :cond_24
    :goto_15
    add-int/lit8 v7, v7, 0x1

    const/16 v9, 0xd

    goto :goto_13

    :cond_25
    move/from16 v5, v32

    add-int/lit8 v9, v37, 0x1

    move/from16 v15, v20

    move/from16 v6, v33

    move/from16 v13, v38

    move/from16 v7, v45

    move/from16 v10, v46

    move/from16 v11, v47

    move/from16 v4, v48

    move/from16 v8, v49

    move-object/from16 v14, v50

    goto/16 :goto_2

    :cond_26
    move-object v10, v12

    move-wide/from16 v4, v29

    cmp-long v6, v4, v24

    if-nez v6, :cond_27

    return-void

    .line 259
    :cond_27
    new-instance v6, Landroid/content/Intent;

    const-class v7, Lapp/youssef/adhkar/NotifyReceiver;

    invoke-direct {v6, v0, v7}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    move-object/from16 v7, v26

    .line 260
    invoke-virtual {v6, v10, v7}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    const-string v8, "ti"

    move-object/from16 v9, v27

    .line 261
    invoke-virtual {v6, v8, v9}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    const-string v8, "bo"

    move-object/from16 v9, v28

    .line 262
    invoke-virtual {v6, v8, v9}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    const-string v8, "ni"

    move/from16 v9, v32

    .line 263
    invoke-virtual {v6, v8, v9}, Landroid/content/Intent;->putExtra(Ljava/lang/String;I)Landroid/content/Intent;

    move/from16 v8, v31

    if-ltz v8, :cond_28

    const-string v11, "hi"

    .line 264
    invoke-virtual {v6, v11, v8}, Landroid/content/Intent;->putExtra(Ljava/lang/String;I)Landroid/content/Intent;

    :cond_28
    const-string v8, "adhan"

    .line 265
    invoke-virtual {v8, v7}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v7

    if-eqz v7, :cond_29

    const/16 v7, 0xa

    add-int/lit8 v7, v9, -0xa

    const-string v8, "pi"

    .line 267
    invoke-virtual {v6, v8, v7}, Landroid/content/Intent;->putExtra(Ljava/lang/String;I)Landroid/content/Intent;

    .line 268
    sget-object v8, Lapp/youssef/adhkar/PrayerTimes;->NAMES:[Ljava/lang/String;

    aget-object v7, v8, v7

    const-string v8, "pn"

    invoke-virtual {v6, v8, v7}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    :cond_29
    const/16 v7, 0x7d1

    const/high16 v8, 0xc000000

    .line 272
    invoke-static {v0, v7, v6, v8}, Landroid/app/PendingIntent;->getBroadcast(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object v6

    const-string v7, "alarm"

    .line 273
    invoke-virtual {v0, v7}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v7

    move-object v11, v7

    check-cast v11, Landroid/app/AlarmManager;

    if-eqz v11, :cond_2a

    const/4 v7, 0x0

    .line 276
    :try_start_10
    invoke-virtual {v11, v7, v4, v5, v6}, Landroid/app/AlarmManager;->setExactAndAllowWhileIdle(IJLandroid/app/PendingIntent;)V
    :try_end_10
    .catch Ljava/lang/Exception; {:try_start_10 .. :try_end_10} :catch_10

    goto :goto_16

    .line 279
    :catch_10
    :try_start_11
    invoke-virtual {v11, v7, v4, v5, v6}, Landroid/app/AlarmManager;->set(IJLandroid/app/PendingIntent;)V
    :try_end_11
    .catch Ljava/lang/Exception; {:try_start_11 .. :try_end_11} :catch_11

    .line 282
    :catch_11
    :goto_16
    new-instance v4, Landroid/content/Intent;

    const-class v5, Lapp/youssef/adhkar/NotifyReceiver;

    invoke-direct {v4, v0, v5}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    const-string v5, "none"

    .line 283
    invoke-virtual {v4, v10, v5}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    const/16 v5, 0x7d2

    .line 284
    invoke-static {v0, v5, v4, v8}, Landroid/app/PendingIntent;->getBroadcast(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object v17

    const/4 v12, 0x1

    const-wide/32 v4, 0x1499700

    add-long v13, v2, v4

    const-wide/32 v15, 0x1499700

    .line 286
    :try_start_12
    invoke-virtual/range {v11 .. v17}, Landroid/app/AlarmManager;->setInexactRepeating(IJJLandroid/app/PendingIntent;)V
    :try_end_12
    .catch Ljava/lang/Exception; {:try_start_12 .. :try_end_12} :catch_12

    .line 290
    :catch_12
    :cond_2a
    invoke-static/range {p0 .. p0}, Lapp/youssef/adhkar/Scheduler;->scheduleAsk(Landroid/content/Context;)V

    .line 291
    invoke-static/range {p0 .. p0}, Lapp/youssef/adhkar/Scheduler;->scheduleRota(Landroid/content/Context;)V

    .line 292
    invoke-static/range {p0 .. p0}, Lapp/youssef/adhkar/V11;->scheduleFast(Landroid/content/Context;)V

    .line 295
    invoke-static {v2, v3, v1}, Lapp/youssef/adhkar/PrayerTimes;->nextTime(JLjava/util/TimeZone;)J

    move-result-wide v4

    .line 296
    invoke-static {v2, v3, v1}, Lapp/youssef/adhkar/PrayerTimes;->nextIndex(JLjava/util/TimeZone;)I

    move-result v1

    .line 297
    sget-object v2, Lapp/youssef/adhkar/PrayerTimes;->NAMES:[Ljava/lang/String;

    aget-object v1, v2, v1

    invoke-static {v0, v4, v5}, Lapp/youssef/adhkar/Scheduler;->clock(Landroid/content/Context;J)Ljava/lang/String;

    move-result-object v2

    new-instance v3, Ljava/lang/StringBuilder;

    const-string v4, "\u0627\u0644\u0635\u0644\u0627\u0629 \u0627\u0644\u0642\u0627\u062f\u0645\u0629: "

    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v1, " "

    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v1

    const-string v2, "Sakinah"

    invoke-static {v0, v1, v2}, Lapp/youssef/adhkar/Notifications;->postOngoing(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)V

    return-void
.end method

.method public static schedulePrayerSnooze(Landroid/content/Context;ILjava/lang/String;I)V
    .locals 6

    .line 408
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v0

    const/4 v2, 0x1

    invoke-static {v2, p3}, Ljava/lang/Math;->max(II)I

    move-result p3

    int-to-long v2, p3

    const-wide/32 v4, 0xea60

    mul-long/2addr v2, v4

    add-long/2addr v0, v2

    .line 409
    new-instance p3, Landroid/content/Intent;

    const-class v2, Lapp/youssef/adhkar/NotifyReceiver;

    invoke-direct {p3, p0, v2}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    const-string v2, "t"

    const-string v3, "adhan"

    .line 410
    invoke-virtual {p3, v2, v3}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    const-string v2, "pi"

    .line 411
    invoke-virtual {p3, v2, p1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;I)Landroid/content/Intent;

    const-string v2, "pn"

    .line 412
    invoke-virtual {p3, v2, p2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    add-int/lit8 p1, p1, 0xa

    const-string v2, "ni"

    .line 413
    invoke-virtual {p3, v2, p1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;I)Landroid/content/Intent;

    .line 414
    new-instance p1, Ljava/lang/StringBuilder;

    const-string v2, "\u062d\u0627\u0646 \u0648\u0642\u062a \u0635\u0644\u0627\u0629 "

    invoke-direct {p1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    const-string p2, "ti"

    invoke-virtual {p3, p2, p1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    const-string p1, "bo"

    const-string p2, "\u062a\u0630\u0643\u064a\u0631 \u0628\u0639\u062f \u0627\u0644\u0623\u0630\u0627\u0646 \u2014 \u0642\u0645 \u0644\u0644\u0635\u0644\u0627\u0629\u060c \u062a\u0642\u0628\u0651\u0644 \u0627\u0644\u0644\u0647."

    .line 415
    invoke-virtual {p3, p1, p2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    const/16 p1, 0x7d6

    const/high16 p2, 0xc000000

    .line 418
    invoke-static {p0, p1, p3, p2}, Landroid/app/PendingIntent;->getBroadcast(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object p1

    const-string p2, "alarm"

    .line 419
    invoke-virtual {p0, p2}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object p0

    check-cast p0, Landroid/app/AlarmManager;

    if-nez p0, :cond_0

    return-void

    :cond_0
    const/4 p2, 0x0

    .line 422
    :try_start_0
    invoke-virtual {p0, p2, v0, v1, p1}, Landroid/app/AlarmManager;->setExactAndAllowWhileIdle(IJLandroid/app/PendingIntent;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    goto :goto_0

    .line 425
    :catch_0
    :try_start_1
    invoke-virtual {p0, p2, v0, v1, p1}, Landroid/app/AlarmManager;->set(IJLandroid/app/PendingIntent;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    :catch_1
    :goto_0
    return-void
.end method

.method public static scheduleRota(Landroid/content/Context;)V
    .locals 8

    :try_start_0
    const-string v0, "youssef"

    const/4 v1, 0x0

    .line 304
    invoke-virtual {p0, v0, v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object v0

    const-string v2, "rotaEvery"

    const/4 v3, 0x2

    .line 305
    invoke-interface {v0, v2, v3}, Landroid/content/SharedPreferences;->getInt(Ljava/lang/String;I)I

    move-result v2

    const/4 v4, 0x1

    if-lt v2, v4, :cond_1

    const/16 v4, 0xc

    if-le v2, v4, :cond_0

    goto :goto_0

    :cond_0
    move v3, v2

    .line 307
    :cond_1
    :goto_0
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v4

    int-to-long v2, v3

    const-wide/32 v6, 0x36ee80

    mul-long/2addr v2, v6

    add-long/2addr v4, v2

    .line 308
    invoke-static {v0, v4, v5}, Lapp/youssef/adhkar/Scheduler;->skipQuiet(Landroid/content/SharedPreferences;J)J

    move-result-wide v2

    .line 309
    new-instance v0, Landroid/content/Intent;

    const-class v4, Lapp/youssef/adhkar/NotifyReceiver;

    invoke-direct {v0, p0, v4}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    const-string v4, "t"

    const-string v5, "rota"

    .line 310
    invoke-virtual {v0, v4, v5}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    const/16 v4, 0x7d5

    const/high16 v5, 0xc000000

    .line 313
    invoke-static {p0, v4, v0, v5}, Landroid/app/PendingIntent;->getBroadcast(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object v0

    const-string v4, "alarm"

    .line 314
    invoke-virtual {p0, v4}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object p0

    check-cast p0, Landroid/app/AlarmManager;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_1

    if-nez p0, :cond_2

    return-void

    .line 317
    :cond_2
    :try_start_1
    invoke-virtual {p0, v1, v2, v3, v0}, Landroid/app/AlarmManager;->setExactAndAllowWhileIdle(IJLandroid/app/PendingIntent;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    goto :goto_1

    .line 320
    :catch_0
    :try_start_2
    invoke-virtual {p0, v1, v2, v3, v0}, Landroid/app/AlarmManager;->set(IJLandroid/app/PendingIntent;)V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_1

    :catch_1
    :goto_1
    return-void
.end method

.method static skipQuiet(Landroid/content/SharedPreferences;J)J
    .locals 7

    const-string v0, ""

    :try_start_0
    const-string v1, "quietOn"

    const/4 v2, 0x0

    .line 328
    invoke-static {p0, v1, v2}, Lapp/youssef/adhkar/Prefs;->bool(Landroid/content/SharedPreferences;Ljava/lang/String;Z)Z

    move-result v1

    if-nez v1, :cond_0

    return-wide p1

    :cond_0
    const-string v1, "quietFrom"

    const/16 v3, 0x17

    .line 329
    invoke-interface {p0, v1, v3}, Landroid/content/SharedPreferences;->getInt(Ljava/lang/String;I)I

    move-result v1

    mul-int/lit8 v1, v1, 0x3c

    const-string v3, "quietTo"

    const/4 v4, 0x6

    invoke-interface {p0, v3, v4}, Landroid/content/SharedPreferences;->getInt(Ljava/lang/String;I)I

    move-result v3
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_2

    mul-int/lit8 v3, v3, 0x3c

    :try_start_1
    const-string v4, "quietFromM"

    .line 330
    invoke-interface {p0, v4, v0}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v4

    if-eqz v4, :cond_1

    invoke-virtual {v4}, Ljava/lang/String;->length()I

    move-result v5

    if-lez v5, :cond_1

    invoke-static {v4}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    move-result v1
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    :catch_0
    :cond_1
    :try_start_2
    const-string v4, "quietToM"

    .line 331
    invoke-interface {p0, v4, v0}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object p0

    if-eqz p0, :cond_2

    invoke-virtual {p0}, Ljava/lang/String;->length()I

    move-result v0

    if-lez v0, :cond_2

    invoke-static {p0}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    move-result v3
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_1

    .line 332
    :catch_1
    :cond_2
    :try_start_3
    invoke-static {}, Ljava/util/TimeZone;->getDefault()Ljava/util/TimeZone;

    move-result-object p0

    .line 333
    invoke-static {p0}, Ljava/util/Calendar;->getInstance(Ljava/util/TimeZone;)Ljava/util/Calendar;

    move-result-object p0

    .line 334
    invoke-virtual {p0, p1, p2}, Ljava/util/Calendar;->setTimeInMillis(J)V

    const/16 v0, 0xb

    .line 335
    invoke-virtual {p0, v0}, Ljava/util/Calendar;->get(I)I

    move-result v4

    mul-int/lit8 v4, v4, 0x3c

    const/16 v5, 0xc

    invoke-virtual {p0, v5}, Ljava/util/Calendar;->get(I)I

    move-result v6

    add-int/2addr v4, v6

    const/4 v6, 0x1

    if-gt v1, v3, :cond_4

    if-lt v4, v1, :cond_3

    if-ge v4, v3, :cond_3

    goto :goto_0

    :cond_3
    move v6, v2

    goto :goto_0

    :cond_4
    if-ge v4, v1, :cond_5

    if-ge v4, v3, :cond_3

    :cond_5
    :goto_0
    if-nez v6, :cond_6

    return-wide p1

    .line 340
    :cond_6
    div-int/lit8 v1, v3, 0x3c

    invoke-virtual {p0, v0, v1}, Ljava/util/Calendar;->set(II)V

    .line 341
    rem-int/lit8 v3, v3, 0x3c

    invoke-virtual {p0, v5, v3}, Ljava/util/Calendar;->set(II)V

    const/16 v0, 0xd

    .line 342
    invoke-virtual {p0, v0, v2}, Ljava/util/Calendar;->set(II)V

    const/16 v0, 0xe

    .line 343
    invoke-virtual {p0, v0, v2}, Ljava/util/Calendar;->set(II)V

    .line 344
    invoke-virtual {p0}, Ljava/util/Calendar;->getTimeInMillis()J

    move-result-wide v0
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_2

    cmp-long p0, v0, p1

    if-gtz p0, :cond_7

    const-wide/32 p0, 0x5265c00

    add-long/2addr v0, p0

    :cond_7
    return-wide v0

    :catch_2
    return-wide p1
.end method

.method static sp(Landroid/content/Context;)Landroid/content/SharedPreferences;
    .locals 2

    const-string v0, "youssef"

    const/4 v1, 0x0

    .line 29
    invoke-virtual {p0, v0, v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object p0

    return-object p0
.end method
