.class public Lapp/youssef/adhkar/KeepAliveService;
.super Landroid/app/Service;
.source "KeepAliveService.java"


# static fields
.field public static final CH:Ljava/lang/String; = "keepalive"

.field private static final ID:I = 0x386


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 14
    invoke-direct {p0}, Landroid/app/Service;-><init>()V

    return-void
.end method

.method public static start(Landroid/content/Context;)V
    .locals 3

    .line 21
    :try_start_0
    new-instance v0, Landroid/content/Intent;

    const-class v1, Lapp/youssef/adhkar/KeepAliveService;

    invoke-direct {v0, p0, v1}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 22
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v2, 0x1a

    if-lt v1, v2, :cond_0

    invoke-virtual {p0, v0}, Landroid/content/Context;->startForegroundService(Landroid/content/Intent;)Landroid/content/ComponentName;

    goto :goto_0

    .line 23
    :cond_0
    invoke-virtual {p0, v0}, Landroid/content/Context;->startService(Landroid/content/Intent;)Landroid/content/ComponentName;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    :goto_0
    return-void
.end method

.method public static stop(Landroid/content/Context;)V
    .locals 2

    .line 28
    :try_start_0
    new-instance v0, Landroid/content/Intent;

    const-class v1, Lapp/youssef/adhkar/KeepAliveService;

    invoke-direct {v0, p0, v1}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    invoke-virtual {p0, v0}, Landroid/content/Context;->stopService(Landroid/content/Intent;)Z
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    :catch_0
    return-void
.end method


# virtual methods
.method public onBind(Landroid/content/Intent;)Landroid/os/IBinder;
    .locals 0

    const/4 p1, 0x0

    return-object p1
.end method

