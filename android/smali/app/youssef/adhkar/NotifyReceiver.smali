.class public Lapp/youssef/adhkar/NotifyReceiver;
.super Landroid/content/BroadcastReceiver;
.source "NotifyReceiver.java"


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 9
    invoke-direct {p0}, Landroid/content/BroadcastReceiver;-><init>()V

    return-void
.end method


# virtual methods
.method public onReceive(Landroid/content/Context;Landroid/content/Intent;)V
    .locals 13

    .line 12
    :try_start_0
    invoke-static {p1}, Lapp/youssef/adhkar/WidgetProvider;->refresh(Landroid/content/Context;)V

    invoke-static {p1}, Lapp/youssef/adhkar/WidgetAsk;->refresh(Landroid/content/Context;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    const-string v0, "app.youssef.adhkar.SNOOZE"

    .line 13
    invoke-virtual {p2}, Landroid/content/Intent;->getAction()Ljava/lang/String;

    move-result-object v1

    invoke-virtual {v0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v0

    const/4 v1, 0x0

    const/16 v2, 0x1f4

    const-string v3, "t"

    const-string v4, "bo"

    const-string v5, "ti"

    const-string v6, "ni"

    if-eqz v0, :cond_1

    .line 15
    :try_start_1
    new-instance v0, Landroid/content/Intent;

    const-class v7, Lapp/youssef/adhkar/NotifyReceiver;

    invoke-direct {v0, p1, v7}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 16
    invoke-virtual {p2, v3}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v7

    invoke-virtual {v0, v3, v7}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 17
    invoke-virtual {p2, v5}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v3

    invoke-virtual {v0, v5, v3}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 18
    invoke-virtual {p2, v4}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v3

    invoke-virtual {v0, v4, v3}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 19
    invoke-virtual {p2, v6, v2}, Landroid/content/Intent;->getIntExtra(Ljava/lang/String;I)I

    move-result v3

    invoke-virtual {v0, v6, v3}, Landroid/content/Intent;->putExtra(Ljava/lang/String;I)Landroid/content/Intent;

    .line 22
    invoke-virtual {p2, v6, v2}, Landroid/content/Intent;->getIntExtra(Ljava/lang/String;I)I

    move-result p2

    rem-int/lit16 p2, p2, 0x190

    add-int/lit16 p2, p2, 0x960

    const/high16 v2, 0xc000000

    invoke-static {p1, p2, v0, v2}, Landroid/app/PendingIntent;->getBroadcast(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object p2

    const-string v0, "alarm"

    .line 23
    invoke-virtual {p1, v0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object p1

    check-cast p1, Landroid/app/AlarmManager;

    .line 24
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v2

    const-wide/32 v4, 0x927c0

    add-long/2addr v2, v4

    if-eqz p1, :cond_0

    .line 26
    invoke-virtual {p1, v1, v2, v3, p2}, Landroid/app/AlarmManager;->setExactAndAllowWhileIdle(IJLandroid/app/PendingIntent;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    :catch_1
    :cond_0
    return-void

    .line 32
    :cond_1
    invoke-virtual {p2, v5}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0

    .line 33
    invoke-virtual {p2, v4}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v4

    .line 34
    invoke-virtual {p2, v3}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v3

    .line 35
    invoke-virtual {p2, v6, v2}, Landroid/content/Intent;->getIntExtra(Ljava/lang/String;I)I

    move-result v2

    const-string v5, "hijri"

    .line 36
    invoke-virtual {v5, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v5

    const-string v6, "adhkar"

    if-eqz v5, :cond_3

    .line 38
    :try_start_2
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v2

    invoke-static {p1, v2, v3}, Lapp/youssef/adhkar/HijriEvents;->due(Landroid/content/Context;J)[Ljava/lang/String;

    move-result-object p2

    if-eqz p2, :cond_2

    .line 39
    aget-object v0, p2, v1

    const/4 v1, 0x1

    aget-object p2, p2, v1

    const/16 v1, 0x10cc

    invoke-static {p1, v1, v6, v0, p2}, Lapp/youssef/adhkar/Notifications;->post(Landroid/content/Context;ILjava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_2

    .line 41
    :catch_2
    :cond_2
    invoke-static {p1}, Lapp/youssef/adhkar/Scheduler;->scheduleHijri(Landroid/content/Context;)V

    .line 42
    invoke-static {p1}, Lapp/youssef/adhkar/Scheduler;->scheduleNext(Landroid/content/Context;)V

    return-void

    :cond_3
    const-string v5, "fast"

    .line 45
    invoke-virtual {v5, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v5

    if-eqz v5, :cond_4

    invoke-static {p1}, Lapp/youssef/adhkar/V11;->postFastDue(Landroid/content/Context;)V

    return-void

    :cond_4
    const-string v5, "focusEnd"

    .line 46
    invoke-virtual {v5, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v5

    if-eqz v5, :cond_5

    invoke-static {p1}, Lapp/youssef/adhkar/V11;->focusEnd(Landroid/content/Context;)V

    return-void

    :cond_5
    const-string v5, "rota"

    .line 47
    invoke-virtual {v5, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v5

    if-eqz v5, :cond_6

    .line 48
    invoke-static {p1}, Lapp/youssef/adhkar/Notifications;->postRota(Landroid/content/Context;)V

    .line 49
    invoke-static {p1}, Lapp/youssef/adhkar/Scheduler;->scheduleRota(Landroid/content/Context;)V

    .line 50
    invoke-static {p1}, Lapp/youssef/adhkar/Scheduler;->scheduleNext(Landroid/content/Context;)V

    return-void

    :cond_6
    const-string v5, "ask"

    .line 53
    invoke-virtual {v5, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v5

    const-string v7, "pn"

    const/4 v8, 0x2

    const-string v9, "pi"

    if-eqz v5, :cond_7

    .line 54
    invoke-virtual {p2, v9, v8}, Landroid/content/Intent;->getIntExtra(Ljava/lang/String;I)I

    move-result v0

    invoke-virtual {p2, v7}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p2

    invoke-static {p1, v0, p2}, Lapp/youssef/adhkar/Notifications;->postAsk(Landroid/content/Context;ILjava/lang/String;)V

    .line 55
    invoke-static {p1}, Lapp/youssef/adhkar/Scheduler;->scheduleAsk(Landroid/content/Context;)V

    return-void

    :cond_7
    const-string v5, "content"

    .line 58
    invoke-virtual {v5, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v10

    const-string v11, "adhan"

    if-eqz v10, :cond_a

    const-string v10, "hi"

    invoke-virtual {p2, v10}, Landroid/content/Intent;->hasExtra(Ljava/lang/String;)Z

    move-result v12

    if-eqz v12, :cond_a

    if-nez v0, :cond_8

    const-string v5, "\u062d\u062f\u064a\u062b \u0627\u0644\u064a\u0648\u0645"

    goto :goto_0

    :cond_8
    move-object v5, v0

    :goto_0
    if-nez v4, :cond_9

    const-string v4, ""

    .line 59
    :cond_9
    invoke-virtual {p2, v10, v1}, Landroid/content/Intent;->getIntExtra(Ljava/lang/String;I)I

    move-result v1

    invoke-static {p1, v2, v5, v4, v1}, Lapp/youssef/adhkar/Notifications;->postContentFull(Landroid/content/Context;ILjava/lang/String;Ljava/lang/String;I)V

    goto :goto_2

    :cond_a
    if-eqz v0, :cond_10

    if-eqz v4, :cond_10

    .line 60
    invoke-virtual {v11, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-nez v1, :cond_10

    .line 62
    invoke-virtual {v11, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-eqz v1, :cond_b

    move-object v6, v11

    goto :goto_1

    :cond_b
    const-string v1, "prayer"

    .line 63
    invoke-virtual {v1, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v10

    if-eqz v10, :cond_c

    move-object v6, v1

    goto :goto_1

    .line 64
    :cond_c
    invoke-virtual {v5, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-eqz v1, :cond_d

    move-object v6, v5

    goto :goto_1

    .line 65
    :cond_d
    invoke-virtual {v6, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-nez v1, :cond_f

    const-string v1, "wird"

    invoke-virtual {v1, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-eqz v1, :cond_e

    goto :goto_1

    :cond_e
    const-string v6, "reminders"

    .line 66
    :cond_f
    :goto_1
    invoke-static {p1, v2, v6, v0, v4}, Lapp/youssef/adhkar/Notifications;->post(Landroid/content/Context;ILjava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 68
    :cond_10
    :goto_2
    invoke-virtual {v11, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-eqz v1, :cond_12

    .line 69
    :try_start_3
    invoke-static {p1}, Lapp/youssef/adhkar/V11;->focusStart(Landroid/content/Context;)V
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_3

    .line 71
    :catch_3
    :try_start_4
    invoke-virtual {p2, v7}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    if-nez v1, :cond_11

    if-eqz v0, :cond_11

    const-string v2, "\u0635\u0644\u0627\u0629 "

    .line 73
    invoke-virtual {v0, v2}, Ljava/lang/String;->lastIndexOf(Ljava/lang/String;)I

    move-result v2

    if-ltz v2, :cond_11

    add-int/lit8 v2, v2, 0x5

    .line 74
    invoke-virtual {v0, v2}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    move-result-object v0

    invoke-virtual {v0}, Ljava/lang/String;->trim()Ljava/lang/String;

    move-result-object v1

    .line 76
    :cond_11
    invoke-virtual {p2, v9, v8}, Landroid/content/Intent;->getIntExtra(Ljava/lang/String;I)I

    move-result p2

    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v2

    invoke-static {p1, p2, v1, v2, v3}, Lapp/youssef/adhkar/AdhanService;->start(Landroid/content/Context;ILjava/lang/String;J)V
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_4

    .line 79
    :catch_4
    :cond_12
    invoke-static {p1}, Lapp/youssef/adhkar/Scheduler;->scheduleNext(Landroid/content/Context;)V

    return-void
.end method