.method public onStartCommand(Landroid/content/Intent;II)I
    .locals 4

    const-string p1, "notification"

    .line 36
    invoke-virtual {p0, p1}, Lapp/youssef/adhkar/KeepAliveService;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object p1

    check-cast p1, Landroid/app/NotificationManager;

    .line 37
    sget p2, Landroid/os/Build$VERSION;->SDK_INT:I

    const/4 p3, 0x0

    const-string v0, "keepalive"

    const/4 v1, 0x1

    const/16 v2, 0x1a

    if-lt p2, v2, :cond_0

    if-eqz p1, :cond_0

    .line 38
    new-instance p2, Landroid/app/NotificationChannel;

    const-string v3, "\u0627\u0644\u0639\u0645\u0644 \u0641\u064a \u0627\u0644\u062e\u0644\u0641\u064a\u0629"

    invoke-direct {p2, v0, v3, v1}, Landroid/app/NotificationChannel;-><init>(Ljava/lang/String;Ljava/lang/CharSequence;I)V

    const-string v3, "\u064a\u0628\u0642\u064a \u0627\u0644\u062a\u0637\u0628\u064a\u0642 \u0634\u063a\u0651\u0627\u0644\u064b\u0627 \u062d\u062a\u0649 \u062a\u0635\u0644 \u0627\u0644\u062a\u0646\u0628\u064a\u0647\u0627\u062a \u0641\u064a \u0648\u0642\u062a\u0647\u0627"

    .line 39
    invoke-virtual {p2, v3}, Landroid/app/NotificationChannel;->setDescription(Ljava/lang/String;)V

    .line 40
    invoke-virtual {p2, p3}, Landroid/app/NotificationChannel;->setShowBadge(Z)V

    const/4 v3, 0x0

    .line 41
    invoke-virtual {p2, v3, v3}, Landroid/app/NotificationChannel;->setSound(Landroid/net/Uri;Landroid/media/AudioAttributes;)V

    .line 42
    invoke-virtual {p1, p2}, Landroid/app/NotificationManager;->createNotificationChannel(Landroid/app/NotificationChannel;)V

    .line 46
    :cond_0
    new-instance p1, Landroid/content/Intent;

    const-class p2, Lapp/youssef/adhkar/MainActivity;

    invoke-direct {p1, p0, p2}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    const/high16 p2, 0x14000000

    .line 47
    invoke-virtual {p1, p2}, Landroid/content/Intent;->setFlags(I)Landroid/content/Intent;

    const/16 p2, 0x3c0

    const/high16 v3, 0xc000000

    .line 48
    invoke-static {p0, p2, p1, v3}, Landroid/app/PendingIntent;->getActivity(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object p1

    .line 51
    sget p2, Landroid/os/Build$VERSION;->SDK_INT:I

    if-lt p2, v2, :cond_1

    new-instance p2, Landroid/app/Notification$Builder;

    invoke-direct {p2, p0, v0}, Landroid/app/Notification$Builder;-><init>(Landroid/content/Context;Ljava/lang/String;)V

    goto :goto_0

    .line 52
    :cond_1
    new-instance p2, Landroid/app/Notification$Builder;

    invoke-direct {p2, p0}, Landroid/app/Notification$Builder;-><init>(Landroid/content/Context;)V

    :goto_0
    const v0, 0x7f020004

    .line 53
    invoke-virtual {p2, v0}, Landroid/app/Notification$Builder;->setSmallIcon(I)Landroid/app/Notification$Builder;

    const-string v0, "Sakinah \u0634\u063a\u0651\u0627\u0644 \u0641\u064a \u0627\u0644\u062e\u0644\u0641\u064a\u0629"

    .line 54
    invoke-virtual {p2, v0}, Landroid/app/Notification$Builder;->setContentTitle(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    const-string v0, "\u0627\u0644\u062a\u0646\u0628\u064a\u0647\u0627\u062a \u0648\u0627\u0644\u0623\u0630\u0627\u0646 \u0641\u064a \u0645\u0648\u0627\u0639\u064a\u062f\u0647\u0627 \u0628\u0625\u0630\u0646 \u0627\u0644\u0644\u0647"

    .line 55
    invoke-virtual {p2, v0}, Landroid/app/Notification$Builder;->setContentText(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    .line 56
    invoke-virtual {p2, v1}, Landroid/app/Notification$Builder;->setOngoing(Z)Landroid/app/Notification$Builder;

    .line 57
    invoke-virtual {p2, p3}, Landroid/app/Notification$Builder;->setShowWhen(Z)Landroid/app/Notification$Builder;

    .line 58
    invoke-virtual {p2, p1}, Landroid/app/Notification$Builder;->setContentIntent(Landroid/app/PendingIntent;)Landroid/app/Notification$Builder;

    .line 59
    sget p1, Landroid/os/Build$VERSION;->SDK_INT:I

    if-ge p1, v2, :cond_2

    const/4 p1, -0x2

    invoke-virtual {p2, p1}, Landroid/app/Notification$Builder;->setPriority(I)Landroid/app/Notification$Builder;

    :cond_2
    const/16 p1, 0x386

    .line 62
    :try_start_0
    sget p3, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v0, 0x22

    if-lt p3, v0, :cond_3

    invoke-virtual {p2}, Landroid/app/Notification$Builder;->build()Landroid/app/Notification;

    move-result-object p3

    const/high16 v0, 0x40000000    # 2.0f

    invoke-virtual {p0, p1, p3, v0}, Lapp/youssef/adhkar/KeepAliveService;->startForeground(ILandroid/app/Notification;I)V

    goto :goto_1

    .line 63
    :cond_3
    sget p3, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v0, 0x1d

    if-lt p3, v0, :cond_4

    invoke-virtual {p2}, Landroid/app/Notification$Builder;->build()Landroid/app/Notification;

    move-result-object p3

    const/4 v0, -0x1

    invoke-virtual {p0, p1, p3, v0}, Lapp/youssef/adhkar/KeepAliveService;->startForeground(ILandroid/app/Notification;I)V

    goto :goto_1

    .line 64
    :cond_4
    invoke-virtual {p2}, Landroid/app/Notification$Builder;->build()Landroid/app/Notification;

    move-result-object p3

    invoke-virtual {p0, p1, p3}, Lapp/youssef/adhkar/KeepAliveService;->startForeground(ILandroid/app/Notification;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    goto :goto_1

    .line 66
    :catch_0
    :try_start_1
    invoke-virtual {p2}, Landroid/app/Notification$Builder;->build()Landroid/app/Notification;

    move-result-object p2

    invoke-virtual {p0, p1, p2}, Lapp/youssef/adhkar/KeepAliveService;->startForeground(ILandroid/app/Notification;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 68
    :catch_1
    :goto_1
    :try_start_2
    invoke-static {p0}, Lapp/youssef/adhkar/Scheduler;->scheduleNext(Landroid/content/Context;)V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_2

    :catch_2
    return v1
.end method
